import {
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
  "Working",
]);
export const reservation = pgTable("reservation", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id")
    .references(() => course.id)
    .notNull(),
  studentId: uuid("student_id")
    .references(() => student.id)
    .notNull(),
  category: reservationCategory("category").default("students").notNull(),
  // رقم المعامله و رقم القسيمه
  reservationAt: timestamp("reservation_at").defaultNow().notNull(),
});
