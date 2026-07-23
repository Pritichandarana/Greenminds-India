# Green Minds India

Public marketing website + secure admin panel for Green Minds India (ESG & sustainability consultants).

- **Framework:** Next.js (App Router) + React 19 + TypeScript
- **Database:** Prisma ORM with SQLite locally (`file:./dev.db`). PostgreSQL supported in production — see [Switching to PostgreSQL](#switching-to-postgresql).
- **Auth:** Custom session auth (bcrypt password hashing, HttpOnly cookies, DB-backed sessions, login cooldown + lockout)
- **Admin editor:** TipTap rich text, Zod validation, sanitized HTML output

## Setup

```bash
npm install
cp .env.example .env       # then fill in the values (see below)
npx prisma migrate dev     # creates/updates the local database
npm run seed:admin         # creates the initial Super Admin (idempotent)
npm run seed:content       # optional: seeds blog posts, certificates, services, settings
npm run dev
```

### Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Prisma connection string. Local default: `file:./dev.db` |
| `AUTH_SECRET` | Long random secret used for session token hashing. Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_NAME` | Name for the initial Super Admin |
| `ADMIN_EMAIL` | Login email for the initial Super Admin |
| `ADMIN_PASSWORD` | Initial password (min 10 chars). Change it after first login from **/admin/profile** |

Never commit `.env`. Credentials are never hardcoded anywhere in the repo.

## Admin panel

- Login: **http://localhost:3000/admin/login**
- Every `/admin/*` route (except login) requires an authenticated session — enforced in the server layout and re-checked inside every server action / export route, not just in the edge proxy (`src/proxy.ts`).
- Modules: Dashboard, Blogs (full CRUD + schedule/archive/preview/duplicate), Categories & Tags, Media Library, Enquiries (notes, statuses, CSV export), Subscribers (CSV export), Certificates (ordering + activation), Services, Page Content blocks, Site Settings, Audit Logs, Profile (password change).

### Seeding

- `npm run seed:admin` — creates the Super Admin from env vars. Safe to run repeatedly: it never duplicates or overwrites an existing user.
- `npm run seed:content` — migrates the previous static blog articles, certificates, services and default site settings into the database. Also idempotent (upserts by slug/key).

### Database commands

```bash
npx prisma migrate dev      # development: create + apply migrations
npm run db:deploy           # production: apply committed migrations (prisma migrate deploy)
npx prisma studio           # inspect data
```

Never run `prisma migrate reset` against a production database.

## Public site ↔ database

- `/blog` and `/blog/[slug]` read from the database. Only `PUBLISHED` posts (publish date in the past) or `SCHEDULED` posts whose time has passed are visible; pages revalidate after admin changes.
- `/certifications` shows active `Certificate` records in display order.
- The contact form stores submissions as `Enquiry` records; newsletter forms store `Subscriber` records.
- Homepage hero/trust-stat content blocks are editable under **Admin → Page Content** (stored in `SiteSetting`), while the homepage visual design remains hardcoded.

## Media uploads

Images upload to `public/uploads/` (gitignored) with type + magic-byte + size validation (max 5 MB; JPEG/PNG/WebP/GIF). Files referenced by published content cannot be deleted. For cloud hosting (Vercel etc.) with an ephemeral filesystem, swap the storage layer in `src/lib/actions/media.ts` for S3/Cloudinary/Supabase — the rest of the admin is storage-agnostic (it stores URLs).

## Switching to PostgreSQL

1. Set `DATABASE_URL` to your PostgreSQL connection string.
2. In `prisma/schema.prisma`, change the datasource `provider` to `"postgresql"`.
3. Delete the SQLite migration folder history (`prisma/migrations`) **only if the project has never shipped**, then run `npx prisma migrate dev --name init` to generate a fresh PostgreSQL migration. Re-run the seeds.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run seed:admin` | Seed the Super Admin |
| `npm run seed:content` | Seed website content |
| `npm run db:migrate` / `npm run db:deploy` | Prisma migrations (dev / prod) |
