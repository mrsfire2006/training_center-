import { relations } from "drizzle-orm";
import { course } from "./course.schema.js";
import { reservation } from "./reservation.schema.js";
import { student } from "./student.schema.js";
import { teacher } from "./teacher.schema.js";

// Course Relations
export const courseRelations = relations(course, ({ many, one }) => ({
  reservation: many(reservation),
  teacher: one(teacher, {
    fields: [course.teacherId],
    references: [teacher.id],
  }),
}));
// Student Relations
export const studentRelations = relations(student, ({ many }) => ({
  reservation: many(reservation),
}));

// Reservation Relations
export const reservationsRelations = relations(reservation, ({ one }) => ({
  student: one(student, {
    fields: [reservation.studentId],
    references: [student.id],
  }),
  course: one(course, {
    fields: [reservation.courseId],
    references: [course.id],
  }),
}));
// Teacher Relations
export const teachersRelations = relations(teacher, ({ many }) => ({
  courses: many(course),
}));
