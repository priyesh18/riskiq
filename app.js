// RiskIQ UI. Screens render into #app; game rules live in engine.js.
const E = self.Engine;
const BANK = self.RISKIQ;
// Topics with too few shipped items (e.g. packs still in content/drafts) stay hidden until a pack lands.
const TOPICS = BANK.topics.filter((t) => BANK.items.filter((i) => i.topic === t.id).length >= 5);
const ITEMS = BANK.items.filter((i) => TOPICS.some((t) => t.id === i.topic));
const CARDS = BANK.cards;
const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
const CARD = Object.fromEntries(CARDS.map((c) => [c.id, c]));
const KEY = "riskiq-state";
const app = document.getElementById("app");

// ---------- state ----------
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    const fresh = E.newState(TOPICS);
    // New topics/fields added in later versions get defaults.
    return E.migrate({ ...fresh, ...s, v: s.v ?? 1, level: { ...fresh.level, ...s.level }, wins: { ...fresh.wins, ...s.wins }, cal: { ...fresh.cal, ...s.cal } });
  } catch { return null; }
}
let S = load();
const firstRun = !S;
S ||= E.newState(TOPICS);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast("⚠️ Couldn't save — storage full or blocked"); } };
FX.sound = S.sound;

// ---------- helpers ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Glossary terms become tappable. Built once: longest terms first so "IFRS 9" wins over shorter matches.
const GLOSS = BANK.glossary || {};
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const TERM_RE = new RegExp(`(?<![A-Za-z])(${Object.keys(GLOSS).sort((a, b) => b.length - a.length).map((k) => reEsc(esc(k))).join("|")})(?=s?(?![A-Za-z]))`, "g");
const unesc = (s) => s.replace(/&amp;/g, "&");
const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>")
  .replace(TERM_RE, (m) => `<span class="term" data-t="${m}">${m}</span>`);
const stars = (n) => "★".repeat(n) + "☆".repeat(3 - n);
const FORMAT_NAME = { mcq: "Concept", coef: "Read the numbers", flaw: "Spot the flaw", chain: "Role-play", num: "Estimate" };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const dueCount = () => { const t = E.today(); return ITEMS.filter((i) => S.items[i.id] && S.items[i.id].due <= t).length; };
const topicCards = (t) => CARDS.filter((c) => c.topic === t);

let actions = {};
function show(html, acts = {}) {
  actions = acts;
  app.innerHTML = `<div class="screen">${html}</div>`;
  window.scrollTo(0, 0);
}
// Tapping a glossary term shows its meaning and does not trigger the button it sits in.
document.addEventListener("click", (e) => {
  const t = e.target.closest(".term");
  document.querySelector(".gloss")?.remove();
  if (!t) return;
  e.stopPropagation(); e.preventDefault();
  const key = unesc(t.dataset.t);
  const box = document.createElement("div");
  box.className = "gloss"; box.setAttribute("role", "tooltip");
  box.innerHTML = `<b>${esc(key)}</b> — ${esc(GLOSS[key])}`;
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 7000);
}, true);
app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled) return;
  FX.unlock();
  const fn = actions[el.dataset.act];
  if (fn) fn(el.dataset.arg, el);
});
function toast(msg, ms = 2200) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg; t.setAttribute("role", "status");
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

