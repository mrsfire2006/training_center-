import { z } from "zod";
import { readCourseSchema } from "../courses/course.schema.js";

// Base schema
export const reservationSchema = z.object({
  id: z.number().int(),
  courseId: z.number().int().nullable(),
  studentId: z.number().int().nullable(),
  category: z.enum(["youths", "students", "working"]).default("students"),
  transactionNumber: z.string().trim().min(1),
  voucherNumber: z.string().trim().min(1),
  reservationAt: z.date(),
});

// Create
export const createReservationSchema = reservationSchema
  .omit({
    id: true,
    reservationAt: true,
  })
  .extend({
    courseId: z.number().int(),
    studentId: z.number().int(),
  });

// Read
export const readReservationSchema = reservationSchema;
export const readReservationsSchema = z.array(readReservationSchema);

// Update
export const updateReservationSchema = createReservationSchema
  .omit({
    courseId: true,
    studentId: true,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
//reservation detail
export const reservationDetailsSchema = readReservationSchema
  .extend({
    course: readCourseSchema.nullable(),
  })
  .omit({
    courseId: true,
    studentId: true,
  });
// Types
export type Reservation = z.infer<typeof reservationSchema>;

export type CreateReservationInput = z.input<typeof createReservationSchema>;

export type UpdateReservationInput = z.input<typeof updateReservationSchema>;

export type ReadReservation = z.infer<typeof readReservationSchema>;
export type ReadReservations = z.infer<typeof readReservationsSchema>;

export type ReservationDetails = z.infer<typeof reservationDetailsSchema>;
