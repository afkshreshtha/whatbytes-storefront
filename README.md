# WhatBytes Storefront

**Live Demo:** https://whatbytes-storefront-shreshtha.vercel.app/
**Repository:** https://github.com/afkshreshtha/whatbytes-storefront

A responsive e-commerce storefront built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**, featuring URL-synchronized product filtering, dynamic product detail pages, and a persistent shopping cart.

## Key Features

- **URL-Synchronized Filtering & Search:** Filter products by category (`All`, `Electronics`, `Clothing`, `Home`), maximum price (synced range slider and numeric input), and debounced header search (`?category=`, `?price=`, `?q=`) so filtered views remain shareable and work with browser Back/Forward navigation.
- **Hydration-Safe Persistent Cart (`/cart`):** Global cart state powered by React Context and `useSyncExternalStore` backed by `localStorage`, preventing SSR hydration mismatches while supporting multi-tab sync, quantity steppers, toast feedback, and checkout confirmation.
- **Product Detail Views (`/product/[id]`):** Dynamic product routes wrapped in `<Suspense>` boundaries with static param generation, interactive image gallery thumbnails, ratings, and custom quantity selection.
- **Responsive Storefront Grid:** Adapts cleanly across mobile, tablet, and desktop breakpoints, highlighting featured products in an expanded 2-column layout when no filters are active.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

## Project Structure

```text
├── app/
│   ├── cart/page.tsx           # Shopping cart & order summary
│   ├── product/[id]/page.tsx   # Dynamic product detail route (Suspense-wrapped)
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with CartProvider, Header, and Footer
│   └── page.tsx                # Product listing page
├── components/
│   ├── Footer.tsx              # Site footer with category quick-links
│   ├── Header.tsx              # Navigation bar, debounced search, and cart badge
│   ├── ProductCard.tsx         # Standard and featured product cards
│   ├── ProductDetailView.tsx   # Interactive gallery and add-to-cart controls
│   └── Storefront.tsx          # Sidebar filters and filtered product grid
├── context/
│   └── CartContext.tsx         # Persistent cart state via useSyncExternalStore
└── data/
    └── products.ts             # Product catalog and category definitions

## Run Locally

Clone the project

```bash
 git clone https://github.com/afkshreshta/whatbytes-storefront.git
```

Go to the project directory

```bash
  cd whatbytes-storefront
```

Install dependencies

```bash
  npm install
```

Start the development server:

```bash
  npm run dev
```

Open http://localhost:3000 in your browser.
