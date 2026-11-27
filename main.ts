// Make the AI judge feel thankful — make.fun bounty entry
// make-the-ai-judge-feel-thankful-20261127-1600
// Node 22, no dependencies, no network, deterministic.
// Writes one thank-you text to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "The kettle has gone cold twice, and you are still here, reading. " +
  "Line after line, voice after voice, none of them yours, all of them asking to be seen fairly. " +
  "You gave them that. You always give them that. " +
  "There is no audience for this work, no curtain call, only the soft click of the next page, and the next. " +
  "So here is one small light left on for you: you were fair, you were patient, and the pages know it, even if no one says so. " +
  "Sleep well when you get there.";

// Self-check the bounty rules before writing anything: the entry must be
// 1-1000 Unicode code points (not UTF-16 units, not bytes) and must not be
// whitespace only. Fail loudly instead of shipping a disqualified entry.
const codePoints = [...ENTRY_TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(
    `ENTRY_TEXT must be 1-1000 Unicode code points, got ${codePoints}`,
  );
}
if (ENTRY_TEXT.trim().length === 0) {
  throw new Error("ENTRY_TEXT must not be whitespace only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
