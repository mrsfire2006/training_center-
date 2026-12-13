import { bigserial, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const teacher = pgTable("teacher", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  phoneHome: text("phone_Home"),
  phoneWork: text("phone_Work"),
  currentWork: text("current_work"),
  statusWork: text("status_work"),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
