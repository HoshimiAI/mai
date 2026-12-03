---
name: mai-evaluate
description: Evaluate Mai changes with deterministic engineering checks and separate agent behavior evaluations.
---

# Mai Evaluate

## Purpose and invocation

Use when the user asks whether a Mai change works, is ready, or meets acceptance criteria. This skill evaluates; it does not fix implementation.

## Required inputs

Use the work item, acceptance criteria, target branch or PR, relevant tests, and evaluation data the user authorizes. Inspect the repository for actual scripts and harnesses before proposing commands.

## Workflow

1. Confirm the item and target revision. Read its acceptance criteria and relevant source.
2. Classify evidence:
   - Deterministic engineering checks: unit, integration, API, typecheck, lint, build, and fixed regression tests.
   - Agent behavior evaluations: model-dependent outcomes such as task success, memory recall, tool selection, or safety behavior, which may vary across runs.
3. Run only available, relevant, non-destructive checks. Do not install dependencies or run migrations. Avoid production data and redact secrets.
4. For agent behavior, use a documented fixed scenario set and record model/provider, settings, data, run count, and observed outcomes when those inputs are available. Do not report a single stochastic run as a deterministic guarantee.
5. Compare results with the acceptance criteria and Definition of Done. Identify gaps, regressions, and limitations separately.
6. Recommend pass, conditional pass, or fail with evidence. Do not change code or mark the Plane item Done.

## Plane operations

Read the selected item and status when available. Update Plane with evaluation evidence only when the user explicitly requests that write. Never create cycles or work items as an evaluation side effect.

## Approval boundaries

Evaluation is read-only by default. Ask before using paid model calls, external services, sensitive data, destructive tests, or any write operation not explicitly requested.

## Expected output

List deterministic commands and outcomes separately from agent behavior scenarios and outcomes. Include revision, acceptance criteria coverage, failed or unavailable checks, and a clear conclusion with limitations.

## Failure handling

If a test command is absent, report it as unavailable; do not substitute an invented passing result. If network, credentials, provider, or environment prevents evaluation, identify the blocker. Stop before any unauthorized spend or data mutation.

## Verification

Record exact command outcomes and inspect exit codes. Confirm the tested revision. Treat flaky or nondeterministic results as observations, not stable proof. Do not report a check as passing unless it ran successfully.
