# Alisha Balouch Store

An Angular e-commerce storefront built with standalone components and Angular signals.

## Features

- **Header** — store name ("Alisha Balouch Store"), live search box, cart button with item count
- **Left sidebar** — 6 categories (All, Electronics, Home, Garden, Clothes, Books)
- **Product grid** — responsive card grid, filtered by category or search term
- **Product card** — name, description, price, In Stock / Out of Stock badge, Add to Cart
- **Cart drawer** — slide-out panel showing added items and running total
- **14 sample products** across 5 real categories

## Tech stack

- Angular 17 (standalone components, no NgModules)
- Angular Signals for state management (`ProductService`)
- Plain CSS (component-scoped styles)

## Project structure

```
src/app/
  models/product.model.ts        # Product interface
  data/products.data.ts          # 14 seeded products
  services/product.service.ts    # search/category/cart state (signals)
  components/
    header/                      # store name, search, cart button
    sidebar/                     # category nav
    product-card/                # individual product card
    product-grid/                # grid of filtered product cards
  app.component.ts               # root layout + cart drawer
```

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:4200

## Build for production

```bash
npm run build
```

Output is written to `dist/alisha-balouch-store`.

## Git setup

```bash
git init
git add .
git commit -m "Initial commit: Alisha Balouch Store Angular app"
git branch -M main
git remote add origin https://github.com/<your-username>/alisha-balouch-store.git
git push -u origin main
```

Make sure the repository is set to **Public** on GitHub (Settings → General → Danger Zone → Change visibility).

## Deploy to Vercel

1. Create a free account at https://vercel.com and sign in with GitHub.
2. Click **Add New → Project** and import the `alisha-balouch-store` repo.
3. Vercel auto-detects Angular. Use these settings if asked:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/alisha-balouch-store/browser`
     (for older Angular CLI versions without the `application` builder, use `dist/alisha-balouch-store`)
4. Click **Deploy**. Vercel will give you a live URL like `https://alisha-balouch-store.vercel.app`.

## Submission checklist

- [ ] GitHub repo URL (public)
- [ ] Vercel deployment URL
