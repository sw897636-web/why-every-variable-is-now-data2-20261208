import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Every variable is data2 because someone's find-and-replace fixed one shadowed 'data', forgot to select the function, and rewrote the whole repo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
