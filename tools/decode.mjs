// Decodes an export code into a refill brief. Run: node tools/decode.mjs 'RIQ1:...'   (or pipe the code on stdin)
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { loadBank } from "./check.mjs";

const code = process.argv[2] || readFileSync(0, "utf8");
const ctx = { self: {}, TextEncoder, TextDecoder, atob, btoa };
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../engine.js", import.meta.url), "utf8"), ctx);
const s = ctx.self.Engine.decodeState(code);
const bank = loadBank();
const byId = Object.fromEntries(bank.items.map((i) => [i.id, i]));

console.log(`Exported ${s.exported}, bank had ${s.bank} items (now ${bank.items.length}). XP ${s.xp}, streak ${s.streak}, best combo ${s.best}.`);
console.log("\nTopic levels (0-4) · seen/total · accuracy:");
for (const t of bank.topics) {
  const xs = bank.items.filter((i) => i.topic === t.id && s.items[i.id]).map((i) => s.items[i.id]);
  const n = xs.reduce((a, x) => a + x.seen, 0), r = xs.reduce((a, x) => a + x.right, 0);
  const total = bank.items.filter((i) => i.topic === t.id).length;
  const fresh = bank.items.filter((i) => i.topic === t.id && !s.items[i.id]).length;
  console.log(`  ${t.id.padEnd(6)} L${s.level[t.id]}  ${String(xs.length).padStart(3)}/${total}  ${n ? Math.round((r / n) * 100) + "%" : "—"}  (${fresh} unseen)`);
}
const weak = Object.entries(s.items).filter(([id, x]) => byId[id] && x.seen > x.right).sort((a, b) => (b[1].seen - b[1].right) - (a[1].seen - a[1].right)).slice(0, 25);
console.log("\nMost-missed items (write new items on these ideas, not copies):");
for (const [id, x] of weak) console.log(`  ${id} [${byId[id].format}, tier ${byId[id].tier}] ${x.right}/${x.seen}: ${byId[id].q.slice(0, 90)}`);
const fmt = {};
for (const [id, x] of Object.entries(s.items)) { const f = byId[id]?.format; if (!f) continue; (fmt[f] ||= [0, 0]); fmt[f][0] += x.right; fmt[f][1] += x.seen; }
console.log("\nAccuracy by format: " + Object.entries(fmt).map(([f, [r, n]]) => `${f} ${Math.round((r / n) * 100)}%`).join(", "));
console.log("Calibration [right,total]: " + JSON.stringify(s.cal));
