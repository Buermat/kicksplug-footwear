# Footwear Website

## Overview
A footwear e-commerce website built with React, Express, and TypeScript. The design was imported from Figma.

## Recent Changes
- 2026-02-09: Added e-commerce functionality: product details, cart (localStorage), checkout with order form
- 2026-02-09: Created all navigation pages (About, Shop, Collection, FAQs, Contact) with shared Navbar/Footer components
- 2026-02-09: Made site fully responsive across all screen sizes
- 2025-02-09: Initial migration from Figma to Replit

## Design System
- **Primary color**: #1d4840 (dark teal/green)
- **Orange accents**: #f36202, #ffb500
- **Font**: Poppins (default via Tailwind config)
- **Background**: White (#ffffff) with #f7f7f7 cards
- **Text**: #1f2524

## Project Architecture
- **Frontend**: React 18 with TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Build Tool**: Vite 5
- **Routing**: Wouter (client-side) - 9 pages: Home, About, Shop, Collection, FAQs, Contact, Product Detail, Cart, Checkout
- **State Management**: TanStack React Query + React Context (cart)
- **Styling**: Tailwind CSS with shadcn/ui component library

## Structure
```
client/          - React frontend
  src/
    components/  - Shared components (Navbar, Footer, shadcn/ui)
    pages/       - Page components (WebsiteDesign, About, Shop, Collection, FAQs, Contact, ProductDetail, Cart, Checkout)
    lib/         - Products data, cart context, utilities
      sections/  - Homepage sections (HeroBanner, BestShoesCollection, PopularProducts, PromotionalBanner)
    hooks/       - Custom React hooks
    lib/         - Utility functions
  public/
    figmaAssets/ - Figma-exported images and SVGs
server/          - Express backend
  index.ts       - Server entry point
  routes.ts      - API routes
  vite.ts        - Vite dev server integration
shared/          - Shared types/schemas
```

## User Preferences
- Fully responsive design across mobile, tablet, and desktop
- Maintain original Figma design aesthetic
