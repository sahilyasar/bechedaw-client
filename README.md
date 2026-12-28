# Bechedaw.com

A community marketplace for pre-owned goods. This frontend reproduces the Assignment 10 Figma prototype with Next.js App Router, React, Tailwind CSS and the existing shadcn/ui controls.

## Run locally

Run `npm ci` and `npm run dev`, then visit [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before publishing.

## Explore the prototype

- Start at `/`, browse `/listings`, or open `/listings/iphone-13` for the sample detail view.
- Preview `/register`, `/register/seller`, `/checkout` and `/assistant`.
- Open `/dashboard/user`, `/dashboard/seller` or `/dashboard/admin` directly.
- See sample states at `/listings/empty`, `/listings/loading`, `/payment/failed` and `/unauthorized`.

All data is illustrative. Prototype links switch screens. Some buttons are visual only. No authentication, access control, payment, AI service or database is connected. Use sample data only.

## Layout

Each route has a page.js in src/app. Shared controls live in src/components/market.jsx and repeated sections in src/components/sections.jsx. The layouts use the source frame positions with desktop, tablet and phone variants where supplied. Screens without smaller variants scale to fit. The images in public come from the design export. DM Sans and Manrope are served locally through Fontsource.

A live URL and demo accounts will follow deployment and authentication.
