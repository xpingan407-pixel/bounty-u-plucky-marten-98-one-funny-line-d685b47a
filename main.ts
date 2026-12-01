import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const LINE = "I asked my smart speaker for a joke. It read out my calendar.";
const outputDir = existsSync("/output") ? "/output" : "./output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE + "\n");
console.log(LINE);
