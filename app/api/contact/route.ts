

import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = {
  name: 120,
  email: 254,
  company: 200,
  topic: 120,
  details: 5000,
  timeline: 80,
};

const WINDOW_MS = 15 * 60 * 1000;
const LIMIT = 5;

const clean = (value: unknown, limit: number) =>
  typeof value === "string" ? value.trim().slice(0, limit) : "";

const allowedTopics = [
  "AI workflow automation",
  "Custom AI agents",
  "AI chatbot / RAG solution",
  "Voice or WhatsApp automation",
  "AI SaaS / custom software",
  "System integration",
  "AI strategy / consultation",
  "Not sure yet — need guidance",
];

// In-memory rate limiter for local development.
// Production requires Upstash Redis because serverless instances
// do not share memory.
const attempts = new Map<string, number[]>();

async function checkRateLimit(
  key: string
): Promise<"ok" | "limited" | "unavailable"> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Production must have a shared rate limiter configured.
  if (!redisUrl || !redisToken) {
    if (process.env.NODE_ENV !== "development") {
      console.error("Upstash rate limiter is not configured.");
      return "unavailable";
    }
  }

  // Use Upstash when valid credentials are available.
  if (redisUrl && redisToken) {
    try {
      const redisKey = `paninilogic:contact:${key}`;
      const headers = {
        Authorization: `Bearer ${redisToken}`,
      };

      const response = await fetch(
        `${redisUrl}/incr/${encodeURIComponent(redisKey)}`,
        {
          headers,
          cache: "no-store",
          signal: AbortSignal.timeout(3000),
        }
      );

      if (!response.ok) {
        throw new Error(`Rate limiter returned ${response.status}`);
      }

      const count = Number((await response.json())?.result);

      if (!Number.isFinite(count)) {
        throw new Error("Invalid rate-limit response");
      }

      if (count === 1) {
        const expiry = await fetch(
          `${redisUrl}/expire/${encodeURIComponent(redisKey)}/${WINDOW_MS / 1000}`,
          {
            headers,
            cache: "no-store",
            signal: AbortSignal.timeout(3000),
          }
        );

        if (!expiry.ok) {
          throw new Error(`Rate-limit expiry returned ${expiry.status}`);
        }
      }

      return count > LIMIT ? "limited" : "ok";
    } catch (error) {
      console.error("Shared contact rate limiter unavailable:", error);

      // Never silently fall back to per-instance memory in production.
      if (process.env.NODE_ENV !== "development") {
        return "unavailable";
      }

      console.warn(
        "Using local in-memory rate limiting for development."
      );
    }
  }

  // Local development fallback.
  const now = Date.now();

  const recent = (attempts.get(key) || []).filter(
    (time) => now - time < WINDOW_MS
  );

  if (recent.length >= LIMIT) {
    attempts.set(key, recent);
    return "limited";
  }

  recent.push(now);
  attempts.set(key, recent);

  // Periodically clean expired entries.
  if (attempts.size > 2000) {
    for (const [k, values] of attempts) {
      if (!values.some((time) => now - time < WINDOW_MS)) {
        attempts.delete(k);
      }
    }
  }

  return "ok";
}

