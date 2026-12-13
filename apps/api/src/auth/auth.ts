import "dotenv/config";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

import { db } from "../database/db.js";
import {
  user,
  session,
  account,
  verification,
} from "../database/schema/auth.schema.js";

import { customSession } from "better-auth/plugins";
import { eq } from "drizzle-orm";
import { userPermissions } from "../database/schema/user-permissions.schema.js";
import { defaultPermissions } from "@training-center/shared";

export const auth = betterAuth({
  baseURL: `http://localhost:${process.env.PORT ?? 3000}`,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    "app://bundle",
    "com.ofuq.academy:/",
    ...(process.env.NODE_ENV === "development"
      ? ["http://localhost:5173", "http://127.0.0.1:5173"]
      : []),
  ],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user,
      session,
      account,
      verification,
    },
  }),

  emailAndPassword: {
    enabled: true,
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          await db.insert(userPermissions).values(
            defaultPermissions.flatMap(({ resource, actions }) =>
              actions.map((action) => ({
                userId: user.id,
                resource,
                action,
              })),
            ),
          );
        },
      },
    },
  },
  plugins: [
    customSession(async ({ user, session }) => {
      const permissions = await db
        .select({
          resource: userPermissions.resource,
          action: userPermissions.action,
        })
        .from(userPermissions)
        .where(eq(userPermissions.userId, user.id));

      return {
        user: {
          ...user,
          permissions,
        },
        session,
      };
    }),
  ],
});
export type Auth = typeof auth;
