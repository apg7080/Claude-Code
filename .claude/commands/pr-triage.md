---
description: Sweep open PRs and stale branches; decide merge / rebase / close for each
---

Audit every open PR and remote branch in this repo and drive each one to a
decision. This repo accumulates open drafts (as of July 2026: PRs #1, #3, #4,
#5 — some carrying real fixes that main still lacks).

## For each open PR

1. Fetch its state: age, base freshness (is it based on current main?),
   mergeability, and what files it touches.
2. Diff it against main and classify:
   - **Merge** — still-relevant fix or feature; rebase onto main if stale,
     re-verify (browser smoke for demos), then recommend merging.
   - **Salvage** — the PR as a whole is dead but contains fixes main needs
     (e.g. PR #1's Segoe UI / STAGGER corrections). Cherry-pick just those
     into a fresh small PR and close the original with a comment pointing
     to the successor.
   - **Close** — experiment that ran its course. Close with a one-line reason;
     the branch keeps the code recoverable.
3. Never leave a PR in "open draft, base stale, undecided" — that's the state
   this command exists to eliminate.

## For branches with no PR

List them with last-commit date and whether they're merged. Recommend deletion
for merged ones; ask me about the rest.

## Output

A decision table (PR/branch · age · verdict · action taken or awaiting my
call), then execute the uncontroversial actions (rebases, salvage PRs) and ask
before closing anything with unique unmerged work.
