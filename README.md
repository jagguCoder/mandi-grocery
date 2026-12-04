# MandiGrocer — Mandi-Price Driven Quick-Commerce

Grocery storefront (Blinkit/Zepto-style) backed by live AGMARKNET mandi prices
from data.gov.in, with customer app, admin panel, and Express API.

## Stack
- Customer: Next.js 15 (App Router) + Tailwind + shadcn/ui + Zustand + TanStack Query
- Admin: Vite + React + Ant Design + TanStack Query
- API: Node 20 + Express + Mongoose + Socket.io
- DB: MongoDB Atlas
- Jobs: node-cron — poll AGMARKNET every 4h

## Layout
    mandi-grocery/
    ├── server/   Express API + mandi fetcher + cron
    ├── client/   Next.js customer storefront
    ├── admin/    Vite React admin dashboard
    └── atlas/    code-atlas artifacts

## Quick start
    cp .env.example server/.env
    cp .env.example client/.env.local
    cp .env.example admin/.env.local
    npm install
    npm run seed
    npm run dev   # server:5000  client:3000  admin:3001

## Feature flags (MVP)
- [x] Catalog grid + list toggle
- [x] Cart with qty stepper
- [x] Checkout (UPI-first, guest allowed)
- [x] Order tracking
- [x] Admin: products, orders, mandi price oversight
- [ ] Payments gateway (stub in server/services/payments.js)
- [ ] Live delivery map (Socket.io room order:<id>)








