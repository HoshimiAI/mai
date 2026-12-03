---
name: mai-develop
description: Implement a Ready Mai Plane work item as a small, tested XP slice and prepare its review.
---

# Mai Develop

## Purpose and invocation

Use only for implementing a selected Mai Plane work item. Follow the repository lifecycle and keep the change tied to that item's acceptance criteria.

## Required inputs

Require a Plane item identifier or an unambiguous item selected by the user, authenticated Plane Cloud access to workspace hoshimiai / project MAI, and a usable repository checkout. A complete request to execute this skill authorizes its scoped code changes, short-lived branch, Plane progress updates, commit/push, and pull-request steps. It does not authorize merging.

## Workflow

1. Retrieve the work item. Confirm it belongs to MAI, is Ready, meets docs/engineering/definition-of-ready.md, and has no unresolved blocking dependency. An active cycle is not required. Check the combined In Progress and In Review WIP in Plane; if any item occupies either state, report it and stop before starting this item.
2. Inspect AGENTS.md, relevant source, package manifests, git status, and existing tests. Preserve unrelated changes. If the checkout is dirty in a way that makes branching unsafe, stop and ask how to isolate the work.
3. Confirm the latest `main` is available, then create a short-lived branch from it using the item's Plane identifier, for example `fix/mai-1-api-typecheck`. Move the Plane item to In Progress after work begins.
4. Implement the smallest change that satisfies the acceptance criteria. Prefer existing dependencies and local patterns. Do not fix unrelated audit findings or expand architecture.
5. Use red/green/refactor where applicable: add a focused deterministic test, run it to establish the failure, implement, then rerun it and relevant checks.
6. Run available relevant Bun lint, typecheck, test, and build commands. Inspect which packages each root command actually covers. Do not claim an absent check passed.
7. Request an independent review pass in a fresh context where supported. Provide the reviewer the Plane criteria and diff, but not your expected conclusions. Address or report findings.
8. Inspect the final diff and prepare a concise pull request that references the Plane item, targets `main`, and includes summary, verification, and limitations. Push and open the PR as part of this complete skill workflow. Move the Plane item to In Review and attach the PR and actual verification evidence.
9. Never merge. Verify Done only after a human has merged the PR and required checks are green; then update Plane to Done if authorized by this workflow. Delete the short-lived branch only after merge and integration are verified and the workflow authorizes cleanup.

## Plane operations

Retrieve before implementation; update state and evidence only for this selected item. Do not edit acceptance criteria, priority, ownership, or dependencies unless the user requests it. If the item is cancelled or changes scope, stop and report.

## Approval boundaries

This complete skill invocation authorizes a short-lived branch, scoped source edits, commit, push, pull-request creation, the selected item's progress/evidence updates, and deletion of the short-lived branch after verified integration. It never authorizes merge, deployment, data-destructive migrations, unrelated Plane changes, or changes to project settings. Obtain human approval before merge. If the user's request limits any of these actions, follow the narrower request.

## Expected output

Report the item and branch, files changed, test-first result, checks run with exact outcomes, independent review findings, PR link, Plane state/evidence, and any remaining blockers. Separate completed work from requested follow-up.

## Failure handling

Stop if the item is not Ready, scope is ambiguous, a blocking dependency is unresolved, or a safe branch cannot be created. If a command fails, preserve the output and diagnose only within scope. Do not hide failures, retry external writes blindly, claim an unverified PR, or mark Done before merge verification.

## Verification

Verify the selected work item after each Plane update. Confirm the branch was created from the latest `main`, and the PR targets `main` and references the intended Plane item. Re-run relevant checks after review changes. Verify required CI and merged state through GitHub before any Done transition or branch cleanup. If GitHub or Plane is unavailable, report the unverified step and leave the item in its last verified state.
