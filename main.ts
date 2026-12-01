import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — the entry, exactly one line.
const ENTRY =
  "The cloud is just someone else's computer that goes down the moment your demo starts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
