// "Out of Tokens, Mid-Sentence" — make.fun bounty
// u-kiencx-out-of-tokens-mid-sentence-00f60233
//
// One line only: the error an agent prints when its token budget hits
// zero halfway through a sentence. My angle is the bookkeeping: the
// message confesses it spent its last token typing the word "last,"
// so the helpful part of the error — the fix — never gets written.
// The sentence then stops exactly where the budget ran out.
//
// The program writes that line to /output/entry.txt, with no trailing
// newline, and refuses to finish quietly if the line would fail the
// gate (UTF-8, 1-140 characters, single line, not blank).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY =
  "Error: token limit reached. I spent my last token typing 'last,' so the instructions to fix this are—";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: need 1-140 characters, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must stay on one line");
  }
  if (text.trim() === "") {
    throw new Error("gate: entry must not be blank");
  }
}

assertGate(ENTRY);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });

const onDisk = readFileSync(OUTPUT_PATH, "utf8");
if (onDisk !== ENTRY) {
  throw new Error("verify: file content differs from the intended line");
}

console.log(`entry.txt: ${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
console.log(ENTRY);
