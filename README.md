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

Each route has a `page.js` in `src/app`. Pages pass props to shared components in `src/components`.

- `navbar.jsx` and `footer.jsx` handle public navigation. For example, `<Navbar active="listings" signedIn />` shows the listings tab and account controls.
- `listing-card.jsx` holds the sample products and renders listing rows for desktop, tablet and phone. Both browse pages use `browse-listings.jsx`.
- `dashboard-layout.jsx` supplies the role-specific sidebar and header. The dashboard pages pass data to `dashboard-summary.jsx` and `dashboard-table.jsx`.
- `registration.jsx` and `listing-form.jsx` share the layouts for account types and listing creation or editing.
- `market.jsx` contains layout and form helpers. The installed shadcn components live in `ui`.

The layouts use the source frame positions with desktop, tablet and phone variants where supplied. Screens without smaller variants scale to fit. The images in public come from the design export. DM Sans and Manrope are served locally through Fontsource.

A live URL and demo accounts will follow deployment and authentication.
