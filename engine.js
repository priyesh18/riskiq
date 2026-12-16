// Pure game logic: no DOM, no storage. Loaded by the browser as a script and by test.mjs via vm.
(function (root) {
  const BOXES = [0, 1, 3, 7, 14, 30]; // days until next review, by Leitner box (box 0 = never seen)
  const RANKS = [
    [0, "Intern"], [500, "Analyst"], [2000, "Senior Analyst"], [5000, "Validator"],
    [10000, "Head of Model Risk"], [20000, "CRO"],
  ];
  const BET = { sure: 1.5, think: 1, guess: 0.5 };
  const DAY = 86400000;

  const today = (now = new Date()) => {
    const d = new Date(now); d.setHours(0, 0, 0, 0); return d.getTime();
  };
  const dayKey = (now = new Date()) => {
    const d = new Date(now);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  function newState(topics) {
    return {
      v: 2, xp: 0, combo: 0, best: 0,
      streak: 0, lastDay: null,
      sound: true, diagDone: false,
      level: Object.fromEntries(topics.map((t) => [t.id, 0])), // 0..4 per topic; everyone starts at the easiest tier
      wins: Object.fromEntries(topics.map((t) => [t.id, 0])), // consecutive correct at/above tier, for level-up
      items: {}, // id -> { box, due, seen, right }
      cardsSeen: {},
      cal: { sure: [0, 0], think: [0, 0], guess: [0, 0] }, // [right, total]
      dailyDone: null, // dayKey of last completed daily case
      bosses: [], // topic ids with a pending boss fight
      history: [], // last 30 days: { d, n, right, xp }
    };
  }

  // Tier that matches a topic level: 0-1 -> 1, 2 -> 2, 3-4 -> 3.
  const tierFor = (lvl) => (lvl <= 1 ? 1 : lvl === 2 ? 2 : 3);

  // Grade an answer. Returns { score: 0..1, correct: bool }.
  function grade(item, answer) {
    if (item.format === "mcq" || item.format === "coef") {
      const ok = item.options[answer]?.ok === true;
      return { score: ok ? 1 : 0, correct: ok };
    }
    if (item.format === "num") {
      const ok = Number.isFinite(answer) && Math.abs(answer - item.answer) <= item.tol + 1e-9;
      return { score: ok ? 1 : 0, correct: ok };
    }
    if (item.format === "flaw") {
      const bad = new Set(item.flaws.map((f) => f.line));
      const picked = new Set(answer);
      const hits = [...picked].filter((l) => bad.has(l)).length;
      const falseAlarms = picked.size - hits;
      const score = Math.max(0, (hits - falseAlarms) / bad.size);
      return { score, correct: score >= 0.99, hits, falseAlarms, missed: bad.size - hits };
    }
    if (item.format === "chain") {
      // answer = array of option scores (0|1|2) along the path taken
      const score = answer.length ? answer.reduce((a, b) => a + b, 0) / (2 * answer.length) : 0;
      return { score, correct: score >= 0.75 };
    }
    throw new Error("unknown format " + item.format);
  }

  // XP for one answer. Combo is the count of correct answers before this one in a row.
  function xpFor(item, result, bet, combo) {
    const base = 10 * item.tier * (item.format === "chain" || item.format === "flaw" ? 1.5 : 1);
    if (!result.correct) {
      const partial = Math.round(base * result.score * 0.5);
      return bet === "sure" ? partial - Math.round(base * 0.5) : partial;
    }
    const comboMult = 1 + Math.min(combo, 10) * 0.1;
    return Math.round(base * (BET[bet] ?? 1) * comboMult);
  }

  // Apply a graded answer to state (mutates and returns state, plus events for the UI).
  function record(state, item, result, bet, now = new Date()) {
    const ev = { xp: 0, levelUp: null, levelDown: null, rankUp: null, streakUp: false };
    const rankBefore = rankOf(state.xp).name;
    const k = dayKey(now);
    if (state.lastDay !== k) {
      const yesterday = dayKey(new Date(today(now) - DAY / 2));
      state.streak = state.lastDay === yesterday ? state.streak + 1 : 1;
      state.lastDay = k;
      ev.streakUp = true;
    }
    ev.xp = xpFor(item, result, bet, state.combo);
    state.xp = Math.max(0, state.xp + ev.xp);
    state.combo = result.correct ? state.combo + 1 : 0;
    state.best = Math.max(state.best, state.combo);
    if (bet && state.cal[bet]) { state.cal[bet][1]++; if (result.correct) state.cal[bet][0]++; }

    const s = (state.items[item.id] ||= { box: 0, due: 0, seen: 0, right: 0 });
    s.seen++;
    if (result.correct) { s.right++; s.box = Math.min(s.box + 1, BOXES.length - 1); }
    else s.box = 1;
    s.due = today(now) + BOXES[s.box] * DAY;

    const t = item.topic;
    const lvl = state.level[t] ?? 2;
    if (result.correct && item.tier >= tierFor(lvl)) {
      state.wins[t] = (state.wins[t] ?? 0) + 1;
      if (state.wins[t] >= 3 && lvl < 4) {
        state.level[t] = lvl + 1; state.wins[t] = 0; ev.levelUp = t;
        if (!state.bosses.includes(t)) state.bosses.push(t);
      }
    } else if (!result.correct) {
      state.wins[t] = 0;
      if (item.tier <= tierFor(lvl) && lvl > 0) { state.level[t] = lvl - 1; ev.levelDown = t; }
    }

    let h = state.history[state.history.length - 1];
    if (!h || h.d !== k) { h = { d: k, n: 0, right: 0, xp: 0 }; state.history.push(h); state.history = state.history.slice(-30); }
    h.n++; if (result.correct) h.right++; h.xp += ev.xp;

    const rankAfter = rankOf(state.xp).name;
    if (rankAfter !== rankBefore && state.xp > 0) ev.rankUp = rankAfter;
    return ev;
  }

  function rankOf(xp) {
    let i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
    const next = RANKS[i + 1];
    return { name: RANKS[i][1], floor: RANKS[i][0], next: next ? next[0] : null, nextName: next ? next[1] : null };
  }

  // Seeded PRNG so the daily case is the same all day.
  function rng(seed) {
    let h = 2166136261;
    for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }

  function dailyCase(items, state, now = new Date()) {
    const pool = items.filter((i) => (i.format === "flaw" || i.format === "chain") && i.tier >= tierFor(state.level[i.topic] ?? 2) - 1);
    const list = pool.length ? pool : items;
    return list[Math.floor(rng(dayKey(now))() * list.length)];
  }

  function bossFor(items, state, topic) {
    const hard = items.filter((i) => i.topic === topic && i.tier === 3 && (i.format === "chain" || i.format === "flaw"));
    const fresh = hard.filter((i) => !state.items[i.id]);
    const list = fresh.length ? fresh : hard;
    return list.length ? list[Math.floor(Math.random() * list.length)] : null;
  }

  // Pick the next item for endless play. `recent` = item objects shown this session (newest last).
  function pickNext(items, topics, state, recent = [], now = new Date(), rand = Math.random) {
    const t0 = today(now);
    const recentIds = new Set(recent.slice(-15).map((i) => i.id));
    const lastFormats = recent.slice(-2).map((i) => i.format);
    const banFormat = lastFormats.length === 2 && lastFormats[0] === lastFormats[1] ? lastFormats[0] : null;
    const ok = (i) => !recentIds.has(i.id) && i.format !== banFormat;

    const due = items.filter((i) => ok(i) && state.items[i.id] && state.items[i.id].due <= t0);
    if (due.length && rand() < 0.6) return due.sort((a, b) => state.items[a.id].due - state.items[b.id].due)[0];

    // Weighted topic choice: weaker and core topics come up more often.
    const lastTopic = recent[recent.length - 1]?.topic;
    const weights = topics.map((t) => {
      const lvl = state.level[t.id] ?? 2;
      return (t.core ? 2.3 : 1) * (5 - lvl) * (t.id === lastTopic ? 0.3 : 1);
    });
    let r = rand() * weights.reduce((a, b) => a + b, 0);
    let topic = topics[0];
    for (let i = 0; i < topics.length; i++) { r -= weights[i]; if (r <= 0) { topic = topics[i]; break; } }

    const want = tierFor(state.level[topic.id] ?? 2);
    const inTopic = items.filter((i) => i.topic === topic.id && ok(i));
    const unseen = inTopic.filter((i) => !state.items[i.id]);
    // Flaw-hunting and role-plays are the point of the app but sit mostly at tiers 2-3; keep them coming even for low levels.
    const isCase = (i) => i.format === "flaw" || i.format === "chain";
    const caseDue = !recent.slice(-3).some(isCase);
    const cases = caseDue ? unseen.filter((i) => isCase(i) && i.tier <= want + 1) : [];
    for (const pool of [cases, unseen.filter((i) => i.tier === want), unseen.filter((i) => Math.abs(i.tier - want) === 1), unseen, inTopic]) {
      if (pool.length) return pool[Math.floor(rand() * pool.length)];
    }
    const any = items.filter(ok);
    return any[Math.floor(rand() * any.length)] ?? items[0];
  }

  // ~15 items: 1 tier-1 per topic + 4 tier-2 from core topics. Gentle on purpose: it can only place you up to level 2.
  function diagnosticSet(items, topics, rand = Math.random) {
    const pick = (arr) => arr[Math.floor(rand() * arr.length)];
    const out = [];
    for (const t of topics) {
      const pool = items.filter((i) => i.topic === t.id && i.tier === 1 && i.format !== "chain");
      if (pool.length) out.push(pick(pool));
    }
    const hard = items.filter((i) => i.tier === 2 && i.format !== "chain" && topics.find((t) => t.id === i.topic)?.core && !out.includes(i));
    for (let k = 0; k < 4 && hard.length; k++) out.push(hard.splice(Math.floor(rand() * hard.length), 1)[0]);
    return out;
  }

  // Seed levels from diagnostic results: [{ item, correct }].
  function applyDiagnostic(state, results) {
    const per = {};
    for (const { item, correct } of results) (per[item.topic] ||= []).push(correct ? item.tier : -1);
    for (const [t, rs] of Object.entries(per)) {
      const lost = rs.includes(-1), wonMid = rs.some((r) => r >= 2);
      state.level[t] = lost ? 0 : wonMid ? 2 : 1;
    }
    state.diagDone = true;
    state.bosses = []; // levels were just reset, so level-ups during the diagnostic don't count
    for (const t of Object.keys(state.wins)) state.wins[t] = 0;
    return state;
  }

  // Backup code: JSON -> base64 (unicode-safe). Prefixed so pasted junk is rejected.
  const PREFIX = "RIQ1:";
  function encodeState(state, bankVersion) {
    const json = JSON.stringify({ ...state, bank: bankVersion, exported: dayKey() });
    const bytes = new TextEncoder().encode(json);
    let bin = ""; for (const b of bytes) bin += String.fromCharCode(b);
    return PREFIX + btoa(bin);
  }
  function decodeState(code) {
    const s = String(code).trim();
    if (!s.startsWith(PREFIX)) throw new Error("Not a RiskIQ code");
    const bin = atob(s.slice(PREFIX.length));
    const obj = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    if (![1, 2].includes(obj.v) || typeof obj.xp !== "number" || !obj.level || !obj.items) throw new Error("Code is damaged or from another version");
    return migrate(obj);
  }
  // v1 started everyone at level 2, which proved too hard: drop to at most level 1 once.
  function migrate(s) {
    if (s.v === 1) { for (const k of Object.keys(s.level)) s.level[k] = Math.min(s.level[k], 1); s.bosses = []; s.v = 2; }
    return s;
  }

  // Calibration: how close "sure" accuracy is to 100%, "think" to ~70%, "guess" to ~40%.
  function calibration(cal) {
    const rows = Object.entries({ sure: 0.9, think: 0.7, guess: 0.4 }).map(([k, target]) => {
      const [r, n] = cal[k] ?? [0, 0];
      return { bet: k, n, acc: n ? r / n : null, target };
    });
    const scored = rows.filter((x) => x.n >= 3);
    const score = scored.length ? Math.round(100 - (scored.reduce((a, x) => a + Math.abs(x.acc - x.target), 0) / scored.length) * 100) : null;
    return { rows, score };
  }

  const shuffle = (arr, rand = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  root.Engine = { migrate, BOXES, RANKS, newState, tierFor, grade, xpFor, record, rankOf, rng, dailyCase, bossFor, pickNext, diagnosticSet, applyDiagnostic, encodeState, decodeState, calibration, shuffle, dayKey, today };
})(typeof self !== "undefined" ? self : globalThis);
