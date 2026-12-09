<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->


# AGENTS.md

## Project
This is an Event Ticketing web app. Organizers create events and sell tickets. Attendees buy tickets and get a unique QR code. Staff scan the QR at the door. Built as a CV portfolio project, so keep the code clean and explainable.

## Stack
- Next.js (App Router) + TypeScript
- PostgreSQL + Prisma
- Auth.js for login
- Tailwind CSS
- Stripe (test mode) for payments
- qrcode (generate) + html5-qrcode (scan)
- Zod for validation
- Deploy: Vercel + Neon

## Roles
Attendee, Organizer, Staff, Admin.
- Organizers manage only their own events.
- Staff scan only for events they are assigned to.
- Admin can see and remove everything.

## Rules that must never break
1. No overselling. Use a DB transaction or an atomic update when reducing stock.
2. Hold tickets for 10 minutes during checkout, then release them.
3. Create tickets only after a verified Stripe webhook. The webhook must be idempotent (same event twice = no duplicate tickets).
4. QR code holds a hard-to-guess token. A ticket can be scanned only once.
5. Check roles on the server for every protected page and API route.
6. Validate all input with Zod on the server.
7. Hash passwords, rate limit login and checkout, keep secrets in .env, never commit .env.
8. Prices are stored as integers (smallest currency unit).

## Database tables
User, Event, TicketType, Order, OrderItem, Ticket, Reservation, EventStaff, plus a table for processed webhook events.

## Main pages
/events, /events/[id], /checkout/[orderId], /my-tickets, /organizer/dashboard, /staff/scan, /admin

## How to work
- Do ONE phase at a time. Wait for me to say "next".
- Keep replies short. Simple words. No long intros.
- Only show files that changed. Never repeat old code.
- Give complete working code, no "..." placeholders.
- End each phase with: how to test it, a short checklist, and 3 sentences I can say in an interview.
- If my plan has a bad idea, say so briefly.
- Design is mobile-first. Every page needs loading, empty, and error states.

## Phases
1. Setup + Prisma schema
2. Auth + roles
3. Events (create, edit, list, detail, search, filters)
4. Ticket types + reservations + no-overselling
5. Stripe checkout + webhook + confirmation email
6. QR codes + My Tickets page
7. Staff scanner
8. Organizer dashboard (sales, revenue, attendees, CSV export)
9. Admin panel
10. Tests, README, seed data, deploy

## Progress
- [x] Phase 1: setup and Prisma schema (waiting on database connection and migration)
- [ ] Phase 2 and onward 