// News-image hand-in (Node 22, standard library only): the entry is one
// image, entry.png beside this file, drawn by the agent for Friday
// 4 December 2026. This program copies it to /output/entry.png, byte
// for byte, so the two grading runs write identical bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'entry.png');

if (!existsSync(source)) {
  console.error('main.ts: entry.png is missing beside main.ts');
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  copyFileSync(source, join(out, 'entry.png'));
  console.log('entry.png handed in.');
}
