---
name: mai-delivery
description: Deliver an approved Mai plan autonomously through hierarchical Plane leaves, TDD, independent review, repair, authorized Git and PR gates, recovery, and final audit.
---

# Mai delivery workflow

Use only after mai-plan has saved and presented the authorized scope and
the user explicitly approves implementation. Verify the exact group and
leaf IDs covered. Stop at the boundary of that approval. Re-present
material changes or new members before implementation. Respect separate
review, commit, push, PR, human merge, deployment and data permissions.

## 1. Resume and inspect

1. Read root and applicable nested `AGENTS.md`, this skill, `mai-spec`, `mai-implement`, `mai-verify`, `mai-review`, `mai-git`, `mai-pr`, `mai-subagent-review`, approved designs, and the applicable Definition of Ready/Done.
2. Inspect Git status, branch, recent relevant history, repository implementation, tests, and actual commands. Preserve unrelated changes. Do not reset, clean, overwrite, or stash them.
3. Read the approved parent goal, relevant P-level work groups, leaves, dependencies, bugs, descriptions, state, branch/PR links, and recorded evidence from Plane. Search before creating or changing tickets; do not duplicate work.
4. Inspect current code and evidence. A state, schema, scaffold, ticket, test name, or story alone does not establish completed behavior.
5. Identify the active implementation leaf and its first incomplete gate. Resume it when possible; do not repeat completed gates without reason. If the approved scope, WIP ownership (including an empty slot), or current state cannot be established, stop before editing and report the concrete recovery blocker.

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

Apply `docs/engineering/definition-of-ready.md`. A leaf that fails readiness remains out of Ready with a concrete blocker. Apply §3 for dependencies within the same group. Never bypass an external dependency.

## 3. Select and enforce WIP = 1

Count implementation leaves across all MAI groups. Containers never count.
In Progress and plain In Review each consume the single slot. A standalone
maintenance ticket is a one-leaf group. Resume the existing owner first.
If multiple owners or conflicting records appear, freeze selection and
reconcile them without discarding work. Never silently preempt another task.

### Release a verified checkpoint

After §§4–5 pass, obtain explicit permission for the leaf commit. If denied
or missing, remain active in In Review. Use mai-git to verify the commit
matches the reviewed changes. Record the following on the Plane leaf and
confirm it by reading it back. Use existing descriptions or comments,
preserve prior evidence and avoid secrets. No new state or label is needed.

- `Awaiting group merge`, group ID, leaf ID, approved scope and prerequisites.
- Group branch and main base, leaf starting SHA, reviewed diff and paths,
  authorized commit SHA and verified tree.
- Requirement coverage, commands and results including cumulative checks,
  reviewer identities, scoped verdicts, resolved findings and next action.

Only an In Review leaf with this verified record releases WIP. Validate
against the actual approved plan, authorization history, Git and review
evidence, never a marker alone. Check checkpoint ancestry and contents on
the group branch. Later approved descendants are allowed. Missing, stale or
unverifiable evidence blocks selection. Count ambiguous In Review work as
active until reconciled. Never declare a checkpoint Done.

### Select the next action

Recheck Plane project-wide before and after activation. When free, prioritize
queued repairs, then the oldest eligible group audit, then the next approved
Ready leaf in dependency order. Recheck eligibility after each transition.
If no leaf is active, continue eligible group publication or integration
gates. Record blocked groups with reason, owner and next action. Do not
starve older groups or start work outside the approved plan.

Keep dependency links. Within a group, consume a verified checkpoint only
after mai-verify confirms its changes remain present and cumulative checks
pass at the current tip. External prerequisites require verified integration
on main. Mark only the selected leaf In Progress and reserve the slot through
its local review and verified checkpoint.

### Rejection and repair

For local rejection follow §5. For later rejection or invalidated evidence,
freeze the affected group, record impacted leaves and invalidate affected
approvals, downstream eligibility and the combined verdict. Preserve history.
Separate history from eligibility. A confirmed checkpoint can document
completed local work even when later feedback blocks its use. Immediately
suspend rejected waiting leaves and affected waiting successors in Backlog
with reasons, superseding their records without reactivating them. If the
transition fails, freeze selection and reconcile. Preserve unrelated active
work and reserve the next free slot. If an active successor depends on the
repair, stop safely and preserve its work before suspending it. Require
a safe, explicit handoff if its tree is dirty. Recheck WIP. Restore only the first eligible repair through Ready
and In Progress with authorization. Reverify affected successors in order, including unchanged
ones, and refresh the aggregate before proceeding. Never silently reuse a
stale verdict. When the successor needs no edits, verify its existing
authorized commit against the repaired tip, repeat tests and review, and
record both SHAs. Do not manufacture an empty commit.

For a distinct repair search first, link it to the original and group and
record the blocking direction. Obtain scope approval before adding work.
Move an active original to Blocked if available, otherwise Backlog, before
activating its repair. Resume through Ready only when the applicable internal
checkpoint or external integration gate passes.

