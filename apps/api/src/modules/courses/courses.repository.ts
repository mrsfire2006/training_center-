import {
  ServerResult,
  type Result,
  type CreateCourseInput,
  type UpdateCourseInput,
  type ReadCourse,
  type ReadCourses,
} from "@training-center/shared";

import { eq } from "drizzle-orm";

import { db } from "../../database/db.js";
import { course } from "../../database/schema/course.schema.js";

import { handleDatabaseError } from "../../utils/database-error.js";

// Create course
async function create(data: CreateCourseInput): Promise<Result<ReadCourse>> {
  try {
    const [result] = await db.insert(course).values(data).returning();

    return ServerResult.success(result, 201);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Update course
async function update(
  id: number,
  data: UpdateCourseInput,
): Promise<Result<ReadCourse>> {
  try {
    const [result] = await db
      .update(course)
      .set(data)
      .where(eq(course.id, id))
      .returning();

    if (!result) {
      return ServerResult.failure("Course not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Delete course
async function remove(id: number): Promise<Result<ReadCourse>> {
  try {
    const [result] = await db
      .delete(course)
      .where(eq(course.id, id))
      .returning();

    if (!result) {
      return ServerResult.failure("Course not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Get course by ID
async function get(id: number): Promise<Result<ReadCourse>> {
  try {
    const [result] = await db
      .select()
      .from(course)
      .where(eq(course.id, id))
      .limit(1);

    if (!result) {
      return ServerResult.failure("Course not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Get all courses
async function all(): Promise<Result<ReadCourses>> {
  try {
    const result = await db.select().from(course);

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

export const coursesRepository = {
  create,
  update,
  remove,
  get,
  all,
};
