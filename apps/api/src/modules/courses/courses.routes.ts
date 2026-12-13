import type { FastifyInstance, FastifyPluginAsync } from "fastify";

import {
  ServerResult,
  createCourseSchema,
  updateCourseSchema,
} from "@training-center/shared";

import * as coursesService from "./courses.service.js";

export const coursesRoutes: FastifyPluginAsync = async (app) => {
  // Get all courses
  app.get("/", async (request, reply) => {


    const result = await coursesService.all(request.user!);

    return reply.status(result.statusCode).send(result);
  });

  // Get course by ID
  app.get<{ Params: { id: number } }>("/:id", async (request, reply) => {


    const result = await coursesService.get(request.user!, request.params.id);

    return reply.status(result.statusCode).send(result);
  });

  // Create course
  app.post("/", async (request, reply) => {


    const parsed = createCourseSchema.safeParse(request.body);

    if (!parsed.success) {
      const result = ServerResult.failure(
        parsed.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", "),
        400,
      );

      return reply.status(result.statusCode).send(result);
    }

    const result = await coursesService.create(request.user!, parsed.data);

    return reply.status(result.statusCode).send(result);
  });

  // Update course
  app.patch<{ Params: { id: number } }>("/:id", async (request, reply) => {


    const parsed = updateCourseSchema.safeParse(request.body);

    if (!parsed.success) {
      const result = ServerResult.failure(
        parsed.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", "),
        400,
      );

      return reply.status(result.statusCode).send(result);
    }

    const result = await coursesService.update(
      request.user!,
      request.params.id,
      parsed.data,
    );

    return reply.status(result.statusCode).send(result);
  });

  // Delete course
  app.delete<{ Params: { id: number } }>("/:id", async (request, reply) => {
    if (!request.user) {
      const result = ServerResult.failure("Authentication required", 401);
      return reply.status(result.statusCode).send(result);
    }

    const result = await coursesService.remove(request.user, request.params.id);

    return reply.status(result.statusCode).send(result);
  });
};
