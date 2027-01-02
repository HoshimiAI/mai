<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Mai repository instructions

## Product boundaries

Mai is an open-source, local-first, always-on personal AI agent. Treat chat as one communication interface, not the system architecture. Agent sessions are managed automatically and are distinct from Better Auth login sessions. Keep personal data local by default. Mobile is outside the initial MVP.

## Repository and technology

The repository uses Bun workspaces and Turborepo; the web app uses Next.js App Router, Base UI, Tailwind CSS v4, and Storybook. The API uses Elysia, Better Auth, Drizzle ORM, and Bun SQLite. Inspect package manifests and the relevant source before relying on these tools. Do not assume a capability exists because a dependency, schema, scaffold, or story exists.

## Architecture boundaries

Keep changes small and aligned with the requested behavior. Separate authentication identity and login sessions from agent runs and agent sessions. Do not make chat the owner of agent lifecycle, memory, scheduling, or persistence. Prefer existing modules and dependencies; do not introduce a new framework or broad abstraction without a concrete need and user approval. Do not describe planned or missing infrastructure as implemented.

For consequential, unresolved system or feature architecture, resolve material product decisions through the user or existing approved design records before implementation; do not claim an unavailable discovery skill exists. Store system architecture in `docs/architecture/`, feature designs in `docs/features/`, and architecture decision records in `docs/decisions/`. Design records must distinguish verified current implementation from proposed architecture and explicitly approved decisions. Only approved decisions constrain implementation; consult relevant records during refinement, development, and review. Reference relevant approved designs in Plane work items when refining them. Routine bugs, maintenance, and well-defined work may bypass design. Design work does not create or change Plane items.

## Plane work item lifecycle

Plane Cloud is the source of truth for work items and their status in workspace hoshimiai, project MAI. GitHub is the source of truth for code, pull requests, and CI. ChatGPT supports product discovery and architecture; Dots supports Kanban monitoring; Codex supports XP engineering.

Use Backlog → Ready → In Progress → In Review → Done. Cancelled remains
terminal. Cycles are optional. Keep at most one implementation, repair or
local leaf review active across MAI. Parents and groups do not count.
In Review counts unless the leaf has a verified `Awaiting group merge`
checkpoint under mai-delivery §3. Never mark a waiting leaf Done.
Follow the Definition of Ready and Definition of Done. Create or change Plane
items only within user-authorized scope or an explicitly invoked workflow
that permits it. Never change Plane configuration as part of delivery.

## Implementation delivery loop

Route natural-language discussion and design requests through `mai-plan` at
`.agents/skills/mai-plan/SKILL.md`; stay in planning mode unless implementation
is explicitly requested. Save the scoped plan in Plane when authorized,
present its exact group membership, dependencies and checks, then obtain
explicit implementation approval. Route approved implementation requests through
`mai-delivery` at `.agents/skills/mai-delivery/SKILL.md`. It owns the SDD
specification, hierarchical Plane work, WIP = 1 leaf orchestration, and final
audit. It coordinates `mai-spec`, `mai-implement`, `mai-verify`, `mai-review`,
`mai-git`, and `mai-pr`; users do not need to invoke supporting skills
individually. `mai-review` uses `mai-subagent-review` for reviewer selection,
dispatch, scoped verdicts, and re-review.
Because this workflow explicitly includes Plane issue search/create/update,
invoking it authorizes those scoped Plane work-item operations. Keep commits,
pushes, PRs, merges, deployments and destructive/data-changing actions behind
their existing authorization boundaries: a commit, push, or PR creation needs
explicit authorization for that action; merge always needs human approval.
Planning and research remain read-only until the user authorizes saving the
plan to Plane. An approved delivery scope authorizes routine in-scope planning
and ticket refinement; it does not authorize commit, push, PR creation, merge,
deployment, or destructive/data-changing actions.

## XP engineering

Prefer thin, end-to-end slices with observable acceptance criteria. The
`mai-delivery` skill defines the implementation and verification loop. Keep
nondeterministic agent behavior evaluations separate from deterministic
software tests.

## Frontend rules

Use the existing shared Base UI components from packages/ui where suitable. Inspect the current wrappers and stories before adding a component; this repository uses Base UI, so do not assume Radix APIs. Use Tailwind CSS v4 conventions and existing tokens. Do not build mobile-specific product flows for the initial MVP.

## Dependencies and lockfile

Prefer dependencies already present. Do not install packages or change versions unless the user asks or the implementation requires it and the user approves. Use Bun for workspace dependency management and update bun.lock whenever dependency manifests change. Do not hand-edit the lockfile.

## Git and pull requests

Keep `main` as the sole permanent integration branch. Use one short-lived
branch from latest main and one PR targeting main for each approved coherent
work group. Reference the group and every leaf. An independent maintenance
ticket can form its own single-leaf group. Keep each change attributable to
one leaf. Delete the group branch only after verified integration and only
when safe and authorized.

Preserve unrelated local changes. Do not commit, push, open a pull request, or merge unless the user explicitly authorizes the relevant action. Open a pull request only after a separate explicit user request. Merging always requires human approval. Never mark work Done before the required checks pass and the merge is verified.

## Definition of Ready

Use docs/engineering/definition-of-ready.md as the readiness gate when the
file is present. A work item that fails the gate stays out of Ready; report
unresolved scope, acceptance, dependency, or privacy questions rather than
guessing.

## Definition of Done

Use docs/engineering/definition-of-done.md as the completion gate when the
file is present. Record actual verification evidence in Plane when the
workflow includes Plane updates. A failed or unavailable check is not a pass.

## Human approval boundaries

Read-only inspection and local verification are allowed when relevant to the request. Ask before destructive data changes, external publication, deployment, or other consequential actions not explicitly requested. Never expose secret values. Do not run migrations against user data without explicit authorization. Never merge without human approval.

## Honest verification

Run the narrowest relevant checks available and report exact command outcomes. State when a check is absent, blocked by network or environment, or excluded by a root script. Do not claim runtime behavior based only on source presence, passing typechecks, or Storybook stories. The known audit gaps are backlog work; do not silently fix them as part of unrelated tasks.
