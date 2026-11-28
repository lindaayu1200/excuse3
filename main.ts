import { readFileSync } from "node:fs";

const excuse = readFileSync("excuse.md", "utf8").split(/\r?\n/, 1)[0];

console.log("— EXCUSE —");
console.log(excuse);
