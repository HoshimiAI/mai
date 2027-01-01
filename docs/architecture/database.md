# Mai local database

**Proposed design** for `@mai-agent/db`. See [decision](../decisions/0001-local-database.md).
At 9cd528a the workspace has no DB package, API, login schema or migration runner.
The approved direction is local-first Bun SQLite and Drizzle, with Better Auth planned.
The MAI-25 working tree implements R1 and R2 in `packages/db`. R3–R8 and authentication remain proposals.
Use `createDatabase(":memory:")` or an application-controlled local path, call `migrate()` on every handle
and call `close()` in finally. A failed migration blocks repository operations on that handle.
Keep files in a private directory. The trusted application supplies the authenticated actor ID.
Only trusted bootstrap code may call createUser. This package does not authenticate callers.
Import the typed tables from `@mai-agent/db/schema`. The reviewed SQL is authoritative for STRICT and the
deferred owner key. Never apply generated schema changes directly. The ledger checks migration history,
not arbitrary manual edits to sqlite_schema.

| Requirement | Boundary | Phase and acceptance |
| --- | --- | --- |
| R1 | Connection, migrations, users | P0. Open and close independent stores, repeat migrations safely, reject orphan identities. Auth later. |
| R2 | Projects, membership, scopes | P0. Enforce exclusive scope ownership and reject unauthorized access after revocation. |
| R3 | Agents | Later. Provision exactly one Mai per personal scope, reject incompatible bot kinds. |
| R4 | Adaptive Context Orchestration | After R3. Reject foreign sessions, snapshots and private memory from another agent. |
| R5 | Events, jobs, tasks, runs | After R2 and relevant R8 sources. Race two workers for one lease. Runs also require R4. |
| R6 | Policy, actions, audit | After R5. Deny stale grants, changed approvals and duplicate effects. |
| R7 | Channels, notifications and feedback | After the corresponding R5/R6 records. Preserve ordering and ownership. |
| R8 | Connections and integration events | Connections follow R2. Add the receipt link once R5 events exist. Reject replay. |

Start with R1–R2 only. Later slices serve personal email intelligence at L0–L2 and explicitly selected L3.
Keep bot execution, autonomous L4, browser and desktop use, mobile, vector search, distributed services and development workflow state outside this migration.

## Ownership and flow

```mermaid
erDiagram
  users ||--o| scopes : personal
  projects ||--o| scopes : project
  projects ||--|{ project_members : contains
  users ||--o{ project_members : joins
  scopes ||--o{ agents : isolates
  agents ||--o{ agent_sessions : manages
  agent_sessions ||--o{ context_snapshots : versions
  context_snapshots ||--o{ context_items : orders
  context_snapshots ||--o{ retrieval_selections : records
  memory_entries ||--o{ retrieval_selections : supplies
  scopes ||--o{ connections : authorizes
  connections o|--o{ events : emits
  events ||--o{ jobs : schedules
  jobs o|--o{ runs : triggers
  tasks o|--o{ runs : tracks
  agent_sessions ||--o{ runs : executes
  runs ||--o{ run_steps : orders
  run_steps ||--o{ actions : reserves
  actions ||--o| approvals : binds
  conversations ||--o{ messages : orders
  notifications ||--o{ feedback : receives
```

## P0 reference SQL

