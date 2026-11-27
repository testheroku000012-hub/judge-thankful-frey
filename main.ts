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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
