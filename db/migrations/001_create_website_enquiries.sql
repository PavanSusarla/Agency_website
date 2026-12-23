-- PaniniLogic website lead capture. Run once against the Neon production database.
-- Keep DATABASE_URL server-only; never expose it with NEXT_PUBLIC_.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS website_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  company VARCHAR(200),
  topic VARCHAR(120) NOT NULL,
  timeline VARCHAR(80) NOT NULL DEFAULT 'No fixed timeline',
  details TEXT NOT NULL,
  source VARCHAR(80) NOT NULL DEFAULT 'website_contact_form',
  email_notification_status VARCHAR(32) NOT NULL DEFAULT 'pending'
    CHECK (email_notification_status IN ('pending', 'sent', 'not_configured', 'provider_error')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS website_enquiries_created_at_idx ON website_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS website_enquiries_email_idx ON website_enquiries (email);

COMMENT ON TABLE website_enquiries IS 'Website enquiries submitted to PaniniLogic. Access only from trusted server-side admin tooling.';
COMMENT ON COLUMN website_enquiries.details IS 'Client-provided project context. Do not request passwords, financial credentials, or sensitive customer records.';
