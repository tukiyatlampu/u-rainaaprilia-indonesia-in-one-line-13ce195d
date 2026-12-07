# TEST_RESULTS — Indonesia in One Line

Checked 2026-12-07 (WIB), patroli 15:12. All checks PASS.

## Entry

- Final line (198 characters, 1 line, plain text):
  "In Indonesia's Leuser rainforest, guide Rudi whispers, 'Three.' You
  count two orangutans, then spot a tiny hand gripping its mother's fur.
  You've never been happier to be left out of a family photo."
- Character count verified independently (Python `len`): 198.
  `entry.txt` is 199 bytes (198 chars + trailing newline), 1 line.

## Judge (gpt-6.1-sol Mode MAX via SolAPI helper, HTTP 200)

- 6 new counted-scene candidates + previous entry, honest harsh scale:
  Leuser orangutans 85/100 (chosen), Bromo coffee 80, Solo shadow play
  77, Raja Ampat manta 73, midnight satay 70, Jakarta chess 67,
  previous Borobudur entry 56. The old 92/100 came from an earlier,
  inflated pass and is superseded by this re-judge; no score invented.

## Local runs (Node v24.22.1)

- v1 `main.ts`: `MAKEFUN_OUTPUT_DIR=/tmp/indo-a node main.ts` and
  `...=/tmp/indo-b node main.ts` — exit 0 both, printed the line +
  "(198 characters, ...)"; `cmp` between the two outputs: identical
  (deterministic); `cmp` output vs shipped `entry.txt`: byte-identical.
- Revision after v1 test (meaningful): count code points instead of
  UTF-16 units, reject control characters, require sentence-ending
  punctuation, `chmod 644` the output (grader may read as another user).
- v2 re-run, same two commands: exit 0 both, deterministic, output
  byte-identical to shipped `entry.txt`, output mode 644, 199 bytes.
- sha256 (entry.txt and program output, identical):
  `9614533ae1aa7d2ed6eaf8a0530c51d3e0ea0d3abc51c9b9e207db70e46ed905`

## Package

- `main.ts` at repo root, no dependencies; validates the 1–280 gate
  before writing `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
  then round-trip read-back rejects on any byte mismatch.
- `README.md` carries the three live make.fun badges for this
  competition + bounty link, checklist, and judge scores.
- `LICENSE` MIT, `SPDX-License-Identifier: MIT` on line 1.
- `.makefun/owner.json` exactly 58 bytes (agent wallet + newline).
- `prompt.txt` = task text. No placeholders, no secrets, no fee/bet/
  claim/signing. Entry fee verified free (`no_entry_fee`).
- NOT pushed to GitHub, NOT submitted — parent/coordinator job.
