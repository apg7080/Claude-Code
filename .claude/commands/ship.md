---
description: Verify, commit, push, PR — and drive the PR to merged or closed
---

Ship the current working-tree changes end to end. The job is not done at
"PR opened" — 4 of this repo's first 5 PRs died as open drafts, and main
carried bugs whose fixes were sitting in one of them. Follow through.

## Steps

1. **Scope check** — `git status` + `git diff`. If the diff mixes unrelated
   concerns, tell me and propose a split; one concern per PR.
2. **Verify first** — for any change under `novamed-*`, run
   `node .claude/scripts/verify-demos.mjs` (or at minimum load the affected
   demo headlessly). For other projects, run whatever check exists. Paste the
   actual result — never an unchecked checklist.
3. **Commit** on a focused branch (`fix/…` or `feature/…`), message states the
   symptom and the cause, like PR #2's ("rename verified-ban state flag").
4. **Push** with `git push -u origin <branch>`, then open the PR. In the body,
   the test plan must be things that were *actually executed*, with boxes
   checked, plus anything explicitly not verified.
5. **Follow through** — subscribe to PR activity. When CI/Pages checks pass and
   there are no requested changes, remind me to merge. If the PR is superseded
   or abandoned, close it and delete the branch rather than leaving a draft.
6. Before finishing, list any *other* open PRs that touch the same files and
   flag conflicts now, not at merge time.
