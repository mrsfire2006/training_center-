import type { FastifyPluginAsync } from "fastify";

import {
  ServerResult,
  createReservationSchema,
  updateReservationSchema,
} from "@training-center/shared";

import * as reservationsService from "./reservations.service.js";

export const reservationsRoutes: FastifyPluginAsync = async (app) => {
  // Get all reservations
  app.get("/", async (request, reply) => {


    const result = await reservationsService.all(request.user!);

    return reply.status(result.statusCode).send(result);
  });

  // Get reservation by ID
  app.get<{ Params: { id: number } }>("/:id", async (request, reply) => {

    const result = await reservationsService.get(
      request.user!,
      request.params.id,
    );

    return reply.status(result.statusCode).send(result);
  });

  // Create reservation
  app.post("/", async (request, reply) => {


    const parsed = createReservationSchema.safeParse(request.body);

    if (!parsed.success) {
      const result = ServerResult.failure(
        parsed.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", "),
        400,
      );

      return reply.status(result.statusCode).send(result);
    }

    const result = await reservationsService.create(request.user!, parsed.data);

    return reply.status(result.statusCode).send(result);
  });

  // Update reservation
  app.patch<{ Params: { id: number } }>("/:id", async (request, reply) => {


    const parsed = updateReservationSchema.safeParse(request.body);

    if (!parsed.success) {
      const result = ServerResult.failure(
        parsed.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", "),
        400,
      );

      return reply.status(result.statusCode).send(result);
    }

    const result = await reservationsService.update(
      request.user!,
      request.params.id,
      parsed.data,
    );

    return reply.status(result.statusCode).send(result);
  });

  // Delete reservation
  app.delete<{ Params: { id: number } }>("/:id", async (request, reply) => {


    const result = await reservationsService.remove(
      request.user!,
      request.params.id,
    );

    return reply.status(result.statusCode).send(result);
  });
};
