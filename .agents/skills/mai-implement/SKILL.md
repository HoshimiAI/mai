---
name: mai-implement
description: Implement one approved Mai implementation leaf at a time with acceptance-driven TDD, regression coverage, and scoped changes.
---

# Mai implementation workflow

Use only when `mai-delivery` selects one ready implementation leaf and assigns its Plane identifier, approved specification, requirement IDs, acceptance criteria, dependencies, and verification plan. Never select a second leaf or change Plane workflow state from this skill.

## Implement the leaf

1. Read the complete leaf and parent/group context, mapped requirements, approved designs, relevant code, tests, manifests, and nested `AGENTS.md` instructions.
2. Inspect Git state and preserve user changes. Follow `mai-git` for branch safety when delivery authorizes branch preparation; never switch over or stash unrelated changes.
3. Turn every acceptance criterion into behavioral coverage. Add a meaningful test first where practical and run it to observe the expected failure. If test-first work is unsuitable, explain the reason and use the narrowest useful behavioral/integration/manual evidence plan.
4. Implement only the selected leaf's approved behavior. Keep changes cohesive. Add regression tests for the bug or review finding. Do not suppress failures, weaken assertions, alter approved criteria, or absorb unrelated cleanup.
5. Run the focused test during implementation and fix routine failures in this leaf. Refactor when useful while preserving passing behavior. Inspect error paths, boundary cases, data isolation, and compatibility relevant to the criteria.
6. Inspect the complete changed diff, including untracked files. Report changed paths, behavior, tests run, and remaining verification needs to `mai-delivery`.

Return control to `mai-delivery` for full verification, Plane progress/evidence, independent review, repair orchestration, and completion. Do not commit, push, open a PR, merge, deploy, or run destructive/data-changing operations unless the relevant explicit authorization and repository gate are satisfied.
