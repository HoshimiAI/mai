---
name: mai-git
description: Safely prepare, resume, inspect, commit, and push a Mai ticket branch while preserving user changes and enforcing authorization and review gates.
---

# Mai Git workflow

Use this skill from `mai-delivery` after a Plane ticket is selected, or when the
user directly asks for Git work on a Mai ticket. This skill does not authorize
commits, pushes, branch deletion, or other consequential Git operations; follow
the explicit authorization rules in `AGENTS.md`.

## Inspect and associate the work

1. Read applicable `AGENTS.md` files and the ticket's Plane specification,
   acceptance criteria, dependencies, and current state.
2. Before changing branch or index state, inspect `git status --short --branch`,
   the current branch, HEAD, remotes, and relevant recent history. Inspect
   staged, unstaged, and untracked changes. Identify user-owned and unrelated
   changes and preserve them. Do not reset, clean, checkout over, stash, or
   overwrite changes automatically. If safe separation is unclear, stop and
   report the exact conflict.
3. For each approved group use one short-lived branch from latest `main`,
   for example `feat/mai-26-agent-context`. Standalone maintenance uses
   its own ticket ID. Check local and remote branches and PRs first.
   Reuse the verified group branch for successors. Confirm the base against
   the remote and fetch only when authorized. Never push directly to main.
4. Before edits record the group base and leaf starting SHA. Verify earlier
   checkpoints are ancestors and the working tree is safe. Stop on unrelated
   dirty files, ambiguous ancestry or unexpected commits. Never silently
   rebase, reset, stash or rewrite history. A new leaf starts from the
   verified group tip, not a separate branch.

## Stage and verify the exact change

1. Before staging, inspect the complete diff including untracked file names.
   Stage explicit paths belonging to the current ticket only. Never use broad
   staging when unrelated or user changes are present. Reinspect staged and
   unstaged diffs after staging and confirm no unrelated paths are included.
2. Check staged changes for credentials, private data, generated artifacts,
   lockfile churn, and files outside ticket scope. Do not print secret values.
   Use an already installed secret scanner when available; do not install a
   dependency for this check. If a secret may have entered Git history, stop
   and report it without attempting history rewriting.
3. A commit is eligible only after the ticket acceptance criteria pass,
   required local verification passes, and required independent review passes.
   Use Conventional Commits unless the repository defines another format;
   include the Plane identifier in the subject when practical, such as
   `feat(mai-12): add agent runtime`. Never commit during setup/validation when
   the user explicitly prohibited it.
4. Create a commit only after explicit user authorization. Inspect the commit
   and resulting working tree afterward. Do not amend or create a duplicate
   commit to hide an earlier attempt; inspect HEAD and the remote first.

5. Compare the staged diff with the reviewed leaf changes and the resulting
   commit tree with the approved staged tree. Verify parentage, paths and
   clean status. Record the exact SHA in Plane per mai-delivery §3. Without
   permission to commit, keep WIP and stop before publication. Keep changes
   attributable to one leaf per commit.
   Push only after the aggregate gates in mai-delivery §6 pass.

## Push and recover safely

Push only the verified group branch and only after explicit authorization. Never force
push without explicit authorization. Never push `main` directly. If a push is
rejected, inspect remote and local history, identify whether the remote contains
new work, and preserve both sides. Do not force-push, reset, or rewrite history
automatically. If integration is needed, use a safe, reviewable operation and
resolve conflicts without discarding either side; stop and report when intent
or conflict resolution is ambiguous.

On resume, confirm the Plane ticket, current branch, HEAD, upstream, remote
status, working tree, and any existing PR before acting. Reuse the group branch
and continue from its first incomplete gate. Never infer a successful push from
a command attempt: verify the remote branch and report its actual commit SHA.
If Git or remote access is unavailable, continue only safe local work and leave
the push gate incomplete.
