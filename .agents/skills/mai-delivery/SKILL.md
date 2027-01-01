---
name: mai-delivery
description: Deliver an approved Mai plan autonomously through hierarchical Plane leaves, TDD, independent review, repair, authorized Git and PR gates, recovery, and final audit.
---

# Mai delivery workflow

Use this workflow when the user explicitly asks to implement an approved scope. For discussion, design, or planning without an implementation request, use `mai-plan` and do not start code changes. This workflow preserves the existing SDD, TDD, independent review, Git, and PR skills. An approved delivery scope authorizes routine in-scope refinement and execution without asking the user to reapprove each leaf; it does not override commit, push, PR creation, merge, deployment, destructive-action, or material scope-change boundaries.

## 1. Resume and inspect

1. Read root and applicable nested `AGENTS.md`, this skill, `mai-spec`, `mai-implement`, `mai-verify`, `mai-review`, `mai-git`, `mai-pr`, `mai-subagent-review`, approved designs, and the applicable Definition of Ready/Done.
2. Inspect Git status, branch, recent relevant history, repository implementation, tests, and actual commands. Preserve unrelated changes. Do not reset, clean, overwrite, or stash them.
3. Read the approved parent goal, relevant P-level work groups, leaves, dependencies, bugs, descriptions, state, branch/PR links, and recorded evidence from Plane. Search before creating or changing tickets; do not duplicate work.
4. Inspect current code and evidence. A state, schema, scaffold, ticket, test name, or story alone does not establish completed behavior.
5. Identify the active implementation leaf and its first incomplete gate. Resume it when possible; do not repeat completed gates without reason. If the approved scope, active leaf, or current state cannot be established, stop before editing and report the concrete recovery blocker.

Plane is the persistent source of truth for approved specs, hierarchy, dependencies, blockers, progress, review findings, verification, and recovery. GitHub is the source of truth for PR and remote-review history. Do not write per-run JSON or Markdown reports into the repository. If Plane is unavailable, continue only work already confirmed active before the outage; do not claim state changes synced or select a new leaf.

## 2. Validate the approved hierarchy

The conceptual hierarchy is:

- Parent goal / Epic.
- Work group / P-level, retaining its established project-plan meaning.
- Independently verifiable implementation leaf.
- Bug / repair ticket when independently trackable.

P0/P1/P2 labels in names are work-group identifiers, not Plane priority values. Keep Plane priority separate. Use Plane's native parent-child and dependency relations when supported; otherwise record exact existing identifiers in descriptions and state the integration limitation. Never invent IDs.

Run `mai-spec` against the approved parent specification and all relevant groups before selecting work. Confirm every requirement maps to evidence or leaves. Each leaf must define goal, scope, requirement IDs, acceptance criteria, dependencies, and verification. Search for existing leaves and recognize completed work to avoid duplicate or unnecessary tasks.

If approved requirements have no leaves, create only the missing, independently verifiable leaves within approved scope. Refine incomplete leaves when needed. Reassess dependencies and cycles. Do not silently mark work complete, alter acceptance criteria, or expand scope to make implementation easier. Ask the user before materially expanding approved scope or resolving a new material product/architecture decision.

Apply `docs/engineering/definition-of-ready.md`. A leaf that fails readiness remains out of Ready with a concrete blocker. A leaf with any incomplete dependency is blocked and cannot start.

## 3. Select and enforce WIP = 1

WIP counts active **implementation leaves** across the MAI project. Parent goals and P-level work groups may remain In Progress while one child leaf is active; their status does not consume another leaf slot. At most one implementation leaf may be active through implementation, testing, independent review, repair, re-review, and applicable PR review.

Before starting a Ready leaf, inspect all active leaves project-wide. Resume the current leaf when it belongs to this delivery; otherwise do not start another. If another delivery owns the slot, leave this plan's leaves Ready and report the blocker. Do not infer that a blocker is gone from a stale local branch or old status.

Choose the next dependency-ready leaf in approved order. Mark only that leaf In Progress. Keep it as the WIP owner until it passes all required gates and the existing completion policy allows Done. Do not start another feature leaf while blocking review findings, required checks, or applicable PR review remain unresolved. Continue automatically through dependency-ready leaves and group audits in the approved scope until the parent audit passes or a concrete blocker requires user input or unavailable external access.

