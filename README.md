# Sunset Circuit — Kart Racer

A golden-hour kart race around a seaside island circuit. Three laps, seven
rival racers, item boxes, banana peels and drift boosts — all in one
self-contained HTML file with no external assets, fonts or libraries.

Open `game/index.html` in any desktop browser and press **START RACE**
(or hit Enter). The game runs fully offline.

## How to play

You start at the back of an eight-kart grid. Finish three laps of the
sunset circuit ahead of Mako, Yuna, Bruno, Pia, Kaito, Rosa and Finn.
Your live position, lap, race time, speed and held item are shown on the
HUD, and the mini-map in the lower-right corner tracks every racer.

Rivals drive the racing line with individual skill and lane preferences,
slow for hairpins, use their items, and rubber-band gently so the pack
stays in reach — but a clean drift line still wins.

## Controls

| Action | Keys |
| --- | --- |
| Accelerate | `W` or `↑` |
| Brake / reverse | `S` or `↓` |
| Steer | `A` / `D` or `←` / `→` |
| Drift | hold `Shift` while steering |
| Use item | `Space` or `E` |
| Pause | `P` |
| Restart race | `R` |

On touch devices, on-screen buttons for steering, throttle, brake, drift
and item use appear automatically.

## Features

- **Drift boost** — hold Shift through a corner to charge the drift meter;
  release to fire the boost. Longer drifts charge a stronger boost, and
  the smoke turns orange when the charge is ripe.
- **Item boxes** — drive through the floating `?` boxes to pick up one of
  four items: Turbo (instant boost), Banana (drop a peel that spins out
  whoever hits it), Shield (blocks one hit), and Star (speed plus the
  power to spin out rivals you touch).
- **Boost pads** — three chevron pads on the straights launch you forward.
- **Off-road slowdown** — grass and sand drag hard, so cutting corners
  costs more than it saves; boosts still carry you across.
- **Living scenery** — a gradient sunset sky and ocean, red-and-white
  curbs, checkered start line, palm trees, beach umbrellas, rocks,
  particles, boost flames and speed lines, all drawn with canvas paths.
- **Full race flow** — title screen, 3-2-1-GO countdown, lap and
  final-lap callouts, pause, and a finish panel with full standings and
  your race time.

## Tech

- `game/index.html` — the entire game: inline CSS and JavaScript, a
  Catmull-Rom spline circuit, arcade kart physics with lateral grip and
  drift states, spline-following AI, and canvas rendering.
- `main.ts` — the make.fun packager. It copies `game/` and `screenshots/`
  into the output directory (`$MAKEFUN_OUTPUT_DIR`, else `/output` when
  writable, else `./output`) and writes a deterministic `dossier.json`
  using the vendored `vendor/makefun-game.ts` library. Run it with
  `node main.ts` (Node 22+); two runs produce byte-identical output.
- `screenshots/` — renders of the grid start, mid-race action and finish.

## Racing tips

- Start drifting early on the two hairpins; releasing a full-charge drift
  onto the following straight is worth more than a Turbo.
- Save a Shield or Star for the final lap, when the pack is tightest and
  banana peels litter the racing line.
- If you spin out, hold the brake briefly to straighten up before
  accelerating — flooring it while sideways just scrubs speed.

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Chi1111111/makefun-kart-racer-1223/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Chi1111111/makefun-kart-racer-1223/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
