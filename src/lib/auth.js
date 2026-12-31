import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getOAuthState } from "better-auth/api";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { registrationError } from "./registration";

const client = new MongoClient(process.env.MONGODB_URI);

export const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.MONGODB_DB || "BecheDaw"), { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", input: false, defaultValue: "user" },
      sellerStatus: { type: "string", input: false, required: false },
      isBanned: { type: "boolean", input: false, defaultValue: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const message = registrationError(ctx.body);
      if (message) throw new APIError("BAD_REQUEST", { message });
    }),
  },
  databaseHooks: {
    user: {
      create: {
        async before(user, ctx) {
          // A new account may request review, never approval or admin access.
          const state = await getOAuthState();
          const seller = ctx?.body?.accountType === "seller" || state?.accountType === "seller";
          if (seller) return { data: { ...user, role: "seller", sellerStatus: "pending" } };
          return { data: { ...user, role: "user" } };
        },
      },
    },
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60,
    },
  },
});
