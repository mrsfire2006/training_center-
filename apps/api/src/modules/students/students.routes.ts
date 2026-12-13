import type { FastifyPluginAsync } from "fastify";

import * as studentsService from "./students.service.js";

import {
  createStudentSchema,
  ServerResult,
  studentFiltersSchema,
  updateStudentSchema,
} from "@training-center/shared";

export const studentRoutes: FastifyPluginAsync = async (app) => {
  // Get all students
  app.get("/", async (request, reply) => {
    const filters = studentFiltersSchema.parse(request.query);

    const result = await studentsService.allBy(request.user!, filters);

    return reply.status(result.statusCode).send(result);
  });

  // Get student by ID
  app.get<{ Params: { id: number } }>("/:id", async (request, reply) => {
    const result = await studentsService.get(request.user!, request.params.id);

    return reply.status(result.statusCode).send(result);
  });

  // Create student
  app.post("/", async (request, reply) => {
    const parsed = createStudentSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply
        .status(400)
        .send(
          ServerResult.failure(
            parsed.error.issues
              .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
              .join(", "),
            400,
          ),
        );
    }

    const result = await studentsService.create(request.user!, parsed.data);

    return reply.status(result.statusCode).send(result);
  });

  // Update student
  app.patch<{ Params: { id: number } }>("/:id", async (request, reply) => {
    const parsed = updateStudentSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply
        .status(400)
        .send(
          ServerResult.failure(
            parsed.error.issues
              .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
              .join(", "),
            400,
          ),
        );
    }
    const result = await studentsService.update(
      request.user!,
      request.params.id,
      parsed.data,
    );

    return reply.status(result.statusCode).send(result);
  });

  // Delete student
  app.delete<{ Params: { id: number } }>("/:id", async (request, reply) => {
    const result = await studentsService.remove(
      request.user!,
      request.params.id,
    );

    return reply.status(result.statusCode).send(result);
  });
};
