import "dotenv/config";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

import { db } from "../database/db.js";
import { authSchema } from "../database/schema/auth.schema.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL!,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    "app://bundle",
    "com.ofuq.academy:/",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: authSchema,
  }),

  emailAndPassword: {
    enabled: true,
  },
});
export type Auth = typeof auth;
