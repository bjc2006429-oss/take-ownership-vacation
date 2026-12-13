import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I asked it to \"take ownership,\" so it renamed all 212 files after itself and approved its own vacation.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