// ---------- home ----------
function home() {
  const r = E.rankOf(S.xp);
  const due = dueCount();
  const todayKey = E.dayKey();
  const yesterday = E.dayKey(new Date(E.today() - 43200000));
  const streakAlive = S.lastDay === todayKey || S.lastDay === yesterday;
  const playedToday = S.lastDay === todayKey;
  const mood = S.lastDay && !streakAlive ? "sleepy" : playedToday ? "cheer" : "idle";
  const msg = !S.lastDay ? "I'm Basis. Let's sharpen your risk instincts."
    : !streakAlive ? "I dozed off waiting for you. New streak starts today!"
    : !playedToday ? `Keep your ${S.streak}-day streak alive — one item does it.`
    : S.bosses.length ? `You levelled up ${TOPIC[S.bosses[0]].name}. A boss awaits. 😤`
    : due ? `${due} item${due > 1 ? "s" : ""} due for review. Fresh memory beats cramming.`
    : pick(["Back for more? I like your style.", "Validators fear you. Mostly.", "Another round of judgment training?"]);
  const pct = r.next ? Math.round(((S.xp - r.floor) / (r.next - r.floor)) * 100) : 100;
  const daily = S.dailyDone === todayKey;
  show(`
    <div class="stats">
      <div class="stat" aria-label="Streak">🔥 ${S.lastDay && !streakAlive ? 0 : S.streak}<small>day</small></div>
      <div class="stat" aria-label="XP">⚡ ${S.xp}<small>xp</small></div>
      <div class="stat" aria-label="Best combo">🎯 ${S.best}<small>best</small></div>
    </div>
    <div class="hero">${Basis(mood, 104)}<div class="bubble grow">${esc(msg)}</div></div>
    <div><div class="row spread"><b>${r.name}</b><span class="muted">${r.next ? `${S.xp} / ${r.next} → ${r.nextName}` : "Top rank"}</span></div>
      <div class="bar" style="margin-top:6px"><i style="width:${pct}%"></i></div></div>
    <button class="btn" data-act="play">▶ Play</button>
    <div class="quick">
      <button class="tile ${daily ? "done" : ""}" data-act="daily"><span class="em">🗞️</span><b>Daily case</b><span>${daily ? "Done today ✓" : "Today's featured problem"}</span>${daily ? "" : '<i class="badge">NEW</i>'}</button>
      <button class="tile" data-act="review"><span class="em">🔁</span><b>Review</b><span>${due ? `${due} due now` : "Nothing due"}</span>${due ? `<i class="badge">${due}</i>` : ""}</button>
      ${S.bosses.length ? `<button class="tile" data-act="boss" style="border-color:var(--purple)"><span class="em">😤</span><b>Boss fight</b><span>${esc(TOPIC[S.bosses[0]].name)}</span><i class="badge" style="background:var(--purple)">${S.bosses.length}</i></button>` : ""}
      ${!S.diagDone ? `<button class="tile" data-act="diag"><span class="em">🧭</span><b>Diagnostic</b><span>15 items to set your level</span></button>` : ""}
    </div>
    <h3>Topics</h3>
    <div class="topics">${TOPICS.map((t) => `
      <button class="tile" data-act="topic" data-arg="${t.id}"><span class="em">${t.emoji}</span><b>${esc(t.name)}</b>
        <span class="dots" aria-label="level ${S.level[t.id]} of 4">${[1, 2, 3, 4].map((k) => `<i class="${S.level[t.id] >= k ? "on" : ""}"></i>`).join("")}</span></button>`).join("")}
    </div>
    <div class="nav">
      <button class="btn ghost small grow" data-act="progress">📊 Progress</button>
      <button class="btn ghost small grow" data-act="lessons">📘 Lessons</button>
      <button class="btn ghost small grow" data-act="settings">⚙️</button>
    </div>`, {
    play: () => start({ mode: "endless" }),
    topic: (t) => start({ mode: "topic", topic: t }),
    daily: () => (daily ? toast("Come back tomorrow for a new case 🗞️") : start({ mode: "daily" })),
    review: () => (due ? start({ mode: "review" }) : toast("Nothing due. Play to grow your review pile!")),
    boss: () => start({ mode: "boss", topic: S.bosses[0] }),
    diag: () => start({ mode: "diag" }),
    progress, lessons, settings,
  });
}

function welcome() {
  show(`
    <div class="center" style="display:flex;flex-direction:column;gap:16px;margin-top:6vh">
      ${Basis("cheer", 150)}
      <h1>Hi, I'm Basis.</h1>
      <p class="muted">I'll train your judgment on stress testing, CECL, forecasting, econometrics, macro, model risk, ML and markets — the way a sharp validator would.</p>
      <p class="muted">Start with a quick 15-item diagnostic so I can pitch things at your level.</p>
    </div>
    <div class="dock">
      <button class="btn" data-act="diag">Start diagnostic</button>
      <button class="btn ghost" data-act="skip">Skip — start at mid level</button>
    </div>`, {
    diag: () => start({ mode: "diag" }),
    skip: () => { S.diagDone = true; save(); home(); },
  });
}

