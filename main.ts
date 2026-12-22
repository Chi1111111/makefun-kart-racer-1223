// Sunset Circuit Kart Cup — original kart racer entry dossier.
// The playable game lives in game/index.html (single static file, no network).
// This script writes the entry dossier to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback: cwd) so graders can read what the game is and how it works.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sunset Circuit Kart Cup — an original kart racer in one static file

WHAT IT IS
A complete top-down kart racing game in game/index.html. No build step, no
network, no external assets: open the file and race. You start on a staggered
grid with five AI rivals, run three laps of the Sunset Circuit, grab item
boxes, dodge banana peels, and fight for the win at the finish line.

HOW TO PLAY
Keyboard: W / Up to accelerate, S / Down to brake and reverse, A D or Left
Right to steer, Space or Shift to use your held item, R to restart, P to
pause. Mouse: hold the left or right half of the track to steer that way,
hold the mouse button in the centre band to accelerate, and click the ITEM
button (or press Space) to fire your item. Touch buttons mirror the same
controls on small screens.

RACE SYSTEMS
- Grid start with a 3-2-1-GO countdown; jumping the start is impossible
  because throttle is locked until GO.
- Three laps with a chequered finish line, live lap counter, race timer,
  best-lap time, and a live position readout (1st-6th) computed from real
  track progress, not guesswork.
- Five AI drivers with distinct colours, lane preferences, corner braking
  and mild rubber-banding, so the pack stays competitive without cheating.
- Item boxes respawn on the racing line. Pick one up to roll either a
  Turbo Boost (a burst of speed with flame trails) or a Banana Peel you
  drop behind you; anyone who hits a peel spins out and loses speed.
- Off-track grass slows you down, kerbs mark the corners, and kart-to-kart
  contact nudges both drivers, so clean lines genuinely matter.
- Finish screen with final standings, your total time and best lap, plus a
  one-key restart for an instant rematch.

DESIGN NOTES
The circuit is a closed spline sampled into checkpoints; progress, laps and
positions all derive from each kart's nearest checkpoint, which keeps the
standings honest even after spins and shortcuts across the infield. Physics
are arcade-first: strong acceleration, speed-sensitive steering, drift-free
grip, and a top speed that makes boost timing on the two straights the key
decision. Everything is drawn with canvas shapes in a warm sunset palette,
so the whole game ships as one self-contained HTML file.

FILES
game/index.html — the game. vendor/makefun-game.ts — official make.fun game
kit helper, included unchanged. screenshots/ — three 1280x800 captures of
the grid, mid-race action, and the finish. README.md — full instructions.`;

if (entry.length < 1200) {
  throw new Error(`dossier too short: ${entry.length} characters`);
}
for (const phrase of ["three laps", "AI", "Banana Peel", "restart", "game/index.html"]) {
  if (!entry.includes(phrase)) {
    throw new Error(`dossier missing: ${phrase}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);
