import { Elysia } from "elysia";
import { v1UsersRoutes } from "./users";

export const v1Routes = new Elysia({ prefix: "/api/v1" })
  .get("/", () => ({ version: 1 }), {
    detail: {
      summary: "Get API version",
      tags: ["Health"],
    },
  })
  .use(v1UsersRoutes);
