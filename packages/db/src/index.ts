import { Database } from "bun:sqlite"
import { drizzle } from "drizzle-orm/bun-sqlite"
import { migrate } from "./migrate"
import { users, scopes, projects, projectMembers, type Role } from "./schema"
export type { Role } from "./schema"

export function createDatabase(path: string) {
  if (!path.trim()) throw Error("Database path required")
  const db = new Database(path, { create: true, strict: true })
  try {
    db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000")
    if (db.query("PRAGMA foreign_keys").values()[0]?.[0] !== 1)
      throw Error("Foreign keys unavailable")
    if (
      path !== ":memory:" &&
      db.query("PRAGMA journal_mode=WAL").values()[0]?.[0] !== "wal"
    )
      throw Error("WAL unavailable")
    const orm = drizzle(db)
    let ready = false
    function requireMigration() {
      if (!ready)
        throw Error("Successful migration required on this connection")
    }

    function access(actor: string, scope: string) {
      requireMigration()
      if (!actor || !scope) throw Error("Access denied")
      const row = db
        .query<
          { project_id: string | null; role: Role | null },
          [string, string, string]
        >(
          `SELECT s.project_id,
 CASE WHEN s.user_id=? THEN 'owner' ELSE m.role END AS role
 FROM scopes s LEFT JOIN project_members m ON m.project_id=s.project_id AND m.user_id=?
 WHERE s.id=?`
        )
        .get(actor, actor, scope)
      if (!row?.role) throw Error("Access denied")
      return { projectId: row.project_id, role: row.role }
    }
    function ownedProject(actor: string, scope: string) {
      const row = access(actor, scope)
      if (!row.projectId || row.role !== "owner")
        throw Error("Project owner required")
      return row.projectId
    }
    return {
      migrate: () => {
        ready = false
        migrate(db)
        ready = true
      },
      close: () => {
        ready = false
        db.close()
      },
      role: (actor: string, scope: string) => access(actor, scope).role,
      createUser: db.transaction(() => {
        requireMigration()
        const userId = crypto.randomUUID(),
          scopeId = crypto.randomUUID()
        orm.insert(users).values({ id: userId, createdAt: Date.now() }).run()
        orm.insert(scopes).values({ id: scopeId, userId }).run()
        return { userId, scopeId }
      }).immediate,
      createProject: db.transaction((actor: string, name: string) => {
        requireMigration()
        const projectId = crypto.randomUUID(),
          scopeId = crypto.randomUUID()
        orm
          .insert(projects)
          .values({
            id: projectId,
            name,
            ownerUserId: actor,
            createdAt: Date.now(),
          })
          .run()
        orm
          .insert(projectMembers)
          .values({ projectId, userId: actor, role: "owner" })
          .run()
        orm.insert(scopes).values({ id: scopeId, projectId }).run()
        return { projectId, scopeId }
      }).immediate,
      setMember: db.transaction(
        (
          actor: string,
          scope: string,
          user: string,
          role: "viewer" | "editor" | null
        ) => {
          const project = ownedProject(actor, scope)
          if (user === actor) throw Error("Transfer ownership first")
          if (role === null)
            db.run(
              "DELETE FROM project_members WHERE project_id=? AND user_id=?",
              [project, user]
            )
          else if (role === "viewer" || role === "editor")
            db.run(
              "INSERT INTO project_members(project_id,user_id,role) VALUES (?,?,?) ON CONFLICT(project_id,user_id) DO UPDATE SET role=excluded.role",
              [project, user, role]
            )
          else throw Error("Invalid role")
        }
      ).immediate,
      transferOwnership: db.transaction(
        (actor: string, scope: string, user: string) => {
          const project = ownedProject(actor, scope)
          if (user === actor) throw Error("Select another member")
          db.run(
            "UPDATE project_members SET role='editor' WHERE project_id=? AND user_id=?",
            [project, actor]
          )
          if (
            !db.run(
              "UPDATE project_members SET role='owner' WHERE project_id=? AND user_id=?",
              [project, user]
            ).changes
          )
            throw Error("Member required")
          db.run("UPDATE projects SET owner_user_id=? WHERE id=?", [
            user,
            project,
          ])
        }
      ).immediate,
    }
  } catch (e) {
    db.close()
    throw e
  }
}
