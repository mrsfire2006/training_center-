import { z } from "zod";

// Base schema
const courseBaseSchema = z.object({
  id: z.number().int(),

  name: z.string().trim().min(1).max(255),
  startDate: z.date().nullable(),
  endDate: z.date().nullable(),
  teacherId: z.number().int().nullable(),
  price: z
    .string()
    .regex(/^\d+(\.\d+)?$/, "Invalid price")
    .refine((value) => Number(value) >= 0, {
      message: "Price must be greater than or equal to zero",
    }),
  roomNumber: z.string().trim().nullable(),
  duration: z.number().int().min(0),
  createdAt: z.date(),
});

// Input schema
const courseInputSchema = z.object({
  name: z.string().trim().min(1).max(255),
  startDate: z.coerce.date().nullable(),
  endDate: z.coerce.date().nullable(),
  teacherId: z.number().int().nullable(),
  price: z
    .string()
    .regex(/^\d+(\.\d+)?$/, "Invalid price")
    .refine((value) => Number(value) >= 0, {
      message: "Price must be greater than or equal to zero",
    }),
  roomNumber: z.string().trim().nullable(),
  duration: z.number().int().min(0),
});

// Create
export const createCourseSchema = courseInputSchema;

// Update
export const updateCourseSchema = courseInputSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

// Read
export const courseSchema = courseBaseSchema;
export const readCourseSchema = courseSchema;
export const readCoursesSchema = z.array(readCourseSchema);

// Types
export type Course = z.infer<typeof courseSchema>;
export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
export type ReadCourse = z.infer<typeof readCourseSchema>;
export type ReadCourses = z.infer<typeof readCoursesSchema>;