Run the pragma on each new connection before transactions. The rest is a single versioned migration body.
The migration ledger controls replay. No implicit cascading deletes.

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE users (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id)>0),
  created_at INTEGER NOT NULL
) STRICT;
CREATE TABLE projects (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id)>0),
  name TEXT NOT NULL CHECK(length(trim(name))>0),
  owner_user_id TEXT NOT NULL REFERENCES users(id),
  owner_role TEXT NOT NULL DEFAULT 'owner' CHECK(owner_role='owner'),
  created_at INTEGER NOT NULL,
  FOREIGN KEY(id,owner_user_id,owner_role)
    REFERENCES project_members(project_id,user_id,role)
    DEFERRABLE INITIALLY DEFERRED
) STRICT;
CREATE TABLE project_members (
  project_id TEXT NOT NULL REFERENCES projects(id),
  user_id TEXT NOT NULL REFERENCES users(id),
  role TEXT NOT NULL CHECK(role IN ('owner','editor','viewer')),
  PRIMARY KEY(project_id,user_id),
  UNIQUE(project_id,user_id,role)
) STRICT;
CREATE UNIQUE INDEX one_owner ON project_members(project_id) WHERE role='owner';
CREATE INDEX memberships ON project_members(user_id,project_id);
CREATE TABLE scopes (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id)>0),
  user_id TEXT UNIQUE REFERENCES users(id),
  project_id TEXT UNIQUE REFERENCES projects(id),
  CHECK((user_id IS NULL) <> (project_id IS NULL))
) STRICT;
```

Create a user with its personal scope atomically. Create a project, owner membership and project scope in one transaction.
Uniqueness enforces at most one scope. The repository ensures provisioning completes.
Transfer ownership by demoting the old owner, promoting the new member and updating projects in one write transaction.
The deferred FK checks the final owner at commit. Roll back on commit failure.
Keep the redundant triple unique key because SQLite requires an exact referenced key.

Require authenticated actor, explicit scope and capability on every repository operation.
Join personal scopes to the actor or project scopes to current membership. Reject missing scope, revoked membership and unknown roles.
Viewers read shared records, editors also write ordinary shared content and owners manage membership.
No role inherently grants external effects or access to secrets. Recheck actor and policy within the write transaction.
Workers must resolve an authorized principal for the specific scope. Avoid unrestricted database handles in application consumers.
Foreign keys prevent invalid links. They cannot authorize SELECT. Treat local file access as privileged.
No implicit personal-to-project retrieval. Any future delegation requires explicit source and destination authorization,
an approved minimum disclosure and audit in both scopes. Until defined, deny it.

## Target catalog after P0

Every row below includes `id TEXT PRIMARY KEY NOT NULL`, `scope_id TEXT NOT NULL REFERENCES scopes(id)`,
`created_at INTEGER NOT NULL` and UNIQUE(scope_id,id). IDs are opaque and application generated.
Unmarked columns are required TEXT. A trailing ? permits NULL. I means INTEGER.
Times are UTC milliseconds since Unix epoch. No implicit defaults except those stated.
Each arrow is a composite FK (scope_id, column) to (scope_id,id) in the named table.
User links marked U reference users(id) and require actor authorization at write time.
All listed unique keys and lookup indexes start with scope_id unless explicitly global.
Use CHECK for each enum and nonnegative counters, positive versions and ordered time ranges.
References ending in _ref identify local protected content or external identifiers. Never use these as substitutes for internal FK links.
Do not persist raw tokens, passwords, model prompts or provider response bodies in audit or error fields.

### R1 and R3

Defer Better Auth user, account, session and verification definitions to its pinned adapter migration.
Resolve identity mapping there after examining generated schema and credential storage. Do not infer identity from matching email.
Login expiry must never delete an agent session.

- agents — kind (mai, personal_bot, project_bot), name, status (active, disabled, archived), instruction_ref?, instruction_version I.
  Unique partial index on scope_id where kind='mai'. Provision one Mai transactionally.
  Validate kind on insert and update via scope lookup trigger. Require project scope exactly for project_bot.
  Freeze scope ownership and agent scope after creation.

### R4 — Adaptive Context Orchestration

- agent_sessions — agent_id → agents, status (active, idle, closed), revision I default 0, started_at I, last_active_at I, ended_at I?.
  Index (agent_id,status,last_active_at,id). The Session Manager uses Adaptive Hybrid Session and compare-and-swap revision updates.
- context_snapshots — session_id → agent_sessions, version I, summary_ref, provenance_ref. Unique (session_id,version).
  Context Compaction appends a new immutable version and advances revision atomically.
- context_items — snapshot_id → context_snapshots, ordinal I, source_ref, content_hash, memory_id? → memory_entries.
  Unique (snapshot_id,ordinal). Context Assembly preserves source order and hashes. Freeze items with the snapshot.
- memory_entries — agent_id? → agents, kind (fact, preference, episode), value_ref, source_ref, superseded_at I?.
  Index (agent_id,kind,created_at,id) where superseded_at IS NULL. A null agent means explicitly shared within this scope only.
- retrieval_selections — snapshot_id → context_snapshots, memory_id → memory_entries, rank I, reason_ref?.
  Unique (snapshot_id,memory_id) and (snapshot_id,rank). Memory Retrieval checks visibility before reading.
  Guard both item and selection inserts by joining snapshot to session and requiring shared memory or that exact agent.
  Freeze memory ownership and session-agent links. Reject superseded entries for new selections.

### R5 — Durable execution

- events — connection_id? → connections, source_type, source_id, idempotency_key, occurred_at I, received_at I, payload_ref.
  Unique (connection_id,source_type,idempotency_key) for connected sources and (source_type,source_id,idempotency_key)
  where connection_id IS NULL. Index (received_at,id).
- jobs — event_id → events, kind, status (queued, leased, succeeded, failed, dead), available_at I, next_run_at I,
  attempts I default 0, max_attempts I, lease_owner?, lease_expires_at I?, idempotency_key.
  Unique (kind,idempotency_key). Check attempts <= max_attempts and max_attempts > 0.
  Require both lease fields exactly while leased and neither otherwise. Index (status,next_run_at,id) and (status,lease_expires_at,id).
- tasks — requester_id U, owner_id U, parent_id? → tasks, goal_ref, status (open, active, completed, cancelled), due_at I?.
  Reject parent cycles. Index (owner_id,status,due_at,id).
- runs — job_id? → jobs, task_id? → tasks, session_id → agent_sessions, parent_id? → runs, attempt I,
  status (running, succeeded, failed, cancelled), started_at I, completed_at I?.
  Require job or task. Unique (job_id,attempt) for jobs. Index (session_id,started_at,id).
  Reject parent cycles and require completion time only for terminal states.

Insert event and initial job atomically. In BEGIN IMMEDIATE claim a due queued job or expired lease with a conditional
UPDATE RETURNING, checking both time bounds and remaining attempts. Increment attempts on claim.
Fence renewals and completion by scope, owner, unexpired lease and attempt. Release on completion or retry with backoff.
Dead-letter exhausted work. Commit before network calls. A lease alone cannot prevent duplicate provider effects.

### R6 — Effects, authorization and audit

- run_steps — run_id → runs, ordinal I, kind, input_hash, status (pending, running, succeeded, failed).
  Unique (run_id,ordinal).
- actions — step_id → run_steps, kind, payload_ref, payload_digest, effect_key, status (reserved, awaiting_approval,
  dispatching, delivered, delivery_unknown, rejected, failed), receipt_ref?, error_code?.
  Unique (effect_key) and (id,payload_digest). Index (status,created_at,id).
- approvals — action_id → actions, payload_digest, actor_id U, decision (pending, approved, denied, expired),
  decided_at I?, expires_at I. Unique (action_id). Additional FK (scope_id,action_id,payload_digest)
  references actions(scope_id,id,payload_digest). Actor is the designated approver.
- grants — user_id? U, agent_id? → agents, capability, rule (allow, deny, approval), conditions_ref?, version I, expires_at I?.
  Exactly one principal. Unique (user_id,capability,version) or (agent_id,capability,version) via partial indexes.
  Evaluate latest applicable version, reject expired or unreadable conditions, deny wins and default deny.
- activity_events — run_id? → runs, action_id? → actions, actor_id? U, kind, detail_ref?.
  Append only via update/delete rejection triggers. Index (created_at,id). Verify run matches action if both supplied.

Reserve a stable effect key before dispatch, independent of attempt. Bind immutable digest to canonical payload,
destination, capability and policy version. Record approval by conditional pending-to-decided update for the exact actor,
digest and unexpired request. Zero rows means reject. Changed content needs fresh authorization and reservation.
Recheck policy, scope and approval immediately before atomically advancing to dispatching. Persist audit with transition.
Send the provider the same idempotency key where supported. Record receipt on success. A timeout or crash after
dispatch intent leaves delivery_unknown on recovery. Reconcile by receipt or provider lookup before any retry.
Without proof of non-delivery or guaranteed provider deduplication, require human reconciliation.

### R7 and R8 — Interfaces and email

- conversations — channel, external_ref?. Unique (channel,external_ref) when present.
- messages — conversation_id → conversations, ordinal I, content_ref. Unique (conversation_id,ordinal).
- notifications — event_id? → events, action_id? → actions, status (queued, shown, dismissed), content_ref.
  Require at least one source. Index (status,created_at,id).
- feedback — notification_id → notifications, user_id U, kind (accepted, dismissed, corrected), value_ref?.
  Index (notification_id,created_at,id). Learning requires a separate authorized memory write.
- connections — provider, external_account_ref, credential_ref, cursor?, status (active, paused, revoked).
  Unique (provider,external_account_ref). Store secrets in a separate encrypted store.
- integration_events — connection_id → connections, event_id → events, external_id. Unique (connection_id,external_id).
  Add unique (connection_id,id) on events and FK (scope_id,connection_id,event_id) to events(scope_id,connection_id,id).
  Advance the cursor only with durable ingestion. Channel deletion cannot own session or memory deletion.

## Package and migration plan

P0 uses `src/index.ts` for the connection lifecycle and scoped repository,
`src/migrate.ts` for explicit migrate, `src/schema.ts` for P0 types. Repository mutations own immediate transactions. Add domain modules only with their consuming slice.
No import-time I/O or global connection. On open enable and verify foreign_keys, set a bounded busy_timeout
(initially 5000 ms), request WAL for writable local files and check the resulting mode. Keep memory databases separate.
Do not expose raw SQL handles to application consumers.

Version SQL and metadata in `packages/db/migrations/`. Review generated SQL for STRICT, deferred FKs and partial indexes.
Use reviewed custom SQL for unsupported clauses. Under a single writer lock verify history checksums, apply pending
DDL and ledger changes atomically, run foreign_key_check and roll back on error. Fail on changed history.
Never auto-reset an existing file. Require separate authorization before migrating real data.

## Reproducible SQL evidence

Run from repository root. Bun 1.4.5 with SQLite 3.51.0. The two tiny fixture tables exercise scoped references only.
Expected failures in order cover absent owner, dual owner, missing user, duplicate personal scope, cross-user session,
cross-project-boundary session, removing the owner and adding a second owner.
Expected codes are CHECK, CHECK, FOREIGNKEY, UNIQUE, FOREIGNKEY, FOREIGNKEY, FOREIGNKEY, UNIQUE followed by [].

```sh
bun -e '
import {Database} from "bun:sqlite";
const db = new Database(":memory:");
const doc = await Bun.file("docs/architecture/database.md").text();
db.exec(doc.split("```sql\n")[1].split("```")[0]);
db.exec(`INSERT INTO users VALUES ("u1",0),("u2",0);
BEGIN;
INSERT INTO projects(id,name,owner_user_id,created_at) VALUES ("p","Example","u1",0);
INSERT INTO project_members VALUES ("p","u1","owner");
COMMIT;
INSERT INTO scopes VALUES ("a","u1",NULL),("b","u2",NULL),("c",NULL,"p");
CREATE TABLE agents(scope_id TEXT NOT NULL REFERENCES scopes,id TEXT NOT NULL,PRIMARY KEY(scope_id,id));
CREATE TABLE sessions(scope_id TEXT NOT NULL,agent_id TEXT NOT NULL,
 FOREIGN KEY(scope_id,agent_id) REFERENCES agents(scope_id,id));
INSERT INTO agents VALUES ("a","mai");
INSERT INTO sessions VALUES ("a","mai");`.replaceAll("\"",String.fromCharCode(39)));
for (const [sql,expected] of [
 ["INSERT INTO scopes VALUES (1,NULL,NULL)","CHECK"],
 ["INSERT INTO scopes VALUES (2,1,2)","CHECK"],
 ["INSERT INTO scopes VALUES (3,1,NULL)","FOREIGNKEY"],
 ["INSERT INTO scopes VALUES (4,\"u1\",NULL)","UNIQUE"],
 ["INSERT INTO sessions VALUES (\"b\",\"mai\")","FOREIGNKEY"],
 ["INSERT INTO sessions VALUES (\"c\",\"mai\")","FOREIGNKEY"],
 ["DELETE FROM project_members","FOREIGNKEY"],
 ["INSERT INTO project_members VALUES (\"p\",\"u2\",\"owner\")","UNIQUE"]
]) {
  try { db.exec(sql.replaceAll("\"",String.fromCharCode(39))); throw Error("accepted") }
  catch (e) { if(e.code!=="SQLITE_CONSTRAINT_"+expected) throw e; console.log(expected) }
}
const errors=db.query("PRAGMA foreign_key_check").all();
if(errors.length) throw Error(JSON.stringify(errors));
console.log(errors);
db.close()'
```

### Package acceptance

Run `bun test ./packages/db`, `bun run typecheck`, `bun run lint` and `bun run build`.
Confirm Turbo includes the package. Import its public entry from a workspace consumer. Verify fresh memory and
temporary file migration, repeat and reopen, two connections, rollback after a broken migration, owner transfer,
viewer denial and revoked access. Inspect EXPLAIN QUERY PLAN for member lookup and due work.
Later add two-project and same-scope different-agent negatives, immutable snapshots, lease fencing,
recovery after dispatch, altered digest, duplicate callbacks and provider replay. The exercise above does not cover these.
