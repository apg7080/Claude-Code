# Drills

Rotating exercises that keep your eye and hand sharp. Run via `/drill` in
Claude Code from the `atelier-3d/` directory.

The drill engine (`scripts/drill-rotation.mjs`) picks today's drill based on:
- Day of week (some drills are weekly, some daily)
- Recent drill history (no repeats in 14 days)
- Weak-spot detection from the decision ledger (if you've avoided a
  technique, the engine surfaces it)

## Drill format

Each drill is a markdown file with frontmatter:

```yaml
---
slug: rebuild-hero-from-reference
length: 60min                    # 30min | 60min | 3hr | half-day
cadence: weekly                  # daily | weekly | monthly
skills: [materials, lighting]    # skills/* files this exercises
difficulty: intermediate         # beginner | intermediate | advanced
---
```

Followed by:
- **Goal** — what you'll have learned at the end
- **Reference** — pull from `references/`
- **Constraints** — the rules of the exercise (time, scope, no copying code)
- **Setup** — what to scaffold before starting
- **Steps** — the path through
- **Critique prompts** — what to ask Claude when done

## Rules of all drills

1. **Time-boxed.** When the timer ends, you stop and critique what you have,
   even if unfinished. The point is the eye, not the finish.
2. **No copying code from the reference.** Look, observe, identify the
   technique, then build from scratch in your own way.
3. **Decisions get logged.** Every choice goes to the ledger via `/decide`
   or the auto-logger.
4. **Critique is mandatory.** A drill without `/critique` at the end is a
   wasted drill.

## Adding a drill

Create `drills/<slug>.md` with the frontmatter and sections above. The
rotation engine picks it up automatically.
