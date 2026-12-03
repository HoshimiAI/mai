# Definition of Done

A Plane work item is Done only when all applicable conditions are verified:

- Its acceptance criteria are met and the implementation stays within scope.
- Relevant deterministic tests pass; new behavior has focused regression coverage where practical.
- Relevant lint, typecheck, build, and security checks pass, or unavailable checks are explicitly documented and accepted by the human owner.
- Privacy and authorization behavior has been reviewed for the changed surface.
- An independent review has no unresolved blocking findings.
- The pull request is merged and required CI checks are verified.
- Documentation and operational notes affected by the change are updated.
- Plane contains concise evidence: pull request, checks run, results, and any accepted limitations.

A source change, open pull request, passing Storybook build, or agent evaluation alone is not sufficient. Never mark Done before merge and required-check verification. If a check cannot run, report the blocker and keep the item out of Done until the human owner resolves or explicitly re-scopes it.
