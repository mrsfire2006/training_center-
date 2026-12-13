import { pgTable, uuid, text, unique } from "drizzle-orm/pg-core";
import { user } from "./auth.schema.js";

export const userPermissions = pgTable(
  "user_permissions",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    resource: text("resource").notNull(),

    action: text("action").notNull(),
  },
  (table) => [unique().on(table.userId, table.resource, table.action)],
);
