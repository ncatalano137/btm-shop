# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Custom e-commerce frontend for **BTM (Bigger Than Me)** — a faith-driven streetwear brand. The site is a fully custom Next.js frontend that uses **Shopify's Storefront API** as the hidden backend for products, inventory, cart, and checkout. Customers see a custom-branded experience; the brand owner manages everything in Shopify as normal.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Environment Variables

Create a `.env.local` file in the project root with:

```
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=xxx.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=xxx
```

The Storefront API token is generated in: Shopify Admin → Settings → Apps → Develop apps → Create app → Storefront API scopes needed: `unauthenticated_read_product_listings`, `unauthenticated_write_checkouts`, `unauthenticated_read_checkouts`.

## Architecture

**Tech stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Shopify Storefront API (GraphQL)

**Data flow:** All product/inventory data comes from Shopify via `lib/shopify.ts`. That file contains the GraphQL client and all queries (`getAllProducts`, `getProductByHandle`, `createCart`, `addToCart`, `getCart`). Server Components fetch data at the page level; no client-side data fetching for products.

**Cart:** Managed entirely in `context/CartContext.tsx` using React context + `useState`. The cart ID is stored in localStorage and maps 1:1 to a Shopify cart object. Checkout is a redirect to the Shopify-hosted checkout URL — no custom checkout page.

**Key files:**
- `lib/shopify.ts` — all Shopify API calls, the foundation everything else depends on
- `context/CartContext.tsx` — cart state, open/close drawer, add/remove items
- `app/layout.tsx` — root layout wraps everything in `CartProvider`, renders `<Navbar>` and `<CartDrawer>`

## Design System

Dark-first. Do not add light mode.

| Token | Value | Use |
|-------|-------|-----|
| Background | `#0a0a0a` | Page backgrounds |
| Primary text | `#EDEBE4` | Body copy (warm off-white) |
| Accent | `#D4A843` | Gold — CTAs, highlights, hover states |
| Muted | `#8A8A7A` | Secondary text, borders |
| Gradient | pink → orange → gold | Logo ring accent, used sparingly |

**Typography:** Bebas Neue (Google Fonts) for all display/heading text. Inter for body. Both loaded via `next/font/google` in `app/layout.tsx`.

**Animations:** Framer Motion for scroll-triggered fade-ins, product card hover reveals, and the cart drawer slide-in. Keep animations under 400ms.

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Hero + featured products + brand manifesto |
| `/shop` | Full product grid from Shopify |
| `/shop/[handle]` | Product detail — images, size selector, add to cart |
| `/about` | Brand story and mission |
| `/drops` | Campaign lookbook / past drops gallery |
