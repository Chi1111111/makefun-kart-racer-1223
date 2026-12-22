# Sunset Circuit Kart Cup

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Chi1111111/makefun-kart-racer-1223/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Chi1111111/makefun-kart-racer-1223/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

An original top-down kart racer that runs from a single static file. Open
`game/index.html` in any modern browser — no build step, no network, no
external assets — and race three laps of the Sunset Circuit against five AI
rivals.

## How to play

- **Keyboard:** `W`/`↑` accelerate, `S`/`↓` brake and reverse, `A` `D` or
  `←` `→` steer, `Space`/`Shift` use item, `R` restart, `P` pause.
- **Mouse / touch:** hold the left or right side of the track to steer that
  way, hold the centre band to accelerate, and click the **ITEM** button to
  fire your held item.

## Race features

- Staggered starting grid with a 3-2-1-GO countdown (throttle locked until GO).
- Three laps, chequered finish line, live position (1st–6th), race timer,
  lap counter and best-lap tracking.
- Five AI drivers with distinct colours, lane preferences, corner braking
  and mild rubber-banding.
- Item boxes on the racing line: roll a **Turbo Boost** or a **Banana Peel**
  to drop behind you. Peels spin out anyone who hits them.
- Off-track grass slows you down; kart-to-kart contact nudges both drivers,
  so clean lines matter.
- Finish screen with full standings, your total time and best lap, plus
  one-key (`R`) instant rematch.

## How it works

The circuit is a closed Catmull-Rom spline sampled into 480 checkpoints.
Progress, laps and positions all derive from each kart's nearest checkpoint,
so standings stay honest after spins or infield shortcuts. Physics are
arcade-first: strong acceleration, speed-sensitive steering and a top speed
that makes boost timing on the two straights the key decision. Everything is
drawn with canvas shapes in a warm sunset palette.

## Files

- `game/index.html` — the complete game.
- `main.ts` — writes the entry dossier to `$MAKEFUN_OUTPUT_DIR/entry.txt`
  (fallback: current directory) with read-back verification.
- `vendor/makefun-game.ts` — official make.fun game kit helper, unchanged.
- `screenshots/` — three 1280×800 captures: grid start, mid-race, finish.
- `LICENSE` — MIT.

## Run the dossier script

```sh
bun main.ts        # or: node main.ts
```
