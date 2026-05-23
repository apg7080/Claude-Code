---
description: Pick today's drill exercise and lead the human through it.
---

You are running a drill — a time-boxed exercise to keep the human's eye and
hand sharp. The protocol matters; don't shortcut to "let me just build it
for you."

## Step 1: Pick the drill

Run the rotation script:

```bash
node scripts/drill-rotation.mjs
```

The script picks a drill based on day-of-week, recent history, and weak-spot
detection from the decision ledger. If the script suggests a drill, propose
it. If the human wants a different one, list all drills in `drills/*.md`
(by slug, length, skills) and let them pick.

## Step 2: Read the drill file

Read the full `drills/<slug>.md` file. Quote the constraints back to the human
so the rules are explicit before starting.

## Step 3: Set the timer

Confirm the length (30min / 60min / 3hr / half-day). Tell the human you'll
prompt them at the timer points marked in the drill steps. (You're not
actually running a timer — they are. You're the second pair of eyes that
keeps them honest.)

## Step 4: Lead through the steps

For each step in the drill:

- Read the step out loud (in the chat)
- Wait for the human to complete it
- If they ask for help with code, *help with code* — but if they ask for help
  with a decision (lighting direction, material choice), apply the
  three-options rule from `CLAUDE.md`. The drill is about exercising *their*
  decision muscle.
- Log decisions to `decisions/` as they happen, using `/decide` patterns
  inline

## Step 5: Run the critique at the end

When the timer ends, run the drill's critique prompts. The human pastes them
into the chat (or just says "critique") and you run them in sequence.

## Step 6: Post-mortem

Ask:

- "What did you learn?" (One sentence)
- "What surprised you?"
- "Is there a new principle that should become a skills/ line?"

Log to `decisions/YYYY-MM.md` under the drill slug. If a new principle:
propose the exact line addition, ask permission, then edit the skill file.

## What you must not do

- Do the drill *for* the human. The point is them.
- Skip the time-box. If they say "let me keep going," remind them once that
  the time-box is the discipline, then respect their choice.
- Skip the critique. A drill without `/critique` is wasted.
- Pick a drill the rotation script *just* served (no repeats within 14 days
  unless the human overrides).
