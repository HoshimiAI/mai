---
name: mai-design
description: Resolve Mai system or feature architecture through interactive technical discovery, or review existing architecture. Ordinary bugs and well-defined engineering work may bypass it.
---

# Mai Design

## Purpose and boundaries

Use this skill to bridge approved Mai product direction and engineering implementation through technical discovery and architecture design. It supports:

1. **System architecture grill** — define or revise system boundaries and cross-cutting flows.
2. **Feature architecture grill** — design the technical shape of a product feature.
3. **Existing architecture review** — compare the implementation and its constraints with product direction and approved designs; report risks and recommendations.
4. **Architecture decision exploration** — investigate one consequential technical decision and its alternatives.

Do not use it as a required step for routine bugs, maintenance, or already well-defined engineering tasks. Do not implement application code or create or modify Plane work items. Keep continuous Kanban, the WIP limit of one, optional sprint planning, and human approval before merge intact.

## Discovery principles

- Inspect the repository before asking questions. Do not ask for facts available in source, manifests, existing docs, or connected context.
- Ask one meaningful question at a time. After each answer, update the decision map and choose the next question from the remaining uncertainties.
- Ask only questions whose answers could materially change scope, boundaries, data handling, contracts, operations, or verification. Do not force every design through an exhaustive questionnaire.
- When offering alternatives, recommend an option and explain why, its trade-offs, and the conditions that would favor another option.
- Challenge assumptions and surface contradictions with product direction, repository constraints, privacy expectations, or other approved decisions. Do not resolve them by guessing.
- Research unfamiliar or version-sensitive technical questions when needed. Prefer primary sources such as official documentation and papers; distinguish researched facts from design judgment and cite sources in the proposal.
- Prefer the smallest architecture that meets the stated outcome. Do not add frameworks, services, abstractions, or future-proofing without a concrete need.

## Workflow

1. **Select the mode and scope.** Use the user's request to choose one of the four modes. Identify the outcome and affected system or feature; clarify only if the scope cannot be inferred.
2. **Inspect before discovery.** Read `AGENTS.md`, `PROJECT.md`, relevant engineering docs, architecture/feature/decision records, package manifests, source, and tests or operational configuration that bear on the design. Treat `PROJECT.md` as product direction and hypotheses, not evidence of implementation. Read current source to establish what exists.
3. **Map the evidence.** Summarize confirmed implementation, approved decisions, constraints, assumptions, and unresolved questions. Cite repository paths for implementation claims. Mark inferences as inferences.
4. **Grill interactively.** Ask the highest-value unresolved question first, one per turn. Include a recommended answer, rationale, and trade-offs. Continue only while consequential uncertainties remain; do not repeat settled questions or infer an answer from silence.
5. **Explore alternatives and consequences.** For each decision that affects the design, compare viable approaches and trace the relevant logical flows, state/data ownership, persistence, concurrency, security and permission boundaries, privacy, failure handling, and edge cases. Include only areas relevant to this design.
6. **Research when necessary.** Verify unfamiliar, emerging, or version-sensitive technical claims against primary sources. Do not broaden research into a general technology survey.
7. **Synthesize a proposal.** Use only relevant sections from the design outputs below. Separate current implementation, proposed architecture, and decisions already approved. Label unresolved choices explicitly. Use Mermaid when it makes a material flow or state transition clearer.
8. **Request human approval.** Present the complete, reviewable proposal and ask whether to approve it. Do not describe a proposal as an approved decision. Do not write or label a design as approved until the human explicitly approves it.
9. **Record only approved designs.** After approval, save the design in the appropriate repository location: system architecture in `docs/architecture/`, feature designs in `docs/features/`, and discrete architecture decisions in `docs/decisions/`. If the user has not approved it, leave it as an unsaved proposal in chat. Do not create placeholder directories or empty documents.

For **existing architecture review**, report implementation facts, findings, and recommendations separately. A review alone does not authorize changing architecture records; grill any consequential undecided recommendation and record it only after approval.

## Design outputs

Include only sections relevant to the design:

- Problem and scope
- Non-goals
- Component responsibilities
- Logical flows
- State machines
- Data models
- Interfaces and contracts
- Persistence
- Concurrency
- Security and permissions
- Failure handling
- Test and evaluation strategy
- Architectural decisions
- Remaining uncertainties

Each recorded document must make its status clear (`Proposed` or `Approved`) and distinguish:

- **Current implementation:** verified behavior and source references.
- **Proposed architecture:** recommendations not yet accepted.
- **Approved decisions:** choices the human explicitly approved, with rationale and material consequences.

Never label an unresolved choice as approved. Do not invent an approver, approval date, implemented behavior, or decision rationale.

## Integration with Mai engineering

- `mai-refine` consumes relevant approved designs and cites them in Plane work item drafts or authorized Plane writes. An architecture design is not required for every item.
- `mai-develop` and `mai-review` inspect relevant approved architecture documents and ADRs. They treat only approved decisions as constraints, identify conflicts or proposed deviations, and do not silently change an approved design.
- Keep the existing Definition of Ready, Definition of Done, Kanban flow, WIP limit, optional cycles, and human merge approval authoritative. This skill does not change work item state or authorize implementation, commits, publication, or merge.
