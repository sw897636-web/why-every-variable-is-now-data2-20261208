import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I renamed every variable to data2 to clear 214 unused-variable warnings: there is now only one variable, and it is used everywhere.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