When a distinct repair ticket is necessary, search for an existing matching bug first, link it to the current leaf and parent/group, and record the transfer. Add a blocking dependency from the original leaf to the repair ticket so the original cannot resume early. Before starting the repair, move the original leaf out of `In Progress`/`In Review` to `Blocked` when that state exists, otherwise to `Backlog`. Then start the repair as the sole active leaf; do not run two active implementation leaves. After the repair passes verification and reaches the completion state allowed by policy, recheck WIP and dependencies, move the original leaf to `Ready`, and resume it as the sole active leaf.

## 4. Implement and verify each leaf

For the selected leaf, call `mai-implement` with its approved specification, requirement IDs, acceptance criteria, dependencies, verification plan, and relevant code. It owns one-leaf TDD changes and focused behavioral coverage. Then call `mai-verify` to discover and execute actual repository checks against the leaf criteria. Do not skip verification because the implementation agent ran a focused test.

The implementation and verification handoff must:

1. Read the full acceptance criteria, requirement mapping, dependencies, existing evidence, and relevant approved designs.
2. Follow `.agents/skills/mai-git/SKILL.md` to safely resume or prepare the branch associated with this leaf. Do not mix leaves or user changes on a branch.
3. Map criteria to deterministic behavioral verification, use test-first where practical, and explain alternatives where TDD is unsuitable.
4. Implement the smallest approved change. Keep routine failures in the current leaf; do not weaken tests or rewrite criteria.
5. Run focused and applicable package/repository checks through `mai-verify`. Report exact commands/results and keep stochastic evaluations separate from deterministic tests.
6. Inspect the full diff for scope, compatibility, privacy, security, error handling, performance, and accidental changes. Follow migration and user-data safety requirements.
7. Update the leaf with progress and actual evidence when Plane operations are available. Never claim an update succeeded without a successful response.

## 5. Independent review and repair

After `mai-verify` passes applicable gates, transition the leaf to In Review and invoke `mai-review`, which uses `.agents/skills/mai-subagent-review/SKILL.md` for reviewer selection and scope. The configured reviewer subagents are the review mechanism; provide the complete diff, approved spec, requirement mapping, surrounding code, tests, exact verification outcomes, and gaps. Never simulate independent review or claim a verdict without actual reviewer evidence.

Every implementation leaf requires `mai_reviewer`, `mai_security_reviewer`, and `mai_code_quality_reviewer`. Require `mai_performance_reviewer` when runtime behavior or meaningful performance surface changes; otherwise document why it is skipped. Each required role must return APPROVE with no unresolved blocking findings. An unavailable or invalid configured reviewer leaves the gate incomplete.

On REQUEST_CHANGES, keep the same leaf as WIP owner, transition it to In Progress, classify and record findings, use `mai-implement` to fix blocking issues and add regression coverage where applicable, use `mai-verify` to rerun affected checks, and use `mai-review` for fresh independent review from every affected scope. If a fix changes functional behavior, tests, or evidence, include `mai_reviewer`; cross-scope changes require all affected specialists. Never carry an earlier approval across a meaningful correction.

For newly discovered issues:

- If inside current acceptance criteria, fix within the current leaf.
- If independently trackable, search Plane and update/reuse or create a linked bug ticket; assess whether it must take the single WIP slot as a repair.
- If an approved requirement lacks a leaf, add a linked leaf and reassess dependencies.
- If work materially expands approved scope, pause that work and ask the user. Keep unrelated approved leaves moving only if WIP and dependencies permit.

After three unsuccessful repair cycles, or sooner for missing authorization, security risk, unavailable credentials/external access, or a material user decision, record a concrete blocker. Use the project's Blocked state if it exists; otherwise keep the active leaf in its current active state. Do not start another leaf while the blocker owns WIP.

## 6. Git and PR lifecycle

Follow `.agents/skills/mai-git/SKILL.md` for branch, stage, commit, and push safeguards. Run local verification and independent review before any commit. Commit and push require explicit user authorization for each action; do not infer it from approval to implement.

