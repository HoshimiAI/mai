# Mai engineering workflow

## Sources of truth

- **Plane Cloud, hoshimiai / MAI:** work items and workflow status; cycles are optional planning aids.
- **GitHub:** source code, pull requests, and CI.
- **ChatGPT:** product discovery and architecture decisions.
- **Dots:** Kanban flow monitoring when useful.
- **Codex:** XP implementation, review, and verification.

Repository design records live in `docs/architecture/`, `docs/features/`, and `docs/decisions/`. They are versioned with code; each record distinguishes verified current implementation, proposals, and human-approved decisions. `PROJECT.md` remains product direction and is not proof that a feature or architecture exists.

Report connector access failures. Do not treat a chat summary or local branch as authoritative Plane or GitHub state.

## Cadence and flow

Use continuous Kanban flow. Cycles are optional, and a Ready item does not need an active cycle to start. There are no mandatory weekly commitments or development schedule. Maintain a WIP limit of one across In Progress and In Review combined: start a Ready item only when both states are empty. Start an item only when it meets the Definition of Ready.

`main` is the only permanent integration branch. Create a short-lived branch from the latest `main` for the selected Plane work item. Use a type prefix and the Plane identifier in its name, for example `fix/mai-1-api-typecheck` or `feat/mai-12-agent-runtime`. Every implementation pull request must reference its Plane item and target `main`. After merge and verified integration, delete the short-lived branch. Do not require or create a sprint cycle to begin Ready work.

Use `mai-design` as an optional step when system or feature architecture has consequential unresolved questions. Its interactive grill produces a proposal; record it as approved only after explicit human approval. Routine bugs, maintenance, and well-defined work can proceed without it. Design work does not create or change Plane items. When `mai-refine` prepares an item that depends on an approved design, cite that design in the item. `mai-develop` and `mai-review` consult relevant approved designs and ADRs; they surface conflicts instead of silently changing approved decisions.

Move work through Backlog → Ready → In Progress → In Review → Done. Cancelled is a separate terminal state and should be used only when the work is explicitly stopped. Keep the Plane item current with concise progress, blockers, review link, and verification evidence when the user-authorized workflow includes Plane updates.

## XP loop

1. Choose a small, valuable item and confirm its acceptance criteria; consult `mai-design` only when consequential architecture questions remain.
2. Inspect relevant code, approved design records, and existing local conventions.
3. Add a focused deterministic test first when practical.
4. Implement the smallest slice that satisfies the criteria and respects approved decisions.
5. Refactor while keeping behavior verified.
6. Run relevant checks, inspect the diff, and request an independent review.
7. Open a pull request targeting `main` when authorized, reference the Plane item, and move the item to In Review.
8. Mark Done only after required CI checks pass and the merge is verified.

Nondeterministic agent evaluations supplement deterministic tests; they do not replace them. See the [Definition of Ready](definition-of-ready.md) and [Definition of Done](definition-of-done.md).
