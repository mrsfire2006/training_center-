import type { FastifyInstance } from "fastify";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../auth/auth.js";

type AuthData = NonNullable<Awaited<ReturnType<typeof auth.api.getSession>>>;

declare module "fastify" {
  interface FastifyRequest {
    user: AuthData["user"] | null;
    session: AuthData["session"] | null;
  }
}

export async function registerAuthContext(app: FastifyInstance) {
  app.decorateRequest("user", null);
  app.decorateRequest("session", null);

  app.addHook("preHandler", async (request) => {
    const data = await auth.api.getSession({
      headers: fromNodeHeaders(request.headers),
    });

    request.user = data?.user ?? null;
    request.session = data?.session ?? null;
  });
}
// export async function requireAuth(
//   request: FastifyRequest,
//   reply: FastifyReply,
// ) {
//   if (!request.user) {
//     return reply.code(401).send({
//       message: "Unauthorized",
//     });
//   }
// }
