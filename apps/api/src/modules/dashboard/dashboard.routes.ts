import { ServerResult } from "@training-center/shared";

import type { FastifyPluginAsync } from "fastify";

import * as dashboardService from "./dashboard.service.js";

export const dashboardRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/dashboard
  app.get("/", async (request, reply) => {

    const result = await dashboardService.get();

    return reply.status(result.statusCode).send(result);
  });
};
