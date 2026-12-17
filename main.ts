// Entry program for the 2026-12-17 Boost round on make.fun.
// POSTS.json names the four quote posts; copying it to the output
// directory is the whole job, scoring reads the posts themselves.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const source = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(target, { recursive: true });
try {
  copyFileSync(join(source, 'POSTS.json'), join(target, 'POSTS.json'));
} catch (error) {
  console.error(`missing POSTS.json: ${(error as Error).message}`);
  process.exit(1);
}