// Send enquiry notification through Resend.
// Email is optional; Neon remains the primary storage.
async function notifyByEmail(input: {
  name: string;
  email: string;
  company: string;
  topic: string;
  timeline: string;
  details: string;
}) {
  const {
    RESEND_API_KEY: apiKey,
    CONTACT_TO_EMAIL: to,
    CONTACT_FROM_EMAIL: from,
  } = process.env;

  if (!apiKey || !to || !from) {
    return {
      sent: false,
      reason: "not_configured" as const,
    };
  }

  const text = [
    "New project enquiry received from the PaniniLogic website.",
    "",
    `Name: ${input.name}`,
    `Work email: ${input.email}`,
    `Company / website: ${input.company || "Not provided"}`,
    `Area of interest: ${input.topic}`,
    `Timeline: ${input.timeline}`,
    "",
    "Requirement:",
    input.details,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Website enquiry — ${input.topic}`,
        text,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(
        "Resend rejected enquiry:",
        response.status,
        (await response.text().catch(() => "")).slice(0, 300)
      );

      return {
        sent: false,
        reason: "provider_error" as const,
      };
    }

    return {
      sent: true,
      reason: "sent" as const,
    };
  } catch (error) {
    console.error("Resend request failed:", error);

    return {
      sent: false,
      reason: "provider_error" as const,
    };
  }
}

export async function POST(request: Request) {
  try {
    // Validate request size.
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 12000) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413 }
      );
    }

    // Validate content type.
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json(
        { error: "Expected a JSON request." },
        { status: 415 }
      );
    }

    const body = await request.json();

    // Honeypot spam protection.
    if (clean(body?.website, 300)) {
      return NextResponse.json({ ok: true });
    }

    // Identify visitor.
    const forwarded = request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim();

    const ipKey =
      forwarded ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Apply rate limiting.
    const rateLimit = await checkRateLimit(ipKey);

    if (rateLimit === "limited") {
      return NextResponse.json(
        {
          error:
            "Too many enquiries from this connection. Please try again later.",
        },
        { status: 429 }
      );
    }

    if (rateLimit === "unavailable") {
      return NextResponse.json(
        {
          error:
            "The enquiry service is temporarily unavailable. Please try again later.",
        },
        { status: 503 }
      );
    }

    // Sanitize inputs.
    const name = clean(body?.name, MAX.name);
    const email = clean(body?.email, MAX.email).toLowerCase();
    const company = clean(body?.company, MAX.company);
    const topic = clean(body?.topic, MAX.topic);
    const details = clean(body?.details, MAX.details);
    const timeline =
      clean(body?.timeline, MAX.timeline) || "No fixed timeline";

    // Validate required fields.
    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !allowedTopics.includes(topic) ||
      details.length < 15
    ) {
      return NextResponse.json(
        {
          error: "Please check the required fields and try again.",
        },
        { status: 400 }
      );
    }

    // Check Neon configuration.
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      console.error("DATABASE_URL is not configured.");

      return NextResponse.json(
        {
          error:
            "Enquiry storage is not configured yet. Please use the direct email option.",
        },
        { status: 503 }
      );
    }

    // Save enquiry to Neon first.
    const sql = neon(databaseUrl);

    const rows = await sql`
      INSERT INTO website_enquiries (
        name,
        email,
        company,
        topic,
        timeline,
        details,
        source
      )
      VALUES (
        ${name},
        ${email},
        ${company || null},
        ${topic},
        ${timeline},
        ${details},
        'website_contact_form'
      )
      RETURNING id
    `;

    const enquiryId = rows[0]?.id as string | undefined;

    if (!enquiryId) {
      throw new Error(
        "Database insert did not return an enquiry ID."
      );
    }

    console.log("Contact enquiry saved successfully:", enquiryId);

    // Send email notification after successful database storage.
    const notification = await notifyByEmail({
      name,
      email,
      company,
      topic,
      timeline,
      details,
    });

    // Update notification status without losing the saved enquiry.
    try {
      await sql`
        UPDATE website_enquiries
        SET email_notification_status = ${notification.reason}
        WHERE id = ${enquiryId}
      `;
    } catch (statusError) {
      console.error(
        "Could not update email notification status:",
        statusError
      );
    }

    // Return success because the enquiry is safely stored.
    return NextResponse.json({
      ok: true,
      enquiryId,
      emailNotificationSent: notification.sent,
    });
  } catch (error) {
    console.error(
      "Contact enquiry processing failed:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to save your enquiry right now. Please try again or use the direct email option.",
      },
      { status: 500 }
    );
  }
}
