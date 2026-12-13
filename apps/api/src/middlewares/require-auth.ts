import type { FastifyReply, FastifyRequest } from "fastify";

import { ServerResult } from "@training-center/shared";

export async function requireAuth(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (!request.user) {
    return reply
      .status(401)
      .send(ServerResult.failure("Authentication required", 401));
  }
}
