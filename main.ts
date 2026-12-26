// Entry for the 1 Prompt Art sponsored-video bounty on make.fun.
// The entry itself is the public X post named in POST.json, which carries a
// native video about one shared painting that anyone can add a prompt to.
// This program checks that POST.json names a real X status address, then
// copies the file unchanged into the output directory for the grader.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as { url?: unknown };
if (
  typeof parsed.url !== "string" ||
  !/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(parsed.url)
) {
  console.error("POST.json must hold one X status address in its url field");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
console.log(`POST.json copied: ${parsed.url}`);
