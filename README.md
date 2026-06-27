# Saanjh — Luxury Ethnic-Wear Storefront

A full-stack e-commerce web app built for the Masters' Union TBM project (Option A).
Customers can browse a catalogue, sign up / log in, add items to a cart, place an
order, and view their order history.

**Live site:** _add your Vercel URL here after deploying_

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) — frontend **and** backend in one repo |
| Backend logic | Next.js Server Actions + Route Handlers |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth (email + password) via `@supabase/ssr` |
| Styling | Tailwind CSS |
| Hosting | Vercel |

The "backend" requirement is met by server actions in `app/**/actions.ts`
(add to cart, update quantity, place order, auth) and the middleware that keeps
the Supabase session fresh. Data is secured at the database level with Row Level
Security so each user can only ever read or change their own cart and orders.

## Features

- Product catalogue with category filtering
- Product detail pages
- Email / password sign-up and sign-in (Supabase Auth)
- Persistent shopping cart (stored per user in the database)
- Checkout with a shipping form that creates an order
- Order history with a price snapshot of each purchase
- Resilient images — any photo that fails to load falls back to a branded tile
- Responsive, accessible, keyboard-navigable UI

## Project structure

```
app/
  page.tsx               Catalogue (home)
  products/[id]/page.tsx Product detail
  cart/                  Cart page + cart server actions
  checkout/              Checkout page + place-order action
  orders/page.tsx        Order history
  login/ signup/         Auth pages
  auth/actions.ts        login / signup / logout actions
  components/            Navbar, ProductCard, buttons, image fallback
utils/supabase/          Browser, server, and middleware Supabase clients
lib/                     Types and INR/date formatters
supabase/schema.sql      Tables, RLS policies, and seed catalogue
middleware.ts            Refreshes the auth session on every request
```

## Run locally

1. `npm install`
2. Copy `.env.local.example` to `.env.local` and fill in your Supabase URL and
   anon key (see `DEPLOYMENT.md` for where to find them).
3. In Supabase Studio → SQL Editor, run the whole of `supabase/schema.sql`.
4. `npm run dev` and open http://localhost:3000

## Deploying

See **`DEPLOYMENT.md`** for the full step-by-step (GitHub → Supabase → Vercel).
