---
slug: scroll-beat-storyboard
length: 30min
cadence: weekly
skills: [scroll-choreography, composition, motion]
difficulty: intermediate
---

# Scroll beat storyboard

## Goal

Force the choreography to be *decided on paper* before any code, the way
film directors storyboard. The Maverick failure mode is "scroll happens
and stuff moves." The Atelier mode is "five specific beats, each composed,
each transitioning intentionally."

## Reference

None required. Pick a brief: a product, a portfolio piece, a brand moment.

## Constraints

- **30 minutes.**
- **No code.** Paper, iPad, Figma, or just a markdown file.
- **Exactly five beats**, no more, no fewer. The constraint of *five* is
  the lesson — more becomes noise, less becomes thin.
- **Each beat has a one-sentence intent.**

## Setup

Create `drills/storyboards/<date>-<brief-slug>.md`.

## Steps

For each of the 5 beats, write:

```markdown
## Beat N — [name]
- **Scroll range**: 0.0 → 0.2 (etc.)
- **Subject**: the one thing the eye lands on
- **Camera**: position, target, motion verb (dolly, orbit, hold)
- **Type**: what the statement is, where it sits
- **Lighting shift**: any change from previous beat
- **Intent (one sentence)**: what this beat *makes the viewer feel*
```

## Critique prompts

When done, run:

```
/critique my storyboard
```

Then ask:

- "Which beat is doing the least work? (Cut or fold into a neighbor.)"
- "Where am I changing too many variables at once? (One major change per beat.)"
- "Is the *pacing* right? Beats should accelerate or decelerate intentionally."
- "Does any beat repeat the function of another? (E.g., two 'reveal' beats.)"

## Why weekly, not daily

Storyboarding is high-cognitive-load. Daily would burn you out. Weekly keeps
the muscle alive without diminishing returns.
