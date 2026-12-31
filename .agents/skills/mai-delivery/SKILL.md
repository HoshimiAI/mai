---
name: mai-delivery
description: Deliver Mai feature and bug requests autonomously with a Plane-backed specification, dependency-ordered work, TDD, verification, independent review, repair, and final audit.
---

# Mai delivery workflow

Use this workflow for natural-language feature and bug-fix requests that change Mai behavior or code. It is the repository's execution workflow; it is not a promise that every check, external service, or runtime environment is available. Planning-only, research, and explanation requests remain read-only unless the user asks for implementation.

## 1. Resume and inspect

1. Read the root and applicable nested `AGENTS.md` files, this skill, relevant approved designs/specifications, and the current Plane parent and child issues when resuming.
2. Inspect `git status`, branch, recent relevant history, package structure, implementation, tests, and actual commands. Preserve all existing user changes. Never reset, clean, overwrite, or stash unrelated work.
3. If Plane is unavailable, continue read-only inspection and work only on a ticket already confirmed as `In Progress` before the outage. Do not start a new ticket because global WIP cannot be checked. Do not claim an issue or update exists until a tool response confirms it. Preserve unsynchronized notes in the current session; after interruption, recover from Plane and Git evidence, identify any missing evidence, and resynchronize before advancing the ticket. If recovery cannot establish the active ticket or WIP safely, stop before changing files and report the blocker.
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

Use WIP = 1 across **all project work items** in `In Progress` and `In Review` combined, matching `AGENTS.md`. Before starting a Ready item, inspect the project for any active work item. Resume it only when it belongs to the same parent delivery workflow; never start a second ticket during review, repair, re-review, or a blocker. If another request owns WIP, leave this workflow's ticket `Ready` and wait. Keep the parent `Ready` while child tickets are active. After a child meets its implementation gates, transition it `In Progress` → `In Review` and request independent review. `APPROVE` with no unresolved blocking findings may proceed to `Done` only after required checks, merge, and integration are verified. `REQUEST_CHANGES` returns that same ticket to `In Progress`; repair it, rerun affected checks, add a regression test where applicable, then move it back to `In Review` for fresh independent review. Keep the ticket occupying WIP throughout repair and re-review. Do not select another ticket while any blocking finding or required check remains unresolved. After a ticket reaches `Done`, re-read project WIP and dependencies, then select the next dependency-ready `Ready` child. Repeat until none remain. Only then move the parent to `In Progress` for final specification audit; the parent consumes the single WIP slot during that audit. If audit finds a required gap, record or update the gap ticket, return the parent to `Ready`, then start the gap ticket only after checking WIP is clear. After gap tickets complete, repeat the full final audit.

If a required Plane operation fails, inspect the response and current item state before retrying. Continue work that is safe and independent, record the blocker in the current session, and sync when access returns. Never report a successful create/update without a successful tool result.

## 3. Implement each ticket with TDD

For the selected ticket:

1. Read its specification, acceptance criteria, dependencies, and current implementation.
2. Follow `.agents/skills/mai-git/SKILL.md` to inspect Git state and resume or prepare the associated ticket branch safely before implementation. Do not overwrite, stash, or mix user changes.
3. Map each criterion to a deterministic behavioral test. Add or update the test first when practical and run it to confirm it fails for the intended reason.
4. For unsuitable unit-test-first work, use an appropriate integration, browser, behavioral, or manual verification plan and state why.
5. Implement the smallest change that satisfies the criteria. Do not weaken tests, suppress errors, or redefine acceptance to get a pass.
6. Run the focused test, refactor only while behavior remains passing, then run relevant package and repository checks discovered from manifests/configuration. Report exact commands and outcomes. Keep stochastic agent evaluations separate from deterministic tests.
7. Inspect the complete diff for scope, compatibility, privacy, security, error handling, and accidental changes. Follow project-specific database and migration safety rules.
8. Use `.agents/skills/mai-git/SKILL.md` to stage only the scoped paths. Commit and push only after local checks and independent review pass and the user explicitly authorizes each operation.

Follow the repository's Git instructions for work branches and integration. Preserve unrelated changes. Do not commit, push, open a PR, merge, deploy, or run destructive/data-changing operations unless authorized. Human approval is required to merge. Do not mark a ticket Done before its required checks and merge are verified.

## 4. Mandatory independent review

