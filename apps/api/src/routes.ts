import type { FastifyPluginAsync } from "fastify";

import { requireAuth } from "./middlewares/require-auth.js";
import { studentRoutes } from "./modules/students/students.routes.js";
import { teachersRoutes } from "./modules/teachers/teachers.routes.js";
import { coursesRoutes } from "./modules/courses/courses.routes.js";
import { reservationsRoutes } from "./modules/reservations/reservations.routes.js";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes.js";

export const routes: FastifyPluginAsync = async (app) => {
  app.addHook("preHandler", requireAuth);

  await app.register(studentRoutes, {
    prefix: "/students",
  });
  await app.register(teachersRoutes, {
    prefix: "/teachers",
  });
  await app.register(coursesRoutes, {
    prefix: "/courses",
  });
  await app.register(reservationsRoutes, {
    prefix: "/reservations",
  });
  await app.register(dashboardRoutes, {
    prefix: "/dashboard",
  });
};
