---
name: mai-verify
description: Discover and execute repository verification commands for an approved Mai leaf, reporting exact results and gaps.
---

# Mai verification workflow

Use from `mai-delivery` after implementation or a repair. Verify the selected leaf against its acceptance criteria and report actual evidence. Do not edit implementation or ticket scope to make a check pass.

## Discover applicable checks

1. Read the leaf's verification strategy, package manifests, `turbo.json`, workspace configuration, test configuration, relevant source/test directories, and applicable `AGENTS.md`.
2. Inspect the actual Bun/Turborepo scripts and package filters. Do not assume a command exists because a tool is installed or a root script mentions it. Do not add CI-specific scripts or workflows.
3. Select the narrowest relevant deterministic tests first. Then run relevant package typecheck and lint; run build where the changed package/app provides one and the change warrants it. Run integration/migration checks only against disposable test data or isolated temporary resources.
4. Run performance checks only when acceptance criteria or changed runtime behavior justify them, and state measurement conditions. Keep nondeterministic agent evaluations separate from deterministic tests.

## Execute and report

- Execute every selected command; capture the exact command, exit result, and useful failure summary.
- Map results to requirement IDs and acceptance criteria. Report passed, failed, skipped, unavailable, and not configured separately.
- Never claim a check passed without executing it. Do not treat a skipped, absent, or unavailable check as a pass.
- Do not run migrations against user data, destructive commands, production operations, or deployment without explicit authorization. Prefer fixture/temp database paths for migration verification.
- On failure, return the reproduction and evidence to `mai-delivery`; routine implementation failures go to `mai-implement`. Do not silently change acceptance criteria.

After a meaningful fix, rerun affected checks. `mai-delivery` decides whether full verification and fresh independent review are complete and records evidence in Plane. Do not create per-run repository reports.

## Verify checkpoints and the group

Record the starting SHA, reviewed paths and diff identity, commands, results
and omissions for each leaf. Confirm that the proposed checkpoint passes
its prerequisites and cumulative interaction tests on the group branch.
Before a successor starts, verify its predecessor is present and repeat
affected checks on the current cumulative tree. A failed or missing check
blocks advancement.

Before publication and again on integrated main, run the combined acceptance
map, cross-leaf tests and applicable workspace lint, typecheck and build.
Record the exact tree and outcomes. Distinguish cached tasks and placeholders.
For workflow-only changes use static consistency checks and the simulated
transitions in mai-delivery §9. Do not create live fixtures.
