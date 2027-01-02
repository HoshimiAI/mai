---
name: mai-review
description: Dispatch a real independent configured Codex reviewer for Mai implementation and return evidence-based blocking findings or approval.
---

# Mai independent review workflow

Use from `mai-delivery` after applicable verification, for each implementation leaf, after meaningful repairs, and for group/parent integration audits. This skill dispatches a real independent reviewer subagent; it does not self-review, implement, modify tickets, or claim a verdict without the subagent's actual response.

## Prepare and dispatch

1. Read the original request, applicable `AGENTS.md`, approved specification (Plane-backed unless the user explicitly authorized bypass), requirement-to-ticket mapping, approved design references, full diff, relevant surrounding code, tests, and exact verification outcomes.
2. Inspect `.codex/config.toml` and `.codex/agents/mai-reviewer.toml`. Confirm the `mai_reviewer` role is configured and its developer instructions prohibit editing files or changing external systems. Do not claim an agent config creates a separate read-only sandbox; use the platform's actual invocation/permission behavior and report any limitation.
3. Dispatch `mai_reviewer` as an actual independent Codex reviewer subagent using the available collaboration/subagent mechanism. Give it the complete context and ask it to review independently. Do not ask it to edit files, change Plane/GitHub, or delegate another reviewer.
4. Collect the subagent's actual final response. If it cannot be invoked, times out without a verdict, or returns no usable evidence, report the review gate as blocked. Never replace it with self-review, another tool, or a simulated review.
5. For security, code-quality, or meaningful performance surfaces, also dispatch the corresponding configured specialist through `mai-subagent-review` and keep the role scopes distinct.

## Require an actionable verdict

The primary reviewer assesses specification coverage, correctness and edge cases, architecture integration, test quality, and verification gaps. Assign security/privacy, code quality, and performance to their configured specialist reviewers through `mai-subagent-review`; do not duplicate those scopes in the primary verdict. The reviewer response must begin with exactly `APPROVE` or `REQUEST_CHANGES`, then give findings in critical/high/medium/low order. Each actionable finding needs evidence, file and line, realistic impact, and a required correction. Separate low-priority suggestions from blockers.

Critical/high findings block. Medium findings block when they affect acceptance, correctness, security, maintainability, or meaningful performance. `mai-delivery` owns classification, repair, state transitions, and completion. Keep the active leaf as the sole WIP owner during repair and require a fresh review after meaningful fixes from every affected reviewer scope. Never carry an approval across changed behavior/evidence or claim review of a different diff/head.

## Return evidence

Return the actual reviewer identity, verdict, findings with evidence, checks/gaps, and any skipped specialists with reasons to `mai-delivery` for Plane recording. For a group audit review the combined group diff and requirement map; for the parent audit review the full approved specification and integrated diff. Do not create a per-run report file.

## Group review boundaries

For each authorized local review provide the active leaf diff from its
starting checkpoint, predecessor evidence and surrounding group changes.
Use mai-subagent-review for role selection and independent verdicts.
Before publication obtain a separate review of the combined main-to-head
diff, including shared paths, cross-leaf behavior and coverage. Repeat for
the integrated group audit. Record actual reviewer scope and revision in
Plane. Re-review affected leaves and the aggregate after meaningful changes.
Remote review of the current PR head is a separate gate.
