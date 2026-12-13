import {
  ServerResult,
  createTeacherSchema,
  updateTeacherSchema,
} from "@training-center/shared";

import * as teachersService from "./teachers.service.js";
import { FastifyPluginAsync } from "fastify";
export const teachersRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/teachers
  app.get("/", async (request, reply) => {
    if (!request.user) {
      const result = ServerResult.failure("Authentication required", 401);

      return reply.status(result.statusCode).send(result);
    }

    const result = await teachersService.all(request.user);

    return reply.status(result.statusCode).send(result);
  });

  // GET /api/teachers/:id
  app.get("/:id", async (request, reply) => {
    if (!request.user) {
      const result = ServerResult.failure("Authentication required", 401);

      return reply.status(result.statusCode).send(result);
    }

    const { id } = request.params as { id: number };

    const result = await teachersService.get(request.user, id);

    return reply.status(result.statusCode).send(result);
  });

  // POST /api/teachers
  app.post("/", async (request, reply) => {
    if (!request.user) {
      const result = ServerResult.failure("Authentication required", 401);

      return reply.status(result.statusCode).send(result);
    }

    const parsed = createTeacherSchema.safeParse(request.body);

    if (!parsed.success) {
      const result = ServerResult.failure(
        parsed.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", "),
        400,
      );

      return reply.status(result.statusCode).send(result);
    }

    const result = await teachersService.create(request.user, parsed.data);

    return reply.status(result.statusCode).send(result);
  });

  // PATCH /api/teachers/:id
  app.patch("/:id", async (request, reply) => {
    if (!request.user) {
      const result = ServerResult.failure("Authentication required", 401);

      return reply.status(result.statusCode).send(result);
    }

    const { id } = request.params as { id: number };

    const parsed = updateTeacherSchema.safeParse(request.body);

    if (!parsed.success) {
      const result = ServerResult.failure(
        parsed.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", "),
        400,
      );

      return reply.status(result.statusCode).send(result);
    }

    const result = await teachersService.update(request.user, id, parsed.data);

    return reply.status(result.statusCode).send(result);
  });

  // DELETE /api/teachers/:id
  app.delete("/:id", async (request, reply) => {
    if (!request.user) {
      const result = ServerResult.failure("Authentication required", 401);

      return reply.status(result.statusCode).send(result);
    }

    const { id } = request.params as { id: number };

    const result = await teachersService.remove(request.user, id);

    return reply.status(result.statusCode).send(result);
  });
};
