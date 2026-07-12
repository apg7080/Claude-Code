# Claude Code usage review — July 12, 2026

## Where this data comes from (and an important caveat)

`/insights` was run in this session, but this is an ephemeral cloud container —
it can only see its own session, so the local report came back empty
("0 sessions analyzed"). Your real transcript history lives on the machines
where you run Claude Code. **To get the full transcript-level report, run
`/insights` in a local terminal session** — cloud/web sessions will always
show near-zero.

Everything below is instead reconstructed from the durable record: this repo's
git history, all five PRs, the branches, the deployed code on `main`, and the
session artifacts embedded in PR bodies (Jan–Jun 2026). That record turned out
to be plenty.

## The timeline

| When | What | Outcome |
|---|---|---|
| Apr 2–3 | NovaMed editor prototype, 4-demo suite, Pages deploy | Committed direct to main |
| Apr 5 | PR #1 — QA pass + demo rebuilds (font fixes, timing fixes, tour.js) | **Still open, never merged** |
| Apr 19–20 | PR #2 — billing demo collapsed-section fix | **Merged same day** ✅ |
| May 10 | PR #3 — Chef Marco meal planner | Open draft, 2 months stale |
| May 23 | PR #4 — Atelier 3D craft system (skills, drills, commands) | Open draft |
| Jun 5 | PR #5 — eggs-on-toast recipe | Open draft |

## Broad themes

### 1. Generation outruns integration (the #1 finding)

Four of five PRs are still open. This isn't just clutter — it has already cost
you correctness: **`main` today still contains bugs that PR #1 fixed 3 months
ago.** Verified right now on `main`:

- `novamed-core/components.css:97` — `font-family: 'Segoe UI', var(--font)` (PR #1 removed this)
- `novamed-demos/billing-codes/scenes.js` — `STAGGER = 150` (PR #1 corrected to 120)
- Header comment in that same file documents 200/300/500/100 while the code declares 300/500/800/150

Meanwhile PR #2 fixed the billing demo by editing `scenes.js` — the same file
PR #1 rewrites — so PR #1 now conflicts with main and would partially revert
the merged fix if merged blindly. This is the compounding cost of open drafts:
they rot, then they bite.

**Habit to adopt:** every session that opens a PR ends with a merge/close
decision, not with "PR created." `/pr-triage` (new command) exists to clear
the current backlog and `/ship` bakes follow-through into future sessions.

### 2. Claude sessions start cold every time

There was no CLAUDE.md, no `.claude/` directory, nothing persistent. Every
session re-derived the design system, the timing conventions, the run
commands — and sometimes derived them differently (that's exactly how the
comment/constant drift and the Segoe UI regressions happen: each session
invents its own canon). The new `CLAUDE.md` + `novamed-design-standards`
skill make the conventions load automatically.

### 3. Test plans are written, not executed

Every PR has a thorough, well-written test plan. Every checkbox in every one
of them is unchecked. PR #2 — the only merged PR — is also the only one whose
body says "**Verified** in-browser on the live GitHub Pages build" in the past
tense. That correlation is the lesson: verification-before-PR is what turns
generated code into shipped code. The `demo-verify` skill +
`verify-demos.mjs` script make execution cheaper than writing the checklist.

### 4. One repo, four unrelated projects, one public deploy

Recipes, a meal planner, a 3D design methodology, and healthcare-UI
prototypes share a repo named "Claude-Code" — and
`.github/workflows/pages.yml` publishes the **entire repo root** to public
GitHub Pages on every push to main. Anything merged becomes public, including
things you may think of as personal (meal plans, recipes). Recommendations:

- Spin experiments into their own repos (Claude Code on the web can create
  them), or at minimum change `pages.yml` to deploy only the `novamed-*`
  paths.
- Per-project repos also mean per-project CLAUDE.md, which is where most of
  the context value comes from.

### 5. You build meta-tooling but don't adopt it

PR #4 (Atelier) contains 7 skill files, 4 slash commands, drill-rotation and
pattern-detection engines — an entire self-improvement system for design
taste — sitting unmerged and unused. The pattern: elaborate scaffolding built
in one burst, then never wired into daily use. The counter-move in this PR is
deliberate smallness: 4 commands, 2 skills, 1 hook, each targeting a defect
class you have actually shipped. Adopt these, and only grow them when one
earns it.

## Deep lessons (specific and technical)

1. **The `verified-ban` bug is a naming-system bug, not a typo.** A component
   class (collapsible banner) doubled as a plausible state name. The fix that
   sticks is the convention — JS-toggled classes are `is-*`, period — now in
   CLAUDE.md, the skill, and enforced mechanically by the PostToolUse hook.
2. **Comment/constant drift is a generated-code signature.** Claude writes a
   beautiful header comment, then a later session edits constants without
   touching the comment. Anything documented twice will diverge; the QA
   command checks the two against each other.
3. **Your best session was your smallest.** PR #2: one symptom, root-cause
   diagnosis (class collision measured at 37px vs 494px), in-browser
   verification, merged in 10 minutes. Your worst outcomes came from broad
   "consistency pass" bundles that were too big to review, so they were never
   merged. Aim every session at PR #2's shape.
4. **Direct-to-main and via-PR workflows are mixing.** April 2–3 work went
   straight to main; April 5's QA of that work went to a PR that stalled.
   Pick one lane (PRs, given Pages auto-deploys main) and let `/ship` run it.
5. **New finding from building the verify tooling: all four demos have a hard
   runtime dependency on cdnjs.** `anime.js` loads from
   `cdnjs.cloudflare.com`; when that's blocked (this sandbox, and typically
   hospital/corporate networks — NovaMed's actual audience), every demo throws
   `ReferenceError: anime is not defined` and the animation freezes, while the
   static layout still renders — so a quick glance looks fine. Vendor
   `anime.min.js` into `novamed-core/vendor/` and reference it relatively,
   like the core CSS already is. This is exactly the class of bug that only
   surfaces through instrumented verification, never through reading code.

## What was prepared for your review (this PR)

| Asset | Type | What it does |
|---|---|---|
| `CLAUDE.md` | Context | Repo map, run/verify commands, conventions, workflow rules |
| `/qa-demos` | Command | Design-QA pass over the 6 defect classes you've shipped |
| `/new-demo` | Command | Scaffold a demo matching the established pattern, verified before "done" |
| `/ship` | Command | Verify → focused commit → PR → drive to merged/closed |
| `/pr-triage` | Command | Clear the stale-PR backlog; merge/salvage/close every open item |
| `novamed-design-standards` | Skill | Auto-loads token/naming/timing/reuse rules when touching NovaMed files |
| `demo-verify` | Skill | Headless browser smoke-check discipline; no more unchecked test plans |
| `.claude/hooks/lint-novamed.sh` | Hook (PostToolUse) | Blocks hardcoded fonts and component-class-as-state-flag at edit time |
| `.claude/settings.json` | Config | Wires the hook; pre-allows the safe read-only commands |

## Suggested first moves after merging

1. Run `/pr-triage` — salvage the Segoe UI + STAGGER fixes out of PR #1 into a
   small PR, then close #1; decide #3/#4/#5.
2. Run `/qa-demos` once to get a clean baseline.
3. Run `/insights` on your local machine for the transcript-level view this
   environment can't see.
4. Decide whether meal-planner/Atelier/recipes deserve their own repos before
   anything else merges to the publicly-deployed main.
