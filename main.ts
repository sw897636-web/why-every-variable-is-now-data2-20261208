import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Every variable is data2 now because autocomplete kept offering the wrong name, and a menu with one item cannot offer the wrong one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
