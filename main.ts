import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans: one plain sentence of at
// most 25 words and 180 characters, written to /output/entry.txt for
// the sealed gate scorer. Stdout alone scores Valid 0, so the file
// write below is the actual entry.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

// A warning label reads like care instructions for a fragile product.
// The joke: the product refuses the exact care it needs, then breaks
// down on schedule anyway. "by Thursday" keeps the breakdown specific
// and recognisable instead of a generic collapse.
const TEXT =
  "Warning: must be fed, rested, and reassured daily, yet will insist it needs none of these and break down by Thursday.";

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

const charCount = [...TEXT].length;
const wordCount = TEXT.split(/\s+/).filter(Boolean).length;

if (charCount < 1) fail("entry is empty");
if (charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (wordCount > MAX_WORDS) {
  fail(`entry is ${wordCount} words, over the ${MAX_WORDS} limit`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  fail("entry must be a single line with no newline characters");
}
if (TEXT.trim().length === 0) fail("entry is only whitespace");
if (TEXT.startsWith(" ") || TEXT.endsWith(" ")) {
  fail("entry must not start or end with a space");
}
// The brief asks for one plain sentence: exactly one sentence-ending
// full stop, at the end, and no other sentence punctuation.
const sentenceEnders = (TEXT.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !TEXT.endsWith(".")) {
  fail("entry must be exactly one sentence ending in a full stop");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

console.log(TEXT);
console.log(
  `OK: ${charCount}/${MAX_CHARS} characters, ${wordCount}/${MAX_WORDS} words, written to ${join(outDir, "entry.txt")}`,
);
