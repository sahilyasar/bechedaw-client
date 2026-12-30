# Bechedaw.com

A community marketplace for pre-owned goods. This frontend reproduces the Assignment 10 Figma prototype with Next.js App Router, React, Tailwind CSS and the existing shadcn/ui controls.

## Run locally

Run `npm ci`. Set the following server-only values in a local, untracked `.env` file.

| Variable | Purpose |
| --- | --- |
| BETTER_AUTH_URL | Local origin `http://localhost:3000` |
| BETTER_AUTH_SECRET | A unique, randomly generated Better Auth secret |
| MONGODB_URI | Connection string with access to the BecheDaw database |
| GOOGLE_CLIENT_ID | Google web application client ID |
| GOOGLE_CLIENT_SECRET | Matching Google OAuth client secret |

Register `http://localhost:3000/api/auth/callback/google` as the local redirect URI in the [Google provider setup](https://www.better-auth.com/docs/authentication/google). Use the deployed origin for production.

Run `npm run dev`, then visit [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before publishing.

## Explore the prototype

- Start at `/`, browse `/listings`, or open `/listings/iphone-13` for the sample detail view.
- Preview `/register`, `/register/seller`, `/checkout` and `/assistant`.
- Register a buyer or seller and sign in at `/login`. Buyers land on `/dashboard/user`. New sellers see `/dashboard/seller/application` while awaiting approval. Only approved sellers and admins can enter their respective workspaces.
- See sample states at `/listings/empty`, `/listings/loading`, `/payment/failed` and `/unauthorized`.

Better Auth stores accounts and sessions in MongoDB. Email registration, login, Google OAuth and logout use the auth API. Dashboard content, profile fields, listings, payments and assistant responses remain illustrative.

## Layout

Each route has a `page.js` in `src/app`. Pages pass props to shared components in `src/components`.

- `navbar.jsx` and `footer.jsx` handle public navigation. The navbar reads the current session to show account controls.
- `listing-card.jsx` holds the sample products and renders listing rows for desktop, tablet and phone. Both browse pages use `browse-listings.jsx`.
- `dashboard-layout.jsx` supplies the role-specific sidebar and header. The dashboard pages pass data to `dashboard-summary.jsx` and `dashboard-table.jsx`.
- `registration.jsx` and `listing-form.jsx` share the layouts for account types and listing creation or editing.
- `market.jsx` contains layout and form helpers. The installed shadcn components live in `ui`.

The layouts use the source frame positions with desktop, tablet and phone variants where supplied. Screens without smaller variants scale to fit. The images in public come from the design export. DM Sans and Manrope are served locally through Fontsource.

A live URL and demo accounts will follow deployment and authentication.
