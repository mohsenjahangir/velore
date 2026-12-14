# VELORE — Premium E-commerce Portfolio

A responsive, luxury-inspired storefront built with Next.js App Router, React, strict TypeScript and a client-side mock commerce architecture. This is a portfolio demonstration, not a production commerce platform.

**Live demo:** https://velore-ten.vercel.app/  
**Source code:** https://github.com/mohsenjahangir/velore

## Highlights

- Editorial homepage, category navigation and product catalogue.
- Product search, category/price/availability filters and sorting.
- Editorial loading skeletons while the product collection is being fetched.
- Product detail pages with image galleries, size/color selection, stock state, quantity control and related products.
- Product-card quick view with variant selection and direct add-to-bag, without leaving the collection.\n- Product size guide, low-stock messaging and estimated delivery window.\n- Recently viewed products on the home page.\n- Free-shipping progress meter in the shopping bag.\n- Save cart items for later, export the bag and clear it in one action.\n- Export and clear your wishlist.
- Persistent Zustand cart and wishlist, including variant-aware cart lines.
- Validated demo checkout with React Hook Form and Zod, order confirmation and Supabase-backed authentication (optional).
- Account overview, mock order history and admin analytics dashboard with Recharts.
- TanStack Query data-access layer, responsive layouts, semantic controls and store tests.

## Interactive experience

- The home-page collection orbit presents real catalogue products in a responsive CSS 3D carousel.
- Category controls filter the existing product data; previous/next controls update the selected product and its details.
- The scene uses CSS perspective and transforms rather than a heavyweight WebGL dependency.

## Tech stack

Next.js 15 App Router · React 19 · TypeScript (strict) · Tailwind CSS · Zustand · TanStack Query · React Hook Form · Zod · Supabase Auth (optional) · Recharts · Lucide React · Vitest · Testing Library · Playwright · ESLint · Prettier

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

All variables are optional; the storefront, cart and demo checkout work without them.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. Enables sign-in, registration and the account page. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key (safe to expose in the browser). |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, the sitemap and structured data. Defaults to the production demo URL. |

Without the Supabase variables the sign-in and register forms are disabled and show a configuration notice.

## Development commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Strict TypeScript check |
| `npm test` | Vitest unit tests |
| `npm run e2e` | Playwright end-to-end tests (desktop and 390px mobile). Builds and serves the app itself. |
| `npm run format` | Prettier |
| `npm run build` / `npm start` | Production build and server |

First-time e2e setup: `npx playwright install chromium`. To use an already-installed Chrome instead, run `PW_CHANNEL=chrome npm run e2e`.

## Testing

- **Unit tests (Vitest):** pricing and shipping rules, promotion codes, catalogue filtering and sorting, related-product selection, order-summary validation, recently-viewed history, and the Zustand cart/wishlist store.
- **End-to-end tests (Playwright):** home page without console errors, URL-synced shop filters surviving a reload, search empty state, quick-view keyboard behaviour, the full product → bag → validated checkout → confirmation journey, and the 404 page — each run on desktop and on a 390px mobile viewport.

## Architecture

```text
src/
  app/                 App Router pages, metadata, sitemap and robots
    products/[slug]/    Statically generated product pages with metadata and JSON-LD
    shop/               Catalogue; filters mirrored to the URL
    cart/ checkout/     Bag and validated demo checkout
    login/ register/ account/   Supabase auth (optional)
    admin/              Mock analytics dashboard
  components/           Header, footer, cards, gallery, purchase panel, dialogs
  hooks/                useLocalStorage (hydration-safe), useModalBehavior, useDeliveryWindow
  lib/                  pricing, catalog filtering, order summary, recently viewed, mock API
  store/                Persisted Zustand store and tests
  data/ types/          Typed fixtures and shared domain types
e2e/                    Playwright specs
```

- **Pricing lives in one place.** `lib/pricing.ts` computes subtotal, promotions, shipping and express fees for the bag, checkout and confirmation, so the totals cannot drift apart.
- **Catalogue logic is pure.** `lib/catalog.ts` holds filtering, sorting and related-product selection and is unit tested independently of React.
- **Browser storage is hydration-safe.** `useLocalStorage` is built on `useSyncExternalStore`, avoiding setState-in-effect and server/client mismatches.
- **Product pages are server components** (`generateStaticParams`, `generateMetadata`, Product JSON-LD) with small client islands for the gallery and purchase panel.
- **Dialogs are accessible.** `useModalBehavior` provides Escape to close, focus trapping, scroll lock and focus restoration for quick view and the size guide.
- Zustand manages cart and wishlist (persisted to Local Storage); TanStack Query wraps the mock product and order API.

## Demo behavior and limitations

- No payment processor, shipping provider, inventory synchronization or email delivery. Checkout is a demonstration; never enter real payment information.
- Admin metrics and the account page's order history use mock data.
- Product photography uses remote Unsplash URLs and requires an internet connection.
