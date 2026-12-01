import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — the entry, exactly one line.
const ENTRY =
  "The cloud is just someone else's computer that goes down the moment your demo starts.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space. Fail loudly instead of
// shipping an entry the sealed scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the 1-160 character gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
