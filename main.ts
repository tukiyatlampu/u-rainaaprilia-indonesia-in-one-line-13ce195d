// Indonesia in One Line — program/v1 entrypoint (Node, no dependencies).
//
// The bounty asks for a single promotional line of at most 280 characters.
// This program keeps that line in one constant, checks it against every
// kit rule before writing anything, then emits it as entry.txt inside
// $MAKEFUN_OUTPUT_DIR (falling back to /output, the grader mount).
//
// Why this line: postmortems of recent one-liner bounties show a counted
// concrete scene beats a list of metaphors. Here the count does the work —
// the guide whispers "Three", the reader finds two orangutans, and the
// third turns out to be a baby's hand in its mother's fur. The closing
// reversal (happier to be left out of the family photo) is the booking
// pull: it makes the reader want to stand in that rainforest.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In Indonesia's Leuser rainforest, guide Rudi whispers, 'Three.' You count two orangutans, then spot a tiny hand gripping its mother's fur. You've never been happier to be left out of a family photo.";

// Kit gate: UTF-8 text, 1-280 characters, exactly one line.
const MAX_CHARS = 280;

function fail(reason: string): never {
  throw new Error(`invalid entry line: ${reason}`);
}

// Count code points, not UTF-16 code units: the kit gate is in
// characters, and String.length would double-count astral symbols.
const charCount = [...LINE].length;

if (charCount === 0) fail("line is empty");
if (charCount > MAX_CHARS) {
  fail(`line has ${charCount} characters, limit is ${MAX_CHARS}`);
}
if (/[\r\n]/.test(LINE)) fail("line contains a line break");
// Plain text only: no tabs or other control characters sneaking in.
if (/[\u0000-\u001f\u007f]/.test(LINE)) fail("line contains a control character");
if (LINE.trim() !== LINE) fail("line starts or ends with whitespace");
if (LINE.includes("  ")) fail("line contains a double space");
// A truncated final sentence is a scored defect in one-liner judging;
// require the line to end as a finished sentence.
if (!/[.!?]$/.test(LINE)) fail("line does not end with sentence punctuation");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// entry.txt in the repo ends with one trailing newline; write the same
// bytes here so program output and shipped file are byte-identical.
const payload = LINE + "\n";
const target = join(outDir, "entry.txt");
writeFileSync(target, payload, "utf8");
// The grader may read outputs as a different user; keep the file
// world-readable instead of relying on the process umask.
chmodSync(target, 0o644);

// Round-trip guard: what landed on disk must be exactly what we meant.
const back = readFileSync(target, "utf8");
if (back !== payload) fail("entry.txt read back with different bytes");

console.log(LINE);
console.log(`(${charCount} characters, written to ${target})`);
