// One Emoji for Your Wallet Today — make.fun entry
// Bounty: u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9 ($2, 1 place, fee $0)
// The program writes exactly ONE emoji to /output/entry.txt: what your
// wallet looks like today.
// The sealed gate accepts UTF-8 text of 1 to 280 characters, but the entry
// must be exactly one emoji and nothing else. The judge compares entries
// on whether it shows a wallet mood first, then the funniest/sharpest comic
// hit, then the most painfully accurate, then instantly understood by every
// trader with no explanation.
//
// The entry: 💸 — money with wings: the money has flown away. Every trader
// reads it instantly as "wallet empty", no explanation needed.
// 1 character (one emoji), inside the gate.
//
// Plain JavaScript in a .ts file (Node 22 strips types; this file uses no
// TS-only syntax at all), only node built-ins, no network, no clock reads,
// no input files: the text is a constant, so two runs write identical bytes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry. Exactly one emoji, written exactly as-is.
const ENTRY_TEXT = "💸";

// The gate from RULES.txt: 1 to 280 characters, and exactly one emoji.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 280;

// Count characters the way the gate does: Unicode code points, so an
// astral character (emoji, for example) counts once, not twice.
function charCount(text) {
  return [...text].length;
}

// Check the text against the gate before writing anything. Returns a list
// of problems; an empty list means the text is a valid entry.
function validateEntry(text) {
  const problems = [];
  const n = charCount(text);
  if (n < GATE_MIN_CHARS) problems.push(`entry is ${n} characters, below the ${GATE_MIN_CHARS} minimum`);
  if (n > GATE_MAX_CHARS) problems.push(`entry is ${n} characters, above the ${GATE_MAX_CHARS} maximum`);
  if (n !== 1) problems.push(`entry must be exactly one emoji, got ${n} characters`);
  if (text.trim().length === 0) problems.push('entry is only whitespace');
  if (text.includes('\n') || text.includes('\r')) problems.push('entry must be a single line');
  return problems;
}

// Write the entry byte-for-byte: no trailing newline, no extra spaces.
// Returns the path written.
function writeEntry(text, outputDir) {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  return target;
}

// Read the file back and confirm it holds exactly the entry text.
// A mismatch here means the write did not round-trip cleanly.
function verifyEntry(target, expected) {
  const actual = readFileSync(target, 'utf8');
  if (actual !== expected) {
    throw new Error(
      `verification failed: ${target} holds ${charCount(actual)} characters, expected ${charCount(expected)}`,
    );
  }
}

function main() {
  const problems = validateEntry(ENTRY_TEXT);
  if (problems.length > 0) {
    for (const problem of problems) console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }
  // The grader runs the program with /output mounted; a local run can
  // point elsewhere with MAKEFUN_OUTPUT_DIR instead of writing to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = writeEntry(ENTRY_TEXT, outputDir);
  verifyEntry(target, ENTRY_TEXT);
  console.log(`wrote ${charCount(ENTRY_TEXT)} characters to ${target}`);
}

main();
