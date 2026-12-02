# VELORE — Premium E-commerce Portfolio

A responsive, luxury-inspired storefront built with Next.js App Router, React, strict TypeScript and a client-side mock commerce architecture. This is a portfolio demonstration, not a production commerce platform.

## Features

- Editorial homepage, category navigation, product catalogue, search, category/price/availability filters and sorting.
- Product detail pages with image galleries, size/color selection, stock state, quantity control and related products.
- Persistent Zustand cart and wishlist, including variant-aware cart lines.
- Validated demo checkout (React Hook Form + Zod), order confirmation and simulated authentication.
- Account overview and mock order history.
- Admin analytics dashboard with Recharts visualizations and illustrative store metrics.
- TanStack Query data access layer, responsive layouts, semantic controls and essential store tests.

## Stack

Next.js 15 App Router, React 19, TypeScript strict mode, Tailwind CSS, MUI dependency available for selected future components, Zustand, TanStack Query, React Hook Form, Zod, Recharts, Lucide React, Vitest, Testing Library.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

- `npm run dev` — development server
- `npm run typecheck` — strict TypeScript check
- `npm test` — Vitest suite
- `npm run build` — production build
- `npm start` — serve production build

## Project structure

```text
src/
  app/                 App Router pages and global styles
    admin/             Mock analytics dashboard
    account/            Simulated account
    cart/               Cart
    checkout/           Checkout and confirmation
    login/ register/    Simulated authentication
    products/[slug]/    Product detail
    shop/ wishlist/     Catalogue and saved items
  components/           Header, footer, product cards, providers
  data/                 Centralized product and mock order data
  lib/                  Mock API functions
  store/                Persisted Zustand store and tests
  types/                Shared domain types
```

## State and API architecture

- Zustand owns client state for cart, wishlist and the simulated user session. The `persist` middleware stores state in browser LocalStorage.
- TanStack Query wraps the mock product and order API functions. This gives the UI a familiar asynchronous data boundary, cache and loading/error states without a backend.
- Product and order fixtures are centralized in `src/data/products.ts`. Product records are strongly typed.
- Checkout validates user input in the browser, writes a non-sensitive demo order summary to session storage, clears the cart and navigates to confirmation.

## Demo account

No fixed credentials are required. Use any valid email and a password of at least six characters on `/login`, or create a local profile on `/register`. This is simulated authentication and is not secure.

## Images

The catalogue uses curated Unsplash image URLs. `next/image` is configured with `unoptimized: true` so remote image hosts do not require runtime image optimization configuration. A live internet connection is needed to load these photographs. If an image provider changes access, replace the image URL in the centralized product data. The image layout reserves aspect ratio to avoid layout shifts.

## Known limitations

- No backend, real payment processor, shipping provider, inventory synchronization or email delivery.
- Authentication and checkout are demonstrations only; do not enter real passwords or payment information.
- Admin metrics and order history are mock data.
- Product photography is remote Unsplash content rather than locally bundled originals.
- The newsletter route demonstrates a form endpoint and does not subscribe to a mailing list.
- The mobile catalogue filter control is a lightweight demo interaction; category and stock filters are available on desktop and search/sort/price controls remain available across sizes.

## Quality notes

Run `npm run typecheck`, `npm test` and `npm run build` in the target environment after installing dependencies. The ZIP excludes generated `.next` and `node_modules` directories.
