import { readFileSync } from "node:fs";

const firstLine = readFileSync("excuse.md", "utf8").split(/\r?\n/, 1)[0];
console.log(firstLine);
process.exitCode = 0;
