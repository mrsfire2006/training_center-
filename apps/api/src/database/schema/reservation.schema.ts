import {
  bigint,
  bigserial,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { course } from "./course.schema.js";
import { student } from "./student.schema.js";

export const reservationCategory = pgEnum("reservation_category", [
  "youths",
  "students",
  "working",
]);
export const reservation = pgTable("reservation", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  courseId: bigint("course_id", { mode: "number" }).references(
    () => course.id,
    { onDelete: "set null" },
  ),

  studentId: bigint("student_id", { mode: "number" }).references(
    () => student.id,
    { onDelete: "set null" },
  ),

  category: reservationCategory("category").default("students").notNull(),
  transactionNumber: text("transaction_number").notNull(),
  voucherNumber: text("voucher_number").notNull(),
  reservationAt: timestamp("reservation_at").defaultNow().notNull(),
});
