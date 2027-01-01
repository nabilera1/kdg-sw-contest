"use strict";
const { units, problems } = window.BOOK;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("kdg:" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("kdg:" + k, JSON.stringify(v)); } catch { /* 저장 불가 환경 */ } },
};
const solved = new Set(store.get("solved", []));
const narrow = matchMedia("(max-width:859px)");
const unitOf = p => +p.id.slice(0, -1);
const no = p => `${unitOf(p)}-${p.id.slice(-1)}`;

/* ---------- 파이썬 색칠 ---------- */
const TOKEN = /(#.*)|((?:\b[rbf]{1,2})?(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(False|None|True|and|as|break|case|continue|def|elif|else|for|from|if|import|in|is|lambda|match|not|or|return|while|yield)\b|\b(\d[\d_]*(?:\.\d+)?j?)\b|\b([A-Za-z_]\w*)(?=\()/g;
const paint = code => {
  let out = "", at = 0;
  for (const m of code.matchAll(TOKEN)) {
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : "f";
    out += esc(code.slice(at, m.index)) + `<span class="${cls}">${esc(m[0])}</span>`;
    at = m.index + m[0].length;
  }
  return out + esc(code.slice(at));
};
const codeBox = code => `<pre class="code">${paint(code)}</pre>`;

/* ---------- 화면 자료: 단계마다 창 한두 개 ---------- */
const icon = d => `<svg viewBox="0 0 64 64" fill="none" stroke="#F6F3E7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const Y = 'stroke="#FFD75E"';
const HOME = [[
  { cls: "hero", html: `
    <h1>첫 줄이 막막했던 문제를<br>내 힘으로 푸는 날까지</h1>
    <p>처음부터 답이 보이는 사람은 없습니다. 작은 예시를 손으로 풀고, 그 순서를 코드로 옮기고, 틀린 곳을 고치다 보면 어느 날 첫 줄이 저절로 써집니다.</p>
    <p>틀렸다는 결과는 실력이 부족하다는 뜻이 아니라 <b>무엇을 더 생각해야 하는지 알려 주는 신호</b>입니다. 오늘은 한 문제면 충분합니다.</p>
    <div class="row"><a class="btn" href="#START">첫 문제 풀기</a><a class="btn sub" href="#map">전체 문제 보기</a></div>
    <p class="meta">교내 대회에 참가하는 학생은 문제를 풀다 모르는 것이 있으면 선생님에게 질문해 주세요.</p>` },
  { cls: "board why", html: `<h2>알고리즘을 배우면 좋은 이유</h2><ol>
    <li>${icon(`<rect x="6" y="22" width="20" height="20" rx="3"/><path d="M28 32h8" ${Y}/><rect x="40" y="8" width="16" height="16" rx="3" ${Y}/><rect x="40" y="40" width="16" height="16" rx="3" ${Y}/><path d="M36 32V16h4M36 32v16h4" ${Y}/>`)}<div><b>큰 문제를 작게 나누는 힘</b><span>복잡한 일도 순서와 조건으로 쪼개면 할 수 있는 일이 됩니다.</span></div></li>
    <li>${icon(`<path d="M8 54h48M14 54V40M26 54V32M38 54V22M50 54V10"/><path d="M10 30L26 20 38 12 50 4" ${Y}/>`)}<div><b>더 나은 방법을 찾는 눈</b><span>답이 하나여도 길은 여럿입니다. 비교하며 빠르고 읽기 쉬운 길을 고릅니다.</span></div></li>
    <li>${icon(`<circle cx="26" cy="26" r="17"/><path d="M39 39l16 16" ${Y}/><path d="M19 26l5 6 9-11" ${Y}/>`)}<div><b>근거로 설명하는 습관</b><span>왜 맞는지, 언제 틀리는지 스스로 묻는 태도는 모든 과목에 통합니다.</span></div></li>
    <li>${icon(`<path d="M12 56V8M12 10h34l-8 11 8 11H12" ${Y}/><path d="M26 56h28"/>`)}<div><b>끝까지 해내는 자신감</b><span>어제 막혔던 문제를 오늘 통과한 경험은 오래 남습니다.</span></div></li></ol>` },
]];

const mapPage = () => (narrow.matches ? [units.slice(0, 6), units.slice(6)] : [units]).map(part => [{ html: `
  <div class="row"><h2>전체 문제</h2><span class="meta">단원 이름을 누르면 핵심 문법, 문제 이름을 누르면 바로 도전합니다.</span></div>
  <div class="units">${part.map(u => `<section class="unit"><a href="#u${u.n}">${u.n}. ${u.title}</a>${
    problems.filter(p => unitOf(p) === u.n).map(p => `<a href="#p${p.id}" class="${solved.has(p.id) ? "done" : ""}"><i>${solved.has(p.id) ? "✓" : no(p)}</i>${p.title}</a>`).join("")}</section>`).join("")}</div>` }]);

const unitPages = u => [u.panes.map((x, i) => ({
  html: `${i ? "" : `<h2>${u.n}단원. ${u.title}</h2><p>${u.intro}</p>`}<h3>${x.title}</h3>${codeBox(x.code)}${x.note}`,
}))];

const exBox = list => list.map(([a, b]) => `<div class="ex"><div><h3>예시 입력</h3><pre>${esc(a)}</pre></div><div><h3>예시 출력</h3><pre>${esc(b)}</pre></div></div>`).join("");
const figBox = p => p.fig ? `<div class="fig">${p.fig}</div>` : "";

const problemPages = p => [
  Object.assign([
    { html: `<div><p class="meta">${no(p)} · ${p.topic} · 난이도 ${"●".repeat(p.level)}${"○".repeat(3 - p.level)}</p><h1>${p.title}</h1></div>${p.body}` },
    { html: figBox(p) + exBox(p.examples) },
  ], { tab: "문제" }),
  Object.assign([
    { html: `<h2>생각 열기</h2><p class="meta">코드를 쓰기 전에 하나씩 답해 보세요.</p>${p.hints}` },
    { html: p.fig ? figBox(p) : exBox(p.examples) },
  ], { tab: "생각" }),
  Object.assign([
    { fixed: true, html: `<div class="row"><h2>${p.title}</h2></div>
      <div class="edit"><pre aria-hidden="true"></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="파이썬 코드"></textarea></div>
      <div class="row"><button class="btn" id="grade">채점하기</button><button class="btn sub" id="try">예시만 실행</button><button class="btn sub" id="reset">지우기</button></div>` },
    { fixed: true, html: `<div id="verdict" role="status">코드를 쓰고 채점해 보세요</div><div class="cases"></div><div class="out"></div>` },
  ], { tab: "도전", wide: true, editor: true }),
  ...p.solutions.map((s, i) => Object.assign([
    { html: `<h2>풀이 ${i + 1}. ${esc(s.title)}</h2>${codeBox(s.code)}` },
    { html: `<h3>이렇게 생각했어요</h3>${s.note}<div class="row"><button class="btn sub" data-load="${i}">편집기에서 실행해 보기</button></div>` },
  ], { tab: `풀이 ${i + 1}`, wide: true })),
  Object.assign([
    { cls: "board", html: `<h2>정리</h2>${p.wrap}<h3>한 걸음 더</h3>${p.more}` },
    { html: `<h2>풀이 한눈에 보기</h2><ul>${p.solutions.map(s => `<li>${esc(s.title)}</li>`).join("")}</ul><p>지금 화면을 보지 않고 한 가지 풀이를 처음부터 다시 써 보세요. 막히는 줄이 바로 더 공부할 곳입니다.</p><div class="row"><button class="btn" data-go="도전">다시 써 보기</button>${
      nextOf(p) ? `<a class="btn sub" href="#p${nextOf(p).id}">다음 문제: ${nextOf(p).title}</a>` : `<a class="btn sub" href="#map">전체 문제 보기</a>`}</div>` },
  ], { tab: "정리" }),
];
const nextOf = p => problems[problems.indexOf(p) + 1];

/* ---------- 화면 이동과 글자 크기 맞추기 ---------- */
let pages = [], at = 0, route = "", problem = null;

// 좁은 화면에서는 창 하나를 한 화면으로 나눈다.
const layout = list => narrow.matches
  ? list.flatMap(pg => pg.map((pane, i) => Object.assign([pane], { tab: pg.tab, editor: pg.editor, part: i })))
  : list;

function build(hash) {
  const [, kind, id] = hash.match(/^#(home|map|u|p)(\d*)/) || [, "home", ""];
  problem = kind === "p" ? problems.find(p => p.id === id) : null;
  const unit = kind === "u" ? units.find(u => u.n == id) : null;
  if (problem) return problemPages(problem);
  if (unit) return unitPages(unit);
  return kind === "map" ? mapPage() : HOME;
}

function open(keep) {
  const hash = location.hash || "#home", [base, step] = hash.split("-");
  const old = pages[at];
  if (base !== route) { stopWorkerJob(); last = null; }
  route = base;
  pages = layout(build(base));
  at = keep && old ? Math.max(0, pages.findIndex(p => p.tab === old.tab)) : Math.min(Math.max((+step || 1) - 1, 0), pages.length - 1);
  show();
}

function show() {
  const page = pages[at], stage = $("#stage");
  stage.className = page.wide && page.length > 1 ? "wide-left" : "";
  const start = problems.find(p => !solved.has(p.id)) || problems[0];
  stage.innerHTML = page.map(x => `<section class="pane ${x.cls || ""}" ${x.fixed ? "data-fixed" : ""}>${x.html}</section>`).join("")
    .replace("#START", "#p" + start.id);
  $("#done").textContent = `${solved.size}/${problems.length}`;
  const cur = problem ? unitOf(problem) : route.startsWith("#u") ? +route.slice(2) : 0;
  $("#units").innerHTML = units.map(u => `<a href="#u${u.n}" title="${u.title}" aria-label="${u.n}단원 ${u.title}" ${u.n === cur ? "aria-current" : ""}>${u.n}</a>`).join("");
  $("#tabs").innerHTML = pages.length > 1 ? pages.map((p, i) => `<button role="tab" aria-selected="${i === at}" data-i="${i}" aria-label="${p.tab || i + 1}">${p.tab || ""}</button>`).join("") : "";
  const before = around(-1), after = around(1);
  $("#prev").disabled = !before; $("#next").disabled = !after;
  $("#next").textContent = at === pages.length - 1 && after ? after.label : "다음";
  fit();
  if ($("#code")) bindEditor();
  if ($(".out")) drawResult();
}

// 단계의 끝에서는 앞뒤 단원이나 문제로 이어진다.
function around(d) {
  if (pages[at + d]) return { go: at + d };
  const order = ["#home", "#map", ...units.flatMap(u => ["#u" + u.n, ...problems.filter(p => unitOf(p) === u.n).map(p => "#p" + p.id)])];
  const to = order[order.indexOf(route) + d];
  return to && { to, label: to[1] === "p" ? "다음 문제" : to[1] === "u" ? `${to.slice(2)}단원` : "문제 보기" };
}
function move(d) {
  const a = around(d);
  if (!a) return;
  if (a.to) location.hash = a.to; else go(a.go);
}
function go(i) { at = i; history.replaceState(null, "", `${route}-${i + 1}`); show(); }

function fit() {
  const max = narrow.matches ? 17 : Math.min(21, Math.max(17, innerWidth / 72));
  for (const pane of document.querySelectorAll(".pane:not([data-fixed])")) {
    pane.classList.remove("scroll");
    let size = max;
    const over = () => pane.scrollHeight > pane.clientHeight + 1 ||
      [...pane.querySelectorAll("pre")].some(e => e.scrollWidth > e.clientWidth + 1);
    do pane.style.setProperty("--fs", size + "px"); while (over() && (size -= .5) >= 12);
    if (pane.scrollHeight > pane.clientHeight + 1) pane.classList.add("scroll"); // 아주 작은 화면의 마지막 수단
  }
}

/* ---------- 편집기와 채점 ---------- */
let worker, timer, job = 0, last = null, readyWorker = false;
const LIMIT = 5000;

function bindEditor() {
  const ta = $("#code"), pre = $(".edit pre"), key = "code:" + problem.id;
  const sync = () => { pre.innerHTML = paint(ta.value) + "\n"; pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
  const save = () => { store.set(key, ta.value); sync(); };
  ta.value = store.get(key, "");
  ta.oninput = save; ta.onscroll = sync; sync();
  ta.onkeydown = e => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); grade(true); return; }
    if (e.isComposing) return;
    const s = ta.selectionStart, line = ta.value.slice(ta.value.lastIndexOf("\n", s - 1) + 1, s);
    const put = text => { e.preventDefault(); ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end"); save(); };
    if (e.key === "Tab" && !e.shiftKey) put("    ");
    else if (e.key === "Escape") $("#grade").focus();
    else if (e.key === "Enter") put("\n" + line.match(/^ */)[0] + (/:\s*(#.*)?$/.test(line) ? "    " : ""));
    else if (e.key === "Backspace" && s === ta.selectionEnd && line && /^( {4})+$/.test(line)) { ta.selectionStart = s - 4; put(""); }
  };
  $("#grade").onclick = () => grade(true);
  $("#try").onclick = () => grade(false);
  $("#reset").onclick = () => { ta.value = ""; save(); ta.focus(); };
  startWorker();
}

function startWorker() {
  if (worker) return;
  readyWorker = false;
  try { worker = new Worker("worker.js", { type: "module" }); } catch { return failWorker(); }
  worker.onerror = failWorker;
  worker.onmessage = ({ data }) => {
    if (data.fail) return failWorker();
    if (data.ready) { readyWorker = true; if (last?.busy) { arm(); drawResult(); } return; }
    if (!last || data.job !== last.job) return;
    const c = last.cases[data.i];
    c.got = data.out; c.err = data.err;
    c.state = !c.err && clean(c.got) === clean(c.want) ? "ok" : "bad";
    clearTimeout(timer);
    if (data.i === last.cases.length - 1) finish(); else arm();
    drawResult();
  };
}
function failWorker() {
  worker = null;
  if (last?.busy) { last.busy = false; last.broken = true; drawResult(); }
}
const clean = s => s.split("\n").map(x => x.trimEnd()).join("\n").trimEnd();
function arm() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    worker?.terminate(); worker = null;
    const c = last.cases.find(x => !x.state);
    if (c) { c.state = "bad"; c.got = ""; c.err = "시간 초과: 반복이 끝나지 않거나 너무 오래 걸립니다."; }
    finish(); drawResult(); startWorker();
  }, LIMIT);
}
function stopWorkerJob() {
  if (last?.busy) { clearTimeout(timer); worker?.terminate(); worker = null; }
}
function grade(all) {
  if (last?.busy) return;
  const code = $("#code").value;
  if (!code.trim()) { $("#verdict").textContent = "먼저 코드를 써 주세요"; return; }
  const ex = problem.examples.map(([i, w]) => ({ name: "예시", input: i, want: w }));
  const hid = all ? problem.tests.filter(([i]) => !problem.examples.some(e => e[0] === i)).map(([i, w], k) => ({ name: "채점 " + (k + 1), input: i, want: w })) : [];
  last = { job: ++job, all, busy: true, pick: 0, cases: [...ex, ...hid] };
  startWorker();
  if (worker) { worker.postMessage({ job, code, inputs: last.cases.map(c => c.input) }); if (readyWorker) arm(); }
  else { last.busy = false; last.broken = true; }
  if (narrow.matches) go(at + 1); else drawResult();
}
function finish() {
  last.busy = false;
  const bad = last.cases.findIndex(c => c.state !== "ok");
  last.pick = Math.max(bad, 0);
  if (last.all && bad < 0) { solved.add(problem.id); store.set("solved", [...solved]); $("#done").textContent = `${solved.size}/${problems.length}`; }
}
function drawResult() {
  const v = $("#verdict"), box = $(".cases"), out = $(".out");
  if (!v) return;
  const g = $("#grade"), t = $("#try");
  if (g) g.disabled = t.disabled = !!last?.busy;
  if (!last) { box.innerHTML = ""; out.innerHTML = panes3(problem.examples[0][0], problem.examples[0][1], ""); return; }
  const good = last.cases.filter(c => c.state === "ok").length, n = last.cases.length;
  v.className = last.busy || last.broken ? "" : good === n ? "ok" : "bad";
  v.textContent = last.broken ? "파이썬을 불러오지 못했습니다. 인터넷에 올라간 사이트에서 다시 시도해 주세요."
    : last.busy ? (readyWorker ? `채점 중 ${good}/${n}` : "파이썬을 준비하고 있습니다. 처음 한 번만 몇 초 걸립니다.")
    : good === n ? (last.all ? "정답입니다! 다른 풀이도 비교해 보세요." : "예시를 통과했습니다. 이제 채점해 보세요.")
    : `${n}개 중 ${good}개 통과했습니다. 다른 결과를 비교해 보세요.`;
  box.innerHTML = last.cases.map((c, i) => `<button class="${c.state || ""}" aria-pressed="${i === last.pick}" data-case="${i}">${c.state === "ok" ? "✓ " : c.state ? "✗ " : ""}${c.name}</button>`).join("");
  const c = last.cases[last.pick];
  out.innerHTML = panes3(c.input, c.want, c.got || "", c.err);
}
const panes3 = (a, b, c, err = "") => `<div><h3>입력</h3><pre>${esc(a)}</pre></div><div><h3>기대한 출력</h3><pre>${esc(b)}</pre></div><div><h3>내 출력</h3><pre>${esc(c)}${err ? `<span class="err">${c ? "\n" : ""}${esc(err)}</span>` : ""}</pre></div>`;

/* ---------- 연결 ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const jump = tab => go(pages.findIndex(p => p.tab === tab));
  if (b.id === "prev") move(-1);
  else if (b.id === "next") move(1);
  else if (b.dataset.i) go(+b.dataset.i);
  else if (b.dataset.case) { last.pick = +b.dataset.case; drawResult(); }
  else if (b.dataset.go) jump(b.dataset.go);
  else if (b.dataset.load) {
    const mine = store.get("code:" + problem.id, "");
    if (mine.trim() && !problem.solutions.some(s => s.code === mine)) store.set("mine:" + problem.id, mine);
    store.set("code:" + problem.id, problem.solutions[b.dataset.load].code);
    last = null; jump("도전");
  }
});
document.addEventListener("keydown", e => {
  if (e.target.closest("textarea,input") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
});
addEventListener("hashchange", () => open());
let wait;
addEventListener("resize", () => {
  clearTimeout(wait);
  wait = setTimeout(() => { if (document.activeElement?.id !== "code") fit(); }, 120);
});
narrow.addEventListener("change", () => open(true));
open();
document.fonts?.ready.then(fit);
