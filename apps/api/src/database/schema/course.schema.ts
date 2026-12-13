import {
  bigint,
  bigserial,
  check,
  decimal,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { teacher } from "./teacher.schema.js";
import { sql } from "drizzle-orm";

export const course = pgTable(
  "course",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    name: text("name").notNull(),
    startDate: timestamp("start_date"),
    endDate: timestamp("end_date"),
    teacherId: bigint("teacher_id", { mode: "number" }).references(
      () => teacher.id,
      {
        onDelete: "set null",
      },
    ),
    price: decimal("price").default("0").notNull(),
    roomNumber: text("room_number"),
    duration: integer("duration").default(0).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    check("course_price_check", sql`${table.price} >= 0`),
    check("course_duration_check", sql`${table.duration} >= 0`),
  ],
);
