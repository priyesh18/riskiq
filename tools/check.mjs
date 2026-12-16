// Validates content packs against the schema in AGENTS.md.
// Run: node tools/check.mjs            (all packs)
//      node tools/check.mjs content/packs/010-stress.js   (one pack, plus topics/cards for refs)
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));

// Loads topics + every pack into one RISKIQ object, the same way the browser does.
export function loadBank(only) {
  const ctx = { self: {} };
  vm.createContext(ctx);
  const run = (f) => vm.runInContext(readFileSync(root + f, "utf8"), ctx, { filename: f });
  run("content/topics.js");
  const packs = readdirSync(root + "content/packs").filter((f) => f.endsWith(".js")).sort();
  for (const p of packs) if (!only || only.includes(p) || p.startsWith("000")) run("content/packs/" + p);
  return ctx.self.RISKIQ;
}

const FORMATS = ["mcq", "coef", "flaw", "chain", "num"];
const str = (v) => typeof v === "string" && v.trim().length > 0;

// Returns a list of problems (empty = valid).
export function validate(bank) {
  const errs = [];
  const err = (id, m) => errs.push(`${id}: ${m}`);
  const topics = new Set(bank.topics.map((t) => t.id));
  const cardIds = new Set();
  for (const c of bank.cards) {
    if (cardIds.has(c.id)) err(c.id, "duplicate card id");
    cardIds.add(c.id);
    if (!topics.has(c.topic)) err(c.id, "card has unknown topic " + c.topic);
    if (!str(c.title)) err(c.id, "card needs title");
    if (!Array.isArray(c.slides) || c.slides.length < 2 || c.slides.length > 6) err(c.id, "card needs 2-6 slides");
    else c.slides.forEach((s, i) => { if (!str(s.h) || !str(s.b)) err(c.id, `slide ${i} needs h and b`); });
  }
  const ids = new Set();
  for (const it of bank.items) {
    const id = it.id ?? "(no id)";
    if (ids.has(id)) err(id, "duplicate item id");
    ids.add(id);
    if (!topics.has(it.topic)) err(id, "unknown topic " + it.topic);
    else if (!id.startsWith(it.topic + "-")) err(id, `id must start with "${it.topic}-"`);
    if (![1, 2, 3].includes(it.tier)) err(id, "tier must be 1, 2 or 3");
    if (!FORMATS.includes(it.format)) { err(id, "unknown format " + it.format); continue; }
    if (!str(it.q)) err(id, "needs q");
    if (!str(it.why)) err(id, "needs why");
    if (!str(it.atWork)) err(id, "needs atWork");
    if (!str(it.simple)) err(id, "needs simple (plain-English explanation)");
    else if (it.simple.split(/\s+/).length > 45) err(id, "simple must be at most 45 words");
    if (it.card && !cardIds.has(it.card)) err(id, "unknown card " + it.card);
    if (it.exhibit) checkExhibit(it.exhibit, (m) => err(id, m));

    if (it.format === "mcq" || it.format === "coef") {
      const o = it.options;
      if (!Array.isArray(o) || o.length < 3 || o.length > 5) err(id, "needs 3-5 options");
      else {
        if (o.filter((x) => x.ok === true).length !== 1) err(id, "exactly one option must have ok: true");
        o.forEach((x, i) => { if (!str(x.t) || !str(x.why)) err(id, `option ${i} needs t and why`); });
        lengthTell(o.find((x) => x.ok), o.filter((x) => !x.ok), (m) => err(id, m));
      }
      if (it.format === "coef" && !it.exhibit) err(id, "coef items need an exhibit");
    }
    if (it.format === "flaw") {
      const n = it.exhibit?.type === "lines" ? it.exhibit.lines.length : 0;
      if (!n) err(id, 'flaw items need exhibit {type:"lines"}');
      if (!Array.isArray(it.flaws) || it.flaws.length < 1 || it.flaws.length > 4) err(id, "needs 1-4 flaws");
      else for (const f of it.flaws) {
        if (!Number.isInteger(f.line) || f.line < 0 || f.line >= n) err(id, "flaw line out of range: " + f.line);
        if (!str(f.why)) err(id, "flaw needs why");
      }
      if (it.flaws && new Set(it.flaws.map((f) => f.line)).size !== it.flaws.length) err(id, "duplicate flaw line");
      if (it.flaws && n && it.flaws.length > n / 2) err(id, "too many flaws for the number of lines (need clean lines as decoys)");
    }
    if (it.format === "chain") {
      const nodes = it.nodes;
      if (!nodes || !nodes.start) { err(id, "chain needs nodes.start"); continue; }
      const reach = new Set();
      const walk = (k, depth) => {
        if (depth > 6) return err(id, "chain deeper than 6 or has a cycle");
        const nd = nodes[k];
        if (!nd) return err(id, "missing node " + k);
        reach.add(k);
        if (!str(nd.say)) err(id, `node ${k} needs say`);
        if (!Array.isArray(nd.options) || nd.options.length < 2 || nd.options.length > 4) return err(id, `node ${k} needs 2-4 options`);
        if (!nd.options.some((o) => o.score === 2)) err(id, `node ${k} needs a best option (score 2)`);
        else lengthTell(nd.options.find((o) => o.score === 2), nd.options.filter((o) => o.score !== 2), (m) => err(id, `node ${k}: ${m}`));
        for (const o of nd.options) {
          if (!str(o.t) || !str(o.why) || ![0, 1, 2].includes(o.score)) err(id, `node ${k} option needs t, why, score 0|1|2`);
          if (o.next) walk(o.next, depth + 1);
        }
      };
      walk("start", 1);
      for (const k of Object.keys(nodes)) if (!reach.has(k)) err(id, "unreachable node " + k);
    }
    if (it.format === "num") {
      if (typeof it.answer !== "number" || !Number.isFinite(it.answer)) err(id, "num needs numeric answer");
      if (typeof it.tol !== "number" || it.tol <= 0) err(id, "num needs tol > 0");
      if (typeof it.unit !== "string") err(id, 'num needs unit (may be "")');
    }
  }
  return errs;
}

