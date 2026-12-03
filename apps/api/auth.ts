import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { openAPI } from "better-auth/plugins";
import * as schema from "./src/db/auth-schema";
import { db } from "./db";

export const auth = betterAuth({
  basePath: "/api/v1/auth",
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [openAPI()],
});

let openAPISchema: ReturnType<typeof auth.api.generateOpenAPISchema> | undefined;

const getOpenAPISchema = () =>
  (openAPISchema ??= auth.api.generateOpenAPISchema());

export const betterAuthOpenAPI = {
  getPaths: (prefix = "/api/v1/auth") =>
    getOpenAPISchema().then(({ paths }) => {
      const prefixedPaths: typeof paths = Object.create(null);

      for (const path of Object.keys(paths)) {
        const key = `${prefix}${path}`;
        (prefixedPaths as Record<string, unknown>)[key] = paths[path];

        for (const method of Object.keys(paths[path])) {
          const operation = (prefixedPaths as any)[key][method];
          operation.tags = ["Better Auth"];
        }
      }

      return prefixedPaths;
    }) as Promise<any>,
  components: getOpenAPISchema().then(({ components }) => components) as Promise<any>,
} as const;
