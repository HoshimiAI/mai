---
name: mai-subagent-review
description: Dispatch independent configured Codex reviewer subagents and combine their scoped verdicts for Mai delivery work or a direct review request.
---

# Mai subagent review

Use this skill when `mai-delivery` reaches a review gate or when the user asks for an independent Mai code review. This skill owns reviewer selection, prompt context, dispatch, verdict collection, and review-gate outcome. `mai-delivery` owns implementation, repair, Plane state transitions, and the decision to complete a ticket.

## Prepare review context

Before dispatch, read the applicable `AGENTS.md` and original request. For `mai-delivery`, provide the approved specification (Plane-backed unless the user explicitly authorizes bypassing Plane), acceptance criteria, requirement-to-ticket mapping, relevant approved designs, complete changed diff, surrounding code, focused tests, and exact verification commands and outcomes. For a standalone review, use the user's request and relevant repository instructions as the scope; include any available specification, acceptance criteria, mapping, designs, code, and evidence. If a normally expected artifact is absent, state that gap instead of assuming it exists or inventing criteria. Preserve failed, unavailable, or skipped checks as such. Do not let a reviewer rely only on the implementation agent's summary.

For each selected reviewer, provide the same relevant context and ask for an independent inspection. Run independent reviews in parallel when supported. Tell every reviewer not to edit files, change external systems, delegate another reviewer, or approve work it implemented. An agent file's `sandbox_mode` field or no-edit instruction is not proof that Codex created a separate read-only sandbox; do not claim separate runtime isolation. Report effective permission behavior only when it is actually observable. Never replace an unavailable reviewer with self-review or a simulated review.

## Select reviewer roles

Invoke the configured roles according to their separate responsibilities:

- `mai_reviewer` is required for every implementation ticket. It reviews requirements, functional correctness, edge cases, runtime errors, tests, and verification.
- `mai_security_reviewer` is required for every implementation ticket. It reviews authorization, identity and session boundaries, user-data isolation, privacy, secrets, untrusted input, exposure, external access, and security-relevant recovery. It may report that no material security surface applies, but it still returns a verdict.
- `mai_code_quality_reviewer` is required for every implementation ticket. It reviews readability, naming, cohesion, duplication, unnecessary complexity, ownership, architecture consistency, and maintainability.
- `mai_performance_reviewer` is required when implementation changes runtime behavior or may affect performance. Skip it only when the change has no meaningful runtime performance surface, and state that reason in the combined result.

Keep the roles distinct. Security findings go to `mai_security_reviewer`, code-quality findings go to `mai_code_quality_reviewer`, performance findings go to `mai_performance_reviewer`, and functional/test/verification findings go to `mai_reviewer`. A reviewer may mention a cross-scope observation as a referral, but its verdict applies only to its own scope. The primary reviewer must not spawn duplicate specialist reviews.

For a final feature audit, invoke each role required by the complete feature's surface, not only roles used for the last ticket. Work-group integration audits inspect the combined changes and requirement mapping for that group. For a standalone review request, select reviewers from the requested files and risks, and name any intentionally unselected role and the reason.

## Require structured verdicts

Every invoked reviewer must begin with exactly one verdict: `APPROVE` or `REQUEST_CHANGES`. It must then report:

- Findings in critical, high, medium, low order.
- Evidence and affected file paths with line numbers.
- Realistic impact and required correction for each actionable finding.
- Checks run and verification gaps.
- Non-blocking suggestions separately from blockers.

Use each role's scope-specific blocking criteria. Critical and high findings block. Medium findings block when they affect requirements or materially affect risk within that reviewer's assigned scope. Low suggestions may remain non-blocking when they do not affect requirements or meaningful risk.

The combined gate passes only when every required reviewer returns `APPROVE` and no blocking findings remain. Missing verdicts, missing evidence, unavailable subagents, or unrecognized configured roles leave the gate incomplete. State when runtime permission enforcement is unknown; do not treat a configuration field as proof of a separate sandbox. If a reviewer edits files or changes external state contrary to instructions, stop the review gate and report the event. Do not infer approval.

## Handle rejection and re-review

Any required `REQUEST_CHANGES` blocks ticket completion. Return findings to the implementation orchestrator with severity, evidence, file/line, and required correction. Keep the active ticket as the sole WIP item while it is repaired and reviewed again.

After corrections, rerun affected checks and request a fresh review from each reviewer whose scope or finding changed. If the correction crosses scopes, include every affected specialist. Include `mai_reviewer` when functional behavior, tests, or verification evidence changed. Never carry an earlier approval across a correction that affects that reviewer.

## Return results

Return a compact combined result naming each invoked reviewer, its verdict, blockers and non-blocking suggestions, checks/evidence, skipped roles and reasons, and unresolved limitations. When invoked from `mai-delivery`, provide this result to that skill so it can record the actual outcomes in Plane. Do not create per-run report files in the repository. For a standalone review, return the result in the conversation; change Plane only when the user explicitly requested that update.
