---
name: mai-retro
description: Run an evidence-based, blameless retrospective for a Mai work period or optional cycle.
---

# Mai Retro

## Purpose and invocation

Keep this skill available on demand. Use when the user asks to review a completed cycle or any selected period of work, with or without a cycle. Focus on improving the system, not judging individual performance; retrospectives do not imply a weekly commitment or schedule.

## Required inputs

Use the requested cycle or date range (if available), Plane project MAI, relevant completed and carried-over items, blockers, PR/CI evidence, and any developer observations the user provides. A cycle is not required.

## Workflow

1. If a cycle was specified, retrieve it and its items from Plane. Otherwise retrieve relevant items for the selected period. Confirm the project and date range.
2. Gather observable evidence: completed, carried over, cancelled, review time, blocked work, escaped issues, and verification results. Do not invent metrics or infer causation from a small sample.
3. Invite reflection on what helped, what slowed work, and one change to try next time the owner works on Mai.
4. Separate facts, interpretations, and proposed experiments.
5. Recommend at most a few small process experiments with an owner, measure, and review point. Treat the WIP limit as one across In Progress and In Review combined.
6. Prepare a Dots-ready summary if useful; Plane remains authoritative for status.

## Plane operations

Use read operations by default. Create a follow-up work item or update a cycle only when the user explicitly requests it. Never alter completed item history or create a new cycle as a side effect.

## Approval boundaries

Do not assign blame, change scope or status, or write to Plane/Dots without explicit authorization. Do not expose private data in retrospective summaries.

## Expected output

Return evidence, what went well, friction, lessons, and a small set of experiments with measurable follow-up. Label missing data and uncertainty.

## Failure handling

If Plane history, CI data, or observations are unavailable, state that the retrospective is partial. Do not fabricate throughput, estimates, causes, or consensus.

## Verification

Verify the selected cycle or work period and date range before using its data. Check every reported metric against the source and distinguish observed facts from hypotheses.
