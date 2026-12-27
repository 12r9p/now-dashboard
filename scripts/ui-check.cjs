#!/usr/bin/env node
// Now Dashboard UI実測: Google認証とCalendar APIをモックし、実画面の余白・タップ領域・コントラスト・横溢れを測る。
// 使い方: node scripts/ui-check.cjs [390|1280] [出力PNG]
const fs = require("fs");
const os = require("os");
const path = require("path");
let chromium;
try { ({ chromium } = require("playwright-core")); }
catch { ({ chromium } = require(path.join(os.homedir(), "workspace/tools/pwtest/node_modules/playwright-core"))); }

const width = Number(process.argv[2] || 390);
const shot = process.argv[3] || `/tmp/now-dashboard-${width}.png`;
const T = { pagePadMin: 16, cardPadMin: 16, tapMin: 44, contrastMin: 4.5 };

const CALENDARS = [
  "00 Events", "01 Work", "02 Transit", "03 Time Blocking", "04 Classes", "05 College Tests", "06 Daily Routine",
  "10 Event Windows", "11 Floating Schedules", "12 Untimed Events",
  "20 Log Inbox", "21 Study_time", "22 Sleep_Duration", "23 Physical_Activity", "24 Life",
  "26 other_activity", "27 Project Work", "28 Meetings & Activities", "29 Leisure",
].map((summary, i) => ({ id: "cal" + i, summary, accessRole: "owner", primary: summary === "00 Events" }));
const idOf = name => CALENDARS.find(c => c.summary === name).id;
const at = (h, m = 0, addDays = 0) => { const d = new Date(); d.setHours(h, m, 0, 0); d.setDate(d.getDate() + addDays); return d.toISOString(); };
const ev = (id, summary, start, end) => ({ id, summary, status: "confirmed", start: { dateTime: start }, end: { dateTime: end } });
const EVENTS = {
  [idOf("00 Events")]: [ev("e1", "学生会定例会", at(16), at(17)), ev("e2", "提出期限", at(17), at(18), ), ev("e3", "懇談会？", at(13), at(14))],
  [idOf("01 Work")]: [ev("w1", "ITサポート当番", at(18), at(20))],
  [idOf("02 Transit")]: [ev("t1", "つくばみらい → 学校", at(8), at(9))],
  [idOf("03 Time Blocking")]: [ev("p1", "FPGA課題2 レポート仕上げ", at(13), at(15)), ev("p2", "応用数学 課題4", at(17, 30), at(18, 30))],
  [idOf("04 Classes")]: [ev("c1", "電子回路Ⅱ", at(10, 25), at(12, 5))],
  [idOf("05 College Tests")]: [ev("x1", "電気機器 小テスト", at(9), at(10), )],
  [idOf("06 Daily Routine")]: [ev("r1", "お風呂", at(22), at(22, 30)), ev("r2", "就寝", at(23, 30), at(23, 59))],
  [idOf("10 Event Windows")]: [ev("v1", "面談候補枠", at(15), at(16))],
  [idOf("11 Floating Schedules")]: [ev("v2", "買い物（浮動）", at(19), at(20))],
  [idOf("20 Log Inbox")]: [ev("a1", "メール整理", at(9), at(9, 30))],
  [idOf("21 Study_time")]: [ev("a2", "電磁気学 復習", at(10), at(11))],
  [idOf("27 Project Work")]: [ev("a3", "開発: now-dashboard", at(11, 30), at(12, 15))],
};

