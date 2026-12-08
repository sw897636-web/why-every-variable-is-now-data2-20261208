import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I renamed every variable to data2 and all 214 unused-variable warnings are gone, because every line now uses data2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
