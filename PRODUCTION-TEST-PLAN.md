# PaniniLogic production launch checklist

## Before deploying

- [ ] Create Neon project and production database.
- [ ] Run `db/migrations/001_create_website_enquiries.sql` in the correct Neon database.
- [ ] Add the pooled Neon connection string as `DATABASE_URL` in the hosting provider (server-side only).
- [ ] Configure Resend API key, verified sender, and destination inbox.
- [ ] Replace public contact email/phone with approved business contact details.
- [ ] Set the booking URL or intentionally leave the setup state visible.
- [ ] Review privacy and terms for the real legal entity, applicable jurisdictions, retention, and service providers.
- [ ] Add only sanitized CA Intelligence OS screenshots using the documented filenames.
- [ ] Confirm no secrets, private customer data, or credentials are committed.

## Automated checks

```bash
npm ci
npm run lint
npx tsc --noEmit
npm run build
```

GitHub Actions runs lint, TypeScript, and build checks on pull requests and pushes to main/master.

## Live smoke tests

- [ ] `/` loads and all navigation anchors/routes work.
- [ ] `/flagship` presents CA Intelligence OS and clearly states active-development status.
- [ ] `/case-studies` links to the flagship page and labels illustrative concepts honestly.
- [ ] `/about`, `/services`, `/how-we-work`, `/contact`, `/book`, `/privacy`, and `/terms` load.
- [ ] `/api/health` returns `enquiryStorageConfigured: true` and the expected email/booking flags.
- [ ] Submit a valid contact form. Confirm exactly one row is inserted into Neon.
- [ ] Confirm email notification reaches the configured inbox and Reply-To uses the visitor's email.
- [ ] Confirm missing/invalid fields are rejected and the honeypot does not create a row.
- [ ] Confirm an email-provider failure does not lose the already-persisted enquiry.
- [ ] Test desktop and mobile layouts, menu, focus states, keyboard navigation, and reduced-motion preferences.
- [ ] Check the final canonical domain, HTTPS, sitemap, robots, and browser console.

## Go-live caution

The website is launch-ready as a codebase once the environment, database migration, and external accounts are configured and the checks above pass. A successful local build alone does not prove the live email, database, booking, DNS, or production deployment works; verify each in the deployed environment.
