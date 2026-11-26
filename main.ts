// Entry for the make.fun bounty "Out of Tokens, Mid-Sentence"
// (u-kiencx-out-of-tokens-mid-sentence-00f60233).
//
// The task: write the funniest one-line error message an AI agent shows
// when it runs out of tokens mid-sentence, to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 140 characters, not only whitespace, a
// single line, and no trailing newline.
//
// The line below is the whole entry. The joke is structural: the error
// message itself runs out of tokens halfway through its own sentence, so
// the failure it describes is the failure you are reading.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Error: out of tokens mid-sentence. I was about to make a brilliant point, but you will never know what it—";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Validate the gate before trusting the write: 1-140 characters, a single
// line, no trailing newline, and not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line length ${LINE.length} is outside the 1-140 gate.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

// Read the file back and compare byte-for-byte so a silent write failure
// can never slip through unnoticed. The trailing em dash is deliberate:
// it is the sentence being cut off, not a typo, so the check compares the
// exact string including it.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters:`);
console.log(LINE);
