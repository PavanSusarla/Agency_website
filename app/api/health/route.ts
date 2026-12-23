import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "PaniniLogic website",
    enquiryStorageConfigured: Boolean(process.env.DATABASE_URL),
    emailNotificationConfigured: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL),
    bookingConfigured: Boolean(process.env.NEXT_PUBLIC_BOOKING_URL),
    timestamp: new Date().toISOString(),
  }, { headers: { "Cache-Control": "no-store" } });
}
