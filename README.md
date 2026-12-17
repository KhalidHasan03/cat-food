# Meadow & Paw — Premium Cat Food Store

A modern, responsive, production-ready **React** ecommerce storefront for selling cat food,
treats and essentials. Built to deploy on **Netlify**, with **Cash on Delivery (COD)** checkout,
a **Supabase** backend, and **email + WhatsApp** order notifications to the owner.

![Meadow & Paw](/public/favicon.svg)

## ✨ Features

**Storefront**
- Modern pet-themed UI (Tailwind CSS v4, Framer Motion), fully responsive
- Home page with hero, categories, best sellers, trust badges & testimonials
- Shop with category filter, search, sorting and loading skeletons
- Rich product detail pages with gallery and related products
- Slide-out cart + full cart page (persisted to `localStorage`)
- COD checkout (name, phone, address, city, notes) with validation
- Order confirmation with order number
- About, Contact, FAQ, Shipping & Returns, Privacy, custom 404
- SEO: per-page meta, canonical, robots.txt, sitemap.xml, JSON-LD

**Owner**
- Cash on Delivery — no payment gateway required
- Email (Resend) **and** WhatsApp (Twilio) alert on every new order
- Secure single-owner **admin dashboard**: metrics, order management with status updates,
  product & category CRUD, image uploads
- Graceful fallbacks: the storefront works even before Supabase is connected (demo catalog)

**Tech**
- React 19 · Vite · TypeScript (strict) · React Router 7
- Tailwind CSS v4 · Framer Motion · lucide-react
- Zustand (cart) · TanStack Query (server state) · React Hook Form + Zod
- Netlify Functions (serverless API) · Supabase (Postgres + Auth + Storage)
- Resend (email) · Twilio (WhatsApp)

## 🚀 Project structure

```
src/
  components/       UI primitives, layout, product, brand (Logo)
  pages/            Storefront pages + pages/admin/* dashboard
  hooks/            useCatalog, useAdmin (data access)
  store/            Zustand cart + UI stores
  lib/              supabase, constants, validation, format, seo, utils
  data/             Offline fallback catalog
netlify/functions/  orders.ts, contact.ts, _lib/notify.ts
supabase/           migrations/0001_init.sql, seed.sql
```

## 🧰 Local development

```bash
npm install
npm run dev            # http://localhost:5173
```

Without any environment variables the store runs with a built-in demo catalog
(categories, 14 products, placeholder images) so you can explore the whole UI.

Run the full stack locally (functions included):

```bash
npm install -g netlify-cli
netlify dev            # serves the SPA + /api/* functions
```

### Scripts
| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run typecheck` | TypeScript project check |
| `npm run lint` | Lint with oxlint |
| `npm run preview` | Preview the production build |
| `npm run netlify:dev` | Run Netlify CLI dev (SPA + functions) |

## 🔑 Environment variables

Copy `.env.example` to `.env` and fill in the values. Add the same keys as
**Netlify → Site configuration → Environment variables** for production.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | browser | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | browser | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Used only by functions to write orders |
| `RESEND_API_KEY` | secret | Email sending |
| `RESEND_FROM_EMAIL` | secret | Verified sender (optional) |
| `OWNER_EMAIL` | secret | Where order/contact emails are sent |
| `TWILIO_ACCOUNT_SID` | secret | Twilio account |
| `TWILIO_AUTH_TOKEN` | secret | Twilio auth token |
| `TWILIO_WHATSAPP_FROM` | secret | e.g. `whatsapp:+14155238886` |
| `OWNER_WHATSAPP` | secret | e.g. `whatsapp:+8801XXXXXXXXX` |
| `VITE_DELIVERY_FEE` | browser | Flat delivery fee (default `60`) |
| `VITE_FREE_DELIVERY_THRESHOLD` | browser | Free-delivery amount (default `1500`) |

> Never expose `SUPABASE_SERVICE_ROLE_KEY`, Resend or Twilio secrets to the browser —
> they are only read inside `netlify/functions`.

## 🗄️ Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor → New query**: paste and run `supabase/migrations/0001_init.sql`.
3. (Optional) run `supabase/seed.sql` to load the starter catalog.
4. **Authentication → Users → Add user**: create your single owner account
   (email + password). Then run this once to grant admin access:

   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'you@example.com';
   ```
5. **Authentication → Providers → Email**: disable public sign-ups so only you can log in.
6. Copy the **Project URL** and **anon key** into `VITE_SUPABASE_URL` /
   `VITE_SUPABASE_ANON_KEY`; copy the **service_role key** into
   `SUPABASE_SERVICE_ROLE_KEY` (Netlify env only).

The `product-images` storage bucket and its access policies are created by the migration.

## 📧 Notifications

**Email (Resend)** — create an API key at [resend.com](https://resend.com), verify your
domain, and set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `OWNER_EMAIL`.

**WhatsApp (Twilio)** — in the Twilio console activate the WhatsApp sender (sandbox or
approved sender) and set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`,
`TWILIO_WHATSAPP_FROM` and `OWNER_WHATSAPP`.

Notifications are best-effort: if WhatsApp or email fails, the order is still saved and
the customer still sees their confirmation.

## 🌐 Deploy to Netlify

1. Push this repo to GitHub.
2. Netlify → **Add new site → Import an existing project**.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
4. Add all environment variables from the table above.
5. Deploy. `netlify.toml` includes the SPA redirect, `/api/*` function routes,
   long-term asset caching and security headers (CSP, X-Frame-Options, etc.).

## 🧭 Admin dashboard

Visit `/admin` and sign in with the owner account you created. From there you can:
- See totals, pending orders, revenue and low-stock alerts
- Open an order, change its status (pending → confirmed → shipped → delivered / cancelled)
  and call or WhatsApp the customer
- Add, edit and delete products, upload images and toggle visibility

## 🎨 Logo & brand

The logo (paw print with a leaf pad and rolling meadow line) lives in
`src/components/brand/Logo.tsx`, with the icon exported as `public/favicon.svg`.
Brand colors, fonts and radii are defined as design tokens in `src/index.css`.

## 📄 License

Private project — all rights reserved.