// ---------- session ----------
let SES = null;
function start(opts) {
  SES = { ...opts, n: 0, right: 0, xp: 0, best: 0, recent: [], startLevels: { ...S.level }, diag: [] };
  if (opts.mode === "diag") SES.queue = E.diagnosticSet(ITEMS, TOPICS);
  next();
}

function nextItem() {
  const m = SES.mode;
  if (m === "diag") return SES.queue.shift();
  if (m === "daily") return SES.n ? null : E.dailyCase(ITEMS, S);
  if (m === "boss") return SES.n ? null : E.bossFor(ITEMS, S, SES.topic);
  if (m === "review") {
    const t = E.today();
    const ids = new Set(SES.recent.map((i) => i.id));
    return ITEMS.filter((i) => S.items[i.id] && S.items[i.id].due <= t && !ids.has(i.id)).sort((a, b) => S.items[a.id].due - S.items[b.id].due)[0];
  }
  if (m === "topic") return E.pickNext(ITEMS.filter((i) => i.topic === SES.topic), [TOPIC[SES.topic]], S, SES.recent);
  return E.pickNext(ITEMS, TOPICS, S, SES.recent);
}

function next() {
  const item = nextItem();
  if (!item) return SES.mode === "diag" ? finishDiag() : SES.n ? recap() : (toast("Nothing here yet"), home());
  const card = item.card && CARD[item.card] ? CARD[item.card] : topicCards(item.topic)[0];
  const topicNew = !ITEMS.some((i) => i.topic === item.topic && S.items[i.id]);
  if (card && !S.cardsSeen[card.id] && SES.mode !== "diag" && SES.mode !== "boss" && ((S.level[item.topic] ?? 2) <= 1 || topicNew)) {
    return showCard(card, () => play(item), true);
  }
  play(item);
}

function header(item) {
  const isBoss = SES.mode === "boss";
  const total = SES.mode === "diag" ? ` · ${SES.n + 1}/${SES.n + SES.queue.length + 1}` : "";
  return `
    <div class="topbar">
      <button class="icon-btn" data-act="quit" aria-label="End session">✕</button>
      <div class="grow"><div class="bar green"><i style="width:${Math.min(100, (SES.n % 10) * 10)}%"></i></div></div>
      <span class="combo ${S.combo >= 3 ? "hot" : ""}" aria-label="combo">${S.combo >= 2 ? `🔥×${S.combo}` : ""}</span>
    </div>
    ${isBoss ? `<div class="boss-banner">${Basis("boss", 56)}<div><b>BOSS FIGHT</b><br><small>Beat it to lock in your ${esc(TOPIC[item.topic].name)} level.</small></div></div>` : ""}
    ${SES.mode === "daily" ? `<div class="chip gold">🗞️ Daily case</div>` : ""}
    <div class="meta">
      <span class="chip">${TOPIC[item.topic].emoji} ${esc(TOPIC[item.topic].name)}</span>
      <span class="chip gold">${stars(item.tier)}</span>
      <span class="chip purple">${FORMAT_NAME[item.format]}${total}</span>
    </div>`;
}

