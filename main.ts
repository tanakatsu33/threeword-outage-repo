const fs = require("node:fs");
const path = require("node:path");

const entry = "Pager Married Me (the vows were 'every 3 a.m.')";
const outputPath = process.env.OUTPUT_PATH || "/output/entry.txt";

if (Array.from(entry).length > 140) {
  throw new Error("Entry must be within 140 characters.");
}

const openingParen = entry.indexOf("(");
const title = openingParen < 0 ? "" : entry.slice(0, openingParen).trim();
if (!title || title.split(/\s+/).length !== 3) {
  throw new Error("Entry must have exactly three words before the opening parenthesis.");
}

fs.mkdirSync("/output", { recursive: true });
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, entry + "\n", "utf8");
