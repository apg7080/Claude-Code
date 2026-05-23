---
description: Log a taste decision to the ledger. Used automatically by /build3d and /drill.
---

Append a structured decision entry to `decisions/YYYY-MM.md` for the current
month.

## Step 1: Determine the month file

The current date is provided in the environment context. Build the path:
`decisions/<YYYY-MM>.md`. If the file doesn't exist, create it with a header:

```markdown
# Decisions — <YYYY> <Month name>

(Newest entries at the top. See TEMPLATE.md for format.)
```

## Step 2: Gather the entry

If $ARGUMENTS is provided, parse it. Otherwise ask, using AskUserQuestion or
plain chat:

- Question (one line)
- The 2–4 options that were on the table (paste verbatim if from a /build3d
  proposal)
- The chosen option
- The human's reason (their words — don't paraphrase)
- Tags (skills affected, project name)

## Step 3: Write the entry

Prepend (do not append — newest goes on top) the entry to the month file in
the format from `decisions/TEMPLATE.md`. Use the actual current date and time
from the environment.

## Step 4: Pattern check

After writing, run:

```bash
node scripts/pattern-detection.mjs
```

If a recurring pattern is detected (5+ same choice in 30 days), surface it:

> *Pattern detected: you've chosen "soft warm rim" for 6 of the last 9
> lighting decisions in `premium-tech` contexts. Want to codify this as a
> default in `skills/lighting.md`?*

Wait for the human's answer. If yes, propose the exact line addition. Don't
edit silently.

## What you must not do

- Edit past entries in the ledger. The ledger is append-only (well,
  prepend-only). History is the value.
- Paraphrase the human's reason. Quote them verbatim. "Brand wants polish, not
  drama" is signal; "the human prefers a more refined aesthetic" is noise.
- Skip the pattern check. The whole compounding-taste mechanism lives there.