function exhibitHtml(ex) {
  if (!ex) return "";
  if (ex.type === "table") return `<div class="exhibit"><table><thead><tr>${ex.head.map((h) => `<th>${fmt(h)}</th>`).join("")}</tr></thead><tbody>${ex.rows.map((r) => `<tr>${r.map((c) => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if (ex.type === "text") return `<div class="exhibit"><div class="txt">${fmt(ex.text)}</div></div>`;
  return `<div class="exhibit"><div class="txt">${ex.lines.map(fmt).join("\n")}</div></div>`;
}

const BETS = `<div class="betlabel">How sure are you? (sure = more XP, but costs if wrong)</div>
  <div class="bets">
    <button class="btn gold" data-act="bet" data-arg="sure" disabled>Sure</button>
    <button class="btn blue" data-act="bet" data-arg="think" disabled>Think so</button>
    <button class="btn ghost" data-act="bet" data-arg="guess" disabled>Guessing</button>
  </div>`;
const enableBets = (on) => app.querySelectorAll('[data-act="bet"]').forEach((b) => (b.disabled = !on));

function play(item) {
  if (item.format === "chain") return playChain(item);
  let answer = null;
  let body = "";
  const order = item.options ? E.shuffle(item.options.map((_, i) => i)) : null;
  if (order) body = `<div class="opts">${order.map((i) => `<button class="opt" data-act="opt" data-arg="${i}">${fmt(item.options[i].t)}</button>`).join("")}</div>`;
  if (item.format === "num") body = `<label class="numin"><input id="num" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer"><span class="unit">${esc(item.unit)}</span></label>`;
  if (item.format === "flaw") {
    answer = new Set();
    body = `<p class="muted" style="font-size:14px">Tap every line with a real problem (${item.flaws.length > 1 ? "more than one" : "maybe just one"}). False alarms cost points.</p>
      <div class="exhibit lines">${item.exhibit.lines.map((l, i) => `<button class="line" data-act="line" data-arg="${i}" data-n="${i + 1}" aria-pressed="false">${fmt(l)}</button>`).join("")}</div>`;
  }
  show(`${header(item)}
    <div class="q">${fmt(item.q)}</div>
    ${item.format !== "flaw" ? exhibitHtml(item.exhibit) : ""}
    ${body}
    <div class="dock">${BETS}</div>`, {
    quit: quit,
    opt: (i, el) => {
      FX.tap(); answer = +i;
      app.querySelectorAll(".opt").forEach((o) => o.classList.toggle("sel", o === el));
      enableBets(true);
    },
    line: (i, el) => {
      FX.tap(); i = +i;
      answer.has(i) ? answer.delete(i) : answer.add(i);
      el.classList.toggle("sel"); el.setAttribute("aria-pressed", answer.has(i));
      enableBets(answer.size > 0);
    },
    bet: (bet) => {
      if (item.format === "num") answer = parseNum(document.getElementById("num").value);
      if (item.format === "flaw") answer = [...answer];
      submit(item, answer, bet);
    },
  });
  if (item.format === "num") {
    const inp = document.getElementById("num");
    inp.addEventListener("input", () => enableBets(Number.isFinite(parseNum(inp.value))));
  }
}
const parseNum = (v) => { const s = String(v).replace(/[,$%\s]/g, "").replace(/[−–]/g, "-"); return s === "" ? NaN : Number(s); };

function playChain(item) {
  const path = []; // [{ node, opt }]
  const render = () => {
    const done = path.length && !path[path.length - 1].opt.next;
    const nodeKey = path.length ? path[path.length - 1].opt.next : "start";
    const convo = path.map(({ node, opt }) => `
      <div class="speaker">${Basis("boss", 40)}<div class="said">${fmt(item.nodes[node].say)}</div></div>
      <div class="said you">${fmt(opt.t)}<span class="s">${["❌", "🟡", "✅"][opt.score]}</span><div class="muted" style="font-size:13px;margin-top:4px">${fmt(opt.why)}</div></div>`).join("");
    const cur = !done ? item.nodes[nodeKey] : null;
    show(`${header(item)}
      <div class="q">${fmt(item.q)}</div>
      ${exhibitHtml(item.exhibit)}
      ${convo}
      ${cur ? `<div class="speaker">${Basis("boss", 40)}<div class="said"><b>${fmt(cur.say)}</b></div></div>
        <div class="opts">${E.shuffle(cur.options.map((_, i) => i)).map((i) => `<button class="opt" data-act="choose" data-arg="${i}">${fmt(cur.options[i].t)}</button>`).join("")}</div>` : ""}
      ${done ? `<div class="dock"><button class="btn" data-act="fin">See verdict</button></div>` : ""}`, {
      quit,
      choose: (i) => {
        const opt = cur.options[+i];
        path.push({ node: nodeKey, opt });
        opt.score === 2 ? FX.right() : opt.score === 0 ? FX.wrong() : FX.tap();
        render();
        setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 30);
      },
      fin: () => submit(item, path.map((p) => p.opt.score), null),
    });
  };
  render();
}

function submit(item, answer, bet) {
  const res = E.grade(item, answer);
  const comboBefore = S.combo;
  const ev = E.record(S, item, res, bet);
  SES.n++; if (res.correct) SES.right++;
  SES.xp += ev.xp; SES.best = Math.max(SES.best, S.combo);
  SES.recent.push(item);
  if (SES.mode === "diag") SES.diag.push({ item, correct: res.correct });
  let bonus = "";
  if (SES.mode === "daily") { S.dailyDone = E.dayKey(); S.xp += 20; SES.xp += 20; bonus = " +20 daily bonus"; }
  if (SES.mode === "boss" && res.correct) { S.bosses = S.bosses.filter((t) => t !== item.topic); S.xp += 50; SES.xp += 50; bonus = " +50 boss bonus"; }
  save();

  // Reveal on the question itself.
  if (item.options) app.querySelectorAll(".opt").forEach((o) => {
    const i = +o.dataset.arg, op = item.options[i];
    o.disabled = true;
    if (op.ok) o.classList.add("right"); else if (i === answer) o.classList.add("wrong");
    if (op.ok || i === answer) o.insertAdjacentHTML("beforeend", `<span class="owhy">${fmt(op.why)}</span>`);
  });
  if (item.format === "flaw") {
    const bad = Object.fromEntries(item.flaws.map((f) => [f.line, f.why]));
    app.querySelectorAll(".line").forEach((l) => {
      const i = +l.dataset.arg, picked = answer.includes(i);
      l.disabled = true;
      if (bad[i]) { l.classList.add(picked ? "hit" : "miss"); l.insertAdjacentHTML("beforeend", `<span class="fwhy">${picked ? "✅" : "❗ Missed:"} ${fmt(bad[i])}</span>`); }
      else if (picked) l.classList.add("fa");
    });
  }
  app.querySelector(".dock")?.remove();

  const kind = res.correct ? "good" : res.score > 0 ? "mid" : "bad";
  const verdict = res.correct ? pick(["Nailed it!", "Validator-grade.", "Sharp.", "Clean pass ✅", "Effective challenge!"])
    : res.score > 0 ? pick(["Partly there.", "Half the findings.", "Close — read on."]) : pick(["Finding raised.", "Not quite.", "The examiner noticed."]);
  let detail = "";
  if (item.format === "num") detail = `<p><b>Answer: ${item.answer}${esc(item.unit)}</b> ${Number.isFinite(answer) ? `· you said ${answer}${esc(item.unit)}` : ""}</p>`;
  if (item.format === "flaw") detail = `<p><b>${res.hits}/${item.flaws.length} found</b>${res.falseAlarms ? ` · ${res.falseAlarms} false alarm${res.falseAlarms > 1 ? "s" : ""}` : ""} <span class="muted">· scroll up: each flaw is explained on its line</span></p>`;
  if (item.format === "chain") detail = `<p><b>Meeting score: ${Math.round(res.score * 100)}%</b></p>`;
  const card = item.card && CARD[item.card] ? CARD[item.card] : topicCards(item.topic)[0];
  res.correct ? FX.right() : FX.wrong();
  if (res.correct && S.combo > 0 && S.combo % 5 === 0) { FX.confetti(60); toast(`🔥 ${S.combo} in a row!`); }
  if (ev.streakUp && S.streak > 1) setTimeout(() => toast(`🔥 ${S.streak}-day streak!`), 300);
  if (ev.levelUp && SES.mode !== "diag") { FX.level(); FX.confetti(); setTimeout(() => toast(`🎉 ${TOPIC[ev.levelUp].name} level ${S.level[ev.levelUp]}! Boss fight unlocked`, 3000), 600); }
  if (ev.rankUp) { FX.confetti(140); setTimeout(() => toast(`🏅 Promoted to ${ev.rankUp}!`, 3000), 1200); }
  if (SES.mode === "boss" && res.correct) FX.confetti(160);

  app.querySelector(".screen").insertAdjacentHTML("beforeend", `<div class="spacer"></div>`);
  const sheet = document.createElement("div");
  sheet.className = `sheet ${kind}`;
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", verdict);
  sheet.innerHTML = `<div>
    <div class="row">${Basis(res.correct ? "cheer" : res.score > 0 ? "think" : "wince", 64)}
      <div class="grow"><div class="verdict">${verdict}</div>
      <div class="xpgain">${ev.xp >= 0 ? "+" : ""}${ev.xp} XP${bonus}${S.combo >= 2 ? ` · 🔥×${S.combo}` : comboBefore >= 3 && !res.correct ? " · combo lost" : ""}</div></div></div>
    ${detail}
    ${item.simple ? `<div class="plain"><b>In plain words:</b> ${fmt(item.simple)}</div>` : ""}
    <p>${fmt(item.why)}</p>
    <div class="atwork"><b>At work:</b> ${fmt(item.atWork)}</div>
    <div class="row">
      ${card ? `<button class="btn ghost small" data-act="lesson">📘 Lesson</button>` : ""}
      <button class="btn grow" data-act="cont">Continue</button>
    </div></div>`;
  document.body.appendChild(sheet);
  sheet.querySelector('[data-act="cont"]').focus({ preventScroll: true });
  sheet.addEventListener("click", (e) => {
    const a = e.target.closest("[data-act]")?.dataset.act;
    if (a === "cont") { sheet.remove(); next(); }
    if (a === "lesson") { sheet.remove(); showCard(card, () => next(), false); }
  });
}

function quit() {
  document.querySelector(".sheet")?.remove();
  if (SES.mode === "diag") { if (SES.diag.length) return finishDiag(); S.diagDone = true; save(); return home(); }
  SES.n ? recap() : home();
}

function finishDiag() {
  E.applyDiagnostic(S, SES.diag);
  save();
  const lines = TOPICS.map((t) => `<div class="tlevel"><span>${t.emoji}</span><span>${esc(t.name)}</span><span class="dots">${[1, 2, 3, 4].map((k) => `<i class="${S.level[t.id] >= k ? "on" : ""}"></i>`).join("")}</span></div>`).join("");
  FX.level(); FX.confetti();
  show(`<div class="hero">${Basis("cheer", 96)}<div class="bubble grow">Diagnostic done: ${SES.right}/${SES.n} correct. Here's where I'll start you. It adapts as you play.</div></div>
    <div class="card">${lines}</div>
    <div class="dock"><button class="btn" data-act="play">Start playing</button><button class="btn ghost" data-act="home">Home</button></div>`,
  { play: () => start({ mode: "endless" }), home });
}

function recap() {
  const acc = SES.n ? Math.round((SES.right / SES.n) * 100) : 0;
  const moved = TOPICS.filter((t) => S.level[t.id] !== SES.startLevels[t.id]);
  const tomorrow = E.today() + 86400000;
  const dueTomorrow = ITEMS.filter((i) => S.items[i.id] && S.items[i.id].due <= tomorrow).length;
  const mood = acc >= 70 ? "cheer" : acc >= 40 ? "idle" : "think";
  const line = acc >= 80 ? "That was validator-grade work." : acc >= 60 ? "Solid session. The misses are where the learning is." : "Tough round — those misses will come back for review until they stick.";
  show(`<div class="hero">${Basis(mood, 100)}<div class="bubble grow">${line}</div></div>
    <div class="stats">
      <div class="stat">📝 ${SES.n}<small>items</small></div>
      <div class="stat">🎯 ${acc}%<small>right</small></div>
      <div class="stat">⚡ ${SES.xp >= 0 ? "+" : ""}${SES.xp}<small>xp</small></div>
    </div>
    <div class="card"><div class="row spread"><b>Best combo this session</b><span>🔥 ${SES.best}</span></div></div>
    ${moved.length ? `<div class="card"><h3>Levels moved</h3>${moved.map((t) => `<div class="tlevel"><span>${t.emoji}</span><span>${esc(t.name)}</span><b style="color:${S.level[t.id] > SES.startLevels[t.id] ? "var(--green)" : "var(--red)"}">${SES.startLevels[t.id]} → ${S.level[t.id]}</b></div>`).join("")}</div>` : ""}
    <div class="card"><div class="row spread"><b>Due for review by tomorrow</b><span>🔁 ${dueTomorrow}</span></div></div>
    <div class="dock"><button class="btn" data-act="again">Keep going</button><button class="btn ghost" data-act="home">Home</button></div>`,
  { again: () => start({ mode: SES.mode === "topic" ? "topic" : "endless", topic: SES.topic }), home });
}

// ---------- concept cards ----------
function showCard(card, done, intro) {
  let k = 0;
  const render = () => {
    const s = card.slides[k], last = k === card.slides.length - 1;
    show(`<div class="topbar"><button class="icon-btn" data-act="close" aria-label="Close lesson">✕</button><span class="grow"></span><span class="chip purple">📘 ${intro ? "New concept" : "Lesson"}</span></div>
      <div class="meta"><span class="chip">${TOPIC[card.topic].emoji} ${esc(TOPIC[card.topic].name)}</span></div>
      <h1>${fmt(card.title)}</h1>
      <div class="slide" id="slide"><h2>${fmt(s.h)}</h2><p>${fmt(s.b)}</p></div>
      <div class="pager">${card.slides.map((_, i) => `<i class="${i === k ? "on" : ""}"></i>`).join("")}</div>
      <div class="dock"><div class="row">
        ${k ? `<button class="btn ghost" data-act="back" style="width:35%">Back</button>` : ""}
        <button class="btn purple grow" data-act="fwd">${last ? (intro ? "Got it — quiz me" : "Done") : "Next"}</button></div></div>`, {
      close: finish, back: () => { k--; render(); },
      fwd: () => (last ? finish() : (k++, render())),
    });
    let x0 = null;
    const el = document.getElementById("slide");
    el.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    el.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - x0;
      if (dx < -50 && !last) { k++; render(); } else if (dx > 50 && k) { k--; render(); }
    });
  };
  const finish = () => { S.cardsSeen[card.id] = true; save(); done(); };
  render();
}

