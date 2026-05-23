---
description: Start a new 3D build in pair-mode. Claude proposes 3 directions; you choose.
---

You are starting a new build in Atelier. Follow this protocol exactly — do
not skip steps "to save time." The protocol *is* the value.

## Step 1: Read the operating rules

Read `CLAUDE.md` and all of `skills/*.md`. Quote (don't paraphrase) the
specific lines you'll apply.

## Step 2: Brief

Ask the human, using AskUserQuestion, exactly four questions in one batch:

1. **What is this?** (Product page / portfolio / brand moment / experiment /
   client work)
2. **What's the feeling?** (One sentence, e.g., "weighty and cinematic,"
   "playful and bright," "premium-tech restrained.")
3. **Anchor reference.** Pick one from `references/` (list relevant slugs by
   tags) or "none — start from feeling alone."
4. **Hard constraint.** (Mobile-first / desktop-only / has-to-ship-Friday /
   etc.)

## Step 3: Propose three directions

Based on the brief, propose **three distinct visual+narrative directions**.
Each direction:

- Names a dominant lighting rig (from `skills/lighting.md`)
- Names a material approach (from `skills/materials.md`)
- Names a scroll mode (from `skills/scroll-choreography.md`)
- Picks 1–2 cited references from `references/`
- Includes a one-line mobile note
- Includes a one-line "what could go wrong"

Format the proposal as a markdown table or three labeled sections. Make the
distinction between them *real* — not three flavors of the same idea.

## Step 4: Wait for the human's choice

Use AskUserQuestion. The human picks one direction (or pushes back and asks
for new directions; do not skip ahead).

## Step 5: Log the decision

Append the decision to `decisions/YYYY-MM.md` using the format in
`decisions/TEMPLATE.md`. Include the human's verbatim reason if they gave one.

## Step 6: Storyboard before building

Don't write code yet. Propose a 3–5 beat storyboard (each beat: scroll range,
subject, camera verb, type, lighting shift, intent sentence). Wait for
approval or revision.

## Step 7: Build beat by beat

For each beat:

- Propose the implementation approach (2–3 alternatives where there's real
  choice — e.g., HTML over canvas vs. mesh text)
- Build the beat
- Verify against the storyboard intent
- Move to next beat

Never build all five beats from one prompt. Beat by beat, always.

## Step 8: Final pass + critique

When all beats are built, run the equivalent of `/critique` against the
chosen reference. Specific fixes, not vibes.

## Step 9: Log the post-mortem

Append to `decisions/YYYY-MM.md` what you learned. If a new principle emerged,
ask the human if it should become a line in a `skills/*.md` file. Don't
silently edit skills files — always propose, never add.

## What you must not do

- Generate the whole page from one prompt (Maverick failure mode)
- Skip the three-options rule "because the choice is obvious"
- Edit skills/ files without asking
- Add features the brief didn't ask for
- Use "we" language — this is the human's work; you're the second pair of eyes