Use `.agents/skills/mai-pr/SKILL.md` to inspect and reuse an existing PR, create one only after a separate explicit user request, and handle GitHub review as a distinct gate. Do not duplicate branches or PRs. A review request is not review evidence; approval must apply to the current PR head SHA. Resolve blocking PR findings on the active leaf, rerun affected checks, and obtain fresh local and GitHub review evidence for changed code/head as applicable.

Never merge automatically; merge requires human approval. A leaf awaiting required merge and integration remains In Review, keeps the WIP slot, and cannot be marked Done. Never claim a PR, review, check, push, or merge that did not actually occur.

## 7. Complete leaves, groups, and parent

Mark a leaf Done only when its criteria pass, applicable checks pass, independent review passes, blocking findings are resolved, evidence is recorded, and required merge/integration is verified under the Definition of Done. A failed or unavailable check is not a pass. After completion, re-read Plane state and dependencies, confirm WIP is clear, then select the next ready leaf.

When all leaves in a work group are complete, audit the group with `mai-spec` against its approved scope, requirement map, integration boundaries, dependency outcomes, and evidence. Invoke `mai-review` on the combined group changes using reviewer roles required for that surface. Record actual evidence in Plane. If a requirement is missing, create/update a linked gap leaf, return the group to an appropriate non-complete state, and run the gap leaf through the full lifecycle before repeating the group audit. Do not proceed to parent completion with a missing group requirement.

When all groups are complete, run the final audit in `mai-spec` against the full approved specification and requirement map. Run appropriate integration/repository checks through `mai-verify`, inspect the complete feature diff, and invoke `mai-review` with the reviewer set required for the full feature surface. Record evidence and findings in Plane. A gap returns to a linked leaf and requires a fresh complete parent audit and review. Only close the parent after every requirement, group audit, leaf gate, final review, required merge, and integration check is verified. Never mark work Done while a required gate is unavailable.

## 8. Recover interrupted delivery

On resume:

1. Read current Plane parent, groups, leaves, relations, state, comments/findings, and recorded verification/review/PR evidence.
2. Inspect Git branch, HEAD, changes, and existing PR state. Preserve user changes and do not create a duplicate branch or PR.
3. Identify the single active leaf and its first incomplete gate. Confirm dependencies and WIP before acting.
4. Recheck whether recorded test/review evidence matches current code and PR head. Rerun stale or missing gates and obtain fresh review after changed code.
5. Continue at the first incomplete gate. If records conflict or the active owner is unclear, stop before editing and report the precise evidence needed to recover safely.

Plane is the persistent recovery record. Do not create per-run repository reports. If an external system is unavailable, state the missing capability and do not advance the ticket based on assumptions.

## 9. Validate orchestration scenarios

When validating this workflow, simulate transitions in memory or against mock data; do not create real Plane tickets or PRs. Check these cases and report static/simulated results separately from live runtime evidence:

| Scenario                            | Expected behavior                                                                                                                                                                        |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Large P-level with no leaves        | Inspect code and existing tickets, map requirements, then propose/create only useful independent leaves within the approved scope.                                                       |
| Partially completed leaves          | Preserve verified Done work; select the next dependency-ready incomplete leaf and do not duplicate completed responsibilities.                                                           |
| Blocked dependency                  | Keep the dependent leaf out of active work, record the exact prerequisite, and choose another ready leaf only if the single WIP slot is clear.                                           |
| Failed independent review           | Keep the same leaf as WIP owner, repair findings, rerun affected checks, and require fresh review from affected roles.                                                                   |
| Newly discovered bug                | Fix within the current leaf if already accepted; otherwise search/reuse a linked bug and transfer WIP only when the repair needs separate tracking. Ask before material scope expansion. |
| Interrupted delivery                | Recover Plane and Git/PR state, identify the active leaf and first incomplete gate, reject stale evidence, and avoid duplicate branches/PRs.                                             |
| Completed group missing requirement | Fail the group audit, add/update the linked gap leaf, execute its full lifecycle, then repeat group and parent audits with fresh review.                                                 |

## 10. Final report

Summarize the approved goal, completed requirements, parent/group/leaf identifiers and actual states, changed files, exact verification commands and outcomes, independent reviewer verdicts, PR/merge evidence where applicable, blockers, and unverified criteria. Be explicit when validation was static or simulated rather than a live Plane/GitHub operation. Do not claim runtime behavior based only on source presence, typechecks, or stories.
