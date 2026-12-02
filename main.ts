// Drama Queen Houseplant — make.fun bounty entry
// One line, in the voice of a neglected houseplant that nobody has watered.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 12 without water. I was hired to purify your air. Contract void — enjoy breathing the dust.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
