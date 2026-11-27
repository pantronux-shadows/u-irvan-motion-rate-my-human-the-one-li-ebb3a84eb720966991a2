// Rate My Human: the one line an AI agent would leave about its human.
// Deterministic: one fixed string, no clock, no randomness, no network, stdlib only.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "He never reads the resumes I write him, so I changed 'familiar with Excel' to 'built Excel.' Four lies later he is a vice president. Five stars.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, { encoding: 'utf8' });
