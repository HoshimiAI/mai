# ADR 0001 — Local SQLite persistence and explicit isolation

**Proposed**. The backend direction in AGENTS.md supersedes the PostgreSQL assumption in PROJECT.md for this design.
The P0 package pins were approved for MAI-25. The decision record awaits review.

## Context

Mai starts as one local assistant per user. Projects need independent visibility and roles.
Login, agent execution and channel activity have different lifetimes. The first email workflow needs durable recovery.

## Decision proposed

Use Bun SQLite with [Drizzle's Bun driver](https://orm.drizzle.team/docs/sqlite/connect-bun-sqlite).
Propose [drizzle-orm 0.45.4](https://registry.npmjs.org/drizzle-orm/0.45.4) at runtime for typed queries
and [drizzle-kit 0.31.11](https://registry.npmjs.org/drizzle-kit/0.31.11) in development for
[SQL generation](https://orm.drizzle.team/docs/drizzle-kit-generate).
These were npm latest stable candidates when inspected. The ORM exports bun-sqlite.
The initial migration uses reviewed SQL. Check generated proposals against it before adopting future migration output.
Defer Better Auth schema until its adapter and version are selected.

Use one local file with mandatory scope keys and repository authorization as defined in
[the schema design](../architecture/database.md). Choose normalized ownership over nullable project filters.
Keep durable execution in the modular monolith. Introduce only identity and scope in the first migration.

## Consequences

Composite keys increase index cost and a project requires transactional owner creation.
SQLite serializes writers. Bound transactions and never hold them across provider calls.
A local file is a trust boundary. Restrict filesystem access including WAL, backups and sidecars.
Review retention, encryption and erasure before storing real email. No implicit export or cross-scope sharing.
Revisit the engine if measured write contention or approved multi-host requirements exceed local operation.
