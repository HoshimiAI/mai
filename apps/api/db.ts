import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import * as schema from "./src/db/schema";

const sqlite = new Database(`${import.meta.dir}/data/mai.sqlite`, {
  create: true,
});

export const db = drizzle({ client: sqlite, schema });
