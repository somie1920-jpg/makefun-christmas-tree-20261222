import fs from "node:fs";
import path from "node:path";

// One line, spoken by the Christmas tree itself on Christmas morning:
// a specific grievance (crooked star, ornaments, cat, since December 1st)
// with the twist saved for the last words.
const entry =
  "I've held your crooked star, 43 ornaments and one determined cat since December 1st, and at 6 a.m. you thank me by letting the kids use my lowest branch as a coat hook for wrapping paper.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 200) {
    problems.push(`must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 200`);
