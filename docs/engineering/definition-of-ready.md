# Definition of Ready

Readiness depends on the work item's hierarchy role. A Ready parent goal or P-level group authorizes its approved plan for delivery; it does not claim that the aggregate container is an independently implementable leaf.

## Parent goal / Epic

A parent goal may move from `Backlog` to `Ready` only when:

- Its goal, scope, and non-goals are clear.
- Stable requirement IDs have observable acceptance criteria and map to existing evidence or planned work groups/leaves.
- The hierarchy covers the approved scope without duplicate or unnecessary work.
- Cross-group dependencies, privacy/security/compatibility/data constraints, and verification expectations are recorded.
- No material product or architecture decision remains unresolved.

## Work group / P-level

A P-level group may move from `Backlog` to `Ready` only when:

- Its intended scope and relationship to parent requirements are clear.
- Its requirements map to existing evidence or planned leaves.
- Its leaf decomposition and cross-leaf dependencies are complete enough to execute in dependency order.
- Integration acceptance criteria, relevant constraints, and group audit evidence are defined.
- No material product or architecture decision remains unresolved.

## Implementation leaf

An implementation leaf may move from `Backlog` to `Ready` only when:

- Its goal, scope, and non-goals are clear.
- Observable acceptance criteria map to stable requirement IDs where applicable.
- Dependencies are complete or represented by explicit Plane relations; a dependent leaf does not become Ready while a prerequisite remains incomplete.
- Relevant privacy, security, compatibility, and data constraints are recorded.
- Verification names applicable tests/checks or explains why deterministic testing is unsuitable.
- The leaf is small enough to implement and verify independently.
- No material product or architecture decision remains unresolved.

If any condition for that hierarchy role is unmet, keep the item in `Backlog` and record the concrete blocker in Plane. Do not apply the independent-implementation criterion to aggregate parent goals or P-level groups.
