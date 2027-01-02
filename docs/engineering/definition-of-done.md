# Definition of Done

A Plane implementation ticket may move to `Done` only when:

- Its acceptance criteria are satisfied and mapped to implementation and verification evidence.
- Applicable focused tests, typecheck, lint, build, integration, and runtime checks pass. Unavailable checks are recorded as unavailable, never as passed.
- The complete diff has been inspected for scope, compatibility, security, privacy, and accidental changes.
- Every required independent reviewer returns `APPROVE`; blocking findings have been corrected and re-reviewed by the affected reviewer scopes.
- Verification results, reviewer verdict, resolved findings, and remaining limitations are recorded in Plane.
- Any required pull request is merged and integration is verified. A ticket awaiting merge remains `In Review`.

Each P-level work group may move to `Done` only after its required implementation leaves are complete and the group integration audit and independent review pass. The parent goal may move to `Done` only after every required group is complete and the full specification audit and independent review pass.

## Waiting and integration

A verified leaf checkpoint under mai-delivery §3 releases active WIP while
the leaf remains In Review. Plain In Review counts as active. Local approvals,
checkpoints and a submitted group PR cannot close a leaf. Before publication,
audit the whole approved group against the specification and review its
combined diff. Require one PR for the group, current-head remote review and
applicable checks, human merge approval and verified main integration.
After merge verify all child changes and tests on the integrated tree,
close qualifying leaves, then complete the group audit and independent
review before closing the group. Keep unresolved work open.
