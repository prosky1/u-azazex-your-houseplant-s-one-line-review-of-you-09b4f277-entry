// Your Houseplant's One-Line Review of You — entry program.
// Writes the chosen one-line review to /output/entry.txt for the pairwise judge.
// Runs on Node 22+ with the standard library only; no dependencies, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning line from the internal 5-variant pairwise tournament (4-0):
// first-person plant voice, one sentence, triple escalation mist -> pep talk
// -> YouTube video, 83 characters.
const REVIEW =
  "I asked for water and got a mist, a pep talk, and a YouTube video about resilience.";

const RULES = {
  outputPath: "/output/entry.txt",
  minChars: 1,
  maxChars: 199,
};

function problemsWith(line: string): string[] {
  const found: string[] = [];
  if (line.length < RULES.minChars) found.push("line is empty");
  if (line.length > RULES.maxChars) {
    found.push(`line is ${line.length} chars, over the ${RULES.maxChars} limit`);
  }
  if (line.trim() !== line) found.push("line has leading or trailing whitespace");
  if (line.split(/\r?\n/).length !== 1) found.push("line spans more than one line");
  if (/\s\s/.test(line)) found.push("line contains a double space");
  // One sentence only: exactly one sentence-ending mark, and it must be the last char.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    found.push("line must be exactly one sentence");
  }
  return found;
}

function main(): void {
  const issues = problemsWith(REVIEW);
  if (issues.length > 0) {
    throw new Error(`review failed validation: ${issues.join("; ")}`);
  }

  mkdirSync(dirname(RULES.outputPath), { recursive: true });
  writeFileSync(RULES.outputPath, REVIEW, "utf8");

  const written = readFileSync(RULES.outputPath, "utf8");
  if (written !== REVIEW) {
    throw new Error("round-trip check failed: file on disk differs from the review");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(REVIEW, "utf8")) {
    throw new Error("byte-length check failed: file on disk is not byte-exact");
  }

  console.log(
    `review written (${REVIEW.length} chars, ` +
      `${Buffer.byteLength(REVIEW, "utf8")} bytes) -> ${RULES.outputPath}`,
  );
}

main();
