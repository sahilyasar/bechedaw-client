# Bechedaw.com

[Live marketplace](https://bechedaw-client-olive-gamma.vercel.app/) · [Browse listings](https://bechedaw-client-olive-gamma.vercel.app/listings) · [Sign in](https://bechedaw-client-olive-gamma.vercel.app/login) · [Express API](https://bechedaw-server-mu-ruddy.vercel.app/)

Bechedaw helps people in Bangladesh buy and sell pre-owned goods. Buyers can compare listings and check seller reviews before paying. Sellers can give unused items a second life and manage each sale from listing to delivery.

[Client repository](https://github.com/sahilyasar/bechedaw-client) · [Server repository](https://github.com/sahilyasar/Bechedaw-Server)

## Demo accounts

Use the [login page](https://bechedaw-client-olive-gamma.vercel.app/login) to access each role. The dashboard opens according to the signed-in account.

| Role | Email | Password | What to try |
| --- | --- | --- | --- |
| Buyer | nadia@gmail.com | `S@hil1234` | Save an item and open checkout |
| Seller | nawa@gmail.com | `S@hil1234` | Submit a listing and manage shipments |
| Admin | spysahil3@gmail.com | `S@hil1234` | Review applications and moderate listings |

Use sample data only. Please leave the account passwords and roles unchanged for other reviewers.

## Key features

- **Product discovery** — Search, filter and sort listings, browse categories, and compare photos, seller ratings and related items.
- **Shopping assistant** — Ask for product suggestions and follow links to matching listings. The Express server handles Gemini requests.
- **Buyer dashboard** — Manage a wishlist, track orders, request refunds and review a seller after confirming delivery.
- **Seller dashboard** — Apply with a business name and description. After approval, create listings, edit photos, track sales and update shipping status.
- **Admin dashboard** — Review seller applications, manage user access and categories, moderate listings and reviews, and handle refund requests.
- **Analytics** — Dashboard summaries and charts use data aggregated by the Express API from MongoDB.

### Checkout and payment

The buyer selects **Buy Now**, enters shipping details and continues to SSLCOMMERZ. Express checks the listing and price, reserves the item and verifies the gateway response before confirming the purchase. A unique transaction ID identifies each payment attempt.

Use sandbox credentials for testing. A full payment on the hosted deployment still needs verification.

## Run locally

Use Node.js 24, npm, Git and a MongoDB deployment that supports transactions, such as Atlas or a local replica set. Both applications use the same `BecheDaw` database.

### 1. Clone both repositories

```bash
git clone https://github.com/sahilyasar/bechedaw-client.git
git clone https://github.com/sahilyasar/Bechedaw-Server.git bechedaw-server
```

### 2. Configure the environment

Create an untracked `.env` in each repository root. Replace the placeholders with your own values. Keep secrets out of Git and public variables.

**Client · `bechedaw-client/.env`**

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=<random-secret>
MONGODB_URI=<mongodb-connection-string>
GOOGLE_CLIENT_ID=<google-oauth-client-id>
GOOGLE_CLIENT_SECRET=<google-oauth-client-secret>
```

Generate a local authentication secret with `node -p "require('node:crypto').randomBytes(32).toString('hex')"`. For Google sign-in, register `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.

**Server · `bechedaw-server/.env`**

```dotenv
PORT=8000
MONGODB_URI=<same-mongodb-connection-string>
BETTER_AUTH_URL=http://localhost:3000
IMGBB_API_KEY=<imgbb-key>
GEMINI_API_KEY=<gemini-key>
GEMINI_MODEL=gemini-3.5-flash-lite
SSLCOMMERZ_STORE_ID=<sandbox-store-id>
SSLCOMMERZ_STORE_PASS=<sandbox-store-password>
SSLCOMMERZ_STORE_IS_LIVE=false
PAYMENT_CALLBACK_ORIGIN=<public-https-origin-for-express>
```

For local payment tests, point the callback origin at a public HTTPS tunnel to port 8000. ImgBB uploads are public even while a listing awaits approval. Removing a listing does not delete its hosted photos.

### 3. Start the applications

From the directory containing both repositories, run each block in a separate terminal.

**Express API**

```bash
cd bechedaw-server
npm ci
npm run dev
```

**Next.js client**

```bash
cd bechedaw-client
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and check the [categories endpoint](http://localhost:8000/api/categories). A fresh database needs categories and approved listings before products appear.

## Deployment

| Variable | Project | Hosted value |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Client | `https://bechedaw-server-mu-ruddy.vercel.app` |
| `BETTER_AUTH_URL` | Both | `https://bechedaw-client-olive-gamma.vercel.app` |
| `PAYMENT_CALLBACK_ORIGIN` | Server | `https://bechedaw-server-mu-ruddy.vercel.app` |

Set the API origin without `/api`. The client adds it to each request. Express uses the frontend origin for CORS and JWT verification. Register the deployed Google callback at `https://bechedaw-client-olive-gamma.vercel.app/api/auth/callback/google`. Redeploy each affected project after changing its variables.

## Code guide

| Location in this repository | Responsibility |
| --- | --- |
| `src/app` | Pages, layouts and Better Auth route handlers |
| `src/components/home` and `src/components/listings` | Homepage sections and catalog controls |
| `src/lib/auth.js` and `src/lib/auth-client.js` | Server authentication and browser session access |
| `src/lib/api.js` | Express requests and bearer tokens for protected routes |
| `src/proxy.js` | Dashboard access and role redirects |

## npm packages

The client [package.json](./package.json) and server [package.json](https://github.com/sahilyasar/Bechedaw-Server/blob/main/package.json) specify versions.

| Purpose | Packages |
| --- | --- |
| Frontend | `next`, `react`, `react-dom` |
| Authentication and data | `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `jose` |
| Components and styling | `tailwindcss`, `@base-ui/react`, `@shadcn/react`, `shadcn`, `class-variance-authority`, `cn`, `lucide-react`, `tw-animate-css` |
| Forms and interaction | `cmdk`, `input-otp`, `react-day-picker`, `date-fns`, `embla-carousel-react`, `react-resizable-panels` |
| Charts, fonts and highlighting | `recharts`, `@fontsource-variable/dm-sans`, `@fontsource-variable/manrope`, `shiki` |
| Express API and integrations | `express`, `cors`, `dotenv`, `sharp`, `sslcommerz-lts` |
| Development and tests | `@tailwindcss/turbopack`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-next`, `mingo` |

## Checks

Run `npm run lint` and `npm run build` in the client repository. Run `npm test` in the server repository. After deployment, verify public listings, sign-in, dashboard refresh for each role and a sandbox checkout.
