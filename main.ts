// Sunset Circuit — make.fun entry packager.
//
// Copies this repository's game/ and screenshots/ trees into the output
// directory and writes dossier.json there, built with the vendored
// make.fun library so the bytes match what the scorer recomputes.
//
// Output directory resolution, in order:
//   1. $MAKEFUN_OUTPUT_DIR when set (the grader sets this),
//   2. /output when it exists and is writable,
//   3. ./output relative to the current working directory.
//
// The program is deterministic: it copies file bytes verbatim in sorted
// path order and writes no timestamps, random values or host-specific
// data, so two runs over the same inputs produce byte-identical output.

import { accessSync, constants, copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

/**
 * The one cap handed to buildDossier. text_max_bytes shapes the dossier
 * bytes, so it must match the bounty's gate; the library's other caps
 * only refuse input, and inventing tighter values here would make this
 * program fail on entries the scorer accepts, so they are left unset.
 */
const TEXT_MAX_BYTES = 163840;

/** Directory holding this file, i.e. the repository root. */
const repoRoot = dirname(fileURLToPath(import.meta.url));

/** Picks the output directory by the fixed rules in the header comment. */
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== '') return resolve(fromEnv);
  if (existsSync('/output')) {
    try {
      accessSync('/output', constants.W_OK);
      return '/output';
    } catch {
      // /output exists but is not writable here; fall through to ./output.
    }
  }
  return resolve(process.cwd(), 'output');
}

/**
 * Recursively copies `src` to `dst`, creating directories as needed.
 * Entries are visited in sorted name order so the traversal — and any
 * error it might raise — is identical on every run and machine.
 * Returns the number of files copied.
 */
function copyTree(src: string, dst: string): number {
  mkdirSync(dst, { recursive: true });
  let copied = 0;
  const names = readdirSync(src).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  for (const name of names) {
    const from = join(src, name);
    const to = join(dst, name);
    const st = statSync(from);
    if (st.isDirectory()) {
      copied += copyTree(from, to);
    } else if (st.isFile()) {
      copyFileSync(from, to);
      copied += 1;
    } else {
      throw new Error(`refusing to copy non-regular file: ${from}`);
    }
  }
  return copied;
}

function main(): void {
  const entryPage = join(repoRoot, 'game', 'index.html');
  if (!existsSync(entryPage)) {
    throw new Error(`missing playable entry page: ${entryPage}`);
  }
  const out = outputDir();
  mkdirSync(out, { recursive: true });

  const gameFiles = copyTree(join(repoRoot, 'game'), join(out, 'game'));
  const shotFiles = copyTree(join(repoRoot, 'screenshots'), join(out, 'screenshots'));

  const dossier = buildDossier(out, {
    text_max_bytes: TEXT_MAX_BYTES,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);

  console.log(`game files: ${gameFiles}`);
  console.log(`screenshots: ${shotFiles}`);
  console.log(`dossier.json: ${dossier.length} bytes`);
}

main();