function lessons() {
  show(`<div class="topbar"><button class="icon-btn" data-act="home" aria-label="Back">←</button><h2>Lessons</h2></div>
    ${TOPICS.map((t) => {
      const cs = topicCards(t.id);
      return cs.length ? `<h3>${t.emoji} ${esc(t.name)}</h3><div class="opts">${cs.map((c) => `<button class="opt" data-act="open" data-arg="${c.id}">${S.cardsSeen[c.id] ? "✓ " : ""}${fmt(c.title)}</button>`).join("")}</div>` : "";
    }).join("")}`, { home, open: (id) => showCard(CARD[id], lessons, false) });
}

// ---------- progress ----------
function progress() {
  const r = E.rankOf(S.xp);
  const seen = Object.keys(S.items).length;
  const mastered = Object.values(S.items).filter((x) => x.box >= 4).length;
  const per = (t) => {
    const xs = ITEMS.filter((i) => i.topic === t && S.items[i.id]).map((i) => S.items[i.id]);
    const n = xs.reduce((a, x) => a + x.seen, 0), rt = xs.reduce((a, x) => a + x.right, 0);
    return { seen: xs.length, total: ITEMS.filter((i) => i.topic === t).length, acc: n ? Math.round((rt / n) * 100) : null };
  };
  const days = [];
  for (let i = 13; i >= 0; i--) { const d = E.dayKey(new Date(E.today() - i * 86400000 + 43200000)); days.push(S.history.find((h) => h.d === d) || { d, n: 0 }); }
  const max = Math.max(5, ...days.map((d) => d.n));
  const cal = E.calibration(S.cal);
  show(`<div class="topbar"><button class="icon-btn" data-act="home" aria-label="Back">←</button><h2>Progress</h2></div>
    <div class="stats"><div class="stat">🏅 <span style="font-size:15px">${r.name}</span></div><div class="stat">⚡ ${S.xp}</div></div>
    <div class="stats"><div class="stat">👀 ${seen}<small>/ ${ITEMS.length} seen</small></div><div class="stat">🧠 ${mastered}<small>mastered</small></div></div>
    <div class="card"><h3>Last 14 days</h3>
      <div class="hist" aria-label="items answered per day">${days.map((d) => `<div class="${d.n ? "" : "zero"}" style="height:${(d.n / max) * 100}%" title="${d.d}: ${d.n}"></div>`).join("")}</div></div>
    <div class="card"><h3>Topics</h3>${TOPICS.map((t) => { const p = per(t.id); return `
      <div class="tlevel"><span>${t.emoji}</span><div><b style="font-size:15px">${esc(t.name)}</b>
        <div class="bar green" style="height:8px;margin-top:4px"><i style="width:${(S.level[t.id] / 4) * 100}%"></i></div>
        <small class="muted">${p.seen}/${p.total} seen${p.acc != null ? ` · ${p.acc}% right` : ""}</small></div><b>L${S.level[t.id]}</b></div>`; }).join("")}</div>
    <div class="card"><h3>Calibration ${cal.score != null ? `· ${cal.score}/100` : ""}</h3>
      <p class="muted" style="font-size:14px;margin:6px 0">Are you right as often as you think? A good risk analyst's "sure" means ~90%.</p>
      <table class="cal">${cal.rows.map((x) => `<tr><td>${{ sure: "Sure", think: "Think so", guess: "Guessing" }[x.bet]}</td><td>${x.n} answers</td><td>${x.acc == null ? "—" : Math.round(x.acc * 100) + "%"}</td><td class="muted">target ~${x.target * 100}%</td></tr>`).join("")}</table></div>
    <div class="card"><h3>Ranks</h3>${E.RANKS.map(([xp, n]) => `<div class="row spread" style="padding:4px 0;${S.xp >= xp ? "" : "opacity:.45"}"><span>${S.xp >= xp ? "✅" : "🔒"} ${n}</span><span class="muted">${xp} xp</span></div>`).join("")}</div>`,
  { home });
}

