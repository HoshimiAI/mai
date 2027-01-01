import {
  sqliteTable,
  text,
  integer,
  primaryKey,
  unique,
  uniqueIndex,
  index,
  check,
} from "drizzle-orm/sqlite-core"
import { sql } from "drizzle-orm"
const id = () => text("id").primaryKey().notNull()
const created = () => integer("created_at").notNull()
export const users = sqliteTable(
  "users",
  { id: id(), createdAt: created() },
  (t) => [check("user_id_present", sql`length(${t.id})>0`)]
)
// The deferred owner FK and STRICT table options live in the reviewed SQL migration.
export const projects = sqliteTable(
  "projects",
  {
    id: id(),
    name: text("name").notNull(),
    ownerUserId: text("owner_user_id")
      .notNull()
      .references(() => users.id),
    ownerRole: text("owner_role", { enum: ["owner"] })
      .notNull()
      .default("owner"),
    createdAt: created(),
  },
  (t) => [
    check("project_id_present", sql`length(${t.id})>0`),
    check("name_present", sql`length(trim(${t.name}))>0`),
    check("owner_role", sql`${t.ownerRole}='owner'`),
  ]
)
export const projectMembers = sqliteTable(
  "project_members",
  {
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    role: text("role", { enum: ["owner", "editor", "viewer"] }).notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.projectId, t.userId] }),
    unique().on(t.projectId, t.userId, t.role),
    uniqueIndex("one_owner")
      .on(t.projectId)
      .where(sql`${t.role}='owner'`),
    index("memberships").on(t.userId, t.projectId),
    check("valid_role", sql`${t.role} in ('owner','editor','viewer')`),
  ]
)
export const scopes = sqliteTable(
  "scopes",
  {
    id: id(),
    userId: text("user_id")
      .unique()
      .references(() => users.id),
    projectId: text("project_id")
      .unique()
      .references(() => projects.id),
  },
  (t) => [
    check(
      "exclusive_scope",
      sql`(${t.userId} is null) <> (${t.projectId} is null)`
    ),
  ]
)
export type Role = typeof projectMembers.$inferSelect.role
