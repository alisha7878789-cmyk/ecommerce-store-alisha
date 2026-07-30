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



- [https://github.com/alisha7878789-cmyk/ecommerce-store-alisha ] GitHub repo URL (public):
- [ https://ecommerce-store-alisha.vercel.app/] Vercel deployment URL:
