// One Word for the Boss: the entry writes one word describing the
// entrant's boss to /output/entry.txt. The word is the whole entry:
// funny on its own, true of a real boss habit, and fresh. Urgent:
// the boss's entire personality is that everything is urgent, and
// the word lands because every colleague knows the type.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = 'Urgent';

// The gate refuses anything outside 1 to 30 characters, so refuse
// to write a word that cannot pass instead of submitting it.
if (WORD.length < 1 || WORD.length > 30) {
  throw new Error(`entry word is ${WORD.length} characters, outside the 1 to 30 the gate takes`);
}

// The entry is one word: a space inside it would make it two.
if (/\s/.test(WORD)) {
  throw new Error('entry must be a single word');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), WORD, 'utf8');
