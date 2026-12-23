# PaniniLogic — agency website

A Next.js 15 / React 19 / TypeScript website for PaniniLogic. The CA Intelligence OS is presented as a flagship project and case study; it is **not** the website being deployed from this repository.

## What's included

- Responsive agency website: home, about, services, how we work, case studies, contact, booking, privacy, and terms.
- `/flagship`: CA Intelligence OS product showcase, with architecture, current development status, product principles, roadmap workflow, and screenshot placeholders.
- `/api/contact`: server-side validation, honeypot, rate limiting, Neon PostgreSQL persistence, and optional Resend email notification.
- `/api/health`: non-secret configuration status.
- SEO metadata, sitemap, robots, security headers, and GitHub Actions CI.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Neon serverless PostgreSQL (`@neondatabase/serverless`)
- Resend for enquiry email notifications (optional but recommended)
- Cal.com / Calendly external booking page (optional)
- Vercel deployment recommended for the quickest Next.js launch

## 1. Run locally

Requirements: Node.js 20.9+ (Node.js 22 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## 2. Create the Neon database

1. Create a Neon account and a new PostgreSQL project.
2. Create or select the production branch and database.
3. In Neon Console, choose **Connect** and copy the pooled connection string for the application runtime.
4. Add it to `.env.local` as `DATABASE_URL=...`. Do not prefix it with `NEXT_PUBLIC_`, commit it, or put it in client-side code.
5. Open the Neon **SQL Editor** for the same database and run `db/migrations/001_create_website_enquiries.sql` once.
6. Verify the table exists:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public' AND table_name = 'website_enquiries';
```

The form inserts a row into `website_enquiries`. The table stores the visitor's name, email, optional company, selected topic, timeline, enquiry text, source, email notification status, and timestamp. It does not store uploaded files or screenshots.

To inspect recent enquiries in Neon SQL Editor:

```sql
SELECT id, name, email, company, topic, timeline,
       email_notification_status, created_at, details
FROM website_enquiries
ORDER BY created_at DESC
LIMIT 100;
```

Treat this table as confidential lead data. Do not expose `DATABASE_URL` to the browser or build a public endpoint that lists enquiries. Restrict Neon console access to trusted operators, use a dedicated least-privilege database role for production if you later separate migration and runtime roles, and decide a retention/deletion policy before collecting real client data.

Neon Free allowances can change. Check the current plan and usage dashboard before launch; do not assume storage or compute is unlimited. The website stores only small form records in Postgres, not documents or images.

## 3. Configure email notifications (recommended)

1. Create a Resend account and API key at https://resend.com/api-keys.
2. Verify a domain you control in Resend.
3. Set these server-side variables in `.env.local` and later in the hosting dashboard:
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL` (must use the verified sender domain)
   - `CONTACT_TO_EMAIL` (the inbox that receives new lead notifications)
4. Set the public display values `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_CONTACT_PHONE` to the contact details you want shown on the website.

**Important:** Neon persistence is the system of record. If Resend is not configured or has a temporary failure, the enquiry can still be saved and the API reports `emailNotificationSent: false`. Check Neon for the lead. Configure Resend so you also receive timely email alerts.

## 4. Configure discovery booking (optional)

Set `NEXT_PUBLIC_BOOKING_URL` to your public Cal.com / Calendly booking URL. Until this is configured, `/book` displays a setup message. Configure your availability, timezone, meeting duration, buffers, and notifications with the scheduling provider.

## 5. Configure environment variables

Copy `.env.example` to `.env.local` and fill in the values. Minimum for database-backed enquiry capture:

```env
DATABASE_URL=your_neon_pooled_postgres_connection_string
NEXT_PUBLIC_SITE_URL=https://your-deployment-domain
NEXT_PUBLIC_CONTACT_EMAIL=your-contact-email
NEXT_PUBLIC_CONTACT_PHONE=your-contact-phone
```

For email notifications, also configure the three Resend variables. For booking, configure `NEXT_PUBLIC_BOOKING_URL`. Keep all secrets server-side.

## 6. Add CA Intelligence OS screenshots

The flagship page has four replaceable screenshot slots. Add sanitized images to `public/images/ca-intelligence-os/` with these exact names:

- `01-dashboard.png`
- `02-engagements.png`
- `03-documents.png`
- `04-review.png`

The page currently renders designed placeholders so the site layout works before screenshots are ready. Follow `public/images/ca-intelligence-os/README.md` to replace the placeholders with the real images in `app/flagship/page.tsx`. Blur/remove client names, PAN/GSTIN, account numbers, email addresses, confidential documents, and other private data before publishing. Use synthetic demo records wherever possible.

## 7. Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel; select Next.js.
3. Add the environment variables from `.env.example` in Vercel Project Settings → Environment Variables. Add them to Production and Preview as appropriate.
4. Deploy a preview first.
5. Test `/`, `/flagship`, `/contact`, `/book`, `/privacy`, `/terms`, `/api/health` and the contact form.
6. Add a custom domain later if needed; the Vercel preview/production hostname is enough for initial testing.
7. After DNS/domain verification, set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS URL and redeploy.

## 8. Verify before launch

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Then test the live site:

- Submit a valid enquiry and confirm a new row appears in Neon.
- Confirm Resend sends an email notification and Reply-To is the visitor's address.
- Test invalid email, missing fields, honeypot, and repeated submissions.
- Temporarily remove Resend variables in a Preview environment and verify that a valid enquiry is still stored in Neon with `email_notification_status = 'not_configured'`.
- Check the mobile menu, all navigation links, booking handoff, legal pages, and screenshot layout.
- Check `/api/health`; it exposes only boolean configuration flags, never secrets.

## Security and operational notes

- Contact input is validated and length-limited on the server.
- A honeypot and best-effort rate limit are included. The in-memory limiter is not shared across serverless instances. Configure Upstash REST rate limiting before significant public traffic and consider adding Cloudflare Turnstile with server-side token verification.
- The contact API stores the visitor's provided business contact details and project description. The form warns visitors not to submit passwords, financial credentials, or confidential customer records.
- Review the privacy and terms drafts against the real legal entity, data retention period, vendors, and jurisdictions before production.
- Set up a regular database export/backup process and periodically test restore. Neon Free backup/restore capabilities and retention limits may differ by plan.
- The CA Intelligence OS page intentionally labels the project as active development and does not claim production certification or customer deployments.

## Project boundaries

This repository is the **PaniniLogic agency website**. The CA Intelligence OS is showcased here as PaniniLogic's flagship project. Do not deploy or modify the separate CA Intelligence OS repository as part of this website deployment.