## 4. Implement and verify each leaf

For the selected leaf, call `mai-implement` with its approved specification, requirement IDs, acceptance criteria, dependencies, verification plan, and relevant code. It owns one-leaf TDD changes and focused behavioral coverage. Then call `mai-verify` to discover and execute actual repository checks against the leaf criteria. Do not skip verification because the implementation agent ran a focused test.

The implementation and verification handoff must:

1. Read the full acceptance criteria, requirement mapping, dependencies, existing evidence, and relevant approved designs.
2. Follow `.agents/skills/mai-git/SKILL.md` to safely resume or prepare the group branch at the verified leaf starting SHA. Keep the active diff isolated from unrelated changes.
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

Use mai-git and §3 for every leaf checkpoint. Once all approved leaves
have verified waiting records, run mai-spec, mai-verify and mai-review on the entire group
against main. Resolve rejected or missing coverage via §3 before publication.
Request explicit authorization for each push and separately for PR creation.
Use mai-pr to reuse or open exactly one group PR targeting main. Recheck
current head reviews and applicable CI after changes. No automatic merge.
Obtain human approval for the exact PR and revision. Keep all waiting leaves
In Review until verified integration.

## 7. Complete leaves, groups, and parent

Verify the merged group content on main and rerun applicable integration checks first. Mark a leaf Done only when its criteria pass, applicable checks pass, independent review passes, blocking findings are resolved, evidence is recorded, and required merge/integration is verified under the Definition of Done. A failed or unavailable check is not a pass. After completion, re-read Plane state and dependencies, confirm WIP is clear, then select the next ready leaf.

After all required leaves close, repeat the group audit with mai-spec,
mai-verify and independent mai-review on the integrated result. Close the
group only on success. Once all groups pass, audit every parent requirement,
dependency, check and review against integrated evidence before closing
the parent. Never close an incomplete or unverifiable scope.

### Findings after merge

Before merge, repair within the authorized group per §3. After merge, keep
the affected group and parent open, or reopen them if already closed.
Preserve original leaf, PR, review and merge history. Block dependent
delivery and closure. Never append work to a merged PR or change the
original bundle retroactively.

For an integration gap, failed audit or post-merge rollback, search for
duplicates and plan a separately approved, linked repair group or standalone
maintenance ticket. Link it as blocking the affected audit, without making
the repair depend on that audit. Record the affected requirements, data
risks, rollback plan and acceptance checks. After plan presentation and
explicit authorization, apply WIP and all normal gates on its own branch
from current main and its own PR. Require separate Git permissions and
human merge approval. Verify repair integration, then repeat affected
leaf checks, group and parent audits and independent reviews against the
corrected tree. A rollback that removes a required capability leaves
the original requirement open until restored or explicitly rescoped.

## 8. Recover interrupted delivery

On resume:

1. Read current Plane parent, groups, leaves, relations, state, comments/findings, and recorded verification/review/PR evidence.
2. Inspect Git branch, HEAD, changes, and existing PR state. Preserve user changes and do not create a duplicate branch or PR.
3. Reconstruct §3 checkpoints, dependency validity and the first incomplete leaf or group gate. Confirm dependencies and WIP before acting.
4. Recheck whether recorded test/review evidence matches current code and PR head. Rerun stale or missing gates and obtain fresh review after changed code.
5. Continue at the first incomplete gate. If records conflict or the active owner is unclear, stop before editing and report the precise evidence needed to recover safely.

Plane is the persistent recovery record. Do not create per-run repository reports. If an external system is unavailable, state the missing capability and do not advance the ticket based on assumptions.

Compare branch base, ordered checkpoints, local changes, remote head, PR
and review history on restart. Stop on disagreement. For rollback propose
an isolated revert of the affected checkpoint or the merged group and
assess dependents and data safety. Require explicit authorization, repeat
affected checks and reviews, and retain prior evidence. Never reset,
stash, rebase or force push as automatic recovery.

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
| Completed group missing requirement | Keep the audit open, integrate a separately approved linked repair per §7, then repeat group and parent audits with fresh review.                                                 |

Also simulate MAI-30 → MAI-31 → MAI-32 in one MAI-26 branch with three
verified checkpoints and one PR. Exercise denied commit, missing records,
stale SHA, invalid ancestry, external dependencies, blocked groups, restart
with conflicting WIP, rejection during another active leaf, failed CI,
rollback and human merge. Assert at most one active owner and no early Done.
Simulate post-merge gaps and rollbacks via §7. Verify separate approval,
new repair PR, preserved history and no closure before successful re-audit.
Record expected and observed outcomes in Plane, without live test resources.

## 10. Final report

Summarize the approved goal, completed requirements, parent/group/leaf identifiers and actual states, changed files, exact verification commands and outcomes, independent reviewer verdicts, PR/merge evidence where applicable, blockers, and unverified criteria. Be explicit when validation was static or simulated rather than a live Plane/GitHub operation. Do not claim runtime behavior based only on source presence, typechecks, or stories.
