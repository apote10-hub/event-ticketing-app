# Event Ticketing

A mobile-first event ticketing app built with Next.js, TypeScript, PostgreSQL, and Prisma.
It is being developed in small phases, with payment and ticket security as core requirements.

## Current progress

- [x] Phase 1: Project setup, environment variables, Prisma schema, and database client
- [x] Phase 2: Authentication and role-based access
- [ ] Phase 3: Event management and browsing
- [ ] Phase 4: Ticket types, reservations, and overselling prevention
- [ ] Phase 5: Stripe checkout and verified payment webhooks
- [ ] Phase 6: QR tickets and attendee ticket pages
- [ ] Phase 7: Staff check-in
- [ ] Phase 8: Organizer dashboard
- [ ] Phase 9: Admin panel
- [ ] Phase 10: Tests, security review, seed data, documentation, and deployment

## Requirements

- Node.js 20.19 or newer
- npm
- A PostgreSQL database (local or hosted, such as Neon or Supabase)

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and update both database URLs. Prisma uses `.env` for
   commands such as generating the client and applying migrations.

   PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   macOS/Linux:

   ```bash
   cp .env.example .env
   ```

   `DATABASE_URL` is used by the app. `DIRECT_URL` is used by Prisma for migrations.
   For a local database, they can be the same URL. With a hosted database, use the
   provider's pooled URL for `DATABASE_URL` and its direct connection URL for `DIRECT_URL`.
   The PostgreSQL adapter uses the `pg` driver.

3. Generate the Prisma client:

   ```bash
   npm run db:generate
   ```

4. Create the first database migration and apply it:

   ```bash
   npm run db:migrate -- --name init
   ```

   This requires a running PostgreSQL database. The migration creates tables from
   `prisma/schema.prisma` and is saved in `prisma/migrations`.

5. Start the app:

   ```bash
   npm run dev
   ```

   Open <http://localhost:3000>.

   Set `AUTH_SECRET` in `.env` before using sign-in. Generate one with
   `npx auth secret`.

## Authentication

- Create an attendee account at `/register`, then sign in at `/login`.
- Passwords are stored as bcrypt hashes. New accounts always receive the
  `ATTENDEE` role; privileged roles must be assigned by trusted server-side code.
- Auth.js issues JWT sessions. Protected server code should use `requireUser()`
  or `requireRole(...)` from `lib/auth/authorization.ts`; API handlers can use
  `authorizeApiRequest(...)`.
- Login failures are rate limited in PostgreSQL. Apply the new migration with
  `npm run db:migrate -- --name add_login_rate_limit`.

## Useful commands

```bash
npm run db:validate # Check the Prisma schema
npm run db:generate # Generate the typed Prisma client
npm run db:migrate  # Create/apply a development migration
npm run lint        # Run ESLint
npm run build       # Build the Next.js app
```

## Database design notes

- Ticket prices and order totals are integers in the currency's smallest unit (for example,
  cents for USD). This avoids rounding errors from floating-point prices.
- `TicketType` tracks total, sold, and temporarily reserved quantities. Phase 4 will update
  stock atomically inside database transactions so simultaneous checkouts cannot oversell.
- Reservations have an expiry timestamp so unpaid holds can be released.
- Tickets have unique random QR tokens and a check-in status. Tickets will only be created
  by a verified payment webhook in Phase 5.
- `StripeWebhookEvent` stores Stripe event IDs so payment webhooks can be handled safely
  more than once.
- Auth.js account/session tables are included for the authentication phase. Passwords will
  be stored as hashes, never as plain text.

## Security

Never commit `.env` or real credentials. `.env.example` contains placeholders only.
Protected server routes will check the signed-in user's role; hiding a page or button in the
browser is not an access-control check.
