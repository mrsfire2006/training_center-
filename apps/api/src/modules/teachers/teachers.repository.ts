import { eq } from "drizzle-orm";

import { db } from "../../database/db.js";
import { teacher } from "../../database/schema/teacher.schema.js";

import { handleDatabaseError } from "../../utils/database-error.js";
import {
  CreateTeacherInput,
  ReadTeacher,
  ReadTeachers,
  Result,
  ServerResult,
  UpdateTeacherInput,
} from "@training-center/shared";

// Create teacher
async function create(data: CreateTeacherInput): Promise<Result<ReadTeacher>> {
  try {
    const [result] = await db.insert(teacher).values(data).returning();

    return ServerResult.success(result, 201);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Update teacher
async function update(
  id: number,
  data: UpdateTeacherInput,
): Promise<Result<ReadTeacher>> {
  try {
    const [result] = await db
      .update(teacher)
      .set(data)
      .where(eq(teacher.id, id))
      .returning();

    if (!result) {
      return ServerResult.failure("Teacher not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Delete teacher
async function remove(id: number): Promise<Result<ReadTeacher>> {
  try {
    const [result] = await db
      .delete(teacher)
      .where(eq(teacher.id, id))
      .returning();

    if (!result) {
      return ServerResult.failure("Teacher not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Get teacher by ID
async function get(id: number): Promise<Result<ReadTeacher>> {
  try {
    const [result] = await db
      .select()
      .from(teacher)
      .where(eq(teacher.id, id))
      .limit(1);

    if (!result) {
      return ServerResult.failure("Teacher not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Get all teachers
async function all(): Promise<Result<ReadTeachers>> {
  try {
    const result = await db.select().from(teacher);

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

export const teachersRepository = {
  create,
  update,
  remove,
  get,
  all,
};
