import { z } from "zod";

export const teacherSchema = z.object({
  id: z.number().int(),

  phoneHome: z.string().trim().nullable(),
  phoneWork: z.string().trim().nullable(),

  currentWork: z.string().trim().nullable(),
  statusWork: z.string().trim().nullable(),

  address: z.string().trim().nullable(),

  createdAt: z.date(),
});

// Create
export const createTeacherSchema = teacherSchema.omit({
  id: true,
  createdAt: true,
});

// Read
export const readTeacherSchema = teacherSchema;

export const readTeachersSchema = z.array(readTeacherSchema);

// Update
export const updateTeacherSchema = createTeacherSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type Teacher = z.infer<typeof teacherSchema>;

export type CreateTeacherInput = z.infer<typeof createTeacherSchema>;

export type UpdateTeacherInput = z.infer<typeof updateTeacherSchema>;

export type ReadTeacher = z.infer<typeof readTeacherSchema>;

export type ReadTeachers = z.infer<typeof readTeachersSchema>;
