import { z } from "zod";
import {
  readReservationSchema,
  reservationDetailsSchema,
} from "../reservations/reservation.schema.js";
import { paginatedSchema } from "../pagination/pagination.schema.js";

// Base Schema
export const studentSchema = z.object({
  id: z.number().int(),
  name: z.string().trim().min(1).max(255),
  address: z.string().trim().nullable(),
  phoneHome: z.string().trim().nullable(),
  phoneWork: z.string().trim().nullable(),
  nid: z.string().trim().min(1).max(255),
  gender: z.enum(["male", "female"]).default("male"),
  coursesCount: z.number().default(0),
  createdAt: z.date(),
});

// Create
export const createStudentSchema = studentSchema.omit({
  id: true,
  createdAt: true,
  coursesCount: true,
});

// Update
export const updateStudentSchema = createStudentSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

// Read:
export const readStudentSchema = studentSchema.transform((data) => ({
  ...data,
  isActive: data.coursesCount > 0,
}));

// Read many
export const readStudentsSchema = z.array(readStudentSchema);

// Details
export const studentDetailsSchema = studentSchema
  .extend({
    reservations: z.array(reservationDetailsSchema),
  })
  .transform((data) => ({
    ...data,
    isActive: data.coursesCount > 0,
  }));

export const studentFiltersSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(500).default(10),

  search: z.string().trim().optional(),
  gender: z.enum(["male", "female"]).optional(),
  status: z.enum(["active", "inactive"]).optional(),
});
export const readStudentsResponseSchema = paginatedSchema(readStudentSchema);
// Types
export type Student = z.infer<typeof studentSchema>;
export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type ReadStudent = z.infer<typeof readStudentSchema>;
export type ReadStudents = z.infer<typeof readStudentsSchema>;
export type StudentDetails = z.infer<typeof studentDetailsSchema>;

export type StudentFilters = z.infer<typeof studentFiltersSchema>;
export type ReadStudentsResponse = z.infer<typeof readStudentsResponseSchema>;
