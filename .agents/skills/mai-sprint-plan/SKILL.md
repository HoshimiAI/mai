---
name: mai-sprint-plan
description: Optionally plan a focused Mai cycle from Plane priorities, dependencies, and available capacity.
---

# Mai Sprint Plan

## Purpose and invocation

This is an optional planning skill. Use only when the user asks to plan a cycle or planning period; do not create an implicit weekly commitment or schedule. Produce a feasible plan for a solo developer, not a broad roadmap.

## Required inputs

Use the requested planning period (if any), current Plane project MAI in workspace hoshimiai, optional capacity context, and user-stated priorities. Retrieve candidate items before recommending work. Planning can use Ready items even when no cycle is active.

## Workflow

1. Confirm the authenticated workspace and project identifier.
2. Read Ready items, dependencies, blockers, and current WIP (In Progress plus In Review combined); inspect cycle status only if relevant to the request.
3. Respect the combined WIP limit of one. Recommend starting no item while either In Progress or In Review is occupied.
4. Select only work that meets docs/engineering/definition-of-ready.md. Identify the smallest valuable goal and a realistic outcome for the requested period.
5. Include review, verification, and expected uncertainty in capacity; do not assume missing CI or runtime infrastructure exists.
6. Provide a Dots-ready summary for monitoring, while treating Plane as the source of truth.

## Plane operations

Use Plane reads to inspect work and, if relevant, cycle state. If the user asks only for a proposed plan, do not create a cycle, reorder work, assign items, or change states. Create or update a cycle only when explicitly requested; first check for an existing matching cycle to avoid duplicates. Never enable paid features or create work items as a side effect. Starting a Ready item does not depend on creating a cycle.

## Approval boundaries

Do not change scope, priority, estimates, assignees, dates, or cycle membership without user authorization. Do not create a sprint cycle merely because a plan was requested.

## Expected output

Return the planning goal, selected item(s), why they fit, expected verification, dependencies, risks, and any deferred work. State whether it is a proposal or was saved in Plane, and make clear that the plan is optional.

## Failure handling

If Plane, Dots, capacity, or dependency information is unavailable, say which input is missing. Do not invent estimates or claim a cycle was created. If the Ready queue is empty, recommend refinement rather than silently promoting Backlog items.

## Verification

After an authorized Plane write, retrieve the cycle and included work items. Confirm the dates, requested duration, project, goal, and item states before reporting success.
