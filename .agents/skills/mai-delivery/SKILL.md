---
name: mai-delivery
description: Deliver Mai feature and bug requests autonomously with a Plane-backed specification, dependency-ordered work, TDD, verification, independent review, repair, and final audit.
---

# Mai delivery workflow

Use this workflow for natural-language feature and bug-fix requests that change Mai behavior or code. It is the repository's execution workflow; it is not a promise that every check, external service, or runtime environment is available. Planning-only, research, and explanation requests remain read-only unless the user asks for implementation.

## 1. Resume and inspect

1. Read the root and applicable nested `AGENTS.md` files, this skill, relevant approved designs/specifications, and the current Plane parent and child issues when resuming.
2. Inspect `git status`, branch, recent relevant history, package structure, implementation, tests, and actual commands. Preserve all existing user changes. Never reset, clean, overwrite, or stash unrelated work.
3. If Plane is unavailable, continue safe local inspection and implementation only when scope and authorization are clear. Keep unsynchronized details in the session, state that Plane is unavailable, and resume synchronization later. Do not claim an issue or update exists until a tool response confirms it.
4. Identify the active ticket from Plane and Git evidence. A `Done` state alone is not proof of completion; recheck acceptance evidence and applicable gates.

## 2. Specify and plan in Plane

Before implementation, refine the request into a specification with:

- Goal and scope, including non-goals.
- Functional and relevant non-functional requirements with stable IDs (`R1`, `R2`, ...).
- Observable acceptance criteria mapped to requirement IDs.
- Constraints, dependencies, failure cases, and a verification strategy.

Resolve routine technical choices from the existing architecture. For consequential unresolved architecture, use the repository's design workflow if available; otherwise stop at the material decision and explain it.

Plane Cloud is the source of truth for work items. Search the Mai project for matching parent issues, implementation tickets, and bugs before creating anything. Reuse/update a matching item when appropriate; avoid duplicates. Put the specification, requirements, acceptance criteria, ticket map, dependency map, blockers, progress, review findings, and verification evidence in Plane descriptions/comments. Do not write per-run specs, progress, or reports into the repository.

Create or update one parent issue and split implementation into the smallest useful, dependency-ordered tickets. Make each ticket independently verifiable and map it to requirement IDs. Use native parent-child and dependency relations when the connected Plane tool supports them; otherwise put exact existing issue identifiers in the descriptions. Never invent IDs. Use existing project states and labels.

Apply the repository Definition of Ready when present. Before changing a parent or child from `Backlog` to `Ready`, verify its scope, observable acceptance criteria, dependencies, constraints/privacy needs, and verification plan. Keep unresolved items in `Backlog` and record the concrete blocker. If the Definition of Ready file is absent, use those explicit checks and say the repository document was unavailable. Move the parent to `Ready` once its specification and ticket map pass; move each child to `Ready` only after its dependencies pass and its own readiness checks pass.

Use WIP = 1 across **all project work items** in `In Progress` and `In Review` combined, matching `AGENTS.md`. Before starting a Ready item, inspect the project for any active work item. Resume or unblock it only when it belongs to the same parent delivery workflow. If the active item belongs to another request or owner, do not act on it: keep this workflow's ticket in `Ready`, report that project WIP is occupied, and wait for the active work to clear. Keep the parent in `Ready` while child implementation tickets are active; start the parent's final audit only after no child is active. If the parent audit finds required implementation work, return the parent to `Ready` before moving a gap ticket to `In Progress`. This keeps the parent from consuming a second WIP slot. If no actionable Ready ticket remains, perform the final audit before closing the parent.

If a required Plane operation fails, inspect the response and current item state before retrying. Continue work that is safe and independent, record the blocker in the current session, and sync when access returns. Never report a successful create/update without a successful tool result.

## 3. Implement each ticket with TDD

For the selected ticket:

