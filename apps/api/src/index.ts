import { Elysia } from "elysia";
import { openapi } from "@elysia/openapi";
import { auth, betterAuthOpenAPI } from "../auth";
import { v1Routes } from "./routes/v1";

const [betterAuthPaths, betterAuthComponents] = await Promise.all([
  betterAuthOpenAPI.getPaths(),
  betterAuthOpenAPI.components,
]);

const app = new Elysia()
  .use(
    openapi({
      documentation: {
        info: {
          title: "Mai API",
          version: "1.0.0",
          description: "API documentation for Mai.",
        },
        paths: betterAuthPaths,
        components: betterAuthComponents,
        tags: [
          { name: "Health", description: "API availability" },
          { name: "Users", description: "User endpoints" },
          { name: "Better Auth", description: "Authentication endpoints" },
        ],
      },
    }),
  )
  .get("/", () => "Hello Elysia", {
    detail: { summary: "Check API health", tags: ["Health"] },
  })
  .mount(auth.handler)
  .use(v1Routes)
  .listen(8000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
