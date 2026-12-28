# Omega 3 Cabo — Digital Menu & Administration Platform

Premium multilingual (FR / ES / EN / AR) digital restaurant menu for **Omega 3 Cabo**
(Cabo Negro, Morocco) with a complete Supabase-powered administration dashboard.
Built for customer tablets (no QR code — the menu is pre-loaded on restaurant tablets),
also fully responsive on phones and desktop.

- **Frontend/backend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Database / Auth / Storage / Realtime:** Supabase (PostgreSQL)
- **Hosting:** Vercel (GitHub-connected)
- **Brand:** deep forest green `#34483D`, black `#171717`, warm ivory `#F8F7F2`, sage `#89998A`
- **Logo:** the restaurant's original logo (fishbone + handwritten script), extracted
  from the restaurant's own photograph into transparent PNGs under `public/images/brand/`

## Features

### Customer menu (`/`, `/menu`)
- Full-screen luxury welcome screen with the original logo, language selector and
  the *"Découvrir notre carte"* call-to-action
- 9 categories, 85 products (original Spanish source names preserved), live search
- Product cards with photo, name, verified ingredients (when available), price in
  Moroccan dirhams (DH, or DH/kg for fish sold by weight)
- Prices flagged `price_verified = false` are shown with an amber *"Prix à confirmer"*
  note; a product without a price (Róbalo) shows no price until confirmed
- Product detail view (large photo, description, ingredients, price); no ordering/payments
- Instant language switching FR · ES · EN · AR with full RTL layout for Arabic
- Discreet *"Photo illustrative"* badge on AI-generated photos
- **Live updates:** Supabase Realtime + periodic refresh — admin edits appear on
  tablets without redeploying

### Admin dashboard (`/admin`)
- Secure login with Supabase Auth (email + password); only accounts with an
  `admin_profiles` row can manage content (enforced by Row Level Security)
- Dashboard statistics: categories, products, available/hidden, missing photos,
  missing translations, unverified prices — with quick links to fix them
- Category management: create/edit/delete, show/hide, reorder, image, translations
- Product management: create/edit/delete, price + unit, price verification flag,
  per-language name/ingredients/description, availability toggle, reordering,
  photo upload/replacement (stored in Supabase Storage, referenced from the DB)
- Restaurant settings: name, tagline, welcome messages and descriptions per language,
  contact info, default customer language, logo override
- Full admin UI in FR / ES / EN / AR (FR default), independent from the customer
  language; the admin's preference is saved to their profile

## Project structure

```
src/
  app/            Next.js routes (/, /menu, /admin/*)
  components/     customer + admin UI components
  data/           menu-seed.ts — source of truth for the restaurant menu dataset
  lib/            Supabase clients, i18n dictionaries, types, helpers
public/images/    brand assets + bundled product photos (see "Images" below)
scripts/          seed generation, image upload, admin creation
supabase/
  migrations/     0001_init.sql — schema, RLS, realtime, storage bucket
  seed.sql        complete menu seed (9 categories, 85 products, 340 translations)
```

## Local setup

Requirements: Node.js ≥ 18.

```bash
npm install
cp .env.example .env.local   # fill in the two NEXT_PUBLIC_ values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Where | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | client + server | e.g. `https://<ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client + server | the **publishable** key (`sb_publishable_…`) only |
| `SUPABASE_SECRET_KEY` | scripts only, never the browser | secret/service-role key for maintenance scripts |

Never expose a secret/service-role key through a `NEXT_PUBLIC_` variable.

### Database setup (fresh Supabase project)

1. Create a Supabase project.
2. Run `supabase/migrations/0001_init.sql` in the SQL editor (creates tables,
   indexes, RLS policies, realtime publication and the public `menu-images` bucket).
3. Run `supabase/seed.sql` (idempotent — safe to re-run; preserves admin edits to
   restaurant settings).
4. Create the administrator account (see next section).

### Administrator account

A first administrator was created for this project (temporary password shared
privately — **change it after the first login**, either in the dashboard via
Supabase Auth password reset, or with the script below).

To create/reset an admin locally (requires network access to Supabase):

```bash
ADMIN_EMAIL=admin@omega3cabo.ma ADMIN_PASSWORD='your-strong-password' \
SUPABASE_SECRET_KEY=sb_secret_... npm run create:admin
```

This creates the Auth user and its `admin_profiles` row. Only users with such a
profile can write data (RLS `is_admin()` check); public signup should stay disabled
in Supabase Auth settings so only admins can log in.

### Images

Product photos are AI-generated illustrations in a consistent Mediterranean style —
the restaurant had not yet provided real dish photography. They are marked
`image_source = 'ai_generated'` in the database and show a discreet
*"Photo illustrative"* badge to customers. The admin can replace any of them with a
real photo from the product edit page; the new image applies immediately.

Bundled copies live in `public/images/products/`. To serve them from Supabase
Storage instead, run once (from a machine that can reach Supabase):

```bash
SUPABASE_SECRET_KEY=sb_secret_... npm run upload:images
```

This uploads the product photos to `seed/products/…` and the brand assets to
`brand/…` in the `menu-images` bucket. The app tries Storage first and falls back
to the bundled copies automatically.

To regenerate/optimize bundled photos after adding new ones:

```bash
python3 scripts/optimize-images.py   # downscales to 1000px, JPEG q80
```

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Create a Vercel project from the repo (framework preset: **Next.js**).
3. Add the two `NEXT_PUBLIC_…` environment variables (Production + Preview).
4. Deploy. The production build is a standard `next build`.
5. In Supabase → Authentication → URL Configuration, set the Site URL to the
   production URL and add it (plus `http://localhost:3000`) to the redirect
   allow-list. Keep **"Allow new users to sign up"** disabled.

> **Deployment Protection note:** if your Vercel team enables SSO protection for
> `*.vercel.app` domains, customers will be asked to log in to Vercel before seeing
> the menu. Disable Deployment Protection for the production domain
> (Project → Settings → Deployment Protection) or attach a custom domain.

## Prices needing verification

The handwritten menu had a few uncertain prices; they are seeded with
`price_verified = false` and flagged on the admin dashboard (12 items, incl. the
Róbalo whose price is not set yet). Confirm them in the admin product pages —
verified prices lose the *"Prix à confirmer"* note automatically.

## Development

```bash
npm run dev        # local development
npm run build      # production build
npm run seed:sql   # regenerate supabase/seed.sql from src/data/menu-seed.ts
```

## Security notes

- Row Level Security is enabled on every table: the public can only **read** the
  menu; writes require an authenticated user with an `admin_profiles` row.
- Storage writes to the `menu-images` bucket follow the same admin check.
- Image uploads are validated client-side (JPEG/PNG/WebP, ≤ 8 MB) and stored under
  generated UUID paths.
- No passwords or secret keys are stored in the repository (`.env.local` is git-ignored).
