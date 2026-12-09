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
- Validated demo checkout with React Hook Form and Zod, order confirmation and simulated authentication.
- Account overview, mock order history and admin analytics dashboard with Recharts.
- TanStack Query data-access layer, responsive layouts, semantic controls and store tests.

## Interactive experience

- The home-page collection orbit presents real catalogue products in a responsive CSS 3D carousel.
- Category controls filter the existing product data; previous/next controls update the selected product and its details.
- The scene uses CSS perspective and transforms rather than a heavyweight WebGL dependency.

## Tech stack

Next.js 15 App Router · React 19 · TypeScript (strict) · Tailwind CSS · Zustand · TanStack Query · React Hook Form · Zod · Recharts · Lucide React · Vitest · Testing Library

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality commands

- `npm run typecheck` — strict TypeScript check
- `npm test` — run the Vitest suite
- `npm run build` — create a production build

## Architecture

```text
src/
  app/                 App Router pages and global styles
    admin/             Mock analytics dashboard
    account/           Simulated account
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

- Zustand manages cart, wishlist and the simulated user session; its persist middleware stores state in browser Local Storage.
- TanStack Query wraps mock product and order API functions, providing a familiar asynchronous data boundary and cache.
- Product and order fixtures are centralized in `src/data/products.ts` and use strongly typed records.
- Checkout validates input in the browser, stores a non-sensitive demo order summary in session storage, clears the cart and navigates to confirmation.

## Demo behavior and limitations

- No backend, real payment processor, shipping provider, inventory synchronization or email delivery.
- Authentication and checkout are demonstrations only. Do not enter real passwords or payment information.
- Admin metrics and order history use mock data.
- Product photography uses remote Unsplash URLs and requires an internet connection.
- Catalogue filters remain available on mobile and desktop layouts.

## Demo account

No fixed credentials are required. Use any valid email and a password of at least six characters on `/login`, or create a local profile on `/register`. This is simulated authentication and is not secure.
