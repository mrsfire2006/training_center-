import {
  ServerResult,
  type Result,
  type DashboardStats,
} from "@training-center/shared";

import { count, eq, sql } from "drizzle-orm";

import { db } from "../../database/db.js";
import { student } from "../../database/schema/student.schema.js";
import { teacher } from "../../database/schema/teacher.schema.js";
import { course } from "../../database/schema/course.schema.js";
import { reservation } from "../../database/schema/reservation.schema.js";

export async function get(): Promise<Result<DashboardStats>> {
  try {
    const [result] = await db
      .select({
        totalStudents: db.$count(student),
        totalTeachers: db.$count(teacher),
        totalCourses: db.$count(course),
        totalReservations: db.$count(reservation),
        activeCourses: db.$count(course),
      })
      .from(sql`(VALUES (1)) AS "dummy" ("id")`);

    return ServerResult.success({
      totalStudents: result.totalStudents,
      activeStudents: 0,

      totalTeachers: result.totalTeachers,

      totalCourses: result.totalCourses,
      activeCourses: result.activeCourses,
      upcomingCourses: 0,

      totalReservations: result.totalReservations,
      activeReservations: 0,
      pendingReservations: 0,

      monthlyRevenue: 0,
      totalRevenue: 0,
      totalOutstanding: 0,
    });
  } catch {
    return ServerResult.failure("Failed to fetch dashboard statistics", 500);
  }
}
