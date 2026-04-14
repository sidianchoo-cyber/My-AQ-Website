# AQ Technology Services — Website & Customer Portal

Marketing website + customer portal for **AQ Technology Services**, a
Malaysia-based electrical, solar and EV-charging company based in Port
Klang, Selangor.

## Stack

- **Next.js 16** (App Router) + **TypeScript** — marketing + portal in one app
- **Tailwind CSS** — styling
- **next-intl** — trilingual routing: English (`/en`), Bahasa Malaysia (`/ms`), Chinese (`/zh`)
- **Supabase** — Postgres database, auth, file storage, Row Level Security
- **Billplz** — FPX payments (sandbox + production)
- **Lucide icons** · **Inter** + **Noto Sans SC** fonts
- Deployable to **Vercel** (free tier) with GitHub auto-deploy

## Preview locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy env template and fill in values (see below for each service):

   ```bash
   cp .env.local.example .env.local
   ```

   The site will boot without Supabase/Billplz — marketing pages render,
   but the contact form and portal features will show a "not configured"
   notice until the env vars are set.

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open <http://localhost:3000>. You'll be redirected to `/en`.
   Try `/ms` and `/zh` for the other languages. The portal lives at
   `/en/portal/login`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server with Turbopack |
| `npm run build` | Production build |
| `npm start` | Start production server after `build` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | Next.js ESLint |

## First-time setup for the owner

### 1. Supabase

1. Create a free account at <https://supabase.com> and create a new
   project in the `ap-southeast-1` region (closest to Malaysia).
2. From *Project Settings → API* copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server-only — never commit)
3. Run the schema migration: open *SQL Editor*, paste the contents of
   [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql)
   and *Run*. This creates tables, RLS policies, a trigger to mirror new
   `auth.users` into `profiles`, and a private `job-photos` storage
   bucket.

### 2. Billplz

1. Sign up at <https://www.billplz-sandbox.com> for sandbox testing and
   <https://www.billplz.com> for production.
2. Create a *Collection* (e.g. "AQ Invoices").
3. From *Settings → Account Settings* and *Settings → Secret Key*,
   copy:
   - API Key → `BILLPLZ_API_KEY`
   - Collection ID → `BILLPLZ_COLLECTION_ID`
   - X-Signature Key → `BILLPLZ_X_SIGNATURE_KEY`
4. Set `BILLPLZ_SANDBOX=true` until you're ready for live payments, then
   set it to `false` and swap the keys for your production account.
5. In the Billplz dashboard, the callback URL must be reachable from
   the internet — use your Vercel deployment URL:
   `https://your-domain.com/api/billplz/webhook`.

### 3. Deploy to Vercel

1. Push this repo to GitHub.
2. On <https://vercel.com>, *Import Project* → select your repo.
3. In *Settings → Environment Variables*, paste every value from your
   `.env.local` (make sure `NEXT_PUBLIC_SITE_URL` is the production URL
   once assigned).
4. Deploy. Every `git push` to `main` auto-redeploys.

### 4. Custom domain (optional)

In Vercel *Settings → Domains* add e.g. `aqtechservices.com.my`. Update
`NEXT_PUBLIC_SITE_URL` after DNS propagates.

## Day-to-day operations (without a custom admin UI)

The portal's v1 uses **Supabase Studio** directly for staff workflows.
From Supabase dashboard → *Table Editor*:

- **`jobs`** — insert a row to create a job for a customer. Fields:
  `customer_id` (copy from `profiles`), `title`, `description`,
  `service_type` (electrical/solar/ev/networking/alarm/cctv/other),
  `status`, `scheduled_date`, `technician_name`.
- **`job_status_events`** — each time status changes, add a row with
  `job_id`, `status` and an optional `note`. The customer sees these in
  their timeline.
- **`job_photos`** — upload photos to the `job-photos` bucket first
  (Storage → `job-photos`), then insert a row with the storage path.
- **`invoices`** — create a row with `customer_id`, `amount_cents`
  (note: in **cents**; e.g. RM 120.50 = `12050`), `description`, status
  `sent`. The customer will see a *Pay Now* button.
- **`quotes`** — same idea, status progresses draft → sent → accepted.
- **`contact_enquiries`** — read-only log of website enquiries.

A dedicated admin dashboard can be added later (phase 2) once real
usage patterns are clear.

## Replacing placeholders

- **Logo / wordmark** — edit `components/marketing/Navbar.tsx` and
  `components/marketing/Footer.tsx`, swap the `<Zap>` icon + text for
  your logo SVG in `/public/`.
- **Brand colors** — edit `tailwind.config.ts` (`brand.primary`,
  `brand.secondary`, `brand.accent`).
- **Stock photos** — edit `app/[locale]/(marketing)/page.tsx` to point
  `FeatureSplit` images at your own URLs under `/public/img/…`.
- **Company copy** — translations live in `messages/en.json`,
  `messages/ms.json`, `messages/zh.json`. Edit all three when wording
  changes.
- **Favicon** — replace `public/favicon.svg`.

## File map

```
app/
  [locale]/
    (marketing)/           Public site: home with all sections
    (portal)/portal/       Auth-protected customer portal
  api/billplz/             Create-bill + webhook endpoints
  robots.ts sitemap.ts     SEO
components/
  marketing/               Hero, Services, Contact, etc.
  portal/                  AuthForm, StatusBadge, PayButton, etc.
i18n/                      next-intl routing + request config
lib/
  supabase/                Browser + server + service-role clients
  billplz.ts               Billplz API + HMAC signature verify
  db-types.ts              Shared row types
messages/                  en.json · ms.json · zh.json
supabase/migrations/       SQL schema + RLS policies
```

## Company info (already baked into content)

- **SSM**: SA0224833-W
- **TIN**: IG10589752030
- **Location**: Port Klang, Selangor, Malaysia
- **Email**: cannes@outlook.my
- **Phone / WhatsApp**: 016-323 8678
- **Business activity**: Electrical Works, Networking, Alarm, CCTV

## License

Proprietary. All rights reserved.
