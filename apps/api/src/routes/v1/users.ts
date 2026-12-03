import { Elysia, t } from "elysia";
import { usersService } from "../../modules/users/users.service";
import { createUserSchema } from "../../modules/users/users.schema";

export const v1UsersRoutes = new Elysia({ prefix: "/users" })
  .get("/", () => usersService.list(), {
    detail: {
      summary: "List users",
      tags: ["Users"],
    },
  })
  .post(
    "/",
    ({ body }) => usersService.create(body),
    {
      body: createUserSchema,
      response: t.Object({
        id: t.String(),
        name: t.String(),
        email: t.String(),
      }),
      detail: {
        summary: "Create a user",
        tags: ["Users"],
      },
    },
  );
