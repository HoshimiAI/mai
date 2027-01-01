import { Database } from "bun:sqlite"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { test, expect } from "bun:test"
import { createDatabase } from "@mai-agent/db"
test("explicit migration and personal isolation", () => {
  const db = createDatabase(":memory:")
  try {
    expect(() => db.createUser()).toThrow()
    db.migrate()
    db.migrate()
    const a = db.createUser(),
      b = db.createUser()
    expect(db.role(a.userId, a.scopeId)).toBe("owner")
    expect(() => db.role(b.userId, a.scopeId)).toThrow()
  } finally {
    db.close()
  }
})
function temporary(run: (file: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "mai-db-"))
  try {
    run(join(dir, "test.sqlite"))
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
test("WAL, isolation, revocation, ownership transfer and reopen", () =>
  temporary((file) => {
    let newOwner: string, projectScope: string
    const first = createDatabase(file),
      second = createDatabase(file)
    const inspect = new Database(file)
    try {
      first.migrate()
      second.migrate()
      expect(inspect.query("PRAGMA journal_mode").get()).toEqual({
        journal_mode: "wal",
      })
      for (const db of [first, second])
        expect(() => db.createProject("missing", "x")).toThrow(/FOREIGN KEY/)
      const a = first.createUser(),
        b = second.createUser()
      const p = first.createProject(a.userId, "p"),
        q = first.createProject(a.userId, "q")
      expect(() => first.role(a.userId, "")).toThrow()
      expect(() =>
        first.setMember(a.userId, a.scopeId, b.userId, "editor")
      ).toThrow()
      expect(() =>
        first.transferOwnership(a.userId, p.scopeId, b.userId)
      ).toThrow()
      expect(first.role(a.userId, p.scopeId)).toBe("owner")
      first.setMember(a.userId, p.scopeId, b.userId, "viewer")
      expect(second.role(b.userId, p.scopeId)).toBe("viewer")
      expect(() => second.role(b.userId, q.scopeId)).toThrow()
      expect(() =>
        second.setMember(b.userId, p.scopeId, a.userId, null)
      ).toThrow()
      first.setMember(a.userId, p.scopeId, b.userId, null)
      expect(() => second.role(b.userId, p.scopeId)).toThrow()
      first.setMember(a.userId, p.scopeId, b.userId, "editor")
      expect(() =>
        second.transferOwnership(b.userId, p.scopeId, a.userId)
      ).toThrow()
      first.transferOwnership(a.userId, p.scopeId, b.userId)
      expect(second.role(a.userId, p.scopeId)).toBe("editor")
      expect(() =>
        first.setMember(a.userId, p.scopeId, b.userId, null)
      ).toThrow()
      inspect.exec("PRAGMA foreign_keys=ON")
      expect(() =>
        inspect.run("DELETE FROM project_members WHERE project_id=?", [
          p.projectId,
        ])
      ).toThrow()
      expect(() =>
        inspect.run("INSERT INTO scopes VALUES ('bad',?,?)", [
          a.userId,
          p.projectId,
        ])
      ).toThrow(/CHECK/)
      expect(() =>
        inspect.run("INSERT INTO scopes VALUES ('bad',NULL,NULL)")
      ).toThrow(/CHECK/)
      expect(() =>
        inspect.run("INSERT INTO scopes VALUES ('bad',?,NULL)", [a.userId])
      ).toThrow(/UNIQUE/)
      expect(() =>
        inspect.run(
          "UPDATE project_members SET role='owner' WHERE project_id=?",
          [p.projectId]
        )
      ).toThrow(/UNIQUE/)
      expect(inspect.query("PRAGMA foreign_key_check").all()).toEqual([])
      expect(
        JSON.stringify(
          inspect
            .query(
              "EXPLAIN QUERY PLAN SELECT project_id FROM project_members WHERE user_id=?"
            )
            .all(a.userId)
        )
      ).toContain("memberships")
      newOwner = b.userId
      projectScope = p.scopeId
    } finally {
      first.close()
      second.close()
      inspect.close()
    }
    const reopened = createDatabase(file)
    try {
      reopened.migrate()
      expect(reopened.role(newOwner, projectScope)).toBe("owner")
    } finally {
      reopened.close()
    }
  }))
test("DDL and history roll back together, drift fails closed", () =>
  temporary((file) => {
    const db = createDatabase(file),
      inspect = new Database(file)
    try {
      inspect.exec("CREATE TABLE projects(dummy TEXT)")
      expect(() => db.migrate()).toThrow(/already exists/)
      expect(
        inspect.query("SELECT name FROM sqlite_master WHERE type='table'").all()
      ).toEqual([{ name: "projects" }])
      inspect.exec("DROP TABLE projects")
      db.migrate()
      inspect.exec("UPDATE mai_migrations SET checksum='changed'")
      expect(() => db.migrate()).toThrow(/history/)
    } finally {
      db.close()
      inspect.close()
    }
  }))

test("independent handles require successful migration before access", () =>
  temporary((file) => {
    const a = createDatabase(file),
      b = createDatabase(file),
      inspect = new Database(file)
    try {
      a.migrate()
      const u = a.createUser()
      expect(() => b.role(u.userId, u.scopeId)).toThrow(/migration/i)
      b.migrate()
      expect(b.role(u.userId, u.scopeId)).toBe("owner")
      inspect.exec("UPDATE mai_migrations SET checksum='invalid'")
      expect(() => b.migrate()).toThrow(/history/)
      expect(() => b.createUser()).toThrow(/migration/i)
      expect(() => b.createProject(u.userId, "test")).toThrow(/migration/i)
      expect(() => b.role(u.userId, u.scopeId)).toThrow(/migration/i)
    } finally {
      a.close()
      b.close()
      inspect.close()
    }
  }))

test("project invariants and indexed authorization lookup", () =>
  temporary((file) => {
    const db = createDatabase(file),
      inspect = new Database(file)
    try {
      db.migrate()
      const u = db.createUser(),
        p = db.createProject(u.userId, "Demo")
      expect(() => db.setMember(u.userId, p.scopeId, u.userId, null)).toThrow()
      expect(() =>
        db.setMember(u.userId, p.scopeId, "missing", "editor")
      ).toThrow(/FOREIGN KEY/)
      expect(() => db.createProject(u.userId, "   ")).toThrow()
      expect(() =>
        inspect.run("INSERT INTO scopes VALUES ('duplicate',NULL,?)", [
          p.projectId,
        ])
      ).toThrow(/UNIQUE/)
      expect(() =>
        inspect.run("UPDATE project_members SET role='admin'")
      ).toThrow(/CHECK/)
      const plan = inspect
        .query(
          "EXPLAIN QUERY PLAN SELECT m.role FROM scopes s LEFT JOIN project_members m ON m.project_id=s.project_id AND m.user_id=? WHERE s.id=?"
        )
        .all(u.userId, p.scopeId)
      expect(JSON.stringify(plan)).toContain("SEARCH s")
      expect(JSON.stringify(plan)).toContain("SEARCH m")
    } finally {
      db.close()
      inspect.close()
    }
  }))