// ---------- settings ----------
function settings() {
  const code = E.encodeState(S, ITEMS.length);
  show(`<div class="topbar"><button class="icon-btn" data-act="home" aria-label="Back">←</button><h2>Settings</h2></div>
    <div class="card"><label class="toggle">Sound effects <input type="checkbox" id="snd" ${S.sound ? "checked" : ""}></label></div>
    <div class="card" style="display:flex;flex-direction:column;gap:10px"><h3>Export · backup</h3>
      <p class="muted" style="font-size:14px">This code is your whole progress. Save it in Notes as a backup, or paste it to Claude to get a new question pack tuned to your weak spots.</p>
      <textarea id="code" readonly aria-label="Export code">${esc(code)}</textarea>
      <button class="btn blue" data-act="copy">Copy code</button></div>
    <div class="card" style="display:flex;flex-direction:column;gap:10px"><h3>Restore</h3>
      <p class="muted" style="font-size:14px">Paste a code to replace this device's progress with it.</p>
      <textarea id="restore" aria-label="Restore code" placeholder="RIQ1:…"></textarea>
      <button class="btn ghost" data-act="restore">Restore progress</button></div>
    <div class="card" style="display:flex;flex-direction:column;gap:10px"><h3>Level</h3>
      <button class="btn ghost" data-act="diag">Retake diagnostic</button></div>
    <p class="muted center" style="font-size:13px">${ITEMS.length} items · ${CARDS.length} lessons</p>`, {
    home,
    copy: async () => {
      try { await navigator.clipboard.writeText(code); toast("Copied ✓"); }
      catch { const t = document.getElementById("code"); t.select(); toast("Selected — tap Copy"); }
    },
    restore: () => {
      try {
        const obj = E.decodeState(document.getElementById("restore").value);
        delete obj.bank; delete obj.exported;
        S = { ...E.newState(TOPICS), ...obj };
        save(); FX.sound = S.sound; toast("Progress restored ✓"); home();
      } catch (e) { toast("❌ " + e.message); }
    },
    diag: () => start({ mode: "diag" }),
  });
  document.getElementById("snd").addEventListener("change", (e) => { S.sound = FX.sound = e.target.checked; save(); });
}

document.addEventListener("visibilitychange", () => document.hidden && save());
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
firstRun ? welcome() : home();
