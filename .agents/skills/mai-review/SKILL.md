---
name: mai-review
description: Independently review a Mai change against its Plane item, acceptance criteria, and local-first constraints.
---

# Mai Review

## Purpose and invocation

Use when the user requests review of a diff, branch, or pull request. Review for defects and missing evidence; do not implement fixes.

## Required inputs

Use the target diff or PR, its Plane work item when available, relevant source files, and test/check results. Confirm repository and item identity before drawing conclusions.

## Workflow

1. Use a fresh review context where possible: a separate reviewer/subagent or a clean review pass without prior implementation conclusions. If unavailable, disclose that limitation.
2. Retrieve the Plane item and acceptance criteria when access is available.
3. Inspect the complete diff, relevant surrounding code, and relevant approved records in `docs/architecture/`, `docs/features/`, and `docs/decisions/`. Treat proposed or unapproved designs as context, not requirements. For an implementation pull request, verify it references the selected Plane item and targets `main`. Trace affected paths for correctness, authorization, privacy, persistence, and failure behavior. Report deviations from approved decisions or conflicts between the diff and those decisions.
4. Check tests against the behavior changed. Distinguish missing coverage from a verified defect.
5. Report findings first, ordered by severity, with exact file and line references and a concrete failure scenario. Then list questions and residual risks.
6. Do not convert stylistic preferences into blocking findings. Do not modify code, Plane content, or PR state.

## Plane operations

Read the selected work item and relevant dependencies only. Do not change work item state or post comments unless the user explicitly asks for that action.

## Approval boundaries

This is a read-only review. Any fix, commit, push, PR update, merge, or Plane mutation requires a separate explicit request.

## Expected output

Return blocking findings, non-blocking observations, verification evidence inspected, and any limits of the review. If no findings exist, say what was reviewed and which checks were actually observed.

## Failure handling

If the diff, Plane item, or checks cannot be accessed, identify the missing source and limit the conclusion. Do not infer a clean review from a summary or green status alone.

## Verification

Cross-check every finding against the current diff and source. Quote exact paths and line numbers; label unrun or inaccessible checks as unverified.
