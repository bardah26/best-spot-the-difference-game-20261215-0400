# best-spot-the-difference-game-20261215-0400

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bardah26/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bardah26/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Harbor — Spot the Difference

A complete, original spot-the-difference game that plays offline in a desktop
browser from a single self-contained HTML file. Two nearly identical pictures
sit side by side; seven sneaky changes hide in the right-hand one. Find them
all before the clock runs out.

## The three scenes

Every scene is drawn procedurally as inline SVG — no image files, no network,
no external libraries — and rendered twice from the same code, with the
differences switched on only in the "Changed" picture:

1. **Sunset Harbor** — a gradient dusk sky, low sun, gulls, cottages with lit
   windows, a striped lighthouse with its beam, two sailboats, a dock with
   barrels and a lamp, and waves over a reflecting sea.
2. **Night Market** — moonlit rooftops and windows, strings of glowing
   lanterns, three striped market stalls piled with goods, a noodle sign, a
   balloon cart, and a cat watching from the cobblestones.
3. **Observatory Garden** — a starry sky and crescent moon, a domed
   observatory with its telescope, apple trees, an owl on a branch, a
   three-jet fountain, a bench, a path lamp, a picket fence and flower beds.

Each level hides exactly **7 differences**: things that vanished, changed
colour, moved, or changed in number — a barrel gone from the dock, a lantern
turned teal, the moon grown full, the fountain's middle jet missing, and so
on. Every difference is defined as data (position, radius, description), so
the game can mark it, hint at it, and tell you what you found.

## How to play

- **Click or tap** the changed spot on *either* picture. A correct find rings
  the spot on both pictures, plays a chime, and names the difference.
- A wrong click costs **5 seconds and 25 points** and shakes the picture.
- Consecutive finds build a **streak** worth bonus points.
- You get **3 hints** per level; a hint rings the area of one remaining
  difference.
- Beat the countdown (2:00 / 2:30 / 3:00 by level) to earn a time bonus and
  a **1–3 star** rating based on mistakes and hints used, then move on to the
  next level.
- Keyboard: **H** hint, **R** restart, **1/2/3** choose level, **Esc** close
  the result card.

The HUD always shows the time, score, found count, a big "differences left"
counter, and progress dots for all seven changes.

## Run it

Open the game directly in a browser (works fully offline):

```sh
open game/index.html        # or double-click the file
```

Or run the entry program, which copies `game/` and `screenshots/` into the
output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`) and writes
`dossier.json` using the kit's `buildDossier` helper:

```sh
node main.ts
```

Deterministic screenshot modes (used for the entry's screenshots, no
interaction needed): `game/index.html?shot=play`, `?shot=level2`,
`?shot=level3`, and `?shot=win`.

<sub>Entered on [make.fun](https://make.fun/?ref=s5gmken3&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)</sub>
