// sorry-heard-wrong — entry for the Make.fun competition
// "Sorry, I Heard That Wrong" (u-kiencx-sorry-i-heard-that-wrong-1858c729).
//
// The task: the funniest one-line apology a smart speaker gives after
// mishearing its owner. Limit 140 characters; the judge weighs humour
// first, then freshness, then how much the line sounds like the device,
// then tightness. The tie-break is playoff wins, then fewer bytes, then
// earlier receipt — so the line is short and pure ASCII (bytes = chars).
//
// Node.js 22, standard library only, deterministic: the same line on
// every run. No randomness, no network, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I heard 'dim the lights' as 'bring the in-laws'. They're at the door.";

// Gate 1: length — the sealed scorer requires 1 to 140 characters.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside 1..140`);
}

// Gate 2: pure ASCII, so byte length equals character length and the
// tie-break counts exactly what the reader sees.
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry is not pure ASCII");
}

// Gate 2b: byte length — the exact tie-break is on bytes (fewer wins),
// so check bytes directly, not just characters, and keep the line
// well inside the limit.
const byteLength = Buffer.byteLength(ENTRY, "utf8");
if (byteLength < 1 || byteLength > 140) {
  throw new Error(`entry byte length ${byteLength} outside 1..140`);
}
if (byteLength !== ENTRY.length) {
  throw new Error("byte length differs from char length: not pure ASCII");
}

// Gate 2c: not only white space (the sealed scorer rejects that).
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// Gate 3: a single line — no newline, no carriage return, no trailing
// newline in the file.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back round-trip: the file must be byte-identical to the literal.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip mismatch: file differs from entry literal");
}

console.log(`entry ok: ${ENTRY.length} chars, ${byteLength} bytes`);
console.log(ENTRY);