function lum([r, g, b]) {
  const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

(async () => {
  const worker = (await import(path.join(__dirname, "..", "src", "worker.js"))).default;
  const html = await (await worker.fetch(new Request("https://example.test/"))).text();
  const exe = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright"))
    .filter(d => d.startsWith("chromium_headless_shell")).sort().pop();
  const browser = await chromium.launch({
    executablePath: path.join(os.homedir(), ".cache/ms-playwright", exe, "chrome-headless-shell-linux64/chrome-headless-shell"),
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme: process.argv.includes("--dark") ? "dark" : "light" });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route("https://accounts.google.com/**", route => route.fulfill({
    contentType: "text/javascript",
    body: "window.google={accounts:{oauth2:{initTokenClient:o=>({requestAccessToken:()=>o.callback({access_token:'test'})})}}};",
  }));
  await page.route("https://www.googleapis.com/calendar/v3/**", route => {
    const url = new URL(route.request().url());
    const m = url.pathname.match(/calendars\/([^/]+)\/events/);
    const body = url.pathname.includes("calendarList")
      ? { items: CALENDARS }
      : { items: (m && EVENTS[decodeURIComponent(m[1])]) || [] };
    route.fulfill({ contentType: "application/json", body: JSON.stringify(body) });
  });
  await page.route("https://now.example/**", route => route.fulfill({ contentType: "text/html", body: html }));
  await page.goto("https://now.example/", { waitUntil: "load" });
  await page.click("#login");
  await page.waitForTimeout(800);

  const m = await page.evaluate(() => {
    const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden"; };
    const rgb = s => { const n = (s.match(/[\d.]+/g) || []).map(Number); if (n.length < 3) return null; return s.startsWith("color(srgb") ? [n[0]*255, n[1]*255, n[2]*255, n.length>3?n[3]:1] : n; };
    const effBg = el => {
      const layers = []; let n = el;
      while (n) { const c = rgb(getComputedStyle(n).backgroundColor); if (c && (c.length < 4 || c[3] > 0)) layers.push(c); n = n.parentElement; }
      let base = [242, 242, 247];
      for (let i = layers.length - 1; i >= 0; i--) { const [r, g, b, a = 1] = layers[i]; base = [r * a + base[0] * (1 - a), g * a + base[1] * (1 - a), b * a + base[2] * (1 - a)]; }
      return base.map(Math.round);
    };
    const small = [];
    document.querySelectorAll("#app *, #app-header *").forEach(el => {
      if (!vis(el) || el.children.length || !el.textContent.trim()) return;
      const s = getComputedStyle(el), fs = parseFloat(s.fontSize);
      if (fs >= 18 || (fs >= 14 && parseInt(s.fontWeight) >= 700)) return;
      small.push({ text: el.textContent.trim().slice(0, 24), fs, color: rgb(s.color), bg: effBg(el) });
    });
    return {
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      pagePad: Math.round(document.querySelector("main").getBoundingClientRect().left +
        parseFloat(getComputedStyle(document.querySelector("main")).paddingLeft)),
      cards: [...document.querySelectorAll(".focus,.next,.timeline-section,.today-section,.summary-card,details")]
        .filter(vis).map(c => Math.round(parseFloat(getComputedStyle(c).paddingLeft))),
      taps: [...document.querySelectorAll("button,a.usage-link,summary,input,select")]
        .filter(el => vis(el) && (el.textContent.trim() || el.getAttribute("aria-label")))
        .map(el => ({ t: (el.textContent.trim() || el.getAttribute("aria-label")).slice(0, 20), h: Math.round(el.getBoundingClientRect().height) })),
      small,
      blocks: [...document.querySelectorAll(".timeline-block")].slice(0,4).map(b=>[b.dataset.cal,getComputedStyle(b).getPropertyValue("--cal"),getComputedStyle(b).borderLeftColor,getComputedStyle(b).backgroundColor]),
      summary: ["summary-fixed", "summary-plan", "summary-actual", "summary-tentative"].map(id => document.getElementById(id).textContent),
      focusTitle: document.getElementById("focus-title").textContent,
      nextTitle: document.getElementById("next-title").textContent,
      destination: [...document.querySelectorAll("#destination-chips .chip")].map(c => c.textContent + (c.getAttribute("aria-pressed") === "true" ? "*" : "")),
      tentative: [...document.querySelectorAll("#tentative li")].map(li => li.textContent.replace(/\s+/g, " ").trim()),
      deadlines: [...document.querySelectorAll("#deadlines li")].map(li => li.textContent.replace(/\s+/g, " ").trim()),
    };
  });
  await page.screenshot({ path: shot, fullPage: width < 700 });
  await browser.close();

  let fails = 0;
  const check = (ok, label) => { console.log((ok ? "ok   " : "FAIL ") + label); if (!ok) fails++; };
  check(!errors.length, "pageerror: " + (errors.join("; ") || "なし"));
  check(m.overflow <= 0, `横溢れ ${m.overflow}px`);
  check(m.pagePad >= T.pagePadMin, `ページ左右パディング ${m.pagePad}px (基準 ${T.pagePadMin}px以上)`);
  check(Math.min(...m.cards) >= T.cardPadMin, `カード内パディング最小 ${Math.min(...m.cards)}px (基準 ${T.cardPadMin}px以上)`);
  const badTaps = m.taps.filter(t => t.h < T.tapMin);
  check(!badTaps.length, `タップ領域44px未満: ${badTaps.map(t => `${t.t}=${t.h}px`).join(", ") || "なし"}`);
  const badContrast = m.small.map(x => ({ ...x, r: ratio(x.color, x.bg) })).filter(x => x.r < T.contrastMin);
  const worst = m.small.map(x => ratio(x.color, x.bg)).sort((a, b) => a - b)[0];
  check(!badContrast.length, `小さい文字のコントラスト最小 ${worst.toFixed(2)}:1 (基準 ${T.contrastMin}:1)` +
    (badContrast.length ? " / " + badContrast.slice(0, 6).map(x => `${x.text}=${x.r.toFixed(2)}`).join(", ") : ""));
  check(m.blocks.every(b=>b[0]), "色帯コードが全ブロックに入っている");
  console.log("色帯:", JSON.stringify(m.blocks));
  console.log("内訳(確定/計画/実績/仮置き):", m.summary.join(" / "));
  console.log("今やること:", m.focusTitle, "/ 次:", m.nextTitle);
  console.log("記録先:", m.destination.join(", "));
  console.log("仮置き:", m.tentative.join(" | ") || "なし");
  console.log("締切・確定:", m.deadlines.join(" | ") || "なし");
  console.log("screenshot:", shot);
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
