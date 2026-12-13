import {
  bigserial,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const studentGender = pgEnum("student_gender", ["male", "female"]);

export const student = pgTable("student", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  name: text("name").notNull(),
  address: text("address"),
  phoneHome: text("phone_Home"),
  phoneWork: text("phone_Work"),
  nid: text("nid").notNull().unique(),
  gender: studentGender("gender").default("male").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