After implementation and relevant verification, move the ticket from `In Progress` to `In Review` and follow `.agents/skills/mai-subagent-review/SKILL.md` for reviewer selection, dispatch, scoped verdicts, and re-review. Every required reviewer must approve before the ticket can pass its review gate. If a role is unavailable/unrecognized, lacks a read-only sandbox declaration, or Codex reports that its read-only sandbox is not enforced, the gate stays incomplete. Record any runtime enforcement verification gap. Do not simulate an independent review or approve the implementation yourself.

## 5. Git and pull request lifecycle

After local verification and the required independent subagent review pass, use
`.agents/skills/mai-git/SKILL.md` for any authorized ticket-branch commit or
push. Use `.agents/skills/mai-pr/SKILL.md` to find and reuse an existing PR,
create one only after separate explicit authorization, and handle GitHub Codex
review as a distinct gate. Record the PR URL and actual check/review evidence
in Plane when available. A review request is not a review result; review
approval must correspond to the current PR head SHA. GitHub or Plane outage,
missing review integration, and missing checks never count as passes.

Keep WIP = 1 across implementation, local testing, independent review, PR
review, repair, and re-review. Do not start another feature ticket while the
active ticket has any unresolved blocking finding or required gate. A repaired
commit requires affected local verification, fresh local subagent review, and
fresh GitHub review for the new head SHA. Mark a PR ready for human merge only
after all applicable gates pass and only when authorized. Never merge
automatically. Keep the Plane ticket `In Review` until merge and integration
are verified; never describe unmerged work as merged or mark it `Done`.

## 6. Repair and track issues

For a failure, reproduce it and identify the root cause. Routine syntax errors and expected red tests stay in the current ticket. For significant runtime errors, regressions, missing behavior, or actionable findings that deserve separate tracking, search Plane first, then create/update a bug or gap ticket and relate it to the parent/current ticket. Add a regression test when applicable.

On `REQUEST_CHANGES`, resolve every blocking finding, rerun affected checks, and follow `.agents/skills/mai-subagent-review/SKILL.md` to request fresh independent review from each affected scope before any Done transition. Keep the ticket In Progress through repair and In Review through re-review. Record low-priority suggestions without blocking when they do not affect requirements, correctness, security, maintainability, or meaningful performance. Avoid stylistic churn. When the same failure recurs, reassess root cause and change approach. After three unsuccessful repair cycles, or sooner for missing authorization, security risk, unavailable credentials/external access, or a material user decision, use the project's `Blocked` state when it exists. If it does not, keep the active item in its current WIP state, record blocker evidence and the concrete next action in Plane, and do not start another ticket. If Plane is unavailable, don't claim a repair/review/state update synced or advance to another ticket.

Only mark an implementation ticket Done when its acceptance criteria pass, applicable tests/typecheck/lint/build/integration checks pass, independent review passes, blocking findings are resolved, relevant performance claims have evidence, and verification is recorded in Plane. A failed or unavailable check is not a pass. Apply the repository Definition of Done where present. A ticket still requiring merge remains In Review until merge and integration are verified.

## 7. Final specification audit

After implementation tickets are complete and no child is active, transition the parent from `Ready` to `In Progress`. Reread the original request and current Plane specification. Verify every requirement against actual code and evidence, inspect integration between tickets, run appropriate repository-wide checks, and record the audit evidence in Plane. When the audit is ready, transition the parent from `In Progress` to `In Review` and follow `.agents/skills/mai-subagent-review/SKILL.md` for reviewer selection and the final independent review of the complete feature. The final reviewer set uses the same verdict gate and must inspect the whole feature diff and evidence.

If the final reviewer returns `APPROVE`, close the parent only after every requirement and final gate passes, all required merges and integration are verified, and the final verification/review summary is stored in Plane. If the final reviewer returns `REQUEST_CHANGES`, keep the parent as the sole WIP item and classify each finding. For a required implementation gap, search Plane for a matching issue, create/update a dependency-ordered child in `Ready`, return the parent to `Ready` to release WIP, and run that child through the full implementation/review loop. After all gap children are Done and no child is active, return the parent to `In Progress`, repeat the complete specification audit, then move to `In Review` for a fresh final review. For an audit-evidence or parent-description correction that needs no child, return the parent to `In Progress`, correct/rerun the relevant evidence, record it in Plane, then move it to `In Review` for fresh independent review. Never carry an earlier approval across a correction. If no actionable tickets remain but a check or review gate is unavailable, keep the parent out of `Done` and record the blocker and next action.

## 8. Finish and report

Report the original goal, delivered requirements, issue identifiers and final states, changed files, exact checks and results, independent review outcome, blockers/limitations, and any unverified criteria. Keep the user-facing summary concise and honest. Never claim runtime behavior from source presence, typechecks, or stories alone.
