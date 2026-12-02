# ShipYard

A small product-catalog storefront built with Next.js (App Router) and TypeScript. It has a responsive product grid and a dynamic detail page for every product.

**Live site:** https://hardikagupta.github.io/ShipYard/

**Lighthouse Performance (Mobile, built site):** 97

## Features

- Typed product data (`Product` type) with a `getProduct` helper
- Reusable `ProductCard` with `next/image`
- Responsive CSS grid
- Dynamic `/products/[id]` route with `generateStaticParams` and `notFound()`
- Fonts loaded with `next/font`
- Lazy-loaded Reviews panel with `next/dynamic`
- Per-page metadata with `metadata` and `generateMetadata`
- Loading, error and not-found pages
- Static export deployed to GitHub Pages with GitHub Actions

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build and preview the production site

```bash
npm run build
npx serve out
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static export (`out/`) and publishes it to GitHub Pages.