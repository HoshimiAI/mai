# Definition of Done

A Plane implementation ticket may move to `Done` only when:

- Its acceptance criteria are satisfied and mapped to implementation and verification evidence.
- Applicable focused tests, typecheck, lint, build, integration, and runtime checks pass. Unavailable checks are recorded as unavailable, never as passed.
- The complete diff has been inspected for scope, compatibility, security, privacy, and accidental changes.
- Every required independent reviewer returns `APPROVE`; blocking findings have been corrected and re-reviewed by the affected reviewer scopes.
- Verification results, reviewer verdict, resolved findings, and remaining limitations are recorded in Plane.
- Any required pull request is merged and integration is verified. A ticket awaiting merge remains `In Review`.

Each P-level work group may move to `Done` only after its required implementation leaves are complete and the group integration audit and independent review pass. The parent goal may move to `Done` only after every required group is complete and the full specification audit and independent review pass.
