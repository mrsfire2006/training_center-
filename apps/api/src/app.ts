import Fastify from "fastify";
import cors from "@fastify/cors";
import { fromNodeHeaders } from "better-auth/node";

import { auth } from "./auth/auth.js";
import { registerAuthContext } from "./plugins/auth-context.js";
import { routes } from "./routes.js";
import { startDiscovery } from "./plugins/discovery.js";

const allowedOrigins = [
  "app://bundle",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

const app = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss",
        ignore: "pid,hostname",
      },
    },
  },
});

await app.register(cors, {
  origin: allowedOrigins,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
});

// Better Auth routes
app.route({
  method: ["GET", "POST"],
  url: "/api/auth/*",

  async handler(request, reply) {
    try {
      const url = new URL(request.url, `http://${request.headers.host}`);

      const headers = fromNodeHeaders(request.headers);

      const authRequest = new Request(url.toString(), {
        method: request.method,
        headers,
        ...(request.body ? { body: JSON.stringify(request.body) } : {}),
      });

      const response = await auth.handler(authRequest);

      reply.status(response.status);

      response.headers.forEach((value, key) => {
        reply.header(key, value);
      });

      return reply.send(response.body ? await response.text() : null);
    } catch (error) {
      app.log.error(error, "Authentication Error");

      return reply.status(500).send({
        error: "Internal authentication error",
      });
    }
  },
});

await registerAuthContext(app);
//10.15.222.121:3000
http: app.get("/health", async () => ({
  status: "ok",
  message: "Training Center API is running",
}));

await app.register(routes, {
  prefix: "/api",
});

const start = async () => {
  let stopDiscovery: (() => Promise<void>) | undefined;
  let serverStarted = false;

  app.addHook("onClose", async () => {
    await stopDiscovery?.();
  });
  app.addHook("onRequest", async (request) => {
    if (request.url.startsWith("/api/auth")) {
      app.log.info(
        {
          origin: request.headers.origin,
          host: request.headers.host,
          referer: request.headers.referer,
        },
        "Auth request",
      );
    }
  });

  try {
    await app.listen({
      port: 3000,
      host: "0.0.0.0",
    });

    serverStarted = true;

    stopDiscovery = await startDiscovery(3000);
  } catch (error) {
    app.log.error(error);

    if (serverStarted) {
      await app.close();
    }

    process.exitCode = 1;
  }
};

start();
