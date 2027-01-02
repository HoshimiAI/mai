---
name: mai-spec
description: Define and audit durable Mai specifications with stable requirements, measurable acceptance criteria, and requirement-to-ticket-to-test traceability.
---

# Mai specification workflow

Use this skill from `mai-plan` while refining a plan and from `mai-delivery` before selecting implementation leaves and during the final specification audit. It owns specification completeness and traceability; it does not decide material product/architecture questions for the user, create a separate repository report, or implement behavior.

## Create or refine a specification

1. Read the user request, relevant approved architecture/feature records, applicable `AGENTS.md`, current code and tests, and matching Plane parent/group/leaf items. Separate verified current behavior from proposals and assumptions.
2. Record the goal, scope, explicit non-goals, constraints, privacy/security and compatibility requirements, failure cases, external dependencies, and unresolved decisions.
3. Assign stable requirement IDs (`R1`, `R2`, ...). Keep IDs stable across revisions; do not renumber unaffected requirements. Mark removed or superseded requirements explicitly and preserve the reason.
4. For each requirement, define observable acceptance criteria that identify behavior, relevant boundary/error cases, and evidence. Avoid implementation-only criteria unless the constraint itself is required.
5. Map each requirement to one or more existing Plane tickets or proposed leaves, and to concrete tests/checks/manual evidence. Mark already implemented requirements with code and verification evidence; do not infer completion from issue state or source presence alone.
6. List dependencies and their direction using native Plane relations when available. Identify missing coverage, duplicate mappings, circular dependencies, and requirements with no evidence path.

Resolve routine engineering choices from current architecture. Route unresolved material product or architecture decisions to the user or approved design process. Do not claim agreement that has not been given.

## Persist and audit

Keep per-run specifications, mappings, findings, and audit evidence in Plane, not new repository Markdown/JSON reports. Save/update Plane only when authorized by the planning/delivery workflow. Include the approved design references when they materially constrain work.

At a final audit, reread the original request and approved specification, enumerate every stable requirement, verify its implementation and evidence, inspect the requirement-to-group/leaf map, and identify gaps. Route post-merge gaps through mai-delivery §7. A missing requirement must produce a linked gap leaf (after searching for duplicates) or an explicit blocker; never change the specification to hide a gap. Meaningful acceptance changes require user approval and fresh affected reviews.

Return the requirement IDs, criteria, mappings, gaps, and decision points to the calling skill. Do not mark a ticket complete or claim a check passed; `mai-delivery` owns lifecycle and `mai-verify` owns execution evidence.

## Trace one group

Record the owner, outcome and exclusions. Map each requirement to its
leaf, observable checks, prerequisite IDs and cumulative integration test.
Check both the leaf graph and the graph of cross-group edges for cycles.
Block ambiguous membership or ordering and return it for replanning.

Before publication compare the approved list with every checkpoint and the
entire main-to-head diff. Account for shared files, interactions, missing
coverage and unexpected paths. Reject drift and record affected dependents.
After merge verify equivalent integrated content and rerun relevant checks
before final closure. Keep unrelated maintenance evidence separate.
