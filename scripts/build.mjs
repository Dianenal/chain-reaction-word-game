// Build the single-file game: inject the dictionary into the HTML template.
// Usage: node scripts/build.mjs   (run from the word-game repo root)
import { readFileSync, writeFileSync } from "node:fs";

const dict = JSON.parse(readFileSync(new URL("../words/dictionary.json", import.meta.url), "utf8"));
const starts = JSON.parse(readFileSync(new URL("../words/start-words.json", import.meta.url), "utf8"));
let html = readFileSync(new URL("../src/index.template.html", import.meta.url), "utf8");

if (!html.includes("__DICT_JSON__") || !html.includes("__STARTS_JSON__")) {
  throw new Error("template placeholders missing");
}
html = html.replace("__DICT_JSON__", JSON.stringify(dict));
html = html.replace("__STARTS_JSON__", JSON.stringify(starts));
writeFileSync(new URL("../index.html", import.meta.url), html);
console.log(`wrote index.html: ${dict.length} words, ${starts.length} start words, ${Buffer.byteLength(html)} bytes`);
