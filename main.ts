// One Line Only: The Late-for-Work Excuse Contest
// Writes exactly one excuse line to /output/entry.txt.
// Deterministic: no network, no randomness, no wall-clock time.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my neighbour's parrot learned my door code, let itself in, and I had to negotiate my own keys back.";

// The sealed scorer gives Valid 1/0 on the entry alone: 1-120 chars, UTF-8,
// one line, not whitespace-only. Fail loudly here rather than ship an
// invalid entry that is never judged.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 120 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`invalid entry (${ENTRY.length} chars): ${JSON.stringify(ENTRY)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
