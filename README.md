# Bechedaw.com

A community marketplace for pre-owned goods. This frontend reproduces the Assignment 10 Figma prototype with Next.js App Router, React, Tailwind CSS and the existing shadcn/ui controls.

## Run locally

Run `npm ci`. Set the following server settings in a local, untracked `.env` file.

| Variable | Purpose |
| --- | --- |
| BETTER_AUTH_URL | Local origin `http://localhost:3000` |
| BETTER_AUTH_SECRET | A unique, randomly generated Better Auth secret |
| MONGODB_URI | Connection string with access to the BecheDaw database |
| GOOGLE_CLIENT_ID | Google web application client ID |
| GOOGLE_CLIENT_SECRET | Matching Google OAuth client secret |

Register `http://localhost:3000/api/auth/callback/google` as the local redirect URI in the [Google provider setup](https://www.better-auth.com/docs/authentication/google). Use the deployed origin for production.

Run `npm run dev`, then visit [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before publishing.

## Connect the marketplace

Run the Express server alongside Next.js. The client defaults to `http://localhost:8000`. Set `NEXT_PUBLIC_API_URL` to the browser-accessible Express origin before building if it differs. Omit the trailing `/api`. The public URL must contain no secrets.

Use the same `BETTER_AUTH_URL` on both servers. Express must be able to reach the Next.js endpoint `/api/auth/jwks`. Both services must use the same MongoDB database. Next.js defaults to `BecheDaw` and supports `MONGODB_DB` for isolated tests. Seller approvals require MongoDB transaction support.

- Browse `/listings` and select a listing to see its photos, seller, reviews summary and related items.
- Sign in at `/login`. The `/dashboard` route chooses the workspace from the current account. Buyers can save items, manage purchases and apply to sell.
- Approved sellers can submit listings, edit photos and update deliveries. Administrators manage users, applications, categories, listings, reviews and order refunds.
- The local Express version must include its order and review modules. Deploy those routes with the server before testing a hosted client.

## Code guide

Page files in `src/app` assemble components or redirect legacy URLs. Shared sections live in `src/components`.

- `home/` contains the banner, categories, featured and latest listings, shopping steps, benefits and seller invitation. `HomeLayout` places the navbar and footer around the desktop and mobile sections.
- `listings/catalog.jsx` reads the URL filters and loads the catalog once for the desktop, tablet and mobile layouts. Search, filters, results and pagination are separate components.
- `marketplace-layout.jsx` provides the page frame for About, Contact, Terms, Categories and the assistant.
- `auth/login-form.jsx` shares the login fields between phone and desktop. `auth-form.jsx` handles Better Auth submissions.

- `src/lib/api.js` handles API requests. Private calls obtain a Better Auth JWT and send it as a bearer token. Public browsing works without a session.
- `src/components/listing-card.jsx` and `listing-details.jsx` render marketplace data. The listing editor uses multipart form data for photos.
- `records.jsx` describes dashboard tables and computes summaries from accessible records. The transactions view uses order payment data. `workspace.jsx` shares form and dashboard controls.
- `src/components/ui` contains the installed shadcn components. The layouts use the Figma frame dimensions, DM Sans and Manrope. Screens without smaller variants scale to fit.

## Current limits

Order creation, payment processing, AI chat, notifications and contact submissions have no corresponding Express routes. Checkout shows the selected listing and an availability message. Existing orders can still be managed. Dashboard charts use client-side totals while a dedicated analytics service is unavailable.

## Images

Set `IMGBB_API_KEY` in the Express server environment and restart Express. Profile and category uploads use the authenticated `POST /api/images` endpoint. Listing uploads use the listing form. New photos are public on ImgBB, including photos on pending listings. Removing a listing does not delete its hosted photos. Existing MongoDB photos still work. Seller applications require only business name and description.
