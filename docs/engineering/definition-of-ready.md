# Definition of Ready

A Plane work item may move from `Backlog` to `Ready` only when:

- The goal, scope, and non-goals are clear.
- Observable acceptance criteria map to stable requirement IDs where the work has multiple requirements.
- Dependencies are identified and either complete or represented by explicit Plane relations.
- Relevant privacy, security, compatibility, and data constraints are recorded.
- The verification strategy names the applicable tests and checks, or explains why a deterministic test is unsuitable.
- The item is small enough to implement and verify independently.
- No material product or architecture decision remains unresolved.

If any condition is unmet, keep the item in `Backlog` and record the concrete blocker in Plane.
