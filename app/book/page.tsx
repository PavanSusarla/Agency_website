import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, Video } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Discovery Call | PaniniLogic",
  description:
    "Schedule an introductory conversation with PaniniLogic about your workflow, challenges, and possible next steps.",
};

const bookingUrl =
  "https://calendly.com/divinedharma955/paninilogic-discovery-call";

export default function BookPage() {
  return (
    <main className="inner-page">
      <header className="inner-header wrap">
        <Link className="brand" href="/">
          Panini<span>Logic</span>
        </Link>

        <nav>
          <Link href="/services">Services</Link>
          <Link href="/how-we-work">How we work</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link className="btn btn-outline" href="/">
          Home
        </Link>
      </header>

      <section className="inner-hero wrap booking-hero">
        <div className="eyebrow">
          <i /> DISCOVERY SESSION
        </div>

        <h1>
          Let&apos;s understand
          <br />
          <em>the work first.</em>
        </h1>

        <p className="inner-lead">
          A short introductory conversation to understand your current
          workflow, the friction points, the systems involved, and whether a
          focused pilot makes sense.
        </p>

        <div className="booking-details">
          <span>
            <CalendarClock /> 20–30 minutes
          </span>
          <span>
            <Video /> Online meeting
          </span>
        </div>
      </section>

      <section
        className="wrap"
        aria-label="Schedule your discovery call"
        style={{ paddingBottom: "5rem" }}
      >
        <div
          style={{
            width: "100%",
            minHeight: "850px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "16px",
            background: "#fff",
          }}
        >
          <iframe
            src={`${bookingUrl}?embed_type=Inline&hide_gdpr_banner=1`}
            title="Schedule a discovery call with PaniniLogic"
            width="100%"
            height="850"
            frameBorder="0"
            loading="lazy"
            style={{
              display: "block",
              width: "100%",
              minHeight: "850px",
              border: 0,
            }}
          />
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "1.5rem",
            fontSize: "0.9rem",
          }}
        >
          Having trouble viewing the calendar?{" "}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            Open the booking page directly <ArrowUpRight size={14} />
          </a>
        </p>
      </section>

      <footer className="wrap inner-footer">
        <Link href="/">PaniniLogic</Link>
        <span>© {new Date().getFullYear()} PaniniLogic</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </main>
  );
}
