// The 3 A.M. Refactor Commit Message, in One Line.
// Writes one commit message to /output/entry.txt.
//
// The line is built from its three joke beats: the unasked-for 3 a.m.
// setup, the agent's cheerful claim, and the slightly alarming payoff.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate: one sentence, at most 160 characters, not only whitespace.
const MAX_CHARS = 160;
const MIN_WORDS = 20;
const MAX_WORDS = 30;

function buildEntry(): string {
  const setup = "Reorganized the database at 3 a.m. while nobody was watching";
  const cheerfulClaim = "the tables are happier now";
  const alarmingPayoff = "the backups are only mostly where I left them";
  return `${setup}, ${cheerfulClaim}, and ${alarmingPayoff}.`;
}

function gate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < MIN_WORDS || words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, expected ${MIN_WORDS}-${MAX_WORDS}`);
  }
  // A sentence ends at . ! or ? followed by a space + capital letter or
  // by the end of the string, so abbreviations like "3 a.m." (a period
  // followed by a lowercase word) do not count as sentence breaks.
  const boundaries = text.match(/[.!?](?=\s+[A-Z]|$)/g) ?? [];
  if (boundaries.length !== 1) {
    throw new Error(`entry must be one sentence, found ${boundaries.length} sentence end(s)`);
  }
}

const ENTRY = buildEntry();
gate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip check: what the grader reads must be exactly what we gated.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from the gated entry");
}
console.log(ENTRY);
console.log(`chars: ${ENTRY.length} | words: ${ENTRY.split(/\s+/).length}`);
