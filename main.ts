// One word, one username: our own make.fun handle, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// when run outside the grader. Every run writes the same bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'amber-heron-72-1274';

// The competition gate for this entry: one word, at most 30 characters.
const LIMIT = 30;

function checkEntry(line: string, limit: number): void {
  if (line.length > limit || line.includes(' ')) {
    console.error(`entry must be one word of at most ${limit} characters`);
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: the file is exactly the username, nothing more.
