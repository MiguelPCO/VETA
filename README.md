# VETA

**Mineral care for everyday rituals.**

VETA is a premium brand site for a fictional line of square, marble-inspired solid hand soaps. The site is an editorial, e-commerce-style catalog — product pages, gift sets, a scent guide, and brand storytelling — built as a front-end showcase with no real backend or checkout.

## Tech Stack

- [Next.js 16](https://nextjs.org/) — App Router
- [React 19](https://react.dev/) + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com/) — CSS-first config via `@theme`
- [Framer Motion](https://www.framer.com/motion/) — scroll reveals, hover states, cart drawer
- [Radix UI](https://www.radix-ui.com/) primitives (accordion, dialog, select, tabs, label)
- [Lucide React](https://lucide.dev/) icons
- Package manager: [pnpm](https://pnpm.io/)

## Features

- **Full catalog** — 10 products across distinct marble/scent pairings, with dedicated PDPs
- **Gift sets** — curated bundles with their own detail pages
- **Scent Guide, Ingredients, Our Story, Journal, Hospitality, Support** — full editorial page set
- **Client-side cart** — React Context + `useReducer`, persisted to `localStorage`, no backend or payment processing
- **Motion system** — reusable `FadeIn` / `ParallaxHero` wrappers for consistent, subtle scroll and hover animation
- **Static, typed data layer** — products, gift sets, scent families and ingredients defined in `lib/*.ts`, no CMS or API calls

## Project Structure

```
app/                  Routes (App Router) — home, shop, PDP, gift sets, journal, etc.
components/
  layout/             Header, Footer, AnnouncementBar, CartDrawer
  product/             ProductCard, ProductGallery, MarbleSwatch, ScentFamilyCard
  sections/            Homepage and landing sections (hero, marble inspiration, testimonials...)
  motion/              Reusable Framer Motion wrappers
  journal/             Editorial article components
lib/                  Static data (products, gift sets, scent families, ingredients) + cart context
types/                Shared TypeScript types
public/images/        Product, gift set, hero and lifestyle imagery
scripts/              Image generation tooling (see below)
```

## Getting Started

Requires Node.js 18+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
pnpm build   # production build
pnpm start   # run the production build
pnpm lint    # ESLint (next/core-web-vitals + next/typescript)
```

## Product Imagery

Product photography is procedurally generated marble texture art (`scripts/gen_images.py`, Python + Pillow) rather than real photos, since VETA has no physical product. Regenerate it with:

```bash
python scripts/gen_images.py
```

## Scope & Disclaimer

This is a design/front-end portfolio project. VETA is not a real, purchasable product — there is no payment integration, order fulfillment, or backend service. The cart is a local, client-only demo.

## License

Private project. All rights reserved.
