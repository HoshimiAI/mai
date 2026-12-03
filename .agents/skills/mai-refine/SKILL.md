---
name: mai-refine
description: Refine Mai ideas and problems into small, testable Plane work items that meet the repository Definition of Ready.
---

# Mai Refine

## Purpose and invocation

Use when the user asks to clarify, split, estimate, or prepare Mai backlog work. This skill refines product scope; it does not implement the item.

## Required inputs

Use the user's problem or goal, relevant product constraints, and any named Plane item. If a target item is supplied, retrieve it from the authenticated Plane Cloud connection and confirm workspace hoshimiai and project MAI before acting.

## Workflow

1. Read the relevant repository source and instructions when code behavior informs the proposal. Check `docs/architecture/`, `docs/features/`, and `docs/decisions/` for relevant approved designs; distinguish them from proposed or stale material.
2. Search Plane for a duplicate or related item before proposing a new one.
3. Clarify the user outcome, boundaries, acceptance criteria, dependencies, privacy impact, and verification approach. If consequential technical choices remain unresolved, recommend `mai-design` before marking the work Ready; do not require it for routine bugs, maintenance, or well-defined tasks.
4. Split oversized work into small independently reviewable slices. Prefer a thin vertical slice over a layer-only task.
5. Map the result to an existing Mai Plane module where appropriate. When an approved design is relevant, cite its repository path in the item draft or authorized Plane item description and state which scope or decisions it informs.
6. Check it against docs/engineering/definition-of-ready.md. Recommend Ready only when every required question is settled; otherwise keep it a Backlog proposal and list the gaps.

## Plane operations

Plane is authoritative for existing item status and content. Read the selected item and relevant dependencies. Create or update a Plane item only when the user asks for that Plane change. Do not create a cycle or work item as an unstated side effect. Use the configured labels and modules rather than inventing duplicates.

## Approval boundaries

Do not implement, reprioritize, assign, change state, or modify Plane without the user's request. Do not infer agreement to external integrations, remote storage, or data collection.

## Expected output

Return a concise item draft or verified Plane update with title, outcome, acceptance criteria, scope boundaries, dependencies, module, verification plan, readiness decision, and relevant approved design references when applicable.

## Failure handling

If Plane is unavailable, report that the item could not be checked or saved and provide a draft clearly marked unsaved. If source or product context is missing, state assumptions and unresolved questions. Do not claim a duplicate check or write succeeded without read-back.

## Verification

Confirm any written Plane item by retrieving it after the write. Check its project, module, labels, acceptance criteria, and state. Do not report unverified fields as saved.
