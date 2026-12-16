// Self-check: `node test.mjs`. Validates every content pack and the game engine.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";
import { loadBank, validate, longestShare } from "./tools/check.mjs";

const bank = loadBank();
const errs = validate(bank);
assert.deepEqual(errs, [], "content errors:\n" + errs.join("\n"));
assert.ok(bank.items.length >= 5);
assert.ok(longestShare(bank.items) < 0.4, "the best option is the longest too often: length gives answers away");

// Every pack file is listed in index.html and cached by sw.js, or the app silently misses it.
const html = readFileSync(new URL("index.html", import.meta.url), "utf8");
const sw = readFileSync(new URL("sw.js", import.meta.url), "utf8");
for (const f of readdirSync(new URL("content/packs", import.meta.url)).filter((f) => f.endsWith(".js"))) {
  assert.ok(html.includes(`content/packs/${f}`), `${f} missing from index.html`);
  assert.ok(sw.includes(`content/packs/${f}`), `${f} missing from sw.js FILES`);
}

const ctx = { self: {}, TextEncoder, TextDecoder, btoa, atob, Math, Date };
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("engine.js", import.meta.url), "utf8"), ctx);
const E = ctx.self.Engine;
const { topics, items } = bank;
const byId = Object.fromEntries(items.map((i) => [i.id, i]));

// grading
const mcq = byId["cecl-000"];
assert.equal(E.grade(mcq, mcq.options.findIndex((o) => o.ok)).correct, true);
assert.equal(E.grade(mcq, mcq.options.findIndex((o) => !o.ok)).correct, false);
const num = byId["st-001"];
assert.equal(E.grade(num, 36.4).correct, true);
assert.equal(E.grade(num, 37).correct, false);
assert.equal(E.grade(num, NaN).correct, false);
const flaw = byId["st-000"];
assert.equal(E.grade(flaw, [2, 3, 4]).correct, true);
assert.equal(E.grade(flaw, [2, 3, 4, 0]).correct, false, "false alarm costs");
assert.equal(E.grade(flaw, [2]).score.toFixed(2), "0.33");
assert.equal(E.grade(flaw, [0, 1, 5, 6]).score, 0, "never negative");
const chain = byId["mrm-000"];
assert.equal(E.grade(chain, [2, 2]).correct, true);
assert.equal(E.grade(chain, [1, 2]).correct, true);
assert.equal(E.grade(chain, [0, 2]).correct, false);

// xp + betting
assert.ok(E.xpFor(mcq, { correct: true, score: 1 }, "sure", 0) > E.xpFor(mcq, { correct: true, score: 1 }, "guess", 0));
assert.ok(E.xpFor(mcq, { correct: false, score: 0 }, "sure", 0) < 0, "confident miss costs xp");
assert.equal(E.xpFor(mcq, { correct: false, score: 0 }, "guess", 0), 0);
assert.ok(E.xpFor(mcq, { correct: true, score: 1 }, "think", 5) > E.xpFor(mcq, { correct: true, score: 1 }, "think", 0), "combo bonus");

// record: leitner, streak, level-up, boss
const day1 = new Date(2026, 0, 10, 9), day2 = new Date(2026, 0, 11, 23), day4 = new Date(2026, 0, 13, 8);
let s = E.newState(topics);
E.record(s, mcq, { correct: true, score: 1 }, "think", day1);
assert.equal(s.items[mcq.id].box, 1);
assert.equal(s.items[mcq.id].due, E.today(day1) + 86400000);
assert.equal(s.streak, 1);
E.record(s, mcq, { correct: true, score: 1 }, "think", day2);
assert.equal(s.streak, 2, "next calendar day continues streak");
assert.equal(s.items[mcq.id].box, 2);
E.record(s, mcq, { correct: false, score: 0 }, "sure", day4);
assert.equal(s.streak, 1, "skipped day resets streak");
assert.equal(s.items[mcq.id].box, 1, "miss resets box");
assert.equal(s.combo, 0);
assert.ok(s.xp >= 0, "xp never negative");
s = E.newState(topics);
s.level.cecl = 2;
for (let k = 0; k < 3; k++) E.record(s, mcq, { correct: true, score: 1 }, "think", day1);
assert.equal(s.level.cecl, 3, "3 wins at tier levels up");
assert.deepEqual([...s.bosses], ["cecl"]);
s.level.st = 2;
E.record(s, byId["st-001"], { correct: false, score: 0 }, "think", day1);
assert.equal(s.level.st, 1, "miss at/below tier levels down");
assert.equal(E.newState(topics).level.st, 0, "everyone starts at the easiest level");
assert.equal(E.rankOf(0).name, "Intern");
assert.equal(E.rankOf(2500).name, "Senior Analyst");
assert.equal(E.rankOf(99999).next, null);

// pickNext never repeats recent items and never shows a format 3x in a row
s = E.newState(topics);
const recent = [];
for (let k = 0; k < 60; k++) {
  const it = E.pickNext(items, topics, s, recent, day1);
  assert.ok(it, "always returns an item");
  if (items.length > 20) assert.ok(!recent.slice(-15).includes(it), "no recent repeats");
  const last2 = recent.slice(-2).map((i) => i.format);
  if (items.length > 20 && last2.length === 2 && last2[0] === last2[1]) assert.notEqual(it.format, last2[0]);
  recent.push(it);
}

// a struggling learner (all levels 0) still gets regular flaw/role-play cases
s = E.newState(topics);
for (const t of topics) s.level[t.id] = 0;
const weak = [];
for (let k = 0; k < 60; k++) weak.push(E.pickNext(items, topics, s, weak, day1));
const cases = weak.filter((i) => i.format === "flaw" || i.format === "chain").length;
if (items.length > 100) assert.ok(cases >= 12, `only ${cases}/60 flaw/chain items for a low-level learner`);

// daily case is stable within a day
assert.equal(E.dailyCase(items, s, day1).id, E.dailyCase(items, s, new Date(2026, 0, 10, 22)).id);

// diagnostic
const diag = E.diagnosticSet(items, topics);
assert.ok(diag.length <= 15 && new Set(diag).size === diag.length);
s = E.newState(topics);
E.applyDiagnostic(s, [{ item: byId["st-000"], correct: true }, { item: byId["cecl-000"], correct: false }]);
assert.equal(s.level.st, 2, "diagnostic places at most level 2");
assert.equal(s.level.cecl, 0);
assert.equal(s.diagDone, true);

// export / restore round trip (incl. unicode) and rejection of junk
s.history.push({ d: "2026-01-10", n: 1, right: 1, xp: 10, note: "Δβ ✓" });
const back = E.decodeState(E.encodeState(s, 3));
assert.equal(back.level.st, 2);
const old = { ...E.newState(topics), v: 1, level: { st: 4, cecl: 2 }, bosses: ["st"] };
const mig = E.migrate(old);
assert.equal(mig.level.st, 1, "v1 states are eased down to level 1");
assert.deepEqual([...mig.bosses], []);
assert.equal(mig.v, 2);
assert.equal(back.history.at(-1).note, "Δβ ✓");
assert.equal(back.bank, 3);
assert.throws(() => E.decodeState("hello"));
assert.throws(() => E.decodeState("RIQ1:" + btoa("{}")));

// calibration
const cal = E.calibration({ sure: [9, 10], think: [7, 10], guess: [4, 10] });
assert.equal(cal.score, 100);

console.log(`OK: ${items.length} items, ${bank.cards.length} cards`);
