// One Emoji for Your Wallet Today — make.fun entry
//
// Bounty: u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
// "One Emoji for Your Wallet Today" — the whole entry is a single emoji.
// No sentence, no caption, no decoration. The emoji itself has to do all
// the talking, so picking the right one is the entire game.
//
// Why 💸 (U+1F4B8, MONEY WITH WINGS) is the pick for a wallet:
//
//   1. A wallet is where money lives, and 💸 IS money — a banknote, not an
//      abstract symbol. The reader recognises it in a blink, no decoding.
//   2. The little wings say what every wallet owner feels: money flies.
//      Payday arrives, the wings flutter, and by the weekend the wallet is
//      light again. It is the whole story of a wallet in one glyph —
//      earning, spending, and the speed in between.
//   3. It is cheerful, not anxious. A wallet emoji that looks stressed
//      would make the judge feel poor. 💸 makes the judge smile, because
//      flying money is funny, and funny wins pairwise judging: the judge
//      compares two entries and picks the one that lands faster. One
//      glance, one laugh, one vote.
//   4. Alternatives were weighed and rejected:
//        💰 money bag — static, hoarded, no motion, no joke.
//        💵 dollar banknote — flat, American-only, no story.
//        🤑 money-face — a face, not a wallet; the joke is greed, not the
//           wallet itself.
//        🪙 coin — small change, not a wallet's whole life.
//        💳 credit card — debt, not cash; kills the mood.
//      💸 beats them all: it is the only candidate that is money AND
//      movement AND a joke at the same time.
//
// The program below is deliberately boring on purpose. The entry is one
// emoji; the code's job is only to deliver that emoji byte-for-byte, verify
// it really is exactly one emoji and nothing else, and write it to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No randomness, no
// network, no clock — the output is identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// The entry itself
// ---------------------------------------------------------------------------

// The single emoji that is the whole submission. U+1F4B8 MONEY WITH WINGS:
// a banknote with wings, flying away — the life story of a wallet.
const ENTRY_EMOJI = "💸";

// Human-readable name of the emoji, kept for the self-check messages below.
// It is metadata only; it never reaches the output file.
const EMOJI_NAME = "money with wings";

// The bounty this entry belongs to, for traceability in logs.
const BOUNTY_SLUG = "u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9";

// The one-line gate for this bounty family is 1–140 characters. A single
// emoji is the shortest legal entry: length 1, and therefore the hardest to
// get wrong — there is simply nothing extra to trip over.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 140;

// ---------------------------------------------------------------------------
// Validation — the output must be exactly one emoji, nothing else
// ---------------------------------------------------------------------------

// Count Unicode code points, not UTF-16 code units: 💸 is one code point
// but two UTF-16 units, so .length would lie (it would say 2). Spreading
// the string iterates code points, which is the honest count.
function countCodePoints(text) {
  return [...text].length;
}

// A single emoji must satisfy all of these at once:
//   - exactly one Unicode code point (so no hidden second character),
//   - inside the 1–140 character gate,
//   - no whitespace, no newline, no punctuation sneaking in,
//   - and it must be the exact emoji we chose, not a look-alike.
function validateEntry(text) {
  const points = countCodePoints(text);
  if (points !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${points} code points`);
  }
  if (points < GATE_MIN_CHARS || points > GATE_MAX_CHARS) {
    throw new Error(`entry length ${points} outside gate ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not contain leading or trailing whitespace");
  }
  if (text !== ENTRY_EMOJI) {
    throw new Error(`entry must be ${EMOJI_NAME} (${ENTRY_EMOJI}), got ${text}`);
  }
  // Byte-level sanity: 💸 is exactly 4 bytes in UTF-8 (F0 9F 92 B8). If the
  // file ever came out a different size, something re-encoded the emoji —
  // for example a tool that "helpfully" normalised it — and the entry
  // would no longer be the glyph the judge voted for.
  const byteLength = Buffer.byteLength(text, "utf8");
  if (byteLength !== 4) {
    throw new Error(`entry must be 4 bytes in UTF-8, got ${byteLength}`);
  }
}

// ---------------------------------------------------------------------------
// Main — write the emoji to the output file
// ---------------------------------------------------------------------------

function main() {
  // Validate before writing anything, so a bad entry fails loudly instead
  // of silently shipping a wrong file.
  validateEntry(ENTRY_EMOJI);

  // The harness sets MAKEFUN_OUTPUT_DIR; default to /output like the other
  // program/v1 entries. The file name is fixed by the bounty: entry.txt.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Write the emoji with a trailing newline: the file holds one line, the
  // emoji, and the newline is the line ending — not extra content.
  writeFileSync(outPath, ENTRY_EMOJI + "\n", "utf8");

  // One honest log line so a human running this by hand can see what landed.
  console.log(`wrote ${EMOJI_NAME} (${ENTRY_EMOJI}) to ${outPath}`);
}

main();
