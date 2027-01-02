---
name: mai-plan
description: Collaboratively inspect Mai and Plane, refine approved product and architecture decisions, and prepare hierarchical implementation plans without starting implementation.
---

# Mai planning workflow

Use this workflow when the user asks to discuss, design, scope, or plan Mai work. Natural-language discussion is planning mode by default. This skill does not start implementation. The user can refine the plan through multiple conversation rounds; preserve earlier decisions and open questions until resolved. Use `mai-spec` to create stable requirements, measurable acceptance criteria, and coverage mappings.

## 1. Inspect current state

1. Read applicable `AGENTS.md` files, relevant approved design records, this skill, and the relevant implementation and tests. Check package manifests and actual commands before describing capabilities.
2. Search the MAI project in Plane for the matching goal, P-level work groups, leaves, bugs, and dependencies. Read descriptions, relations, states, and existing completion evidence. Do not create duplicates.
3. Classify each relevant capability as implemented (with code/evidence), missing, partially implemented, or blocked. A ticket state, schema, dependency, scaffold, or story alone does not prove runtime behavior.
4. Distinguish verified current behavior, approved decisions, proposals, and unresolved material decisions. Resolve routine technical choices from existing architecture. Ask the user about material product, privacy, or architecture choices before treating them as agreed.

If repository or Plane access is unavailable, say what could not be inspected and continue only with independent discussion. Never claim a ticket, relation, or update exists without a successful Plane result.

## 2. Refine collaboratively

Keep an explicit working plan in the conversation and revise it after each user response. Do not treat silence as approval. Track:

- Goal, scope, and non-goals.
- Stable requirement IDs (`R1`, `R2`, ...), with observable acceptance criteria mapped to them.
- Constraints, privacy/security concerns, failure cases, and unresolved decisions.
- Dependencies and the evidence needed to establish them.
- Existing implementation and reusable tickets, including work that should not be repeated.

Do not begin code changes during planning. Hand the saved and presented scope to `mai-delivery` only after explicit implementation approval. If the user requests only a discussion or plan, remain read-only.

## 3. Propose a hierarchical plan

Use this conceptual structure and supported Plane relationships:

- Parent goal / Epic.
- Work group / P-level, preserving the existing P0, P1, P2, ... meaning from the source plan and current tickets.
- Implementation leaf subtasks, each independently implementable and verifiable.
- Bug / repair item only when the issue is independently trackable.

Keep P-level naming separate from Plane's priority field. Prefer native parent-child and dependency relations when available. If a Plane integration lacks a relation operation, record exact identifiers in the descriptions and report that limitation. Never fabricate issue IDs or dependency completion.

Split work when responsibilities can be implemented and verified independently. Avoid subtasks for completed work and avoid fragmentation that creates coordination without independent acceptance. Each implementation leaf must record:

- Goal and scope, including exclusions where needed.
- Requirement IDs.
- Observable acceptance criteria.
- Dependencies and their blocking direction.
- Verification strategy with concrete commands or manual evidence.

Map every requirement to one or more leaves or to evidence that it is already satisfied. Identify dependency cycles and resolve the plan before calling it ready. Apply the Definition of Ready dependency gates. Never start blocked leaves.

## 4. Save approved planning state

Planning and refinement stay in conversation until the user authorizes saving or updating Plane. A direct request to save, create, or update the plan is authorization for those scoped Plane operations. Do not infer authorization to implement from plan approval alone.

Before saving, search again for matching items, reuse or update existing items where appropriate, and preserve completed implementation. Store the agreed specification, stable requirements, acceptance criteria, hierarchy, requirement-to-leaf map, dependencies, blockers, and verification strategy in Plane. Create or update the parent/work groups/leaves only within the agreed scope. Use the project's existing states and labels, and apply `docs/engineering/definition-of-ready.md` by hierarchy role: parent/group readiness approves the mapped plan; leaf readiness requires independent implementability and satisfied prerequisites.

Planning is complete only when scope, non-goals, decisions, dependencies, leaf criteria, and verification are clear. Unresolved material decisions or blocked dependencies stay explicit; do not mark affected work Ready. Return the Plane identifiers and any remaining blockers to the user.

## Present the group before implementation

Group by one reviewable outcome. Record the owner, included IDs, exclusions,
internal order, external prerequisites, evidence map, combined checks and
rollback in Plane within the approved planning scope. Use mai-spec to detect
cycles even after collapsing leaves into groups. Split or reorder only with
approval. Keep unrelated maintenance separate, even if it blocks publication.
A standalone fix uses its own ticket as both group and leaf.

Show the saved IDs, scope, blockers, proposed branch and one PR targeting
main. Ask for explicit implementation permission for that plan. A request
to continue planning, a Ready state or permission to save tickets cannot
authorize implementation. Re-present changed membership before adding work.
Handle review requests, commits, pushes, PR creation and merge at their
own authorization boundaries.
