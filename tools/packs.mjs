// Lists every content pack in index.html and sw.js, and bumps the SW cache version. Run after adding a pack: node tools/packs.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const root = new URL("..", import.meta.url);
const packs = readdirSync(new URL("content/packs", root)).filter((f) => f.endsWith(".js")).sort();
const swap = (file, make) => {
  const p = new URL(file, root);
  const s = readFileSync(p, "utf8").replace(/(PACKS:START[^\n]*\n)[\s\S]*?([^\n]*PACKS:END)/, (_, a, b) => a + make() + "\n" + b);
  writeFileSync(p, s);
};
swap("index.html", () => packs.map((f) => `<script src="content/packs/${f}"></script>`).join("\n"));
swap("sw.js", () => packs.map((f) => `  "content/packs/${f}",`).join("\n"));
const sw = new URL("sw.js", root);
const s = readFileSync(sw, "utf8");
const sig = packs.join(",");
if (!s.includes(`// packs: ${sig}`)) {
  writeFileSync(sw, s.replace(/riskiq-v(\d+)/, (_, n) => `riskiq-v${+n + 1}`).replace(/\n\/\/ packs: .*|$/, `\n// packs: ${sig}`));
}
console.log(`${packs.length} packs listed`);
