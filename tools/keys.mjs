// Guard for wording-only rewrites: answers, scores, flaw lines and numbers must not change.
//   node tools/keys.mjs snapshot > /tmp/keys.json     (before)
//   node tools/keys.mjs diff /tmp/keys.json [prefix]  (after; optional id prefix filter, e.g. "st-")
import { readFileSync } from "node:fs";
import { loadBank } from "./check.mjs";

const nums = (s) => (String(s ?? "").match(/\d+(?:[.,]\d+)?/g) || []).map((n) => n.replace(",", ""));
function sig(it) {
  const text = [it.q, JSON.stringify(it.exhibit ?? ""), ...(it.options ?? []).map((o) => o.t)].join(" ");
  return {
    topic: it.topic, tier: it.tier, format: it.format,
    ok: it.options ? it.options.map((o) => !!o.ok) : null,
    num: it.format === "num" ? [it.answer, it.tol, it.unit] : null,
    flaws: it.flaws ? it.flaws.map((f) => f.line).sort((a, b) => a - b) : null,
    lines: it.exhibit?.type === "lines" ? it.exhibit.lines.length : null,
    chain: it.nodes ? Object.fromEntries(Object.entries(it.nodes).map(([k, n]) => [k, n.options.map((o) => [o.score, o.next ?? null])])) : null,
    numbers: nums(text),
  };
}

const [mode, file, prefix = ""] = process.argv.slice(2);
const bank = loadBank();
if (mode === "snapshot") {
  console.log(JSON.stringify(Object.fromEntries(bank.items.map((i) => [i.id, sig(i)]))));
} else if (mode === "diff") {
  const before = JSON.parse(readFileSync(file, "utf8"));
  const now = Object.fromEntries(bank.items.map((i) => [i.id, sig(i)]));
  let bad = 0;
  for (const [id, b] of Object.entries(before)) {
    if (!id.startsWith(prefix)) continue;
    const a = now[id];
    if (!a) { console.log(`${id}: MISSING`); bad++; continue; }
    for (const k of ["topic", "tier", "format", "ok", "num", "flaws", "lines", "chain"]) {
      if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) { console.log(`${id}: ${k} changed ${JSON.stringify(b[k])} -> ${JSON.stringify(a[k])}`); bad++; }
    }
    // Every number that was in the question, exhibit or options must still be there (adding is fine).
    const pool = [...a.numbers];
    const lost = b.numbers.filter((n) => { const i = pool.indexOf(n); if (i < 0) return true; pool.splice(i, 1); return false; });
    if (lost.length) { console.log(`${id}: numbers dropped ${lost.join(", ")}`); bad++; }
  }
  console.log(bad ? `${bad} problem(s)` : "keys unchanged ✓");
  process.exit(bad ? 1 : 0);
} else {
  console.error("usage: keys.mjs snapshot | diff <file> [id-prefix]");
  process.exit(2);
}
