import {
  ServerResult,
  type Result,
  type CreateStudentInput,
  type UpdateStudentInput,
  type ReadStudent,
  type ReadStudents,
  StudentDetails,
  studentDetailsSchema,
  readStudentsSchema,
  StudentFilters,
  ReadStudentsResponse,
  readStudentsResponseSchema,
} from "@training-center/shared";

import {
  and,
  count,
  desc,
  eq,
  exists,
  ilike,
  notExists,
  sql,
  type SQL,
} from "drizzle-orm";

import { db } from "../../database/db.js";
import { student } from "../../database/schema/student.schema.js";
import { handleDatabaseError } from "../../utils/database-error.js";
import { reservation } from "../../database/schema/reservation.schema.js";

// Create Student
export async function create(
  data: CreateStudentInput,
): Promise<Result<ReadStudent>> {
  try {
    const [created] = await db.insert(student).values(data).returning();

    if (!created) {
      return ServerResult.failure("Failed to create student", 500);
    }

    return ServerResult.success(
      { ...created, coursesCount: 0, isActive: false },
      201,
    );
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Update Student
export async function update(
  id: number,
  data: UpdateStudentInput,
): Promise<Result<ReadStudent>> {
  try {
    const [updated] = await db
      .update(student)
      .set(data)
      .where(eq(student.id, id))
      .returning();

    if (!updated) {
      return ServerResult.failure("Student not found", 404);
    }

    const result = await db.query.student.findFirst({
      where: eq(student.id, updated.id),
      with: {
        reservation: {
          columns: {
            courseId: true,
          },
        },
      },
    });

    if (!result) {
      return ServerResult.failure("Student not found", 404);
    }

    const { reservation, ...studentData } = result;
    const coursesCount = new Set(reservation.map((item) => item.courseId)).size;
    return ServerResult.success({
      ...studentData,
      coursesCount,
      isActive: coursesCount > 0,
    });
  } catch (error) {
    return handleDatabaseError(error);
  }
}
// Remove Student
export async function remove(id: number): Promise<Result<ReadStudent>> {
  try {
    const [deleted] = await db
      .delete(student)
      .where(eq(student.id, id))
      .returning();

    if (!deleted) {
      return ServerResult.failure("Student not found", 404);
    }

    return ServerResult.success({
      ...deleted,
      coursesCount: 0,
      isActive: false,
    });
  } catch (error) {
    return handleDatabaseError(error);
  }
}

// Get Student
export async function get(id: number): Promise<Result<StudentDetails>> {
  try {
    const found = await db.query.student.findFirst({
      where: eq(student.id, id),
      with: {
        reservation: {
          with: {
            course: true,
          },
        },
      },
    });

    if (!found) {
      return ServerResult.failure("Student not found", 404);
    }

    const { reservation, ...studentData } = found;

    const coursesCount = new Set(
      reservation
        .map((item) => item.courseId)
        .filter((id): id is number => id !== null),
    ).size;

    const data = {
      ...studentData,
      coursesCount,
      reservations: reservation.map(({ courseId, studentId, ...item }) => item),
    };

    return ServerResult.success(studentDetailsSchema.parse(data));
  } catch (error) {
    return handleDatabaseError(error);
  }
}
// Get all Students
export async function allBy(
  filters: StudentFilters,
): Promise<Result<ReadStudentsResponse>> {
  try {
    const offset = (filters.page - 1) * filters.pageSize;

    const conditions: SQL[] = [];

    // Search filter
    if (filters.search) {
      const search = `%${filters.search.trim()}%`;

      conditions.push(
        sql`(
      ${student.name} ILIKE ${search}
      OR CAST(${student.id} AS TEXT) ILIKE ${search}
    )`,
      );
    }

    // Gender filter
    if (filters.gender) {
      conditions.push(eq(student.gender, filters.gender));
    }

    // Status filter based on reservations
    if (filters.status) {
      const reservationQuery = db
        .select({ id: reservation.id })
        .from(reservation)
        .where(eq(reservation.studentId, student.id));

      if (filters.status === "active") {
        conditions.push(exists(reservationQuery));
      } else {
        conditions.push(notExists(reservationQuery));
      }
    }

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const [students, [totalResult]] = await Promise.all([
      db.query.student.findMany({
        where,
        limit: filters.pageSize,
        offset,
        orderBy: desc(student.createdAt),
        with: {
          reservation: {
            columns: {
              courseId: true,
            },
          },
        },
      }),

      db.select({ total: count() }).from(student).where(where),
    ]);

    const result = students.map(({ reservation, ...studentData }) => {
      const coursesCount = new Set(
        reservation
          .map((item) => item.courseId)
          .filter((id): id is number => id !== null),
      ).size;

      return {
        ...studentData,
        coursesCount,
        isActive: reservation.length > 0,
      };
    });

    return ServerResult.success(
      readStudentsResponseSchema.parse({
        data: result,
        pagination: {
          page: filters.page,
          pageSize: filters.pageSize,
          total: totalResult.total,
          totalPages: Math.ceil(totalResult.total / filters.pageSize),
        },
      }),
    );
  } catch (error) {
    return handleDatabaseError(error);
  }
}
