import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const input = readFileSync("/input/" + name, "utf8");
const result = input.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), result);