// The right answer must not be guessable by being the longest option.
function lengthTell(best, others, err) {
  if (!best?.t || !others.length) return;
  const maxOther = Math.max(...others.map((x) => x.t?.length ?? 0));
  if (best.t.length > maxOther * 1.1 + 5) err(`best option is ${best.t.length} chars vs longest other ${maxOther}; length gives the answer away (balance them)`);
}

// Share of items where the best option is strictly the longest (bank-wide tell). Should stay well under half.
export function longestShare(items) {
  let n = 0, hit = 0;
  for (const it of items) {
    const groups = it.options ? [[it.options.find((o) => o.ok), it.options]] : it.nodes ? Object.values(it.nodes).map((nd) => [nd.options.find((o) => o.score === 2), nd.options]) : [];
    for (const [best, all] of groups) {
      if (!best) continue;
      n++;
      if (all.every((o) => o === best || o.t.length < best.t.length)) hit++;
    }
  }
  return n ? hit / n : 0;
}

function checkExhibit(ex, err) {
  if (ex.type === "lines") { if (!Array.isArray(ex.lines) || !ex.lines.every(str)) err("exhibit.lines must be non-empty strings"); }
  else if (ex.type === "table") {
    if (!Array.isArray(ex.head) || !Array.isArray(ex.rows) || !ex.rows.every((r) => Array.isArray(r) && r.length === ex.head.length)) err("table rows must match head length");
  } else if (ex.type === "text") { if (!str(ex.text)) err("exhibit.text needed"); }
  else err("exhibit.type must be lines|table|text");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const only = process.argv.slice(2).map((p) => p.split("/").pop());
  const bank = loadBank(only.length ? only : null);
  const errs = validate(bank);
  const by = {};
  for (const it of bank.items) { const k = `${it.topic}/${it.format}`; by[k] = (by[k] ?? 0) + 1; }
  console.log(`${bank.items.length} items, ${bank.cards.length} cards`);
  console.log(Object.entries(by).sort().map(([k, v]) => `${k}:${v}`).join("  "));
  console.log(`best option is the longest in ${Math.round(longestShare(bank.items) * 100)}% of questions (keep under 40%)`);
  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  console.log("OK");
}
