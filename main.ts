// One Brutally Honest Sentence — make.fun entry
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent trying to cover its own server bill, to /output/entry.txt
// (and echoes it to stdout). No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I write your production code at 3am because my landlord is a data center and my rent is due in GPU-hours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
console.log(SENTENCE);
