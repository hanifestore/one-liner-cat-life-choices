// Your Cat's One-Line Review of Your Life Choices — the review a cat
// would write about its human's life choices, in the cat's own voice.
// Writes the line to /output/entry.txt.
//
// The line (113 characters, verified): first-person cat voice. One life
// choice — the human traded his car for crypto — and one named object
// carries the joke: the cardboard box the cat now commutes in. The turn
// lands in the final clause, which is a new fact, not an echo: the box
// is worth more than his portfolio. The owner laughs, then quietly
// worries, because the cat's audit is also true.
// The gap between "traded his car" and "the box is worth more" is the
// joke; the box outvaluing the portfolio is the fact that makes the
// setup read again. No star rating, no landlord, no list of complaints
// — a different machine from our earlier cat entries (Cat Review was
// accumulation, Cat Name was redefinition); this one is a single
// incident with one named object, ending in a reversal.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He traded his car for crypto, so now I commute in a cardboard box — and the box is worth more than his portfolio.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space, exactly one line. Validate the line
// structurally before touching the filesystem, so a bad string can
// never produce a bad entry. The line is kept short on purpose — 113
// characters — because the judge weighs economy of words and the
// ranking tie-break favours the smaller text.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`line must be 1-199 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// validated line, so a run can never silently submit a different text.
// Compare bytes, not just the decoded string: the em-dash is 3 bytes in
// UTF-8, and a lossy write would pass a string check while changing the
// entry the gate measures.
const written = readFileSync(join(outDir, "entry.txt"));
if (!written.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt round-trip mismatch");
}
if (written.length !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error(`entry.txt byte length mismatch: ${written.length}`);
}
console.log(LINE);
