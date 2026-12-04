// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261204-0800). Node 22, standard library only.
//
// The entry itself is the X posts listed in POSTS.json: up to 4 posts of our
// own from @gnrfrustasi, each quoting or directly replying to a different
// @makefunai post from the bounty pool, carrying make.fun / @makefunai and
// one of our play codes. The house reads POSTS.json from the repository and
// the posts' counts from X, so all this program has to do is copy POSTS.json
// to the output directory and exit 0.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`could not copy POSTS.json from ${source}: ${(err as Error).message}`);
  process.exit(1);
}
