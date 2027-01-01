import type { Database } from "bun:sqlite"
import foundation from "../migrations/0001_foundation.sql" with { type: "text" }
const migrations = [foundation]
export function migrate(db: Database) {
  db.transaction(() => {
    db.exec(
      "CREATE TABLE IF NOT EXISTS mai_migrations(version INTEGER PRIMARY KEY, checksum TEXT NOT NULL) STRICT"
    )
    const history = db
      .query<{ version: number; checksum: string }, []>(
        "SELECT version, checksum FROM mai_migrations ORDER BY version"
      )
      .all()
    if (history.length > migrations.length)
      throw Error("Newer database version")
    migrations.forEach((sql, i) => {
      const version = i + 1
      const checksum = Bun.SHA256.hash(sql, "hex")
      const prior = history[i]
      if (prior) {
        if (prior.version !== version || prior.checksum !== checksum)
          throw Error("Migration history mismatch")
        return
      }
      db.exec(sql)
      db.run("INSERT INTO mai_migrations VALUES (?,?)", [version, checksum])
    })
    if (db.query("PRAGMA foreign_key_check").get())
      throw Error("Foreign key violation")
  }).immediate()
}