1. Read its specification, acceptance criteria, dependencies, and current implementation.
2. Map each criterion to a deterministic behavioral test. Add or update the test first when practical and run it to confirm it fails for the intended reason.
3. For unsuitable unit-test-first work, use an appropriate integration, browser, behavioral, or manual verification plan and state why.
4. Implement the smallest change that satisfies the criteria. Do not weaken tests, suppress errors, or redefine acceptance to get a pass.
5. Run the focused test, refactor only while behavior remains passing, then run relevant package and repository checks discovered from manifests/configuration. Report exact commands and outcomes. Keep stochastic agent evaluations separate from deterministic tests.
6. Inspect the complete diff for scope, compatibility, privacy, security, error handling, and accidental changes. Follow project-specific database and migration safety rules.

Follow the repository's Git instructions for work branches and integration. Preserve unrelated changes. Do not commit, push, open a PR, merge, deploy, or run destructive/data-changing operations unless authorized. Human approval is required to merge. Do not mark a ticket Done before its required checks and merge are verified.

## 4. Mandatory independent review

After implementation and relevant verification, request review from an actual Codex subagent. Use the configured `mai_reviewer` role when available; use the performance reviewer as an additional independent review for substantial/performance-sensitive changes. Supply the original specification, requirement-to-ticket mapping, changed files/diff, surrounding code, tests, and exact verification evidence.

The reviewer independently checks acceptance criteria and edge cases; runtime failure, security, authorization, isolation, and privacy; readability, duplication, complexity, architecture, and maintainability; algorithmic/database/frontend performance and measured regressions where relevant; and behavioral coverage, meaningful assertions, integration cases, and false positives. Ask for findings with severity, evidence, affected paths, and required corrections. The implementation agent must not approve its own changes.

If subagents are unavailable, say so. The independent-review gate remains incomplete: do not mark the ticket Done or parent complete. Do not simulate a review or describe a self-review as independent.

## 5. Repair and track issues

For a failure, reproduce it and identify the root cause. Routine syntax errors and expected red tests stay in the current ticket. For significant runtime errors, regressions, missing behavior, or actionable findings that deserve separate tracking, search Plane first, then create/update a bug or gap ticket and relate it to the parent/current ticket. Add a regression test when applicable.

Fix blockers and required findings, rerun affected checks, and request another independent review when a correction changes reviewed behavior. Keep low-priority suggestions non-blocking when they do not affect requirements, correctness, security, maintainability, or meaningful performance. Avoid stylistic churn. When the same failure recurs, reassess the root cause and change the approach. After three unsuccessful repair cycles, or sooner for missing authorization, security risk, unavailable credentials/external access, or a material user decision, use the project's `Blocked` state when it exists. If it does not, keep the item in its current state, record blocker evidence and the concrete next action in Plane, and do not start another ticket while this item still occupies WIP. Preserve completed work and report the blocker.

Only mark an implementation ticket Done when its acceptance criteria pass, applicable tests/typecheck/lint/build/integration checks pass, independent review passes, blocking findings are resolved, relevant performance claims have evidence, and verification is recorded in Plane. A failed or unavailable check is not a pass. Apply the repository Definition of Done where present. A ticket still requiring merge remains In Review until merge and integration are verified.

## 6. Final specification audit

After implementation tickets are complete, reread the original request and current Plane specification. Verify every requirement against actual code and evidence, inspect integration between tickets, run appropriate repository-wide checks, and request a final independent review of the complete feature. Search Plane for existing matching gap/bug tickets before creating or updating follow-up work.

If required work remains, map it to a requirement, update the parent, create/update a dependency-ordered ticket, and repeat the WIP = 1 delivery loop. Close the parent only after every required requirement and final gate passes, all required merges are verified, and the final verification/review summary is stored in Plane.

## 7. Finish and report

Report the original goal, delivered requirements, issue identifiers and final states, changed files, exact checks and results, independent review outcome, blockers/limitations, and any unverified criteria. Keep the user-facing summary concise and honest. Never claim runtime behavior from source presence, typechecks, or stories alone.

