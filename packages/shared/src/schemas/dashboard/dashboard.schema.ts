import { z } from "zod";

export const dashboardStatsSchema = z.object({
  totalStudents: z.number().int().nonnegative(),
  activeStudents: z.number().int().nonnegative(),

  totalTeachers: z.number().int().nonnegative(),

  totalCourses: z.number().int().nonnegative(),
  activeCourses: z.number().int().nonnegative(),
  upcomingCourses: z.number().int().nonnegative(),

  totalReservations: z.number().int().nonnegative(),
  activeReservations: z.number().int().nonnegative(),
  pendingReservations: z.number().int().nonnegative(),

  monthlyRevenue: z.number().nonnegative(),
  totalRevenue: z.number().nonnegative(),
  totalOutstanding: z.number().nonnegative(),
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;
