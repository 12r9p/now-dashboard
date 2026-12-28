// 静的HTMLを返すWorker。Google認証とCalendar APIの呼び出しはブラウザ側で行う。
import ICONS from "./icons.json";
const HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">
<meta name="theme-color" content="#f2f2f7">
<title>Now Dashboard</title>
<script>
(() => {
  let mode = "auto";
  try { const saved = localStorage.getItem("now-dashboard.theme.v1"); if (["light", "dark", "auto"].includes(saved)) mode = saved; } catch {}
  document.documentElement.dataset.theme = mode === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : mode;
})();
</script>
<style id="dashboard-styles">
  :root {
    color-scheme: light;
    --s0: 0px; --s8: 8px; --s16: 16px; --s24: 24px; --s32: 32px;
    --s25: 25px; --s50: 50px; --s75: 75px;
    --bg: #f2f2f7; --panel: #ffffff; --surface: #e9e9ee; --input: #e9e9ee;
    --line: rgba(60,60,67,.18); --text: #1c1c1e; --muted: #5f5f66;
    --accent: #007aff; --accent-strong: #005ec2; --accent-text: #005ec2; --record-bg: #1f7a34; --accent-soft: rgba(0,122,255,.12); --on-accent: #ffffff;
    --recording: #1f7a34; --recording-soft: rgba(52,199,89,.16);
    --warning: #b25000; --warning-soft: rgba(255,149,0,.16);
    --plan: #0062cc; --plan-bg: rgba(0,122,255,.13); --plan-line: #007aff;
    --fixed: #3a3a3c; --fixed-bg: rgba(142,142,147,.14); --fixed-line: #8e8e93;
    --glow: transparent; --past: rgba(60,60,67,.05); --shadow: 0 1px 3px rgba(0,0,0,.06);
    --header-bg: rgba(242,242,247,.82);
  }
  :root[data-theme="dark"] {
    color-scheme: dark;
    --bg: #000000; --panel: #1c1c1e; --surface: #2c2c2e; --input: #2c2c2e;
    --line: rgba(84,84,88,.55); --text: #ffffff; --muted: #aeaeb2;
    --accent: #0a84ff; --accent-strong: #005ec2; --accent-text: #64d2ff; --record-bg: #1f7a34; --accent-soft: rgba(10,132,255,.22); --on-accent: #ffffff;
    --recording: #30d158; --recording-soft: rgba(48,209,88,.22);
    --warning: #ff9f0a; --warning-soft: rgba(255,159,10,.2);
    --plan: #64d2ff; --plan-bg: rgba(10,132,255,.24); --plan-line: #0a84ff;
    --fixed: #e5e5ea; --fixed-bg: rgba(142,142,147,.24); --fixed-line: #8e8e93;
    --glow: transparent; --past: rgba(255,255,255,.04); --shadow: none;
    --header-bg: rgba(0,0,0,.72);
  }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  body { margin: var(--s0); background: var(--bg); color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Hiragino Sans", "Noto Sans JP", sans-serif; line-height: 1.55; -webkit-font-smoothing: antialiased; }
  button, input, select { font: inherit; }
  button, summary, input { touch-action: manipulation; }
  button { min-height: 48px; border: 1px solid transparent; border-radius: 14px; padding: var(--s8) var(--s24); font-weight: 600; background: var(--accent-strong); color: var(--on-accent); cursor: pointer; transition: background .15s, opacity .15s, transform .1s; }
  button:hover:not(:disabled) { opacity: .88; }
  button:active:not(:disabled) { transform: scale(.98); }
  button:disabled { opacity: 1; cursor: not-allowed; border-style: dashed; }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
  :root { --header-height: 104px; }
  #app-header { position: sticky; top: 0; z-index: 20; max-width: 920px; margin: var(--s0) auto; padding: var(--s16) var(--s24); display: flex; justify-content: space-between; gap: var(--s16); align-items: center; background: var(--header-bg); -webkit-backdrop-filter: blur(20px) saturate(180%); backdrop-filter: blur(20px) saturate(180%); }
  .brand { margin-bottom: 2px; color: var(--text); font-size: 34px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; }
  .usage-link { display: inline-flex; align-items: center; min-height: 44px; padding: var(--s8) var(--s16); border-radius: 999px; background: var(--surface); color: var(--accent-text); font-size: 14px; font-weight: 600; text-decoration: none; white-space: nowrap; }
  #clock { font-size: 17px; line-height: 1.3; font-weight: 600; font-variant-numeric: tabular-nums; }
  #date, #account { font-size: 12px; color: var(--muted); }
  #date { margin-top: var(--s8); }
  #account { text-align: right; padding: var(--s8) var(--s16); border-radius: 999px; background: var(--surface); }
  .header-tools { display: flex; align-items: center; gap: var(--s8); min-width: 0; }
  .theme-control { display: flex; align-items: center; justify-content: space-between; gap: var(--s16); color: var(--muted); }
  #theme-mode { min-height: 44px; max-width: 100%; padding: var(--s8); border: 1px solid var(--line); border-radius: 10px; background: var(--input); color: var(--text); }
  .pip-tools { display: flex; align-items: center; gap: var(--s0); }
  #pip-note { margin: var(--s8) var(--s0) var(--s0); color: var(--warning); font-size: 12px; }
  main { max-width: 920px; margin: var(--s0) auto; padding: var(--s0) var(--s24) var(--s75); }
  #app { display: grid; gap: var(--s25); }
  #signin, .focus, .next, .today-section, details { background: var(--panel); border: 0; border-radius: 20px; box-shadow: var(--shadow); }
  #signin { padding: var(--s75) var(--s25); text-align: center; margin-bottom: var(--s25); }
  #signin h1 { margin: var(--s0) var(--s0) var(--s16); font-size: clamp(26px, 6vw, 40px); line-height: 1.5; letter-spacing: -.04em; }
  #signin p { color: var(--muted); margin: var(--s16) var(--s0); }
  #login { margin-top: var(--s16); }
  #login-err { font-size: 14px; }
  .focus { --state: var(--accent); height: calc(100vh - var(--header-height)); height: calc(100dvh - var(--header-height)); display: flex; flex-direction: column; gap: var(--s16); min-height: 0; overflow-y: auto; text-align: center; padding: var(--s25); scrollbar-gutter: stable; }
  .focus-heading, .focus-controls { flex: 0 0 auto; min-width: 0; }
  .focus-toolbar { display: flex; align-items: center; justify-content: space-between; gap: var(--s8); margin-bottom: var(--s8); }
  .focus[data-state="recording"] { --state: var(--recording); }
  .focus.overtime { --state: var(--warning); }
  .eyebrow { display: inline-flex; align-items: center; gap: var(--s8); padding: var(--s8) var(--s16); border-radius: 24px; background: var(--surface); color: var(--muted); font-size: 12px; font-weight: 600; letter-spacing: .06em; margin: var(--s0); }
  .eyebrow::before { content: ""; flex-shrink: 0; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
  .focus[data-state="recording"] .eyebrow { background: var(--recording-soft); color: var(--state); }
  .focus.overtime .eyebrow { background: var(--warning-soft); color: var(--state); }
  #focus-title { max-width: 680px; margin: var(--s0) auto; font-size: clamp(24px, 4vmin, 36px); line-height: 1.35; font-weight: 700; letter-spacing: -.035em; overflow-wrap: anywhere; text-wrap: balance; }
  #focus-meta { font-size: 13px; color: var(--muted); margin: var(--s8) var(--s0) var(--s0); overflow-wrap: anywhere; }
  .focus-time { flex: 1 0 120px; min-height: 120px; display: flex; align-items: center; justify-content: center; container-type: size; }
  .timer { position: relative; width: min(100%, 64vmin, 400px); width: min(100cqw, 100cqh, clamp(120px, 64vmin, 400px)); aspect-ratio: 1; margin: var(--s0) auto; container-type: inline-size; }
  .timer svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
  .ring-track, .ring-progress { fill: none; stroke-width: 4; }
  .ring-track { stroke: var(--line); }
  .ring-progress { stroke: var(--state); stroke-linecap: round; transition: stroke-dashoffset .6s linear; }
  .timer-copy { position: absolute; inset: var(--s16); display: flex; flex-direction: column; align-items: center; justify-content: center; }
  #timer-label { font-size: clamp(10px, 4cqw, 13px); color: var(--muted); margin-bottom: var(--s8); }
  #timer-value { font-size: clamp(20px, 18cqw, 72px); line-height: 1.15; font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: -.045em; white-space: nowrap; }
  #timer-unit { font-size: clamp(10px, 3.5cqw, 12px); color: var(--muted); letter-spacing: .08em; margin-top: var(--s8); }
  #timer-note { font-size: 11px; color: var(--muted); margin-top: var(--s8); max-width: 220px; }
  #timer-note:empty, #focus-meta:empty, #destination:empty { display: none; }
  .focus.overtime #timer-note { color: var(--warning); }
  #record-form { max-width: 560px; margin: var(--s0) auto; display: grid; gap: var(--s8); }
  #manual-field { text-align: left; }
  #manual-field label { font-size: 13px; display: block; color: var(--muted); margin-bottom: var(--s8); }
  input { min-width: 0; min-height: 48px; border: 0; border-radius: 12px; padding: var(--s8) var(--s16); background: var(--input); color: var(--text); }
  input::placeholder { color: var(--muted); opacity: 1; }
  #task-name { width: 100%; font-size: 16px; }
  #manual-field .chip-field { margin-top: var(--s8); }
  .chip-field { border: 0; padding: var(--s0); margin: var(--s0); text-align: left; min-width: 0; }
  .chip-field legend { padding: var(--s0); color: var(--muted); font-size: 12px; font-weight: 500; }
  .chips { display: flex; flex-wrap: wrap; gap: var(--s8); margin-top: var(--s8); }
  .chip { min-height: 44px; padding: var(--s8) var(--s16); border-radius: 999px; border-color: transparent; background: var(--surface); color: var(--text); font-size: 13px; font-weight: 500; }
  .chip[aria-pressed="true"] { border-color: transparent; background: var(--accent-strong); color: #fff; font-weight: 600; }
  .start-options { display: grid; gap: var(--s8); margin-top: var(--s8); }
  .operation-row { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: var(--s8); }
  .field-label { display: flex; align-items: center; gap: var(--s8); color: var(--muted); font-size: 12px; }
  .field-label label { margin-bottom: var(--s0); }
  #destination-chips { position: relative; flex-wrap: wrap; }
  #destination-chips .chip { flex: 0 0 auto; }
  #start-chips { margin-top: var(--s0); }
  #start-chips .chip { flex: 1; padding-inline: var(--s8); }
  .time-row { display: flex; align-items: center; flex-wrap: wrap; gap: var(--s8) var(--s16); }
  .time-row label { font-size: 12px; color: var(--muted); }
  #start-time { flex: 1; max-width: 176px; font-variant-numeric: tabular-nums; }
  #start-preview { color: var(--accent-text); font-size: 12px; font-variant-numeric: tabular-nums; }
  .field-note { font-size: 11px; color: var(--muted); margin: var(--s0); }
  .edit-actions { display: flex; gap: var(--s8); }
  #goal { max-width: 560px; margin: var(--s0) auto var(--s8); padding: var(--s8) var(--s16); display: flex; align-items: center; justify-content: space-between; gap: var(--s8); background: var(--input); border: 0; border-radius: 16px; font-variant-numeric: tabular-nums; text-align: left; }
  #goal-time { display: block; font-size: 12px; color: var(--muted); }
  #goal-remaining { display: block; font-size: clamp(16px, 2.5vmin, 24px); font-weight: 600; color: var(--state); overflow-wrap: anywhere; }
  #extend-goal { flex-shrink: 0; }
  #edit-start { justify-self: center; background: transparent; margin: var(--s0); }
  #record-button { width: 100%; font-size: 17px; min-height: 54px; border-radius: 16px; }
  #record-button:not(.is-recording) { background: var(--record-bg); }
  #record-button.is-recording { color: var(--text); border-color: var(--line); background: var(--surface); }
  #record-button.is-recording:hover:not(:disabled) { border-color: var(--state); }
  #discard-actions { display: grid; justify-items: center; gap: var(--s8); }
  #discard-record { background: transparent; }
  #discard-record[data-confirm="true"] { color: var(--warning); border-color: var(--warning); }
  #destination { color: var(--muted); font-size: 12px; margin: var(--s8) auto var(--s0); max-width: 560px; overflow-wrap: anywhere; }
  #feedback { margin: var(--s8) var(--s0) var(--s0); padding: var(--s8) var(--s16); border: 0; border-radius: 16px; background: var(--accent-soft); color: var(--text); font-size: 14px; overflow-wrap: anywhere; }
  #feedback:empty { display: none; }
  #feedback[data-kind="error"] { border-color: var(--warning); background: var(--warning-soft); }
  .next { padding: var(--s25); display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: var(--s24); align-items: baseline; }
  .next h2 { margin: var(--s0); font-size: 12px; font-weight: 500; color: var(--muted); }
  #next-title { font-size: 16px; font-weight: 600; overflow-wrap: anywhere; }
  #next-meta { color: var(--muted); font-size: 12px; margin-top: var(--s8); }
  details { padding: var(--s0) var(--s25); }
  summary { min-height: 72px; display: flex; align-items: center; justify-content: space-between; gap: var(--s16); cursor: pointer; font-size: 14px; color: var(--muted); list-style: none; }
  summary::-webkit-details-marker { display: none; }
  summary::after { content: "+"; font-size: 24px; font-weight: 400; }
  details[open] summary::after { content: "−"; }
  .detail-body { padding: var(--s0) var(--s0) var(--s24); }
  ul { list-style: none; padding: var(--s0); margin: var(--s0); }
  li { display: flex; justify-content: space-between; gap: var(--s16); padding: var(--s16) var(--s0); border-bottom: 1px solid var(--line); font-size: 14px; }
  li:last-child { border-bottom: 0; padding-bottom: var(--s0); }
  .ev-info { min-width: 0; overflow-wrap: anywhere; }
  .ev-cal { color: var(--muted); display: block; font-size: 12px; margin-top: var(--s8); }
  .ev-time, .cd { text-align: right; flex-shrink: 0; font-variant-numeric: tabular-nums; font-size: 13px; color: var(--muted); }
  .cd { color: var(--accent-text); }
  .empty { color: var(--muted); font-size: 13px; }
  .today-section { padding: var(--s25); }
  .today-section h2 { font-size: 18px; font-weight: 650; margin: var(--s0) var(--s0) var(--s8); }
  .section-note { color: var(--muted); font-size: 12px; margin: var(--s0) var(--s0) var(--s16); }
  #today li { display: block; padding-left: var(--s16); border-left: 2px solid var(--line); }
  .plan-time { display: block; color: var(--accent-text); font-size: 12px; font-variant-numeric: tabular-nums; }
  .plan-title { display: block; margin-top: var(--s8); font-size: 16px; font-weight: 600; overflow-wrap: anywhere; }
  .actual { display: block; margin-top: var(--s8); color: var(--muted); font-size: 12px; overflow-wrap: anywhere; }
  .unrecorded { display: block; margin-top: var(--s8); color: var(--muted); font-size: 12px; }
  .summary-strip { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: var(--s8); }
  .summary-card { background: var(--panel); border-radius: 16px; padding: var(--s16); box-shadow: var(--shadow); min-width: 0; }
  .summary-card b { display: block; font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1.2; }
  .summary-card span { display: block; margin-top: 2px; font-size: 11px; color: var(--muted); overflow-wrap: anywhere; }
  .summary-card[data-kind="fixed"] b{color:#007aff}.summary-card[data-kind="plan"] b{color:#5856d6}.summary-card[data-kind="actual"] b{color:var(--recording)}.summary-card[data-kind="tentative"] b{color:var(--warning)}
  .focus-column, .day-column { display: grid; gap: var(--s25); align-content: start; min-width: 0; }
  .focus-column { display: block; }
  .timeline-section { min-width: 0; padding: var(--s25); background: var(--panel); border: 0; border-radius: 20px; box-shadow: var(--shadow); }
  .section-header { display: flex; align-items: center; justify-content: space-between; gap: var(--s8); margin-bottom: var(--s8); }
  .section-header h2 { margin: var(--s0); font-size: 18px; }
  #selection-note, #plan-status { margin: var(--s8) var(--s0); font-size: 12px; color: var(--warning); }
  #selection-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: var(--s8); margin-top: var(--s8); }
  #all-day { display: flex; flex-wrap: wrap; gap: var(--s8); margin-bottom: var(--s16); }
  .all-day-item { font-size: 12px; padding: var(--s8) var(--s16); border: 0; border-radius: 999px; color: var(--text); background: var(--surface); min-height: 36px; }
  .timeline-head { display: grid; grid-template-columns: var(--s50) repeat(3, minmax(0, 1fr)); gap: var(--s8); font-size: 12px; text-align: center; padding-bottom: var(--s8); }
  #timeline-head { position: sticky; top: 0; background: var(--panel); z-index: 4; padding-top: var(--s8); }
  .timeline-head .plan-heading { color: var(--plan); }
  .timeline-head .actual-heading { color: var(--recording); }
  #timeline-scroll { position: relative; max-height: 640px; max-height: min(70svh, 750px); overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; border: 0; border-radius: 14px; background: var(--bg); }
  #timeline { position: relative; --hour: 112px; isolation: isolate; }
  .timeline-past { position: absolute; inset: 0 0 auto; background: var(--past); pointer-events: none; }
  .hour-line { position: absolute; left: var(--s0); right: var(--s0); border-top: 1px solid var(--line); pointer-events: none; }
  .hour-label { position: absolute; top: var(--s8); left: var(--s8); font-size: 11px; line-height: 1.2; color: var(--muted); font-variant-numeric: tabular-nums; }
  .timeline-lanes { position: absolute; inset: 0 var(--s8) 0 var(--s50); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s8); }
  .timeline-lane { position: relative; min-width: 0; border-left: 1px solid var(--line); }
  .timeline-block { --cal: #8e8e93; position: absolute; min-height: 48px; min-width: 0; padding: var(--s8); border: 0; border-left: 4px solid var(--cal); border-radius: 8px; background: color-mix(in srgb, var(--cal) 22%, var(--panel)); color: var(--text); font-size: 13px; line-height: 1.45; text-align: left; overflow: hidden; overflow-wrap: anywhere; font-weight: 500; }
  .timeline-block[data-cal="00"]{--cal:#007aff}.timeline-block[data-cal="01"]{--cal:#af52de}.timeline-block[data-cal="02"]{--cal:#32ade6}.timeline-block[data-cal="03"]{--cal:#007aff}.timeline-block[data-cal="04"]{--cal:#5856d6}.timeline-block[data-cal="05"]{--cal:#ff3b30}.timeline-block[data-cal="06"]{--cal:#34c759}.timeline-block[data-cal="10"],.timeline-block[data-cal="11"],.timeline-block[data-cal="12"]{--cal:#ff9500}.timeline-block[data-cal="20"]{--cal:#ff9500}.timeline-block[data-cal="21"]{--cal:#5856d6}.timeline-block[data-cal="22"]{--cal:#3634a3}.timeline-block[data-cal="23"]{--cal:#ff375f}.timeline-block[data-cal="24"]{--cal:#34c759}.timeline-block[data-cal="26"]{--cal:#8e8e93}.timeline-block[data-cal="27"]{--cal:#0a84ff}.timeline-block[data-cal="28"]{--cal:#bf5af2}.timeline-block[data-cal="29"]{--cal:#ff9f0a}
  .timeline-block.tentative { border: 1px dashed var(--cal); border-left: 3px dashed var(--cal); background: transparent; color: var(--muted); }
  button.timeline-block { cursor: pointer; }
  .timeline-block span { display: block; }
  .block-time { font-size: 11px; font-variant-numeric: tabular-nums; }
  .block-title { font-weight: 650; }
  .timeline-block.compact { padding: var(--s0) var(--s8); display: flex; flex-direction: column; justify-content: center; }
  .timeline-block.compact .block-title { margin: var(--s0); font-size: 12px; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .timeline-block.compact .block-time { font-size: 10px; line-height: 1.3; }
  .timeline-block.compact .block-status { display: none; }
  .block-status { margin-top: var(--s8); font-size: 11px; }
  .timeline-block.fixed { }
  .timeline-block.actual { background: color-mix(in srgb, var(--cal) 28%, var(--panel)); }
  .timeline-block.past { opacity: 1; }
  .timeline-block.current { box-shadow: inset 0 0 0 2px var(--cal); }
  .timeline-block.missed { border: 1px dashed var(--warning); border-left: 3px dashed var(--warning); background: var(--warning-soft); }
  .timeline-block[aria-pressed="true"] { outline: 2px solid var(--text); outline-offset: 2px; z-index: 2; }
  .timeline-block:disabled { opacity: 1; }
  #now-line { position: absolute; left: var(--s0); right: var(--s0); height: 2px; background: #d70015; pointer-events: none; z-index: 3; }
  #now-label { position: absolute; left: var(--s0); bottom: 2px; padding: var(--s0) var(--s8); border-radius: 999px; background: #d70015; color: #fff; font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
  #timeline-empty { color: var(--muted); font-size: 13px; }
  .plan-pick { display: block; width: 100%; padding: var(--s8) var(--s0); background: transparent; color: var(--text); text-align: left; font-size: 16px; overflow-wrap: anywhere; }
  .plan-pick:disabled { opacity: 1; }
  #today li[data-missed="true"] { border-left-color: var(--warning); }
  #today li[data-missed="true"] .unrecorded { color: var(--warning); }
  html.pip-root, html.pip-root body { width: 100%; height: 100%; min-width: 0; min-height: 0; margin: 0; overflow: hidden; overscroll-behavior: none; }
  body.pip-body { padding: clamp(2px, 2vmin, 10px); background: var(--bg); }
  .pip-card { --state: var(--accent); display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0; overflow: hidden; gap: clamp(2px, 2vmin, 10px); padding: clamp(4px, 3vmin, 20px); border: 1px solid var(--line); border-top: 2px solid var(--state); border-radius: clamp(6px, 4vmin, 20px); background: var(--panel); line-height: 1.3; }
  .pip-card.overtime { --state: var(--warning); }
  .pip-card > *, .pip-card p, .pip-card h1 { min-width: 0; }
  .pip-card p, .pip-card h1 { margin: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .pip-heading, .pip-details, .pip-controls { flex: 0 0 auto; }
  .pip-status, .pip-goal, .pip-label, .pip-unit, .pip-help { font-size: clamp(11px, 3.5vmin, 14px); color: var(--muted); }
  .pip-status, .pip-remaining { color: var(--state); }
  .pip-title { font-size: clamp(12px, 6vmin, 30px); line-height: 1.2; }
  .pip-time { flex: 1 1 0; min-height: 0; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
  .pip-time > * { flex: 0 0 auto; }
  .pip-timer { font-size: clamp(16px, min(14vw, 20vh), 88px); line-height: 1.1; font-weight: 650; font-variant-numeric: tabular-nums; }
  .pip-remaining { font-size: clamp(11px, 4vmin, 18px); }
  .pip-controls { display: flex; flex-direction: column; gap: clamp(2px, 1vmin, 6px); }
  .pip-actions { display: flex; flex-wrap: nowrap; gap: clamp(4px, 2vmin, 10px); }
  .pip-actions button { flex: 1 1 0; min-width: 0; min-height: 44px; height: clamp(44px, 12vh, 56px); padding: 0 clamp(2px, 2vmin, 10px); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: clamp(11px, 3.8vmin, 16px); line-height: 1.2; }
  .pip-actions button:focus-visible { outline-offset: -3px; }
  .pip-feedback { font-size: clamp(11px, 3.5vmin, 14px); color: var(--text); }
  .pip-feedback:empty, .pip-help:empty { display: none; }
  .pip-feedback[data-kind="error"], .pip-discard[data-confirm="true"] { color: var(--warning); }
  @media (max-height: 360px), (max-width: 260px) {
    .pip-goal { display: none; }
  }
  @media (max-height: 300px), (max-width: 220px) {
    .pip-details, .pip-status { display: none; }
  }
  @media (max-height: 240px) {
    .pip-unit, .pip-controls > .pip-help { display: none; }
  }
  @media (max-height: 180px) {
    .pip-label { display: none; }
    .pip-card { padding: 2px; gap: 2px; }
    .pip-title { font-size: clamp(12px, 8vh, 16px); }
  }
  @media (max-height: 140px) {
    .pip-feedback { display: none; }
    .pip-timer { font-size: clamp(12px, 14vh, 20px); }
  }
  .pip-source-video { position: fixed; width: 1px; height: 1px; left: -8px; bottom: 0; pointer-events: none; }
  .icon-button, .help-button { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; min-width: 44px; min-height: 44px; padding: var(--s8); border: 0; background: var(--surface); color: var(--muted); border-radius: 999px; }
  .icon-button svg { width: 24px; height: 24px; }
  .help-button { border-color: transparent; border-radius: 50%; font-size: 14px; background: transparent; }
  .help-button::before { content: "?"; width: 20px; height: 20px; border: 1px solid currentColor; border-radius: 50%; line-height: 18px; text-align: center; }
  .help-button[aria-expanded="true"] { background: var(--accent-soft); color: var(--accent); }
  .section-title { display: flex; align-items: center; gap: var(--s8); min-width: 0; }
  #settings-panel { width: min(440px, calc(100% - var(--s32))); max-height: calc(100dvh - var(--s32)); padding: var(--s25); border: 1px solid var(--line); border-radius: 24px; background: var(--panel); color: var(--text); box-shadow: var(--shadow); }
  #settings-panel::backdrop { background: #00000080; }
  .panel-header { display: flex; align-items: center; justify-content: space-between; gap: var(--s16); margin-bottom: var(--s25); }
  .panel-header h2 { margin: var(--s0); font-size: 20px; }
  #help-popover { position: fixed; z-index: 10; inset: auto; width: min(320px, calc(100vw - var(--s32))); max-height: calc(100dvh - var(--s32)); overflow-y: auto; margin: var(--s0); padding: var(--s16); border: 1px solid var(--line); border-radius: 16px; background: var(--panel); color: var(--text); box-shadow: var(--shadow); font-size: 13px; }
  #help-popover .panel-header { gap: var(--s8); margin-bottom: var(--s8); }
  #help-title { margin: var(--s0); font-size: 14px; }
  #help-copy { margin: var(--s0); white-space: pre-line; overflow-wrap: anywhere; }
  @container (max-width: 180px) {
    .timer-copy { inset: var(--s8); }
    #timer-label, #timer-unit { margin: var(--s0); }
    #timer-note { font-size: 10px; }
  }
  @media (min-width: 700px) and (max-width: 1099px) {
    #app-header, main { max-width: 900px; }
    .focus { padding-inline: var(--s32); }
    .day-column { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
    .next, .timeline-section { grid-column: 1 / -1; }
    #timeline-scroll { max-height: 700px; }
  }
  @media (min-width: 1100px) {
    #app-header, main { max-width: 1520px; }
    main { padding-bottom: var(--s0); }
    #app { grid-template-columns: minmax(400px, 5fr) minmax(0, 7fr); align-items: start; }
    .day-column { max-height: calc(100vh - var(--header-height)); max-height: calc(100dvh - var(--header-height)); overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; padding-bottom: var(--s25); }
    #timeline-scroll { max-height: min(60dvh, 750px); }
  }
  @media (max-width: 699px) {
    #app, .focus-column, .day-column { gap: var(--s16); }
    .timeline-section { padding: var(--s16); border-radius: 20px; }
    .timeline-section > .section-note, .timeline-section > .section-header, #all-day, #plan-status { margin-inline: var(--s0); }
    .timeline-head { grid-template-columns: var(--s32) repeat(3, minmax(0, 1fr)); gap: var(--s8); }
    .timeline-lanes { left: var(--s32); }
    .hour-label { left: var(--s0); font-size: 10px; }
    .timeline-block { padding: var(--s8); font-size: 12px; }
    .block-time { font-size: 10px; }
    #timeline-scroll { max-height: 560px; }
    input { font-size: 16px; }
  }
  @media (max-width: 699px) {
    #app-header { padding: var(--s8) var(--s16); }
    #account { max-width: 144px; padding: var(--s8); font-size: 11px; }
    #date { max-width: 176px; font-size: 11px; white-space: nowrap; }
    #account { display: none; }
    .brand { font-size: 28px; }
    main { padding: var(--s0) var(--s16) var(--s50); }
    .focus { padding: var(--s16); border-radius: 20px; }
    .eyebrow { padding-inline: var(--s8); font-size: 11px; }
    .next, .today-section { padding: var(--s24) var(--s16); border-radius: 20px; }
    .next { grid-template-columns: 64px minmax(0, 1fr); gap: var(--s16); }
    details { padding: var(--s0) var(--s16); border-radius: 20px; }
    #signin { padding: var(--s50) var(--s16); }
    .chip { padding-inline: var(--s8); }
    li { flex-direction: column; gap: var(--s8); }
    .ev-time, .cd { text-align: left; }
  }
  @media (max-height: 700px) {
    .focus { gap: var(--s8); padding-block: var(--s8); }
    .brand { margin-bottom: var(--s0); }
    #date { margin-top: var(--s0); }
    #focus-title { font-size: clamp(20px, 3.5vmin, 32px); }
  }
  @media (prefers-reduced-motion: reduce) { *, .ring-progress { transition: none; } }
</style>
</head>
<body>
<header id="app-header">
  <div><div class="brand">Now</div><div id="clock">--:--:--</div><div id="date"></div></div>
  <div class="header-tools">
    <a class="usage-link" href="/usage">スクリーンタイム</a>
    <div id="account">Google Calendar</div>
    <button id="open-settings" class="icon-button" type="button" aria-label="設定を開く" aria-haspopup="dialog" aria-controls="settings-panel" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m9 3-.6 2.4-2.1 1.2L4 6l-2 3.5 1.8 1.7v2.4L2 15.3l2 3.5 2.3-.6 2.1 1.2L9 22h4l.6-2.6 2.1-1.2 2.3.6 2-3.5-1.8-1.7v-2.4L20 9.5 18 6l-2.3.6-2.1-1.2L13 3Z" transform="translate(1 -1)"/><circle cx="12" cy="11.5" r="3"/></svg>
    </button>
  </div>
</header>
<main>
  <div id="signin">
    <h1>ひとつずつ、今ここから。</h1>
    <button id="login" disabled>Googleでサインイン</button>
    <button class="help-button" type="button" data-help="signin" aria-label="Google連携について" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button>
    <p id="login-err" role="alert"></p>
  </div>
  <div id="app" hidden>
    <div class="focus-column">
    <section class="focus" id="focus" aria-labelledby="focus-title">
      <div class="focus-heading">
        <div class="focus-toolbar">
          <div class="section-title"><p class="eyebrow" id="focus-label">今やること</p><button class="help-button" type="button" data-help="focus" aria-label="集中ビューについて" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button></div>
          <div class="pip-tools">
            <button id="pip-button" class="chip" type="button" aria-pressed="false" disabled>PiP</button>
            <button class="help-button" type="button" data-help="pip" aria-label="PiPについて" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button>
          </div>
        </div>
        <h1 id="focus-title">予定を読み込んでいます</h1>
        <p id="focus-meta"></p>
        <p id="selection-note" role="status" hidden></p>
        <div id="selection-actions" hidden>
          <button id="clear-selection" class="chip" type="button">今の予定に戻す</button>
        </div>
      </div>
      <div class="focus-time">
      <div class="timer">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <circle class="ring-track" cx="160" cy="160" r="150" />
          <circle class="ring-progress" id="ring" cx="160" cy="160" r="150" stroke-dasharray="942.4778" stroke-dashoffset="942.4778" />
        </svg>
        <div class="timer-copy" role="timer" aria-live="off" aria-label="時間">
          <span id="timer-label">終了まで あと</span>
          <span id="timer-value">--:--</span>
          <span id="timer-unit">分 : 秒</span>
          <span id="timer-note"></span>
        </div>
      </div>
      </div>
      <div class="focus-controls">
      <div id="goal" role="timer" aria-live="off" hidden>
        <div><span id="goal-time"></span><span id="goal-remaining"></span></div>
        <button id="extend-goal" class="chip" type="button">+10分</button>
      </div>
      <form id="record-form">
        <button id="choose-manual" class="chip" type="button">手入力タスク</button>
        <div id="manual-field" hidden>
          <label for="task-name">今から取り組むこと</label>
          <input id="task-name" type="text" maxlength="200" placeholder="タスク名を入力" autocomplete="off">
          <fieldset class="chip-field">
            <legend class="field-label">所要時間<button class="help-button" type="button" data-help="duration" aria-label="所要時間について" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button></legend>
            <div id="duration-chips" class="chips">
              <button class="chip" type="button" data-minutes="25" aria-pressed="false">25分</button>
              <button class="chip" type="button" data-minutes="50" aria-pressed="false">50分</button>
              <button class="chip" type="button" data-minutes="90" aria-pressed="false">90分</button>
            </div>
          </fieldset>
        </div>
        <div class="operation-row">
          <button id="choose-start" class="chip" type="button" aria-controls="start-field" aria-expanded="false">開始 · 今</button>
          <button id="edit-start" class="chip" type="button" aria-controls="start-field" aria-expanded="false" hidden>開始時刻を直す</button>
          <button class="help-button" type="button" data-help="start" aria-label="開始時刻について" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button>
        </div>
        <fieldset id="start-field" class="chip-field" hidden>
          <legend id="start-legend">開始時刻</legend>
          <div class="start-options">
            <div id="start-chips" class="chips">
              <button class="chip" type="button" data-offset="0" aria-pressed="true">今</button>
              <button class="chip" type="button" data-offset="5" aria-pressed="false">5分前</button>
              <button class="chip" type="button" data-offset="10" aria-pressed="false">10分前</button>
              <button class="chip" type="button" data-offset="15" aria-pressed="false">15分前</button>
            </div>
            <div class="time-row">
              <label for="start-time">時刻を指定</label>
              <input id="start-time" type="time" step="60" aria-describedby="start-preview">
              <span id="start-preview"></span>
            </div>
            <div id="start-edit-actions" class="edit-actions" hidden>
              <button id="save-start" type="button">変更を保存</button>
              <button id="cancel-start" class="chip" type="button">キャンセル</button>
            </div>
          </div>
        </fieldset>
        <div id="retro-field" class="chip-field" hidden>
          <div class="field-label"><label for="retro-end">終了日時</label><button class="help-button" type="button" data-help="retro" aria-label="後追い記録について" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button></div>
          <input id="retro-end" type="datetime-local" step="60" style="width:100%">
        </div>
        <fieldset id="destination-field" class="chip-field" hidden>
          <legend id="destination-legend">記録先</legend>
          <div id="destination-chips" class="chips"></div>
        </fieldset>
        <button id="record-button" type="submit" disabled>着手</button>
        <div id="discard-actions" hidden>
          <button id="discard-record" class="chip" type="button" aria-describedby="discard-help" aria-live="polite">中止</button>
          <p id="discard-help" class="field-note" hidden>もう一度押すと、この記録を削除します（4秒以内）。</p>
        </div>
      </form>
      <p id="destination"></p>
      <p id="pip-note" class="field-note" role="status" hidden></p>
      <p id="feedback" role="status" aria-live="polite"></p>
      </div>
    </section>
    </div>
    <div class="day-column" tabindex="0" role="region" aria-label="今日の予定と実績">
    <section class="next" aria-labelledby="next-heading">
      <h2 id="next-heading">次の予定</h2>
      <div><div id="next-title">—</div><div id="next-meta"></div></div>
    </section>
    <div class="summary-strip" aria-label="今日のカレンダー内訳">
      <div class="summary-card" data-kind="fixed"><b id="summary-fixed">–</b><span>確定<br>00番台</span></div>
      <div class="summary-card" data-kind="plan"><b id="summary-plan">–</b><span>計画<br>03</span></div>
      <div class="summary-card" data-kind="actual"><b id="summary-actual">–</b><span>実績<br>20番台</span></div>
      <div class="summary-card" data-kind="tentative"><b id="summary-tentative">–</b><span>仮置き<br>10番台</span></div>
    </div>
    <section class="timeline-section" aria-labelledby="timeline-heading">
      <div class="section-header"><div class="section-title"><h2 id="timeline-heading">今日の時間</h2><button class="help-button" type="button" data-help="timeline" aria-label="今日の時間について" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button></div><button id="jump-now" class="chip" type="button">現在へ</button></div>
      <p id="plan-status" role="status" hidden></p>
      <div id="all-day" aria-label="終日の予定" hidden></div>
      <p id="timeline-empty" hidden></p>
      <div id="timeline-scroll" tabindex="0" role="region" aria-label="今日のタイムライン。上下にスクロールできます">
        <div id="timeline-head" class="timeline-head" aria-hidden="true"><span>時刻</span><span>確定・移動</span><span class="plan-heading">計画 03</span><span class="actual-heading">実績 20番台</span></div>
        <div id="timeline"></div>
      </div>
    </section>
    <section class="today-section" aria-labelledby="today-heading">
      <div class="section-header"><div class="section-title"><h2 id="today-heading">今日の計画と実績</h2><button class="help-button" type="button" data-help="today" aria-label="計画と実績の対応について" aria-controls="help-popover" aria-expanded="false" aria-haspopup="dialog"></button></div></div>
      <ul id="today"></ul>
    </section>
    <details id="tentative-details">
      <summary>仮置き・未確定（10番台／？）</summary>
      <div class="detail-body">
        <p class="section-note">確定していないため、今やること・次の予定・締切には入れていません。</p>
        <ul id="tentative"></ul>
      </div>
    </details>
    <details id="more">
      <summary>締切・確定予定（00・01・05）</summary>
      <div class="detail-body">
        <ul id="deadlines"></ul>
      </div>
    </details>
    </div>
  </div>
</main>
<dialog id="settings-panel" aria-labelledby="settings-title">
  <div class="panel-header"><h2 id="settings-title">設定</h2><button id="close-settings" class="icon-button" type="button" aria-label="設定を閉じる" autofocus>×</button></div>
  <label class="theme-control" for="theme-mode">テーマ
    <select id="theme-mode"><option value="auto">自動</option><option value="light">ライト</option><option value="dark">ダーク</option></select>
  </label>
</dialog>
<div id="help-popover" role="dialog" aria-labelledby="help-title" aria-describedby="help-copy" hidden>
  <div class="panel-header"><h2 id="help-title"></h2><button id="close-help" class="icon-button" type="button" aria-label="説明を閉じる">×</button></div>
  <p id="help-copy"></p>
</div>
<script src="https://accounts.google.com/gsi/client" async defer></script>
<script>
const CLIENT_ID = "895547311605-7r13sp5mocs4pa9t2hjsigvn89k9hu6s.apps.googleusercontent.com";
// calendar.eventsで予定を読み書きし、既存の名前による検索には一覧の読み取り権限を使う。
const SCOPE = "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.calendarlist.readonly";
// 2026-12-21再設計: 00番台=予定 / 10番台=仮置き・状態 / 20番台=記録 / 90=アーカイブ
const PLAN_CALS = ["03 Time Blocking"];
const FIXED_CALS = ["00 Events", "01 Work", "02 Transit", "04 Classes", "05 College Tests", "06 Daily Routine"];
const MUST_CALS = ["00 Events", "01 Work", "04 Classes", "05 College Tests"];
const DEADLINE_CALS = ["00 Events", "01 Work", "05 College Tests"];
const ALL_CALS = [...FIXED_CALS, ...PLAN_CALS];
const TENTATIVE_CALS = ["10 Event Windows", "11 Floating Schedules", "12 Untimed Events"];
// 実績として読む20番台。25 Screen Timeは件数が多く /usage で見るため除外する。
const RECORD_CALS = ["20 Log Inbox", "21 Study_time", "22 Sleep_Duration", "23 Physical_Activity", "24 Life", "26 other_activity", "27 Project Work", "28 Meetings & Activities", "29 Leisure"];
// 手動で選べる記録先。22・23・25は自動記録のため選ばせない。既定は単一窓口の20。
const DESTINATION_CALS = ["20 Log Inbox", "21 Study_time", "24 Life", "26 other_activity", "27 Project Work", "28 Meetings & Activities", "29 Leisure"];
const DEFAULT_RECORD_CAL = "20 Log Inbox";
const CAL_LABEL = { "00 Events": "00 予定", "01 Work": "01 仕事", "02 Transit": "02 移動", "03 Time Blocking": "03 計画", "04 Classes": "04 授業", "05 College Tests": "05 試験", "06 Daily Routine": "06 ルーティン", "10 Event Windows": "10 候補枠", "11 Floating Schedules": "11 浮動予定", "12 Untimed Events": "12 時刻未定", "20 Log Inbox": "20 受信箱", "21 Study_time": "21 勉強", "22 Sleep_Duration": "22 睡眠", "23 Physical_Activity": "23 運動", "24 Life": "24 生活", "24 Habits": "24 生活", "25 Screen Time": "25 スクリーンタイム", "26 other_activity": "26 その他", "27 Project Work": "27 プロジェクト", "28 Meetings & Activities": "28 会議・活動", "29 Leisure": "29 余暇" };
const calLabel = name => CAL_LABEL[name] || name;
const calCode = name => (String(name).match(/^\\d+/) || [""])[0];
const isTentative = event => TENTATIVE_CALS.includes(event.cal) || /[？?]/.test(event.title);
const STORAGE_KEY = "now-dashboard.active-record.v1";
const DESTINATION_KEY = "now-dashboard.record-calendar.v2";
const $ = id => document.getElementById(id);
let tokenClient = null, accessToken = null;
let eventsCache = [], eventsLoaded = false, loading = false, busy = false;
let destination = null, recordCalendars = [], recordsCache = [], refreshTimer = null, tokenTimer = null;
let selectedCalendar = DEFAULT_RECORD_CAL, manualMinutes = null;
let recordsRevision = 0;
let activeRecord = null, storageBroken = false, feedbackTimer = null;
let startChoice = { offset: 0, at: null }, editingStart = false, startEditorId = null;
let choosingStart = false;
let discardConfirmation = null, discardTimer = null;
let selectedPlan = null, manualMode = false, selectionDay = "", retrospectiveEnd = null;
let timelineRange = null, timelineDay = "", timelineKey = "";
const THEME_KEY = "now-dashboard.theme.v1";
const themeMedia = matchMedia("(prefers-color-scheme: dark)");
let themeMode = "auto";
let pipWindow = null, pipNodes = null, pipTimer = null, pipOpening = false;
let pipVideo = null, pipCanvas = null, pipStream = null, pipSnapshot = null;

// ヘッダーの実寸に追従し、文字サイズやブラウザUIが変わっても最初の画面を満たす。
if (typeof ResizeObserver === "function") {
  const headerObserver = new ResizeObserver(entries => {
    document.documentElement.style.setProperty("--header-height", entries[0].target.getBoundingClientRect().height + "px");
  });
  headerObserver.observe($("app-header"));
}

const HELP = {
  signin: ["Google連携", "00番台の予定と03の計画を読み込み、着手・終了した時間を20番台へ記録します。既定の記録先は20 Log Inboxで、翌朝21〜29へ仕分けされます。保存先は着手前にも記録中にも選べます。"],
  focus: ["集中ビュー", "着手前は予定終了までの残り時間、着手後は開始からの経過時間を表示します。リングは開始から目標終了までの進み具合です。目標を過ぎると超過時間を表示します。"],
  pip: ["PiP", "今やることを小さな最前面ウィンドウに表示します。映像PiPは表示専用です。操作は本体で行ってください。"],
  duration: ["所要時間", "目標を設定したいときに選びます。選択済みの時間をもう一度押すと解除します。記録中は「+10分」で目標終了を延ばせます。"],
  start: ["開始時刻", "「今」や数分前を選ぶか、時刻を入力できます。入力時刻が現在より先の場合は、前日の開始として扱います。日付を確認してください。記録中も開始時刻を修正できます。"],
  retro: ["後追い記録", "過去の計画は、計画の開始・終了時刻を初期値にします。実際の時刻に直し、着手 → 終了でその区間を保存します。今から取り組む場合は、開始時刻の「今」を選んでください。"],
  timeline: ["今日の時間", "00番台の確定・移動・授業・ルーティン、03の計画、20番台の実績を同じ時間軸で比較します。計画を押すと着手対象に選べます。破線は仮置き・未確定（10番台／「？」）か、終了済み・未着手の計画です。25 Screen Timeはスクリーンタイム画面で見ます。"],
  today: ["計画と実績", "03の計画に紐づく20番台の実績を表示します。計画情報のない古い記録は、時刻の重なりから推定し「時間重複」と表示します。"]
};
let helpButton = null;
function closeHelp(restoreFocus = false) {
  $("help-popover").hidden = true;
  if (helpButton) {
    helpButton.setAttribute("aria-expanded", "false");
    if (restoreFocus) helpButton.focus({ preventScroll: true });
    helpButton = null;
  }
}
function openHelp(button) {
  if (helpButton === button) { closeHelp(true); return; }
  closeHelp();
  const [title, copy] = HELP[button.dataset.help];
  $("help-title").textContent = title;
  $("help-copy").textContent = copy + (button.dataset.help === "pip" ? String.fromCharCode(10) + $("pip-note").textContent : "");
  const panel = $("help-popover");
  helpButton = button; button.setAttribute("aria-expanded", "true"); panel.hidden = false;
  const viewport = window.visualViewport;
  const left = viewport ? viewport.offsetLeft : 0, top = viewport ? viewport.offsetTop : 0;
  const width = viewport ? viewport.width : innerWidth, height = viewport ? viewport.height : innerHeight;
  panel.style.maxHeight = Math.max(0, height - 32) + "px";
  const anchor = button.getBoundingClientRect(), box = panel.getBoundingClientRect();
  panel.style.left = Math.max(left + 16, Math.min(anchor.left, left + width - box.width - 16)) + "px";
  panel.style.top = Math.max(top + 16, Math.min(anchor.bottom + 8, top + height - box.height - 16)) + "px";
  $("close-help").focus({ preventScroll: true });
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-help]");
  if (button) openHelp(button);
});
document.addEventListener("pointerdown", event => {
  if (helpButton && !$("help-popover").contains(event.target) && !event.target.closest("[data-help]")) closeHelp();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && helpButton) { event.preventDefault(); closeHelp(true); }
});
document.addEventListener("focusin", event => {
  if (helpButton && !$("help-popover").contains(event.target) && event.target !== helpButton) closeHelp();
});
document.addEventListener("scroll", event => { if (helpButton && !$("help-popover").contains(event.target)) closeHelp(); }, true);
window.addEventListener("resize", () => closeHelp());
if (window.visualViewport) window.visualViewport.addEventListener("resize", () => closeHelp());
$("close-help").addEventListener("click", () => closeHelp(true));
$("open-settings").addEventListener("click", () => {
  closeHelp(); $("settings-panel").showModal(); $("open-settings").setAttribute("aria-expanded", "true");
});
$("close-settings").addEventListener("click", () => $("settings-panel").close());
$("settings-panel").addEventListener("close", () => {
  $("open-settings").setAttribute("aria-expanded", "false"); $("open-settings").focus({ preventScroll: true });
});
$("settings-panel").addEventListener("click", event => {
  if (event.target !== $("settings-panel")) return;
  const box = event.target.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.target.close();
});

function restoreTheme() {
  try { const saved = localStorage.getItem(THEME_KEY); themeMode = ["light", "dark", "auto"].includes(saved) ? saved : "auto"; }
  catch { themeMode = "auto"; }
  applyTheme();
}
function applyTheme() {
  const theme = themeMode === "auto" ? (themeMedia.matches ? "dark" : "light") : themeMode;
  document.documentElement.dataset.theme = theme;
  $("theme-mode").value = themeMode;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  updatePiP();
}
$("theme-mode").addEventListener("change", () => {
  themeMode = $("theme-mode").value;
  applyTheme();
  try { localStorage.setItem(THEME_KEY, themeMode); }
  catch { feedback("テーマの選択を保存できません。この画面には反映しています。", true); }
});
themeMedia.addEventListener("change", () => { if (themeMode === "auto") applyTheme(); });

function documentPiPSupported() {
  return !!window.documentPictureInPicture && typeof window.documentPictureInPicture.requestWindow === "function";
}
function videoPiPSupported() {
  return !!document.pictureInPictureEnabled && typeof HTMLVideoElement.prototype.requestPictureInPicture === "function" &&
    typeof HTMLCanvasElement.prototype.captureStream === "function";
}
function updatePiPButton(message) {
  const opened = !!pipWindow || !!(pipVideo && document.pictureInPictureElement === pipVideo);
  const supported = documentPiPSupported() || videoPiPSupported();
  $("pip-button").disabled = pipOpening || !supported;
  $("pip-button").textContent = pipOpening ? "PiPを開いています…" : opened ? "PiPを閉じる" : "PiP";
  $("pip-button").setAttribute("aria-pressed", String(opened));
  $("pip-note").hidden = !message;
  $("pip-note").textContent = message !== undefined ? message : !supported ? "この環境ではPiPを利用できません。" :
    pipVideo ? "表示専用です。操作は本体で行えます。" : "今やることを最前面に表示します。";
}
function updatePiP() {
  if (!pipSnapshot) return;
  const s = pipSnapshot;
  if (pipWindow && !pipWindow.closed && pipNodes) {
    pipWindow.document.documentElement.dataset.theme = document.documentElement.dataset.theme;
    pipNodes.card.classList.toggle("overtime", s.overtime);
    for (const key of ["status", "title", "label", "timer", "unit", "goal", "remaining"]) {
      pipNodes[key].textContent = s[key];
      pipNodes[key].title = s[key];
    }
    // 本体のボタンを移動せず、ラベルと操作可否を同期する。
    for (const [key, id] of [["record", "record-button"], ["discard", "discard-record"]]) {
      pipNodes[key].textContent = $(id).textContent;
      pipNodes[key].title = $(id).textContent;
      pipNodes[key].disabled = $(id).disabled;
    }
    pipNodes.discard.hidden = $("discard-actions").hidden;
    pipNodes.discard.dataset.confirm = $("discard-record").dataset.confirm;
    pipNodes.help.hidden = $("discard-help").hidden;
    pipNodes.help.textContent = $("discard-help").textContent;
    pipNodes.feedback.textContent = $("feedback").textContent;
    pipNodes.feedback.title = $("feedback").textContent;
    pipNodes.feedback.dataset.kind = $("feedback").dataset.kind;
  }
  if (pipCanvas) drawPiP();
}
function drawPiP() {
  const ctx = pipCanvas.getContext("2d");
  if (!ctx || !pipSnapshot) return;
  const s = pipSnapshot, css = getComputedStyle(document.documentElement);
  const color = name => css.getPropertyValue(name).trim();
  const font = size => size + 'px -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Noto Sans JP", sans-serif';
  ctx.fillStyle = color("--bg"); ctx.fillRect(0, 0, 640, 360);
  ctx.fillStyle = color(s.overtime ? "--warning" : "--accent"); ctx.fillRect(0, 0, 640, 8);
  const fitted = (value, width) => {
    const chars = Array.from(value);
    if (ctx.measureText(value).width <= width) return value;
    let low = 0, high = chars.length;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (ctx.measureText(chars.slice(0, mid).join("") + "…").width <= width) low = mid;
      else high = mid - 1;
    }
    return ctx.measureText("…").width <= width ? chars.slice(0, low).join("") + "…" : "";
  };
  ctx.font = font(20); ctx.fillText(fitted(s.status, 592), 24, 48);
  ctx.fillStyle = color("--text"); ctx.font = font(32); ctx.fillText(fitted(s.title, 592), 24, 104);
  ctx.fillStyle = color("--muted"); ctx.font = font(20); ctx.fillText(fitted(s.label, 592), 24, 152);
  ctx.fillStyle = color("--text"); ctx.font = font(64); ctx.fillText(fitted(s.timer, 592), 24, 224);
  ctx.fillStyle = color("--muted"); ctx.font = font(20); ctx.fillText(fitted(s.goal, 592), 24, 272);
  ctx.fillStyle = color(s.overtime ? "--warning" : "--accent"); ctx.fillText(fitted(s.remaining, 592), 24, 312);
  ctx.fillStyle = color("--muted"); ctx.font = font(16); ctx.fillText(fitted("表示専用 · 操作は本体で", 592), 24, 344);
}
async function openDocumentPiP() {
  const win = await window.documentPictureInPicture.requestWindow({ width: 360, height: 440 });
  pipWindow = win;
  win.addEventListener("pagehide", () => {
    win.clearInterval(pipTimer);
    if (pipWindow === win) { pipWindow = null; pipNodes = null; pipTimer = null; updatePiPButton(); tick(); }
  }, { once: true });
  const doc = win.document;
  doc.documentElement.lang = "ja"; doc.title = "今やること · Now Dashboard";
  doc.documentElement.className = "pip-root";
  const style = doc.createElement("style"); style.textContent = $("dashboard-styles").textContent; doc.head.append(style);
  doc.body.className = "pip-body";
  const make = (tag, name) => { const node = doc.createElement(tag); node.className = "pip-" + name; return node; };
  const card = make("section", "card"), status = make("p", "status"), title = make("h1", "title");
  const heading = make("div", "heading"), time = make("div", "time"), details = make("div", "details"), controls = make("div", "controls");
  const label = make("p", "label"), timer = make("p", "timer"), unit = make("p", "unit");
  timer.setAttribute("role", "timer"); timer.setAttribute("aria-live", "off");
  const goal = make("p", "goal"), remaining = make("p", "remaining"), actions = make("div", "actions");
  const record = make("button", "record"), discard = make("button", "discard");
  record.type = "button"; discard.type = "button"; discard.classList.add("chip");
  record.addEventListener("click", () => {
    render();
    if (!$("record-button").disabled) $("record-form").requestSubmit($("record-button"));
  });
  discard.addEventListener("click", () => { render(); if (!$("discard-actions").hidden) $("discard-record").click(); });
  const help = make("p", "help"), message = make("p", "feedback");
  help.id = "pip-discard-help"; discard.setAttribute("aria-describedby", help.id);
  message.setAttribute("role", "status"); message.setAttribute("aria-live", "polite");
  heading.append(status, title); time.append(label, timer, unit); details.append(goal, remaining);
  actions.append(record, discard); controls.append(actions, help, message); card.append(heading, time, details, controls);
  doc.body.append(card);
  pipNodes = { card, status, title, label, timer, unit, goal, remaining, record, discard, help, feedback: message };
  tick();
  // 前面のPiPウィンドウで更新し、元タブが背景にあるときのタイマー抑制を避ける。
  pipTimer = win.setInterval(tick, 1000);
}
function cleanupVideoPiP() {
  const video = pipVideo, stream = pipStream;
  pipVideo = null; pipCanvas = null; pipStream = null;
  if (video) { video.pause(); video.srcObject = null; video.remove(); }
  if (stream) stream.getTracks().forEach(track => track.stop());
  updatePiPButton();
}
async function openVideoPiP() {
  pipCanvas = document.createElement("canvas"); pipCanvas.width = 640; pipCanvas.height = 360;
  if (!pipCanvas.getContext("2d")) throw new Error("描画機能を利用できません。");
  const video = document.createElement("video"); pipVideo = video;
  video.muted = true; video.playsInline = true; video.className = "pip-source-video";
  video.setAttribute("aria-hidden", "true"); video.tabIndex = -1; document.body.append(video);
  pipStream = pipCanvas.captureStream(1); video.srcObject = pipStream;
  // ストリームの最初のフレームが届くまで待ってからPiPを要求する。
  await new Promise((resolve, reject) => {
    const finish = error => {
      clearTimeout(timeout); video.removeEventListener("loadeddata", ready); video.removeEventListener("error", failed);
      error ? reject(error) : resolve();
    };
    const ready = () => finish();
    const failed = () => finish(new Error("映像を準備できませんでした。"));
    const timeout = setTimeout(() => finish(new Error("映像の準備がタイムアウトしました。")), 3000);
    video.addEventListener("loadeddata", ready, { once: true }); video.addEventListener("error", failed, { once: true });
    drawPiP();
  });
  await video.play();
  video.addEventListener("leavepictureinpicture", cleanupVideoPiP, { once: true });
  await video.requestPictureInPicture();
}
$("pip-button").addEventListener("click", async () => {
  if (pipOpening) return;
  pipOpening = true; updatePiPButton();
  try {
    if (pipWindow) { pipWindow.close(); return; }
    if (pipVideo && document.pictureInPictureElement === pipVideo) { await document.exitPictureInPicture(); cleanupVideoPiP(); return; }
    if (documentPiPSupported()) await openDocumentPiP();
    else if (videoPiPSupported()) await openVideoPiP();
  } catch {
    if (pipWindow) pipWindow.close();
    cleanupVideoPiP();
    $("pip-note").textContent = "PiPを開けませんでした。ブラウザの設定を確認して再試行してください。";
  } finally {
    pipOpening = false;
    const message = $("pip-note").textContent;
    updatePiPButton(message.startsWith("PiPを開けません") ? message : undefined);
  }
});
window.addEventListener("pagehide", () => {
  if (pipWindow) pipWindow.close();
  cleanupVideoPiP();
});

function resetDiscardConfirmation() {
  clearTimeout(discardTimer);
  discardTimer = null; discardConfirmation = null;
}

function feedback(message, error = false, persistent = false) {
  clearTimeout(feedbackTimer);
  $("feedback").textContent = message;
  $("feedback").dataset.kind = error ? "error" : "success";
  updatePiP();
  if (!error && !persistent) feedbackTimer = setTimeout(() => { $("feedback").textContent = ""; updatePiP(); }, 5000);
}
function readRecord() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  const record = JSON.parse(raw);
  if (!record || typeof record.eventId !== "string" || !record.eventId ||
      typeof record.calendarId !== "string" || !record.calendarId ||
      typeof record.title !== "string" || !Number.isFinite(Date.parse(record.start)) ||
      !["pending", "recording"].includes(record.state) ||
      (record.stopAt && (!Number.isFinite(Date.parse(record.stopAt)) || Date.parse(record.stopAt) <= Date.parse(record.start))) ||
      (record.goalEnd != null && !Number.isFinite(Date.parse(record.goalEnd)))) {
    throw new Error("invalid record");
  }
  if (record.retroEnd != null && (!Number.isFinite(Date.parse(record.retroEnd)) || Date.parse(record.retroEnd) <= Date.parse(record.start))) {
    throw new Error("invalid retrospective interval");
  }
  if ((record.pendingStart && (!Number.isFinite(Date.parse(record.pendingStart.start)) ||
      (record.pendingStart.goalEnd != null && !Number.isFinite(Date.parse(record.pendingStart.goalEnd))))) ||
      [record.saveTo, record.finishDestination].some(cal => cal &&
        (typeof cal.id !== "string" || !cal.id || typeof cal.name !== "string"))) {
    throw new Error("invalid record update");
  }
  // 旧バージョンの記録も、計画終了を目標として復元できる。
  if (record.goalEnd === undefined) record.goalEnd = record.sourceEnd || null;
  return record;
}
function restoreRecord() {
  try { activeRecord = readRecord(); storageBroken = false; }
  catch { storageBroken = true; feedback("保存済みの記録を確認できません。このブラウザの保存設定を確認してください。", true); }
}
function saveRecord(record) {
  // APIへの書き込みより先に保存し、失敗時に未追跡の記録を作らない。
  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  activeRecord = record;
}
function fmtTime(d) { return d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit", hour12: false }); }
function timeInputValue(date) {
  return String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0");
}
function chosenStart(now = new Date()) {
  const start = startChoice.at != null ? new Date(startChoice.at) :
    startChoice.offset != null ? new Date(+now - startChoice.offset * 60000) : null;
  if (!start || !Number.isFinite(+start) || start > now) throw new Error("開始時刻を確認してください。");
  return start;
}
function startDayTime(date) {
  return date.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }) + " " + fmtTime(date);
}
function recordDestination(record) {
  return record.finishDestination || record.saveTo || { id: record.calendarId, name: record.calendarName, fallback: record.fallback };
}
function fmtCountdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  if (d) return d + "日 " + h + "時間 " + m + "分";
  if (h) return h + "時間 " + m + "分 " + sec + "秒";
  return (m ? m + "分 " : "") + sec + "秒";
}
function fmtTimer(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  const pad = n => String(n).padStart(2, "0");
  if (h >= 24) return { value: Math.floor(h / 24) + "日 " + h % 24 + "h", unit: "日・時間" };
  return { value: (h ? h + ":" + pad(m) : String(m)) + ":" + pad(sec), unit: h ? "時 : 分 : 秒" : "分 : 秒" };
}
function fmtDay(d) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const that = new Date(d); that.setHours(0, 0, 0, 0);
  const diff = Math.round((that - today) / 86400000);
  if (diff === 0) return "今日";
  if (diff === 1) return "明日";
  return (d.getMonth() + 1) + "/" + d.getDate() + "(" + "日月火水木金土"[d.getDay()] + ")";
}
function eventMeta(event) {
  return fmtDay(event.start) + " " + (event.allDay ? "終日" : fmtTime(event.start) + "〜" + fmtTime(event.end)) + " · " + calLabel(event.cal);
}
function selectEvents(now) {
  const ongoing = eventsCache.filter(e => !e.allDay && !isTentative(e) && e.start <= now && now < e.end);
  // 移動(02)・ルーティン(06)に03を重ねる運用があるため計画を優先し、次に必須の確定予定を見る。
  const current = ongoing.find(e => PLAN_CALS.includes(e.cal)) || ongoing.find(e => MUST_CALS.includes(e.cal)) || ongoing[0];
  const recordSource = activeRecord && (activeRecord.source || sourceFromEvent({ description: activeRecord.description }));
  const next = eventsCache.find(e => !e.allDay && !isTentative(e) && e.start > now && !(recordSource && matchesPlan({ source: recordSource }, e)));
  if (selectionDay && selectionDay !== now.toDateString() && !activeRecord) {
    selectedPlan = null; manualMode = false; retrospectiveEnd = null; selectionDay = ""; startChoice = { offset: 0, at: null };
  }
  if (selectedPlan) {
    const updated = eventsCache.find(e => e.id === selectedPlan.id && e.calendarId === selectedPlan.calendarId) || null;
    if (!updated && !activeRecord) {
      retrospectiveEnd = null; startChoice = { offset: 0, at: null };
      feedback("選択した計画が見つからないため、現在の予定に戻しました。");
    }
    selectedPlan = updated;
  }
  return { current, next, target: manualMode ? null : selectedPlan || current || next };
}
function selectPlan(plan) {
  if (busy || activeRecord || storageBroken) return;
  selectedPlan = plan; manualMode = false; selectionDay = new Date().toDateString();
  // 過去のブロックは計画開始からの後追い記録。現在・未来は「今」から先行着手する。
  startChoice = plan.end <= new Date() ? { offset: null, at: +plan.start } : { offset: 0, at: null };
  retrospectiveEnd = plan.end <= new Date() ? plan.end.toISOString() : null;
  render();
  $("app-header").scrollIntoView({ block: "start", behavior: "auto" });
  $("focus").scrollTop = 0;
  $("record-button").focus({ preventScroll: true });
}
function sourceFromEvent(event) {
  const props = event.extendedProperties && event.extendedProperties.private;
  if (props && props.nowUnplanned === "1") return { unplanned: true };
  if (props && props.nowSourceCalendar && props.nowSourceEvent) return {
    calendarId: props.nowSourceCalendar, eventId: props.nowSourceEvent,
    start: props.nowSourceStart, end: props.nowSourceEnd
  };
  // 旧版の記録も説明内の計画時刻から対応づける。
  const text = typeof event.description === "string" ? event.description : "";
  const start = text.match(/予定開始: ([0-9TZ:.+-]+)/), end = text.match(/予定終了: ([0-9TZ:.+-]+)/);
  const cal = ALL_CALS.find(name => text.startsWith("対応する予定のカレンダー: " + name));
  return start && end && cal ? { calendarName: cal, start: start[1], end: end[1] } : null;
}
function matchesPlan(actual, plan) {
  if (actual.source) {
    if (actual.source.unplanned) return false;
    if (actual.source.eventId) return actual.source.eventId === plan.id && actual.source.calendarId === plan.calendarId;
    return actual.source.calendarName === plan.cal && Date.parse(actual.source.start) === +plan.start && Date.parse(actual.source.end) === +plan.end;
  }
  return actual.start < plan.end && plan.start < actual.end;
}
function sourceProperties(record) {
  return record.source && record.source.eventId ? { private: {
    nowSourceCalendar: record.source.calendarId, nowSourceEvent: record.source.eventId,
    nowSourceStart: record.sourceStart, nowSourceEnd: record.sourceEnd
  } } : record.source && record.source.unplanned ? { private: { nowUnplanned: "1" } } : undefined;
}
function showAuthError(message) {
  $("signin").hidden = false;
  $("login").textContent = "Googleに再接続";
  $("login-err").textContent = message;
  $("account").textContent = "再接続が必要です";
}
async function api(path, options = {}) {
  if (!accessToken) throw new Error("Googleに再接続してください。");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch("https://www.googleapis.com/calendar/v3/" + path, {
      ...options, signal: controller.signal,
      headers: { Authorization: "Bearer " + accessToken, ...(options.body ? { "Content-Type": "application/json" } : {}) }
    });
    if (!res.ok) {
      if (res.status === 401) { accessToken = null; showAuthError("接続の有効期限が切れました。再接続後に続けられます。"); }
      const err = new Error(res.status === 403 ? "カレンダーへのアクセス権限を確認してください。" : "Calendar API エラー（" + res.status + "）");
      err.status = res.status;
      throw err;
    }
    return res.status === 204 ? null : await res.json();
  } finally { clearTimeout(timeout); }
}
async function listAll(path) {
  const items = [];
  let page = "";
  do {
    const data = await api(path + (page ? "&pageToken=" + encodeURIComponent(page) : ""));
    items.push(...(data.items || []));
    page = data.nextPageToken || "";
  } while (page);
  return items;
}
function chooseDestination(primary = null) {
  destination = recordCalendars.find(c => c.name === selectedCalendar) ||
    recordCalendars.find(c => c.name === DEFAULT_RECORD_CAL) || recordCalendars[0] || primary;
}
function restoreDestination() {
  try {
    const saved = localStorage.getItem(DESTINATION_KEY);
    const normalized = saved === "24 Habits" ? "24 Life" : saved;
    selectedCalendar = DESTINATION_CALS.includes(normalized) ? normalized : DEFAULT_RECORD_CAL;
  } catch { selectedCalendar = DEFAULT_RECORD_CAL; }
}
async function calendarEvents(cal, from, to, dashboardOnly = false) {
  const path = "calendars/" + encodeURIComponent(cal.id) + "/events?singleEvents=true&orderBy=startTime&maxResults=250&timeMin=" +
    encodeURIComponent(from.toISOString()) + "&timeMax=" + encodeURIComponent(to.toISOString());
  const items = await listAll(path);
  return items.filter(ev => ev.status !== "cancelled" && ev.start && ev.end &&
    (!dashboardOnly || (typeof ev.description === "string" &&
      (ev.description.startsWith("対応する予定のカレンダー: ") || ev.description === "Now Dashboard で着手した自由なタスク")))).map(ev => {
    const allDay = !!ev.start.date;
    return { id: ev.id, calendarId: cal.id, title: ev.summary || "(無題)", cal: cal.summary, allDay, source: sourceFromEvent(ev),
      start: new Date(allDay ? ev.start.date + "T00:00:00" : ev.start.dateTime),
      end: new Date(allDay ? ev.end.date + "T00:00:00" : ev.end.dateTime) };
  }).filter(ev => Number.isFinite(+ev.start) && ev.end > ev.start);
}
async function loadEvents() {
  if (loading || !accessToken) return;
  loading = true;
  const revision = recordsRevision;
  try {
    const calendars = await listAll("users/me/calendarList?maxResults=250");
    const writable = c => c.accessRole === "owner" || c.accessRole === "writer";
    const primary = calendars.find(c => c.primary && writable(c));
    const now = new Date(), from = new Date(now);
    from.setHours(0, 0, 0, 0);
    const to = new Date(from); to.setDate(to.getDate() + 60);
    const dayEnd = new Date(from); dayEnd.setDate(dayEnd.getDate() + 1);
    const available = DESTINATION_CALS.map(name => calendars.find(c => c.summary === name && writable(c)))
      .filter(Boolean).map(c => ({ id: c.id, name: c.summary, fallback: false }));
    const readableRecords = calendars.filter(c => RECORD_CALS.includes(c.summary) && ["owner", "writer", "reader"].includes(c.accessRole));
    // フォールバック先は、このアプリで作成した記録だけを実績として読む。
    if (!available.length && primary && !readableRecords.some(c => c.id === primary.id)) readableRecords.push(primary);
    const [batches, actualBatches] = await Promise.all([
      Promise.all([
        ...ALL_CALS.map(name => {
          const cal = calendars.find(c => c.summary === name);
          return cal ? calendarEvents(cal, from, to) : [];
        }),
        // 仮置きは今日分だけ。今・次・締切には入れず、別枠とタイムラインの破線で示す。
        ...TENTATIVE_CALS.map(name => {
          const cal = calendars.find(c => c.summary === name);
          return cal ? calendarEvents(cal, from, dayEnd) : [];
        })
      ]),
      Promise.all(readableRecords.map(cal => calendarEvents(cal, from, dayEnd, !RECORD_CALS.includes(cal.summary))))
    ]);
    recordCalendars = available;
    chooseDestination(primary ? { id: primary.id, name: primary.summary, fallback: true } : null);
    // 終了・中止の直前から走っていた取得で、古い仮イベントを実績に戻さない。
    if (revision === recordsRevision) {
      eventsCache = batches.flat().sort((a, b) => a.start - b.start);
      recordsCache = actualBatches.flat().sort((a, b) => a.start - b.start);
    }
    eventsLoaded = true;
  } catch (err) {
    feedback("予定を更新できませんでした。" + errorText(err) + " 60秒後に再試行します。", true);
  } finally { loading = false; render(); }
}
function errorText(err) {
  if (err.name === "AbortError" || err instanceof TypeError) return "通信を確認して再試行してください。";
  return err.message || "もう一度お試しください。";
}
function updateList(id, events, now, deadlines = false, emptyText = null) {
  const nodes = events.map(event => {
    const li = document.createElement("li"), info = document.createElement("span");
    info.className = "ev-info";
    const title = document.createElement("span"), cal = document.createElement("span"), time = document.createElement("span");
    title.textContent = event.title;
    cal.className = "ev-cal"; cal.textContent = calLabel(event.cal) + (isTentative(event) ? " · 未確定" : "");
    info.append(title, cal);
    time.className = deadlines ? "cd" : "ev-time";
    if (deadlines) { time.dataset.start = +event.start; time.textContent = fmtCountdown(event.start - now); }
    else time.textContent = event.allDay ? "終日" : fmtTime(event.start) + "〜" + fmtTime(event.end);
    li.append(info, time);
    return li;
  });
  if (!nodes.length) {
    const li = document.createElement("li"); li.className = "empty";
    li.textContent = emptyText || (deadlines ? "直近の締切・確定予定はありません" : "今日の予定は終わりました");
    nodes.push(li);
  }
  $(id).replaceChildren(...nodes);
}
function planState(plan, actuals, now) {
  const matches = actuals.filter(actual => matchesPlan(actual, plan));
  if (matches.some(actual => actual.recording)) return "記録中";
  if (matches.length) return "実績あり";
  return plan.end <= now ? "未着手・計画終了済み" : plan.start <= now ? "今の計画・未着手" : "これから";
}
function packLane(events, range) {
  const items = events.map(event => {
    const top = (Math.max(+event.start, range.dayStart) - range.dayStart) / 3600000 * 112 - range.from * 112;
    const bottom = (Math.min(+event.end, range.dayEnd) - range.dayStart) / 3600000 * 112 - range.from * 112;
    return { event, top, height: Math.max(48, bottom - top), column: 0, columns: 1 };
  }).sort((a, b) => a.top - b.top || b.height - a.height);
  let group = [], ends = [], groupEnd = -Infinity;
  const finish = () => group.forEach(item => { item.columns = ends.length; });
  items.forEach(item => {
    if (item.top >= groupEnd) { finish(); group = []; ends = []; groupEnd = -Infinity; }
    let column = ends.findIndex(end => end <= item.top);
    if (column < 0) column = ends.length;
    ends[column] = item.top + item.height;
    item.column = column; group.push(item); groupEnd = Math.max(groupEnd, ends[column]);
  });
  finish();
  return items;
}
function jumpNow() {
  if (!timelineRange) return;
  const top = (+new Date() - timelineRange.dayStart) / 3600000 * 112 - timelineRange.from * 112;
  $("timeline-scroll").scrollTop = Math.max(0, top - $("timeline-scroll").clientHeight / 3);
}
function updateTimeline(dayEvents, plans, actuals, now, dayStart, dayEnd) {
  const allDay = [...dayEvents, ...actuals].filter(event => event.allDay);
  const timed = dayEvents.filter(event => !event.allDay);
  const actualTimed = actuals.filter(event => !event.allDay);
  const allTimed = [...timed, ...actualTimed];
  const hour = date => (+date - +dayStart) / 3600000;
  const from = allTimed.length ? Math.max(0, Math.floor(Math.min(hour(now), ...allTimed.map(e => hour(e.start))) - 1)) : Math.min(6, now.getHours());
  const to = allTimed.length ? Math.min(24, Math.ceil(Math.max(hour(now), ...allTimed.map(e => hour(e.end))) + 1)) : 24;
  timelineRange = { from, to, dayStart: +dayStart, dayEnd: +dayEnd };
  const key = JSON.stringify([timelineRange, dayEvents, actuals.map(e => ({ ...e, end: e.recording ? Math.floor(+e.end / 60000) : +e.end })),
    selectedPlan && [selectedPlan.calendarId, selectedPlan.id], !!activeRecord, busy, storageBroken, Math.floor(+now / 60000)]);
  if (key !== timelineKey) {
    timelineKey = key;
    const wasFocused = document.activeElement && document.activeElement.dataset.planKey;
    $("all-day").hidden = !allDay.length;
    $("all-day").replaceChildren(...allDay.map(event => {
      const item = document.createElement(PLAN_CALS.includes(event.cal) ? "button" : "span");
      item.className = "all-day-item";
      item.textContent = "終日 · " + event.title + " · " + calLabel(event.cal);
      if (item.tagName === "BUTTON") {
        item.type = "button"; item.disabled = busy || !!activeRecord || storageBroken;
        item.addEventListener("click", () => selectPlan(event));
      }
      return item;
    }));
    $("timeline-empty").hidden = !!dayEvents.length || !!actuals.length;
    $("timeline-empty").textContent = eventsLoaded ? "今日の予定・実績はありません" : "予定と実績を読み込んでいます";
    const content = document.createElement("div");
    const past = document.createElement("div"); past.className = "timeline-past"; past.id = "timeline-past";
    content.append(past);
    for (let h = from; h <= to; h++) {
      const line = document.createElement("div"), label = document.createElement("span");
      line.className = "hour-line"; line.style.top = (h - from) * 112 + "px";
      label.className = "hour-label"; label.textContent = String(h).padStart(2, "0") + ":00";
      line.append(label); content.append(line);
    }
    const lanes = document.createElement("div"); lanes.className = "timeline-lanes";
    const laneEvents = [timed.filter(event => !PLAN_CALS.includes(event.cal)), plans.filter(event => !event.allDay), actualTimed];
    let largestColumns = 1;
    laneEvents.forEach((events, laneIndex) => {
      const lane = document.createElement("div"); lane.className = "timeline-lane";
      lane.setAttribute("aria-label", ["確定・移動", "計画", "実績"][laneIndex]);
      packLane(events, timelineRange).forEach(item => {
        largestColumns = Math.max(largestColumns, item.columns);
        const event = item.event, isPlan = laneIndex === 1;
        const block = document.createElement(isPlan ? "button" : "div");
        const state = isPlan ? planState(event, actuals, now) : event.recording ? "記録中" : laneIndex === 0 ? calLabel(event.cal) + (isTentative(event) ? " · 未確定" : "") : calLabel(event.cal);
        block.dataset.cal = calCode(event.cal);
        block.className = "timeline-block " + ["fixed", "plan", "actual"][laneIndex] + (isTentative(event) ? " tentative" : "") + (item.height < 80 ? " compact" : "") +
          (event.end <= now && !event.recording ? " past" : event.start <= now && now < event.end || event.recording ? " current" : "") +
          (state === "未着手・計画終了済み" ? " missed" : "");
        block.style.top = item.top + "px"; block.style.height = item.height + "px";
        block.style.left = item.column / item.columns * 100 + "%";
        block.style.width = "calc(" + 100 / item.columns + "% - 2px)";
        const time = document.createElement("span"), title = document.createElement("span"), status = document.createElement("span");
        time.className = "block-time"; time.textContent = fmtTime(event.start) + "〜" + fmtTime(event.end);
        title.className = "block-title"; title.textContent = event.title;
        status.className = "block-status"; status.textContent = state;
        const matched = laneIndex === 2 ? plans.filter(plan => matchesPlan(event, plan)) : [];
        const description = event.title + " · " + time.textContent + " · " + state +
          (laneIndex === 2 ? " · " + calLabel(event.cal) + (matched.length ? " · 対応計画: " + matched.map(plan => plan.title).join("、") : " · 対応する今日の計画なし") : "");
        block.title = description; block.setAttribute("aria-label", description);
        if (isPlan) {
          block.type = "button"; block.dataset.planKey = event.calendarId + "/" + event.id;
          block.setAttribute("aria-pressed", String(!!selectedPlan && event.id === selectedPlan.id && event.calendarId === selectedPlan.calendarId));
          block.disabled = busy || !!activeRecord || storageBroken;
          block.addEventListener("click", () => selectPlan(event));
        }
        block.append(title, time, status); lane.append(block);
      });
      lanes.append(lane);
    });
    content.append(lanes);
    const nowLine = document.createElement("div"), nowLabel = document.createElement("span");
    nowLine.id = "now-line"; nowLabel.id = "now-label"; nowLine.append(nowLabel); content.append(nowLine);
    // 重複時は列幅を確保。横スクロールでも見出しは同じ幅で追従する。
    const minWidth = 0; void largestColumns;
    $("timeline").style.minWidth = minWidth + "px";
    $("timeline-head").style.minWidth = minWidth + "px";
    $("timeline").style.height = (to - from) * 112 + 48 + "px";
    $("timeline").replaceChildren(content);
    if (wasFocused) Array.from($("timeline").querySelectorAll("button")).find(button => button.dataset.planKey === wasFocused)?.focus({ preventScroll: true });
    if (timelineDay !== now.toDateString()) { timelineDay = now.toDateString(); jumpNow(); }
  }
  const position = Math.max(0, Math.min((to - from) * 112, (hour(now) - from) * 112));
  $("now-line").style.top = position + "px";
  $("now-label").textContent = fmtTime(now);
  $("timeline-past").style.height = position + "px";
}
function updateToday(plans, actuals, now) {
  const nodes = plans.map(plan => {
    const li = document.createElement("li"), time = document.createElement("span"), title = document.createElement("button");
    time.className = "plan-time";
    time.textContent = "計画 " + (plan.allDay ? "終日" : fmtTime(plan.start) + "〜" + fmtTime(plan.end));
    title.type = "button"; title.className = "plan-pick"; title.textContent = plan.title;
    title.disabled = busy || !!activeRecord || storageBroken;
    title.addEventListener("click", () => selectPlan(plan));
    li.append(time, title);
    const overlaps = actuals.filter(actual => matchesPlan(actual, plan));
    li.dataset.missed = String(!plan.allDay && !overlaps.length && plan.end <= now);
    if (!overlaps.length) {
      const empty = document.createElement("span"); empty.className = "unrecorded"; empty.textContent = planState(plan, actuals, now);
      li.append(empty);
    }
    overlaps.forEach(actual => {
      const line = document.createElement("span"); line.className = "actual";
      line.textContent = "実績 " + fmtTime(actual.start) + "〜" + fmtTime(actual.end) +
        (actual.recording ? "（記録中）" : "") + " · " + actual.title + " · " + calLabel(actual.cal) + (actual.source ? " · 計画に紐づく記録" : " · 時間重複（推定）");
      li.append(line);
    });
    return li;
  });
  if (!nodes.length) {
    const li = document.createElement("li"); li.className = "empty";
    li.textContent = eventsLoaded ? "今日の計画ブロックはありません" : "計画と実績を読み込んでいます";
    nodes.push(li);
  }
  actuals.filter(actual => !plans.some(plan => matchesPlan(actual, plan))).forEach(actual => {
    const li = document.createElement("li"), title = document.createElement("span"), line = document.createElement("span");
    title.className = "plan-title"; title.textContent = actual.title;
    line.className = "actual"; line.textContent = "実績 " + fmtTime(actual.start) + "〜" + fmtTime(actual.end) + " · " + calLabel(actual.cal) +
      (actual.recording ? " · 記録中" : "") + (actual.source && !actual.source.unplanned ? " · 元の予定は今日の計画外" : " · 対応する計画なし");
    li.append(title, line); nodes.push(li);
  });
  $("today").replaceChildren(...nodes);
}
let detailsKey = "", destinationsKey = "";
function renderDestinations(record) {
  const selected = record ? recordDestination(record) : destination;
  const calendars = [...recordCalendars];
  // 復元した記録の元カレンダーや、プライマリへのフォールバックも選択状態を表示する。
  if (record && !calendars.some(cal => cal.id === record.calendarId)) {
    calendars.push({ id: record.calendarId, name: record.calendarName, fallback: record.fallback });
  }
  if (selected && !calendars.some(cal => cal.id === selected.id)) calendars.push(selected);
  const key = JSON.stringify([calendars, selected, record && record.eventId, record && record.stopAt, busy, storageBroken]);
  if (key === destinationsKey) return;
  destinationsKey = key;
  $("destination-field").hidden = !calendars.length;
  $("destination-legend").textContent = record ? "終了時の保存先" : "記録先";
  const nodes = calendars.map(cal => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "chip"; button.textContent = calLabel(cal.name); button.title = cal.name;
    button.setAttribute("aria-pressed", String(!!selected && cal.id === selected.id));
    button.disabled = busy || storageBroken || !!(record && record.stopAt);
    button.addEventListener("click", async () => {
      if (busy) return;
      const expectedId = record ? record.eventId : null;
      busy = true; render();
      try {
        await withRecordLock(() => {
          restoreRecord();
          if (storageBroken) return;
          if ((activeRecord ? activeRecord.eventId : null) !== expectedId) throw new Error("別のタブで記録が変わりました。現在の表示を確認してください。");
          if (activeRecord) {
            if (activeRecord.stopAt) throw new Error("終了の保存先は既に確定しています。終了を再試行してください。");
            saveRecord({ ...activeRecord, saveTo: cal });
          } else {
            localStorage.setItem(DESTINATION_KEY, cal.name);
            selectedCalendar = cal.name; chooseDestination();
          }
        });
      } catch (err) { feedback("記録先を保存できませんでした。" + errorText(err), true); }
      finally { busy = false; render(); }
    });
    return button;
  });
  $("destination-chips").replaceChildren(...nodes);
  // 選択中の保存先を必ず見せる。本体や集中ビューのスクロール位置は動かさない。
  const chips = $("destination-chips"), chosen = nodes.find((node, index) => selected && calendars[index].id === selected.id);
  if (chosen) {
    if (chosen.offsetLeft < chips.scrollLeft) chips.scrollLeft = chosen.offsetLeft;
    else if (chosen.offsetLeft + chosen.offsetWidth > chips.scrollLeft + chips.clientWidth) {
      chips.scrollLeft = chosen.offsetLeft + chosen.offsetWidth - chips.clientWidth;
    }
  }
}
function renderStartEditor(record, now) {
  if (editingStart && (!record || record.eventId !== startEditorId)) {
    editingStart = false; startEditorId = null; startChoice = { offset: 0, at: null };
  }
  const pending = record && record.pendingStart;
  const canEdit = !!(record && record.state === "recording" && !record.stopAt);
  const open = canEdit && (editingStart || !!pending);
  if (record) choosingStart = false;
  $("choose-start").hidden = !!record;
  $("choose-start").disabled = busy || storageBroken;
  $("choose-start").setAttribute("aria-expanded", String(!record && choosingStart));
  $("edit-start").hidden = !canEdit || !!pending;
  $("edit-start").disabled = busy || storageBroken || !accessToken;
  $("edit-start").setAttribute("aria-expanded", String(open));
  $("start-field").hidden = record ? !open : !choosingStart;
  $("start-legend").textContent = record ? "開始時刻を修正" : "開始時刻";
  $("start-edit-actions").hidden = !record;
  const disabled = busy || storageBroken || !!pending;
  $("start-chips").querySelectorAll("button").forEach(button => {
    button.disabled = disabled;
    button.setAttribute("aria-pressed", String(!pending && Number(button.dataset.offset) === startChoice.offset));
  });
  $("start-time").disabled = disabled;
  $("save-start").disabled = busy || storageBroken || !accessToken;
  $("save-start").textContent = pending ? "修正を再試行" : "変更を保存";
  $("cancel-start").hidden = !!pending;
  $("cancel-start").disabled = busy;
  try {
    const start = pending ? new Date(pending.start) : chosenStart(now);
    // 毎秒の描画で編集中のネイティブ時刻入力を上書きしない。
    if (document.activeElement !== $("start-time")) $("start-time").value = timeInputValue(start);
    $("start-preview").textContent = (pending ? "修正待ち · " : "開始 · ") + startDayTime(start);
    $("choose-start").textContent = "開始 · " + (startChoice.offset === 0 ? "今" : startDayTime(start));
  } catch {
    $("start-preview").textContent = "開始時刻を入力してください";
    $("choose-start").textContent = "開始 · 時刻を指定";
    $("save-start").disabled = true;
  }
}
function render() {
  const now = new Date(), { current, next, target } = selectEvents(now);
  const record = activeRecord;
  const focusEvent = !manualMode && (selectedPlan || current);
  renderStartEditor(record, now);
  const start = record ? new Date(record.start) : focusEvent && focusEvent.start;
  const end = record && record.goalEnd ? new Date(record.goalEnd) : !record && focusEvent ? focusEvent.end : null;
  const recordNow = record && (record.stopAt || record.retroEnd) ? new Date(record.stopAt || record.retroEnd) : now;
  const overtime = !!(record && end && recordNow >= end);
  $("focus").classList.toggle("overtime", overtime);
  $("focus").dataset.state = record ? overtime ? "overtime" : "recording" : "idle";
  const past = !!focusEvent && focusEvent.end <= now;
  const upcoming = !!focusEvent && focusEvent.start > now;
  $("focus-label").textContent = record ? (record.stopAt ? "終了の保存待ち" : record.state === "pending" ? "着手の保存を確認してください" : record.retroEnd ? "後追い記録 · 終了で保存" : "記録中 · 今やること") : manualMode ? "手入力タスク" : selectedPlan ? "選択した計画" : current ? "今やること" : "ひと息、次に向けて";
  $("focus-title").textContent = record ? record.title : focusEvent ? focusEvent.title : !eventsLoaded ? "予定を読み込んでいます" : manualMode ? "今から取り組むことは？" : next ? "次の予定まで" : "今は、予定のない時間";
  $("focus-meta").textContent = record ? (record.sourceMeta || "手入力タスク") : focusEvent ? eventMeta(focusEvent) : !manualMode && next ? eventMeta(next) : "";
  const timerMs = record ? recordNow - new Date(record.start) : focusEvent ? (past ? now - focusEvent.end : upcoming ? focusEvent.start - now : focusEvent.end - now) : !manualMode && next ? next.start - now : null;
  const timer = timerMs == null ? { value: "—", unit: "" } : fmtTimer(timerMs);
  $("timer-value").textContent = timer.value;
  $("timer-unit").textContent = timer.unit;
  $("timer-label").textContent = record ? record.retroEnd ? "記録する時間" : "着手からの経過" : focusEvent ? (past ? "計画終了から" : upcoming ? "開始予定まで" : "終了まで あと") : !manualMode && next ? "あと" : "自分のペースで";
  $("timer-note").textContent = record ? fmtTime(new Date(record.start)) + " 着手" : "";
  const sourceLate = !!record && record.sourceEnd && recordNow > new Date(record.sourceEnd);
  $("selection-note").hidden = !past && !upcoming && !sourceLate;
  $("selection-note").textContent = sourceLate ? "計画終了から " + fmtCountdown(recordNow - new Date(record.sourceEnd)) : past ? retrospectiveEnd ? "後追い記録" : "計画終了済み · 今からの実績" : upcoming ? "先行着手 · 今から" : "";
  $("selection-actions").hidden = !!record || (!selectedPlan && !manualMode);
  $("clear-selection").disabled = busy;
  $("choose-manual").hidden = !!record || manualMode || !target;
  $("choose-manual").disabled = busy || storageBroken;
  $("retro-field").hidden = !!record || !selectedPlan || !retrospectiveEnd;
  $("retro-end").disabled = busy;
  if (retrospectiveEnd && Number.isFinite(Date.parse(retrospectiveEnd)) && document.activeElement !== $("retro-end")) {
    const date = new Date(retrospectiveEnd);
    $("retro-end").value = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0") + "T" + timeInputValue(date);
  }
  if (record && record.retroEnd) {
    $("selection-note").hidden = false;
    $("selection-note").textContent = "後追い記録 · " + startDayTime(new Date(record.start)) + "〜" + startDayTime(new Date(record.retroEnd));
  }
  $("goal").hidden = !record;
  $("goal-time").textContent = end ? "目標終了 " + fmtTime(end) : "目標なし";
  $("goal-remaining").textContent = record && end ? (overtime ? fmtCountdown(recordNow - end) + "超過" : "目標まで あと" + fmtCountdown(end - recordNow)) : "";
  $("extend-goal").hidden = !record || !end || !!record.retroEnd;
  $("extend-goal").disabled = busy || !!(record && (record.stopAt || record.pendingStart)) || storageBroken;
  $("timer-value").parentElement.setAttribute("aria-label", $("timer-label").textContent + " " + (timerMs == null ? "予定なし" : fmtCountdown(timerMs)));
  const progress = start && end ? (end > start ? Math.max(0, Math.min(1, (recordNow - start) / (end - start))) : 1) : 0;
  $("ring").style.strokeDashoffset = String(2 * Math.PI * 150 * (1 - progress));
  $("manual-field").hidden = !!record || !!target || !eventsLoaded;
  $("task-name").disabled = busy;
  $("duration-chips").querySelectorAll("button").forEach(button => {
    button.disabled = busy;
    button.setAttribute("aria-pressed", String(Number(button.dataset.minutes) === manualMinutes));
  });
  $("record-button").textContent = busy ? "保存しています…" : record ? (record.state === "pending" ? "着手を再試行" : record.stopAt ? "終了を再試行" : "終了") : "着手";
  $("record-button").classList.toggle("is-recording", !!record);
  $("record-button").disabled = busy || storageBroken || !accessToken || !!(record && (record.pendingStart || editingStart)) || (!record && (!eventsLoaded || !destination || (!target && !$("task-name").value.trim())));
  if (discardConfirmation && (busy || !record || record.eventId !== discardConfirmation.eventId || Date.now() >= discardConfirmation.until)) {
    resetDiscardConfirmation();
  }
  $("discard-actions").hidden = !record || record.state !== "recording";
  $("discard-record").disabled = busy || storageBroken || !accessToken;
  $("discard-record").textContent = discardConfirmation ? "破棄する" : "中止";
  $("discard-record").dataset.confirm = String(!!discardConfirmation);
  $("discard-help").hidden = !discardConfirmation;
  const dest = record ? recordDestination(record) : destination;
  $("destination").textContent = dest ? (record && dest.id !== record.calendarId ? "終了時の移動先 · " + calLabel(dest.name) : dest.fallback ? "プライマリに記録 · " + calLabel(dest.name) : dest.name === DEFAULT_RECORD_CAL ? "20 Log Inboxへ記録し、翌朝21〜29へ仕分けされます" : "") : eventsLoaded ? "書き込み可能な記録先がありません" : "";
  renderDestinations(record);
  $("next-title").textContent = next ? next.title : eventsLoaded ? "この先の予定はありません" : "確認中…";
  $("next-meta").textContent = next ? eventMeta(next) + " · あと " + fmtCountdown(next.start - now) +
    (record && end && end > next.start ? " · 今の目標終了と重なります" : "") : "";
  // 毎秒の更新で入力欄やdetailsを作り直さない。補助リストは内容が変わる時だけ更新。
  const startOfDay = new Date(now); startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(startOfDay); endOfDay.setDate(endOfDay.getDate() + 1);
  const deadlines = eventsCache.filter(e => DEADLINE_CALS.includes(e.cal) && !isTentative(e) && e.end > now).slice(0, 10);
  const dayEvents = eventsCache.filter(e => e.start < endOfDay && e.end > startOfDay);
  const today = dayEvents.filter(e => PLAN_CALS.includes(e.cal));
  const actuals = recordsCache.filter(e => e.start < endOfDay && e.end > startOfDay &&
    !(record && e.id === record.eventId && [record.calendarId, recordDestination(record).id].includes(e.calendarId)));
  // 作成直後の仮の1分イベントの代わりに、記録中の実際の経過を対応づける。
  if (record && record.state === "recording" && recordNow > startOfDay && new Date(record.start) < endOfDay) {
    actuals.push({ title: record.title, cal: recordDestination(record).name, start: new Date(record.start), end: recordNow, recording: true,
      source: record.source || sourceFromEvent({ description: record.description }) });
  }
  actuals.sort((a, b) => a.start - b.start);
  const tentative = dayEvents.filter(isTentative);
  $("summary-fixed").textContent = eventsLoaded ? String(dayEvents.filter(e => FIXED_CALS.includes(e.cal) && !isTentative(e)).length) : "–";
  $("summary-plan").textContent = eventsLoaded ? String(today.length) : "–";
  $("summary-actual").textContent = eventsLoaded ? String(actuals.length) : "–";
  $("summary-tentative").textContent = eventsLoaded ? String(tentative.length) : "–";
  const missed = today.filter(plan => !plan.allDay && planState(plan, actuals, now) === "未着手・計画終了済み");
  $("plan-status").hidden = !missed.length;
  $("plan-status").textContent = "計画終了・未着手 " + missed.length + "件";
  const key = JSON.stringify([eventsLoaded, deadlines, today, tentative, busy, !!record, storageBroken, Math.floor(+now / 60000), actuals.map(e => ({ ...e, end: e.recording ? Math.floor(+e.end / 60000) : +e.end }))]);
  if (key !== detailsKey) {
    detailsKey = key;
    updateList("deadlines", deadlines, now, true); updateList("tentative", tentative, now, false, "今日の仮置き・未確定はありません"); updateToday(today, actuals, now);
  }
  updateTimeline(dayEvents, today, actuals, now, startOfDay, endOfDay);
  document.querySelectorAll(".cd").forEach(el => { el.textContent = fmtCountdown(Number(el.dataset.start) - now); });
  pipSnapshot = {
    title: record ? record.title : target ? target.title : $("task-name").value.trim() || $("focus-title").textContent,
    status: $("focus-label").textContent, label: $("timer-label").textContent,
    timer: timer.value, unit: timer.unit, overtime,
    goal: !record && target ? "目標終了 " + fmtTime(target.end) : $("goal-time").textContent,
    remaining: $("goal-remaining").textContent
  };
  updatePiP();
}
function eventPath(record) { return "calendars/" + encodeURIComponent(record.calendarId) + "/events"; }
function sourceDescription(target) {
  if (!target) return "Now Dashboard で着手した自由なタスク";
  return "対応する予定のカレンダー: " + target.cal + "\\n予定開始: " + target.start.toISOString() + "\\n予定終了: " + target.end.toISOString() + "\\n表示: " + eventMeta(target) + String.fromCharCode(10) + "予定ID: " + target.id + String.fromCharCode(10) + "予定カレンダーID: " + target.calendarId;
}
async function createRecord(record) {
  // クライアント生成IDで再試行を同じイベントに集約する（Googleのbase32hex形式）。
  const body = { id: record.eventId, summary: record.title, description: record.description, extendedProperties: sourceProperties(record),
    start: { dateTime: record.start }, end: { dateTime: new Date(Date.parse(record.start) + 60000).toISOString() } };
  try { await api(eventPath(record), { method: "POST", body: JSON.stringify(body) }); }
  catch (err) {
    if (err.status !== 409) throw err;
    // 通信切断で応答だけを失った場合、既に作成されたイベントを確認する。
    const existing = await api(eventPath(record) + "/" + encodeURIComponent(record.eventId));
    if (existing.status === "cancelled") throw new Error("記録用イベントが削除されています。");
  }
  saveRecord({ ...record, state: "recording" });
  // 作成の再試行経由でも、次の着手は「今」を初期値に戻す。
  $("task-name").value = "";
  manualMinutes = null;
  selectedPlan = null; manualMode = false; retrospectiveEnd = null;
  startChoice = { offset: 0, at: null };
}
async function applyStartUpdate(record) {
  const update = record.pendingStart;
  if (!update) return;
  // 仮イベントの終了より後へ開始を直す場合も、必ず正の長さでPATCHする。
  const end = record.retroEnd || new Date(Math.max(Date.now(), Date.parse(update.start) + 60000)).toISOString();
  await api(eventPath(record) + "/" + encodeURIComponent(record.eventId), {
    method: "PATCH", body: JSON.stringify({ start: { dateTime: update.start }, end: { dateTime: end } })
  });
  saveRecord({ ...record, start: update.start, goalEnd: update.goalEnd, pendingStart: null });
  recordsRevision++;
}
async function findRecordEvent(record) {
  try {
    const event = await api(eventPath(record) + "/" + encodeURIComponent(record.eventId));
    return event.status === "cancelled" ? null : event;
  } catch (err) {
    if (err.status === 404 || err.status === 410) return null;
    throw err;
  }
}
async function finishRecord(record) {
  const dest = record.finishDestination;
  const finalRecord = { ...record, calendarId: dest.id, calendarName: dest.name, fallback: dest.fallback };
  const body = JSON.stringify({ start: { dateTime: record.start }, end: { dateTime: record.stopAt }, extendedProperties: sourceProperties(record) });
  if (dest.id !== record.calendarId) {
    // moveの応答だけ失われた場合は、移動先を確認して再開する。複製は作らない。
    const moved = await findRecordEvent(finalRecord);
    if (moved) {
      await api(eventPath(finalRecord) + "/" + encodeURIComponent(record.eventId), { method: "PATCH", body });
    } else {
      await api(eventPath(record) + "/" + encodeURIComponent(record.eventId), { method: "PATCH", body });
      await api(eventPath(record) + "/" + encodeURIComponent(record.eventId) + "/move?destination=" + encodeURIComponent(dest.id), { method: "POST" });
    }
  } else {
    await api(eventPath(record) + "/" + encodeURIComponent(record.eventId), { method: "PATCH", body });
  }
  return finalRecord;
}
async function discardRecord(expectedId) {
  restoreRecord();
  if (storageBroken) return;
  const record = activeRecord;
  if (!record || record.eventId !== expectedId) throw new Error("別のタブで記録が変わりました。現在の表示を確認してください。");
  if (record.state !== "recording") throw new Error("着手の保存を先に確認してください。");
  let locatedRecord = record;
  // 選択中の保存先や開始時刻の修正待ちは無視し、作成済みイベントを削除する。
  // 終了時のmoveの応答だけを失った場合は、既に移動済みの所在を確認する。
  if (record.stopAt && record.finishDestination && record.finishDestination.id !== record.calendarId) {
    const movedRecord = { ...record, calendarId: record.finishDestination.id };
    if (await findRecordEvent(movedRecord)) locatedRecord = movedRecord;
  }
  await api(eventPath(locatedRecord) + "/" + encodeURIComponent(locatedRecord.eventId), { method: "DELETE" });
  localStorage.removeItem(STORAGE_KEY);
  activeRecord = null;
  recordsRevision++;
  const keepEvent = e => e.id !== record.eventId || ![record.calendarId, locatedRecord.calendarId].includes(e.calendarId);
  recordsCache = recordsCache.filter(keepEvent);
  // プライマリへのフォールバック先が計画系カレンダーだった場合も表示から除く。
  eventsCache = eventsCache.filter(keepEvent);
  editingStart = false; startEditorId = null; startChoice = { offset: 0, at: null };
  feedback("記録を中止しました。");
}
async function changeRecord(expectedId) {
  // 他タブの保存も再読込して、古い画面から別の記録を開始しない。
  restoreRecord();
  if (storageBroken) return;
  if ((activeRecord ? activeRecord.eventId : null) !== expectedId) {
    throw new Error("別のタブで記録が変わりました。現在の表示を確認してください。");
  }
  if (activeRecord) {
    if (activeRecord.state === "pending") { await createRecord(activeRecord); return; }
    if (activeRecord.pendingStart) throw new Error("開始時刻の修正を先に再試行してください。");
    let record = activeRecord;
    // 終了時刻を先に固定。PATCHの応答が失われても再試行で記録時間を延ばさない。
    const stopAt = record.stopAt || record.retroEnd || new Date(Math.max(Date.now(), Date.parse(record.start) + 1)).toISOString();
    if (Date.parse(stopAt) <= Date.parse(record.start)) throw new Error("終了日時は開始より後にしてください。開始時刻を修正できます。");
    saveRecord({ ...record, stopAt, finishDestination: recordDestination(record) });
    record = await finishRecord(activeRecord);
    localStorage.removeItem(STORAGE_KEY);
    activeRecord = null;
    recordsRevision++;
    recordsCache = recordsCache.filter(e => e.id !== record.eventId);
    recordsCache.push({ id: record.eventId, calendarId: record.calendarId, title: record.title,
      cal: record.calendarName, start: new Date(record.start), end: new Date(stopAt), source: record.source || sourceFromEvent({ description: record.description }) });
    const actualMinutes = Math.round((Date.parse(stopAt) - Date.parse(record.start)) / 60000);
    let result = "実績 " + actualMinutes + "分";
    if (record.sourceStart && record.sourceEnd) {
      const planMinutes = Math.round((Date.parse(record.sourceEnd) - Date.parse(record.sourceStart)) / 60000);
      const diff = actualMinutes - planMinutes;
      result += "（計画 " + planMinutes + "分） · " + (diff > 0 ? diff + "分超過" : diff < 0 ? -diff + "分短縮" : "計画どおり");
    }
    feedback(result + "。記録しました。", false, true);
    return;
  }
  const now = new Date(), { target } = selectEvents(now), start = chosenStart(now);
  const title = target ? target.title : $("task-name").value.trim();
  if (!title) { $("task-name").focus(); return; }
  if (!eventsLoaded || !destination) throw new Error("記録先を確認できません。予定の更新をお待ちください。");
  const retroEnd = selectedPlan && retrospectiveEnd ? new Date(retrospectiveEnd) : null;
  if (retroEnd && (!Number.isFinite(+retroEnd) || retroEnd > now || retroEnd <= start)) throw new Error("後追い記録の終了日時は、開始より後・現在以前にしてください。");
  const record = { state: "pending", eventId: crypto.randomUUID().replaceAll("-", ""),
    calendarId: destination.id, calendarName: destination.name, fallback: destination.fallback,
    title, start: start.toISOString(), description: sourceDescription(target),
    source: target ? { calendarId: target.calendarId, eventId: target.id, start: target.start.toISOString(), end: target.end.toISOString() } : { unplanned: true },
    retroEnd: retroEnd ? retroEnd.toISOString() : null,
    sourceStart: target ? target.start.toISOString() : null, sourceEnd: target ? target.end.toISOString() : null,
    sourceMeta: target ? eventMeta(target) : null,
    goalEnd: target ? target.end.toISOString() : manualMinutes ? new Date(+start + manualMinutes * 60000).toISOString() : null };
  saveRecord(record);
  await createRecord(record);
}
async function withRecordLock(action) {
  if (navigator.locks) {
    await navigator.locks.request(STORAGE_KEY, { ifAvailable: true }, async lock => {
      if (!lock) throw new Error("別のタブで保存中です。少し待ってから再試行してください。");
      await action();
    });
  } else await action();
}
$("jump-now").addEventListener("click", jumpNow);
$("choose-start").addEventListener("click", () => {
  if (busy || activeRecord || storageBroken) return;
  choosingStart = !choosingStart; render();
});
$("clear-selection").addEventListener("click", () => {
  if (busy || activeRecord) return;
  selectedPlan = null; manualMode = false; retrospectiveEnd = null; startChoice = { offset: 0, at: null }; render();
});
$("choose-manual").addEventListener("click", () => {
  if (busy || activeRecord) return;
  selectedPlan = null; manualMode = true; retrospectiveEnd = null; selectionDay = new Date().toDateString();
  startChoice = { offset: 0, at: null }; render(); $("task-name").focus();
});
$("retro-end").addEventListener("input", () => {
  if (busy || activeRecord) return;
  const value = $("retro-end").value;
  retrospectiveEnd = value && Number.isFinite(+new Date(value)) ? new Date(value).toISOString() : "invalid";
  // 空欄や不正値は送信時に検証。入力中の表示は書き換えない。
});
$("record-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (busy || $("record-button").disabled) return;
  const expectedId = activeRecord ? activeRecord.eventId : null;
  busy = true; render();
  feedback("");
  try {
    await withRecordLock(() => changeRecord(expectedId));
  } catch (err) { feedback("保存できませんでした。" + errorText(err), true); }
  finally { busy = false; render(); }
});
$("discard-record").addEventListener("click", async () => {
  if (busy || !activeRecord || activeRecord.state !== "recording" || $("discard-record").disabled) return;
  const expectedId = activeRecord.eventId;
  if (!discardConfirmation || discardConfirmation.eventId !== expectedId || Date.now() >= discardConfirmation.until) {
    resetDiscardConfirmation();
    discardConfirmation = { eventId: expectedId, until: Date.now() + 4000 };
    discardTimer = setTimeout(() => { resetDiscardConfirmation(); render(); }, 4000);
    render();
    return;
  }
  resetDiscardConfirmation();
  busy = true; feedback(""); render();
  try {
    await withRecordLock(() => discardRecord(expectedId));
  } catch (err) { feedback("中止できませんでした。" + errorText(err), true); }
  finally { busy = false; render(); }
});
$("duration-chips").querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    if (busy || activeRecord) return;
    const minutes = Number(button.dataset.minutes);
    manualMinutes = manualMinutes === minutes ? null : minutes;
    feedback(""); render();
  });
});
$("start-chips").querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    if (busy || (activeRecord && (!editingStart || activeRecord.pendingStart))) return;
    startChoice = { offset: Number(button.dataset.offset), at: null };
    if (!activeRecord && retrospectiveEnd && chosenStart() >= new Date(retrospectiveEnd)) retrospectiveEnd = null;
    render();
  });
});
$("start-time").addEventListener("input", () => {
  if (busy || (activeRecord && (!editingStart || activeRecord.pendingStart))) return;
  const value = $("start-time").value;
  startChoice = { offset: null, at: null };
  if (value) {
    const now = new Date(), start = new Date(now);
    const [hours, minutes] = value.split(":").map(Number);
    start.setHours(hours, minutes, 0, 0);
    // 時刻だけの入力は直近の過去に解決する。日付をプレビューして日跨ぎを明示。
    if (start > now) start.setDate(start.getDate() - 1);
    startChoice.at = +start;
  }
  render();
});
$("edit-start").addEventListener("click", () => {
  if (busy || !activeRecord || activeRecord.state !== "recording" || activeRecord.stopAt) return;
  editingStart = !editingStart;
  startEditorId = editingStart ? activeRecord.eventId : null;
  startChoice = editingStart ? { offset: null, at: Date.parse(activeRecord.start) } : { offset: 0, at: null };
  render();
});
$("cancel-start").addEventListener("click", () => {
  if (busy || (activeRecord && activeRecord.pendingStart)) return;
  editingStart = false; startEditorId = null; startChoice = { offset: 0, at: null }; render();
});
$("save-start").addEventListener("click", async () => {
  if (busy || !activeRecord || $("save-start").disabled) return;
  const expectedId = activeRecord.eventId;
  busy = true; feedback(""); render();
  try {
    await withRecordLock(async () => {
      restoreRecord();
      if (storageBroken) return;
      const record = activeRecord;
      if (!record || record.eventId !== expectedId) throw new Error("別のタブで記録が変わりました。現在の表示を確認してください。");
      if (record.state !== "recording" || record.stopAt) throw new Error("現在の記録の開始時刻は変更できません。");
      if (!record.pendingStart) {
        const start = chosenStart();
        if (record.retroEnd && start >= new Date(record.retroEnd)) throw new Error("開始時刻は後追い記録の終了日時より前にしてください。");
        const goalEnd = record.goalEnd ? new Date(Date.parse(record.goalEnd) + (+start - Date.parse(record.start))).toISOString() : null;
        // API応答やローカル保存に失敗しても、同じ値で修正を再試行する。
        saveRecord({ ...record, pendingStart: { start: start.toISOString(), goalEnd } });
      }
      await applyStartUpdate(activeRecord);
      editingStart = false; startEditorId = null; startChoice = { offset: 0, at: null };
      feedback("開始時刻を修正しました。");
    });
  } catch (err) { feedback("開始時刻を保存できませんでした。" + errorText(err), true); }
  finally { busy = false; render(); }
});
$("extend-goal").addEventListener("click", async () => {
  if (busy || !activeRecord || !activeRecord.goalEnd || activeRecord.stopAt) return;
  const expectedId = activeRecord.eventId;
  busy = true; feedback(""); render();
  try {
    await withRecordLock(() => {
      restoreRecord();
      if (storageBroken) return;
      if (!activeRecord || activeRecord.eventId !== expectedId) throw new Error("別のタブで記録が変わりました。現在の表示を確認してください。");
      if (activeRecord.stopAt || activeRecord.pendingStart || !activeRecord.goalEnd) throw new Error("現在の記録の目標は変更できません。");
      saveRecord({ ...activeRecord, goalEnd: new Date(Date.parse(activeRecord.goalEnd) + 10 * 60000).toISOString() });
    });
  } catch (err) { feedback("目標を保存できませんでした。" + errorText(err), true); }
  finally { busy = false; render(); }
});
$("task-name").addEventListener("input", render);
window.addEventListener("storage", event => {
  if (event.key === THEME_KEY || event.key === null) restoreTheme();
  if (event.key === STORAGE_KEY || event.key === null) { restoreRecord(); render(); }
  if (event.key === DESTINATION_KEY || event.key === null) {
    restoreDestination(); chooseDestination(destination && destination.fallback ? destination : null); render();
  }
});
function tick() {
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString("ja-JP", { hour12: false });
  $("date").textContent = now.toLocaleDateString("ja-JP", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  render();
}
let authAttempts = 0;
function initAuth() {
  if (!window.google || !google.accounts || !google.accounts.oauth2) {
    if (++authAttempts < 50) setTimeout(initAuth, 300);
    else $("login-err").textContent = "Googleの認証を読み込めませんでした。通信を確認して再読み込みしてください。";
    return;
  }
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID, scope: SCOPE,
    error_callback: () => { $("login-err").textContent = "接続を完了できませんでした。もう一度お試しください。"; },
    callback: async resp => {
      if (resp.error || !resp.access_token) { showAuthError("サインインに失敗しました。もう一度お試しください。"); return; }
      accessToken = resp.access_token;
      $("account").textContent = "連携中";
      $("login-err").textContent = "";
      $("signin").hidden = true; $("app").hidden = false;
      render();
      // 再認証でもタイマーを重複作成しない。
      if (!refreshTimer) refreshTimer = setInterval(loadEvents, 60000);
      if (!tokenTimer) tokenTimer = setInterval(() => {
        if (tokenClient && accessToken) tokenClient.requestAccessToken({ prompt: "" });
      }, 50 * 60000);
      await loadEvents();
    }
  });
  $("login").disabled = false;
}
$("login").addEventListener("click", () => {
  if (tokenClient) { $("login-err").textContent = ""; tokenClient.requestAccessToken(); }
});
window.addEventListener("load", initAuth);
// タブの復帰時にも、その時点の時刻と予定を反映する。
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) { restoreRecord(); restoreDestination(); tick(); loadEvents(); }
});
restoreDestination();
restoreRecord();
restoreTheme();
updatePiPButton();
if (activeRecord) { $("app").hidden = false; $("login").textContent = "Googleに接続して記録を続ける"; }
setInterval(() => { if (!pipWindow) tick(); }, 1000); tick();
</script>
</body>
</html>`;

const USAGE_HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">
<title>スクリーンタイム</title>
<meta name="theme-color" content="#f2f2f7">
<script src="https://accounts.google.com/gsi/client" async defer></script>
<style>
:root{--s1:4px;--s2:8px;--s3:12px;--s4:16px;--s5:20px;--s6:28px;--s7:36px;color-scheme:light dark;--bg:#f2f2f7;--card:#fff;--text:#1c1c1e;--muted:#5f5f66;--line:#e5e5ea;--accent:#007aff;--seg:#e9e9ee;--seg-on:#fff}
@media(prefers-color-scheme:dark){:root{--bg:#000;--card:#1c1c1e;--text:#fff;--muted:#aeaeb2;--line:#38383a;--accent:#0a84ff;--seg:#2c2c2e;--seg-on:#636366}}
*{box-sizing:border-box}body{margin:0;overflow-x:hidden;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Hiragino Sans","Noto Sans JP",sans-serif;-webkit-font-smoothing:antialiased}
main{box-sizing:border-box;width:100%;max-width:1080px;margin:0 auto;padding:28px 20px 48px}
h1{font-size:40px;font-weight:700;letter-spacing:-.02em;margin:8px 0 2px}
.sub{color:var(--muted);font-size:13px;margin:0 0 16px}
.card{background:var(--card);border-radius:24px;padding:24px;margin-bottom:20px;box-shadow:0 8px 30px rgba(0,0,0,.06);border:1px solid color-mix(in srgb,var(--line) 55%,transparent)}
.card h2{font-size:17px;font-weight:600;margin:0 0 4px}
.card .note{color:var(--muted);font-size:12px;margin:8px 0 0}
.segmented{display:flex;background:var(--seg);border-radius:10px;padding:2px;margin-bottom:12px}
.segmented button{flex:1;border:0;background:transparent;color:var(--text);font:inherit;font-size:14px;font-weight:500;padding:7px 0;border-radius:8px;cursor:pointer;min-height:44px}
.segmented button[aria-pressed="true"]{background:var(--seg-on);box-shadow:0 1px 4px rgba(0,0,0,.18);font-weight:600}
.datenav{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.datenav button{border:0;background:var(--seg);color:var(--accent);font:inherit;font-size:15px;font-weight:600;border-radius:10px;padding:8px 14px;cursor:pointer;min-height:44px}
.datenav input{font:inherit;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px;min-height:44px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.chips button{border:0;background:var(--seg);color:var(--text);font:inherit;font-size:13px;font-weight:500;border-radius:999px;padding:7px 14px;cursor:pointer;min-height:44px}
.chips button[aria-pressed="true"]{background:var(--accent);color:#fff;font-weight:600}
.total{font-size:56px;font-weight:700;letter-spacing:-.02em;line-height:1.1}
.total small{font-size:17px;font-weight:600;color:var(--muted)}
canvas{width:100%;height:auto;display:block}
.legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;font-size:12px;color:var(--muted)}
.legend i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:5px}
.row{display:flex;align-items:center;gap:12px;padding:14px 0;min-height:56px;transition:background .15s;border-bottom:1px solid var(--line)}
.row:last-child{border-bottom:0}
.icon{width:38px;height:38px;object-fit:cover;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:16px;flex:none}
.row .name{flex:1;min-width:0}
.row .name b{display:block;font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .name span{font-size:12px;color:var(--muted)}
.row .time{font-size:15px;font-variant-numeric:tabular-nums;color:var(--muted)}
.bar{height:4px;border-radius:2px;background:var(--line);margin-top:5px;overflow:hidden}
.bar i{display:block;height:100%;border-radius:2px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}
.stat b{display:block;font-size:24px;font-weight:700;font-variant-numeric:tabular-nums}
.stat span{font-size:12px;color:var(--muted)}
.focus-band{position:relative;height:34px;border-radius:9px;background:var(--seg);overflow:hidden;margin-top:8px}
.focus-band i{position:absolute;top:0;bottom:0;background:#5e5ce6;opacity:.85}
.focus-band i.off{background:transparent}
.hours{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-top:4px}
button.primary{border:0;background:var(--accent);color:#fff;font:inherit;font-weight:600;border-radius:12px;padding:12px 20px;cursor:pointer;min-height:48px}
button.ghost{border:0;background:var(--seg);color:var(--accent);font:inherit;font-weight:600;border-radius:12px;padding:12px 16px;cursor:pointer;min-height:48px}
input[type=range]{width:100%;accent-color:var(--accent)}
#layout{position:relative;border-radius:12px;overflow:hidden;background:var(--seg)}
pre{white-space:pre-wrap;word-break:break-all;font-size:11px;background:var(--seg);border-radius:12px;padding:12px;max-height:320px;overflow:auto}
button{transition:transform .12s ease,background .15s ease,opacity .15s ease}
button:active{transform:scale(.97)}
button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.row[data-app]:hover{background:var(--seg)}
.bar i{transition:width .6s cubic-bezier(.22,1,.36,1)}
canvas{animation:chartin .5s ease}
@keyframes chartin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.tabbar button{transition:color .2s ease}
.tabbar button .glyph{transition:transform .25s cubic-bezier(.34,1.56,.64,1)}
.tabbar button[aria-pressed="true"] .glyph{transform:scale(1.15)}
.segmented button{transition:background .2s ease,box-shadow .2s ease}
.chips button{transition:background .2s ease,color .2s ease}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
label.check{display:flex;gap:8px;align-items:center;font-size:14px;margin:8px 0}
.tabbar{position:fixed;left:50%;right:auto;transform:translateX(-50%);width:min(560px,calc(100% - 24px));border-radius:28px;box-shadow:0 -8px 30px rgba(0,0,0,.12);bottom:16px;z-index:40;display:flex;background:color-mix(in srgb,var(--card) 82%,transparent);backdrop-filter:blur(20px);border-top:1px solid rgba(140,140,145,.45);padding-bottom:env(safe-area-inset-bottom)}
.tabbar button{flex:1;border:0;background:transparent;color:var(--muted);font:inherit;font-size:11px;font-weight:500;padding:8px 0 6px;cursor:pointer;min-height:56px;display:flex;flex-direction:column;align-items:center;gap:2px}
.tabbar button .glyph{font-size:22px;line-height:1}
.tabbar button[aria-pressed="true"]{color:var(--accent);font-weight:600}
.page{display:none}.page.active{display:block;animation:pagein .25s ease}
@keyframes pagein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.page.active{animation:none}}
main{padding-bottom:140px}
#device-checks{display:flex;gap:14px;overflow-x:auto;white-space:nowrap;padding-bottom:8px;margin-bottom:12px}label.check{margin:0;flex:none}select,input[type=date]{max-width:100%;min-width:0;flex:1 1 130px}.card{overflow:hidden}img{max-width:100%}
</style>
</head>
<body>
<main>
<h1>スクリーンタイム</h1>
<p class="sub" id="status">読み込み中…</p>
<div id="toast" hidden role="alert" style="background:#ff3b30;color:#fff;border-radius:12px;padding:12px 16px;margin-bottom:12px;font-weight:600"></div>
<div id="loading" hidden style="height:3px;border-radius:2px;background:var(--line);overflow:hidden;margin-bottom:12px"><i style="display:block;height:100%;width:40%;background:var(--accent);animation:loadslide 1s infinite alternate"></i></div>
<style>@keyframes loadslide{from{transform:translateX(-100%)}to{transform:translateX(250%)}}</style>
<div id="relogin-modal" hidden style="position:fixed;inset:0 0 6px 0;visibility:hidden;background:rgba(0,0,0,.4);display:none;align-items:center;justify-content:center;z-index:50">
<div style="background:var(--card,#fff);border-radius:24px;padding:24px;max-width:320px;width:90%">
<p style="margin:0 0 16px;font-size:17px">Googleサインインの有効期限が切れています</p>
<button id="relogin-btn" style="width:100%;padding:12px;border:0;border-radius:999px;background:#0a84ff;color:#fff;font-size:16px">再ログイン</button>
<button id="relogin-close" style="width:100%;padding:12px;border:0;border-radius:999px;background:transparent;font-size:16px;margin-top:8px">閉じる</button>
</div></div>
<div id="signin" hidden>
<section class="card">
<h2>全デバイスのスクリーンタイムを、ひとつの画面で</h2>
<p class="note" style="font-size:15px;line-height:1.7">Mac、iPhone、iPad、Apple Watch、Androidの使用時間を集約して、Appleスクリーンタイム風の合計とGoogleカレンダー風のタイムラインで表示します。</p>
<p class="note" style="font-size:15px;line-height:1.7">1. Googleでサインイン<br>2. Mac／Androidの記録アプリをセットアップ<br>3. iPhone・iPad・WatchはMac経由で自動取り込み</p>
<button class="primary" id="signin-btn">Googleでサインイン</button>
</section></div>
<div id="app" hidden>
<div class="segmented" role="group" aria-label="期間">
<button data-mode="day" aria-pressed="true">日</button>
<button data-mode="week" aria-pressed="false">週</button>
<button data-mode="month" aria-pressed="false">月</button>
</div>
<div class="datenav">
<button id="prev" aria-label="前へ">‹</button>
<input type="date" id="date">
<button id="next" aria-label="次へ">›</button>
<button id="today">今日</button>
</div>
<div class="chips" id="devices"></div>

<div class="page active" data-page="today">
<section class="card">
<h2 id="total-title">今日の合計</h2>
<div class="total" id="total">-</div>
<canvas id="hourly" width="1440" height="480" style="aspect-ratio:3/1"></canvas>
<div id="chart-tip" hidden style="position:fixed;z-index:2000;background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.18);padding:12px 14px;font-size:13px;pointer-events:none;min-width:180px"></div>
<div class="legend" id="legend"></div>
</section>
<section class="card"><h2>よく使ったアプリ</h2><div id="apps"></div></section>
<section class="card"><h2>集中モード</h2><div id="focus"></div></section>
<section class="card"><h2>バッテリー</h2>
<canvas id="battery" width="720" height="200"></canvas>
<p class="note" id="battery-legend"></p></section>
<section class="card"><h2>ウィンドウ配置</h2>
<div class="datenav"><button id="layout-play">再生</button><span id="layout-time" class="sub" style="margin:0"></span></div>
<input type="range" id="layout-slider" min="0" max="86399" step="1" value="43200">
<div id="layout"></div>
<p class="note" id="layout-note"></p></section>
<section class="card"><h2>集計</h2><div class="stats" id="stats"></div>
<label class="check"><input type="checkbox" id="exclude-idle"> 無操作2分以上の区間を除く</label>
</section>
</div>
<div class="page" data-page="calendar">
<section class="card" style="margin-left:-20px;margin-right:-20px;border-radius:0;padding:0"><h2 hidden>カレンダー</h2>
<div class="segmented" role="group" aria-label="カレンダー表示">
<button data-cal="1" aria-pressed="true">1日</button>
<button data-cal="3" aria-pressed="false">3日</button>
<button data-cal="7" aria-pressed="false">週</button>
<button data-cal="month" aria-pressed="false">月</button>
</div>
<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
<input type="date" id="cal-date" aria-label="日付指定" style="font:inherit;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);padding:8px">
<button class="ghost" id="cal-today">今日</button>
<span style="flex:1"></span>
<button class="ghost" id="cal-zoom-out" aria-label="縮小">−</button>
<button class="ghost" id="cal-zoom-in" aria-label="拡大">＋</button>
</div>
<div id="date-strip" style="display:flex;gap:6px;overflow-x:auto;padding:4px 0 10px"></div>
<div id="calgrid" style="position:relative;height:calc(100dvh - 190px);overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain;background:var(--seg);border-radius:12px"></div></section>
</div>
<div class="page" data-page="stats">
<section class="card"><h2>統計・分析</h2>
<div class="datenav">
<select id="stats-target" aria-label="統計対象" style="font:inherit;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);padding:8px"></select>
<select id="stats-device" aria-label="デバイス" style="font:inherit;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);padding:8px"></select>
</div>
<div class="chips" id="stats-period">
<button data-days="7" aria-pressed="true">7日</button>
<button data-days="30" aria-pressed="false">30日</button>
<button data-days="90" aria-pressed="false">90日</button>
<button data-days="180" aria-pressed="false">半年</button>
<button data-days="365" aria-pressed="false">1年</button>
</div>
<div class="datenav"><input type="date" id="stats-from"><span>〜</span><input type="date" id="stats-to"><button id="stats-range">指定</button></div>
<div id="prev-compare"></div>
<h3 style="font-size:15px">月次推移</h3><canvas id="monthly" width="720" height="200"></canvas>
<div class="stats" id="analysis"></div>
<h3 style="font-size:15px">曜日×時間ヒートマップ</h3>
<canvas id="heatmap" width="720" height="220"></canvas>
<h3 style="font-size:15px">デバイス別</h3><div id="by-device"></div>
<h3 style="font-size:15px">集中モード別</h3><div id="by-focus"></div>
<h3 style="font-size:15px">同時使用・切り替え</h3><div class="stats" id="overlap"></div>
<h3 style="font-size:15px">カテゴリ別</h3><div id="by-category"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
<button class="ghost" id="export-csv">CSVを保存</button>
<button class="ghost" id="export-json2">JSONを保存</button>
</div></section>
<section class="card"><h2>AI向け統計</h2>
<p class="note">現在の表示条件の統計をJSONで取得できます。URLに <code>?format=json</code> を付けるとJSONだけを表示します。</p>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
<button class="ghost" id="copy-json">JSONをコピー</button>
<button class="ghost" id="download-json">JSONを保存</button>
</div>
<pre id="json-preview" hidden></pre></section>
</div>
</div>
<div id="app-detail" hidden style="position:fixed;inset:0 0 6px 0;visibility:hidden;background:rgba(0,0,0,.4);z-index:999;align-items:center;justify-content:center;padding:16px;box-sizing:border-box">
<div style="background:var(--card);border-radius:24px;padding:24px;max-width:760px;width:100%;max-height:85vh;overflow:auto">
<div style="display:flex;justify-content:space-between;align-items:center"><h2 id="detail-title" style="margin:0"></h2><button class="ghost" id="detail-close">閉じる</button></div>
<canvas id="detail-chart" width="720" height="220"></canvas>
<div class="stats" id="detail-stats"></div>
<h3 style="font-size:15px">日別推移</h3><canvas id="detail-daily" width="720" height="160"></canvas>
<h3 style="font-size:15px">デバイス別</h3><div id="detail-devices"></div>
</div></div>
<nav class="tabbar" aria-label="ページ">
<button data-tab="today" aria-pressed="true"><span class="glyph">◉</span>今日</button>

<button data-tab="calendar" aria-pressed="false"><span class="glyph">▦</span>カレンダー</button>
<button data-tab="stats" aria-pressed="false"><span class="glyph">◔</span>統計</button>
</nav>
</main>
<script>
"use strict";
var CLIENT_ID="895547311605-7r13sp5mocs4pa9t2hjsigvn89k9hu6s.apps.googleusercontent.com";
var SCOPE="https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.calendarlist.readonly";
var CALENDAR_ID="a6f09596919c74216ef51e777142b956d21d316f706c3e7d48356eacb13aeff9@group.calendar.google.com";
var CATEGORIES=[
 {name:"SNS",color:"#ff375f",test:function(s){return ["x.com","instagram.com","threads.net","note.com"].indexOf(s.domain)>=0||["X","Instagram","Threads","com.atebits.Tweetie2","com.burbn.instagram","com.newchat.hai"].indexOf(s.app)>=0}},
 {name:"動画",color:"#ff9f0a",test:function(s){return ["youtube.com","nicovideo.jp","twitch.tv"].indexOf(s.domain)>=0||s.app.indexOf("YouTube")>=0||["com.google.ios.youtube","com.amazon.aiv.AIVApp","com.netflix.Netflix"].indexOf(s.app)>=0}},
 {name:"AI",color:"#bf5af2",test:function(s){return ["gemini.google.com","chatgpt.com","claude.ai"].indexOf(s.domain)>=0||["Muse","ChatGPT","Claude","com.google.gemini","com.facebook.hatch"].indexOf(s.app)>=0}},
 {name:"仕事・開発",color:"#0a84ff",test:function(s){return ["github.com","console.cloud.google.com","calendar.google.com","now-dashboard.sato-t-5970.workers.dev","m3.material.io","accounts.google.com"].indexOf(s.domain)>=0||s.domain.indexOf("docs.")===0||["Ghostty","ghostty","Visual Studio Code","Code","Xcode","Terminal","Calendar","CotEditor","com.goodnotesapp.x","com.apple.Preview","md.obsidian","com.apple.DocumentsApp","com.apple.mobilenotes","com.apple.mobilecal","com.apple.reminders","com.google.Drive"].indexOf(s.app)>=0}},
 {name:"コミュニケーション",color:"#30d158",test:function(s){return ["Discord","Slack","LINE","Messages","Mail","Beeper","メッセージ","com.apple.MobileSMS","com.apple.mobilemail","com.hammerandchisel.discord","jp.naver.line","org.whispersystems.signal","net.whatsapp.WhatsApp","WhatsApp","com.automattic.beeper","com.google.Dynamite"].indexOf(s.app)>=0}},
 {name:"その他",color:"#8e8e93",test:function(s){return true}}
];
var params=new URLSearchParams(location.search);
var state={
 mode:["week","month"].indexOf(params.get("mode"))>=0?params.get("mode"):"day",
 date:params.get("date")||todayStr(),
 device:params.get("device")||"all",
 segs:[],token:null
};
function $(id){return document.getElementById(id)}
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function todayStr(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function parseDate(str){var p=str.split("-").map(Number);return new Date(p[0],p[1]-1,p[2])}
function fmtDate(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function fmt(sec){sec=Math.round(sec);var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);if(h)return h+"時間"+(m?m+"分":"");if(m)return m+"分";return sec+"秒"}
function categoryOf(s){for(var i=0;i<CATEGORIES.length;i++)if(CATEGORIES[i].test(s))return CATEGORIES[i];return CATEGORIES[CATEGORIES.length-1]}
function range(){
 var start=parseDate(state.date);
 if(state.mode==="week"){var dow=(start.getDay()+6)%7;start.setDate(start.getDate()-dow)}
 var end=new Date(start);end.setDate(end.getDate()+(state.mode==="month"?30:state.mode==="week"?7:1));
 return{start:start,end:end};
}
function syncUrl(){
 var q=new URLSearchParams({mode:state.mode,date:state.date,device:state.device});
 if(params.get("format")==="json")q.set("format","json");
 history.replaceState(null,"",location.pathname+"?"+q.toString());
}
// --- 認証（再読み込みでサインアウトしない） ---
var tokenClient=null;
function savedToken(){
 try{var t=JSON.parse(localStorage.getItem("usage-token")||"null");
 if(t&&t.expires>Date.now()+60000)return t.access_token}catch(e){}
 return null;
}
function requestToken(interactive){
 return new Promise(function(resolve){
  var saved=savedToken();if(saved){state.token=saved;return resolve(saved)}
  var init=function(){
   if(!window.google||!google.accounts)return setTimeout(init,200);
   if(!tokenClient){
    tokenClient=google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:SCOPE,
     callback:function(resp){
      if(resp.access_token){
       state.token=resp.access_token;
       localStorage.setItem("usage-token",JSON.stringify({access_token:resp.access_token,expires:Date.now()+(resp.expires_in||3600)*1000}));
       resolve(resp.access_token);
      }else resolve(null);
     }});
   }
   tokenClient.requestAccessToken({prompt:interactive?"consent":""});
   setTimeout(function(){resolve(state.token)},interactive?120000:4000);
  };init();
 });
}
// --- 取得（大量カレンダー前提: 期間限定・ページング・キャッシュ） ---
function cacheKey(r){return "usage-cache:"+fmtDate(r.start)+":"+fmtDate(r.end)}
function showRelogin(){
 var modal=$("relogin-modal");modal.hidden=false;modal.style.display="flex";
 $("relogin-btn").onclick=async function(){
  modal.hidden=true;modal.style.display="none";
  await requestToken(true);fetchSegs()};
 $("relogin-close").onclick=function(){
  modal.hidden=true;modal.style.display="none";$("signin").hidden=false};
}
async function fetchSegs(){
 $("app").hidden=false;
 var r=range();
 try{
  var cached=JSON.parse(localStorage.getItem(cacheKey(r))||"null");
  if(cached&&cached.segs){state.segs=cached.segs.map(revive);render();
   if(Date.now()-cached.at<300000)return;}
 }catch(e){}
 if(!state.token)await requestToken(false);
 if(!state.token){$("signin").hidden=false;$("status").textContent="サインインが必要です";return}
 $("signin").hidden=true;$("app").hidden=false;
 $("status").textContent="読み込み中…";$("loading").hidden=false;
 var items=[],pageToken="";
 do{
  var url="https://www.googleapis.com/calendar/v3/calendars/"+encodeURIComponent(CALENDAR_ID)+"/events"
   +"?timeMin="+encodeURIComponent(r.start.toISOString())
   +"&timeMax="+encodeURIComponent(r.end.toISOString())
   +"&singleEvents=true&orderBy=startTime&maxResults=2500"
   +"&fields=nextPageToken,items(summary,description,start,end,extendedProperties)"
   +(pageToken?"&pageToken="+encodeURIComponent(pageToken):"");
  var resp=await fetch(url,{headers:{Authorization:"Bearer "+state.token}});
  if(resp.status===401){localStorage.removeItem("usage-token");state.token=null;
   await requestToken(false);if(!state.token){showRelogin();return}continue}
  if(!resp.ok){$("status").textContent="取得失敗（HTTP "+resp.status+"）";showToast("データ取得に失敗しました（HTTP "+resp.status+"）");return}
  var data=await resp.json();
  items=items.concat(data.items||[]);
  pageToken=data.nextPageToken||"";
 }while(pageToken);
 $("loading").hidden=true;
 state.segs=items.map(parseEvent).filter(Boolean);
 try{localStorage.setItem(cacheKey(r),JSON.stringify({at:Date.now(),segs:state.segs}))}catch(e){}
 render();
 // 前後期間を事前読み込みしてキャッシュ
 var span=r.end-r.start;
 [-span,span].forEach(function(shift){
  var pr={start:new Date(r.start.getTime()+shift),end:new Date(r.end.getTime()+shift)};
  try{
   var c=JSON.parse(localStorage.getItem(cacheKey(pr))||"null");
   if(c&&Date.now()-c.at<300000)return;
  }catch(e){}
  fetchRange(pr.start,pr.end).then(function(segs){
   try{localStorage.setItem(cacheKey(pr),JSON.stringify({at:Date.now(),segs:segs}))}catch(e){}
  }).catch(function(){});
 });
}
function revive(s){s.start=new Date(s.start);s.end=new Date(s.end);return s}
function parseEvent(e){
 if(!e.start||!e.start.dateTime||!e.end||!e.end.dateTime)return null;
 var p=(e.extendedProperties&&e.extendedProperties.private)||{};
 var desc={};String(e.description||"").split(String.fromCharCode(10)).forEach(function(line){
  var i=line.indexOf("=");if(i>0)desc[line.slice(0,i)]=line.slice(i+1)});
 var start=new Date(e.start.dateTime),end=new Date(e.end.dateTime);
 return{name:e.summary||"(無題)",app:desc.app||e.summary||"(無題)",appId:p.app_id||desc.app_id||"",
  domain:p.domain||desc.domain||"",path:p.path||desc.path||"",url:desc.url||"",
  device:p.device||desc.device||"(旧記録)",focus:p.focus_mode||desc.focus_mode||"",
  battery:p.battery||desc.battery||"",power:desc.power_source||"",
  idle:Number(p.idle_sec||desc.idle_sec||0),start:start,end:end,sec:(end-start)/1000,
  bounds:[desc.window_x,desc.window_y,desc.window_w,desc.window_h].map(Number),screen:[Number(desc.screen_w)||0,Number(desc.screen_h)||0],tz:Number(desc.tz_offset_min)};
}
function visible(){
 var exclude=$("exclude-idle").checked;
 return state.segs.filter(function(s){
  if(state.device!=="all"&&s.device!==state.device)return false;
  if(checkedDevices&&checkedDevices.size&&!checkedDevices.has(s.device))return false;
  if(exclude&&s.idle>=120)return false;
  if(["com.android.systemui","android","com.google.android.inputmethod.latin","com.apple.loginwindow"].indexOf(s.appId)>=0)return false;
  if(s.app==="loginwindow")return false;
  if(/carousel|springboard|control-center|ScreenshotServices|LocalAuthentication|PosterBoard|NanoClock|clock|SharingViewService|AuthenticationServicesUI|ServicesPaymentAngel/.test(s.appId||s.app))return false;
  return s.sec>0;
 });
}
// --- 描画 ---
function render(){
 $("app").hidden=false;
 syncUrl();
 $("date").value=state.date;
 document.querySelectorAll("[data-mode]").forEach(function(b){
  b.setAttribute("aria-pressed",String(b.dataset.mode===state.mode))});
 var devices=["all"];state.segs.forEach(function(s){if(devices.indexOf(s.device)<0)devices.push(s.device)});devices=[devices[0]].concat(devices.slice(1).sort(deviceSort));
 $("devices").innerHTML=devices.map(function(d){
  return '<button data-device="'+esc(d)+'" aria-pressed="'+String(d===state.device)+'">'+esc(d==="all"?"すべてのデバイス":d)+"</button>"}).join("");
 document.querySelectorAll("[data-device]").forEach(function(b){
  b.addEventListener("click",function(){state.device=b.dataset.device;render()})});
 var segs=visible();
 var total=segs.reduce(function(a,s){return a+s.sec},0);
 $("total-title").textContent=state.mode==="month"?"30日の合計":state.mode==="week"?"今週の合計":(state.date===todayStr()?"今日の合計":state.date+" の合計");
 $("total").innerHTML=fmt(total).replace(/(\\d+)(時間|分|秒)/g,"$1<small>$2</small>");
 var lastByDevice={};state.segs.forEach(function(sg){
  if(!lastByDevice[sg.device]||sg.end>lastByDevice[sg.device])lastByDevice[sg.device]=sg.end});
 var stale=Object.keys(lastByDevice).filter(function(d){
  return Date.now()-lastByDevice[d]>3600000}).map(function(d){
  return d+" は"+Math.round((Date.now()-lastByDevice[d])/60000)+"分前から記録なし"});
 $("status").textContent=state.segs.length+" 件の記録 / "+(state.mode==="week"?"週":"日")+"表示"
  +(stale.length?"（"+stale.join("、")+"）":"");
 drawHourly(segs);renderApps(segs);renderFocus(segs);drawBattery();renderLayout();renderStats(segs,total);renderCalGrid(segs);renderAnalysis(segs,total);renderDateStrip();if(!statsSegs)loadStats();
 if(params.get("format")==="json"){
  document.body.innerHTML="<pre>"+esc(JSON.stringify(statsJson(segs,total),null,2))+"</pre>";
 }
}
function drawHourly(segs){
 var canvas=$("hourly"),ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
 canvas.onpointermove=function(e){
  if(!window.__chartData)return;
  var rect=canvas.getBoundingClientRect();
  var x=(e.clientX-rect.left)/rect.width*(W);
  var buckets2=window.__chartData.length;
  var bw2=((W)-64)/buckets2;
  var idx=Math.floor((x-56)/bw2);
  var tip=$("chart-tip");
  if(idx<0||idx>=buckets2){tip.hidden=true;return}
  var d=window.__chartData[idx];
  var total=d.reduce(function(a,b){return a+b},0);
  var date=new Date(window.__chartStart);
  if(state.mode==="day")date.setHours(idx,0,0,0);
  else date.setDate(date.getDate()+idx);
  var title=state.mode==="day"
   ? (date.getMonth()+1)+"/"+date.getDate()+" "+idx+"時"
   : (date.getMonth()+1)+"/"+date.getDate()+"（"+"日月火水木金土"[date.getDay()]+"）";
  var rows=CATEGORIES.map(function(c,ci){
   return d[ci]>0?'<div style="display:flex;justify-content:space-between;gap:16px"><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:'+c.color+';margin-right:6px"></i>'+c.name+'</span><b>'+fmt(d[ci])+'</b></div>':""
  }).join("");
  tip.innerHTML='<div style="font-weight:700;margin-bottom:4px">'+title+'</div>'
   +'<div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:6px"><span>合計</span><b>'+fmt(total)+'</b></div>'+rows;
  tip.hidden=false;
  tip.style.left=Math.min(innerWidth-220,e.clientX+14)+"px";
  tip.style.top=Math.max(8,e.clientY-20)+"px";
 };
 canvas.onpointerleave=function(){$("chart-tip").hidden=true};
 document.addEventListener("pointermove",function(e){
  var el=e.target.closest?e.target.closest("[data-cal-tip]"):null;
  var tip=$("chart-tip");
  if(!el)return;
  var parts=el.dataset.calTip.split("|");
  tip.innerHTML='<div style="font-weight:700">'+esc(parts[0])+'</div>'
   +'<div>'+esc(parts[2])+" · "+esc(parts[3])+'</div>'
   +'<div style="color:var(--muted)">'+esc(parts[1])+" · "+esc(parts[4])+"</div>";
  tip.hidden=false;
  tip.style.left=Math.min(innerWidth-220,e.clientX+14)+"px";
  tip.style.top=Math.max(8,e.clientY-20)+"px";
 });
 document.addEventListener("pointerout",function(e){
  if(e.target.closest&&e.target.closest("[data-cal-tip]"))$("chart-tip").hidden=true;
 });
 ctx.setTransform(2,0,0,2,0,0);W=W/2;H=H/2;
 ctx.clearRect(0,0,W,H);
 var buckets=state.mode==="month"?30:state.mode==="week"?7:24;
 var data=[];for(var i=0;i<buckets;i++)data.push(CATEGORIES.map(function(){return 0}));
 var r=range();
 segs.forEach(function(s){
  var t=new Date(Math.max(s.start,r.start)),end=new Date(Math.min(s.end,r.end));
  var ci=CATEGORIES.indexOf(categoryOf(s));
  while(t<end){
   var next=new Date(t);
   if(state.mode!=="day")next.setHours(24,0,0,0);else next.setMinutes(60,0,0);
   var chunk=Math.min(next,end);
   var idx=state.mode!=="day"?Math.floor((t-r.start)/86400000):t.getHours();
   if(idx>=0&&idx<buckets)data[idx][ci]+=(chunk-t)/1000;
   t=new Date(chunk);
  }
 });
 window.__chartData=data;window.__chartStart=r.start;
 var max=Math.max(60,Math.max.apply(null,data.map(function(d){return d.reduce(function(a,b){return a+b},0)})));
 var bw=(W-64)/buckets;
 // 縦軸（分）
 ctx.strokeStyle="rgba(140,140,145,.35)";ctx.fillStyle="rgba(140,140,145,.95)";
 ctx.font="11px sans-serif";ctx.textAlign="right";
 for(var gi=0;gi<=2;gi++){
  var gy=(H-24)-(H-48)*gi/2;
  ctx.beginPath();ctx.moveTo(48,gy);ctx.lineTo(W-8,gy);ctx.stroke();
  ctx.fillText(Math.round(max/60*gi/2)+"分",44,gy+4);
 }
 data.forEach(function(d,i){
  var y=H-24;
  d.forEach(function(v,ci){
   if(!v)return;var h=(H-48)*v/max;
   ctx.fillStyle=CATEGORIES[ci].color;
   ctx.fillRect(56+i*bw+2,y-h,bw-4,h);
   y-=h;
  });
 });
 ctx.fillStyle="rgba(140,140,145,.95)";ctx.font="11px sans-serif";ctx.textAlign="center";
 var labels=state.mode==="week"?["月","火","水","木","金","土","日"]:state.mode==="month"?Array.from({length:30},function(_,i){return i%5===0?String(i+1):""}):Array.from({length:24},function(_,h){return h%4===0?h+"時":""});
 labels.forEach(function(label,i){if(label)ctx.fillText(label,56+i*bw+bw/2,H-6)});
 var totals=CATEGORIES.map(function(c,ci){return{name:c.name,color:c.color,sec:data.reduce(function(a,d){return a+d[ci]},0)}})
  .filter(function(c){return c.sec>0});
 $("legend").innerHTML=totals.map(function(c){
  return "<span><i style=\\"background:"+c.color+"\\"></i>"+esc(c.name)+" "+fmt(c.sec)+"</span>"}).join("");
}
var APP_NAMES={
"com.apple.MobileSMS":"メッセージ","com.apple.mobilecal":"カレンダー","com.apple.Preferences":"設定",
"com.google.ios.youtube":"YouTube","com.apple.mobiletimer":"時計","com.apple.weather.watchapp":"天気",
"com.facebook.hatch":"Muse","com.apple.DocumentsApp":"ファイル","com.apple.Preview":"プレビュー",
"com.goodnotesapp.x":"GoodNotes","com.apple.mobilemail":"メール","com.apple.weather":"天気",
"com.apple.shortcuts":"ショートカット","com.apple.AppStore":"App Store","com.apple.reminders":"リマインダー",
"com.google.Authenticator":"Google Authenticator","com.apple.Passwords":"パスワード",
"com.apple.mobilenotes":"メモ","com.apple.findmy":"探す","com.apple.mobileslideshow":"写真",
"org.whispersystems.signal":"Signal","com.automattic.beeper":"Beeper","com.google.gemini":"Gemini",
"com.hammerandchisel.discord":"Discord","com.google.Drive":"Google Drive","com.apple.mobilesafari":"Safari",
"com.google.Dynamite":"Google Chat","com.apple.TestFlight":"TestFlight","com.apple.Translate":"翻訳",
"com.apple.MobileAddressBook":"連絡先","com.google.photos":"Google Photos","net.whatsapp.WhatsApp":"WhatsApp",
"com.amazon.aiv.AIVApp":"Prime Video","com.apple.mobilephone":"電話","com.apple.facetime":"FaceTime",
"com.apple.Noise":"ノイズ","com.apple.Health":"ヘルスケア","md.obsidian":"Obsidian",
"com.spotify.client":"Spotify","so.oooo.hanmo":"hanmo","jp.naver.line":"LINE","com.newchat.hai":"setlog",
"com.atebits.Tweetie2":"X","com.burbn.instagram":"Instagram","com.apple.camera":"カメラ",
"com.apple.NanoCalendar":"カレンダー","com.apple.NanoSleep.watchkitapp":"睡眠","com.apple.NanoAlarm":"アラーム",
"jp.co.jreast.jreastapp":"JR東日本アプリ","com.uzabase.SpeedaNewsPicks":"NewsPicks",
"app.monelyze.Budget":"monelyze","be.isolid.quickscan":"QuickScan","com.starbucks.jp":"スターバックス",
"jp.pay2.app.ios":"PayPay","com.hammerandchisel.discord":"Discord","jp.tatsumi-sys.sidebooks":"sidebooks",
"net.ryuya-dev.MochiLog":"MochiLog","jp.hamitv.hamitvapp1":"hamiTV","com.mirageteam.quantified":"quantified",
"com.betoli.Training-Today.watchkitapp":"Training Today","com.apple.NanoHealthBalance":"ヘルスケア",
"com.apple.InCallService":"通話","com.apple.NanoContacts":"連絡先","com.google.calendar":"Googleカレンダー"};
function displayName(key){
 if(APP_NAMES[key])return APP_NAMES[key];
 if(/^[a-z]{2,}\.[a-z0-9.-]+\.[a-z0-9-]+$/i.test(key)&&key.indexOf(".")>0&&!/\.(com|dev|io|jp|net|org)$/.test(key)){
  var parts=key.split(".");return parts[parts.length-1];
 }
 return key;
}
var iconCache={};
try{iconCache=JSON.parse(localStorage.getItem("app-icons")||"{}")}catch(e){}
var ICON_URLS={
"Muse":"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/93/12/34/93123493-6c45-4597-fb82-2ac462a0cf41/HatchAppIconPublic-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/100x100bb.jpg","setlog":"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/12/7b/27/127b2702-551a-349d-53a5-ab986096e54e/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/100x100bb.jpg","Ghostty":"https://cdn.simpleicons.org/ghostty",
"Discord":"https://cdn.simpleicons.org/discord","Instagram":"https://cdn.simpleicons.org/instagram",
"X":"https://cdn.simpleicons.org/x","LINE":"https://cdn.simpleicons.org/line",
"Finder":"https://www.google.com/s2/favicons?domain=apple.com&sz=64","Safari":"https://cdn.simpleicons.org/safari",
"Chrome":"https://cdn.simpleicons.org/googlechrome","Vivaldi":"https://cdn.simpleicons.org/vivaldi",
"Calendar":"https://cdn.simpleicons.org/googlecalendar","Mail":"https://cdn.simpleicons.org/gmail",
"Messages":"https://cdn.simpleicons.org/imessage","Tot":"https://www.google.com/s2/favicons?domain=tot.rocks&sz=64",
"yab":"https://cdn.simpleicons.org/safari","ghostty":"https://cdn.simpleicons.org/ghostty",
"ASUS Launcher":"https://cdn.simpleicons.org/asus","Google":"https://cdn.simpleicons.org/google",
"Beeper":"https://www.google.com/s2/favicons?domain=beeper.com&sz=64","PayPay":"https://www.google.com/s2/favicons?domain=paypay.ne.jp&sz=64",
"YouTube Morphe":"https://cdn.simpleicons.org/youtube","System Settings":"https://cdn.simpleicons.org/apple",
"Activity Monitor":"https://cdn.simpleicons.org/apple","CotEditor":"https://cdn.simpleicons.org/apple",
"Switchbar":"https://cdn.simpleicons.org/apple","moviLink":"https://cdn.simpleicons.org/apple",
"WhatsApp":"https://cdn.simpleicons.org/whatsapp","Telegram":"https://cdn.simpleicons.org/telegram",
"Raycast":"https://cdn.simpleicons.org/raycast","Zed":"https://cdn.simpleicons.org/zedindustries",
"Code":"https://cdn.simpleicons.org/visualstudiocode","Antigravity":"https://cdn.simpleicons.org/google",
"Whispen":"https://cdn.simpleicons.org/apple","設定":"https://cdn.simpleicons.org/apple",
"カレンダー":"https://cdn.simpleicons.org/applecalendar","メッセージ":"https://cdn.simpleicons.org/imessage",
"スクリーンショット":"https://cdn.simpleicons.org/apple","メディアの選択":"https://cdn.simpleicons.org/apple",
"ツインアプリ":"https://cdn.simpleicons.org/asus","ジェスチャー操作":"https://cdn.simpleicons.org/asus",
"Android ユーザー補助設定ツール":"https://cdn.simpleicons.org/android",
"アクセス権限の管理":"https://cdn.simpleicons.org/android",
"パッケージ インストーラ":"https://cdn.simpleicons.org/android",
"SecurityAgentHelper":"https://cdn.simpleicons.org/apple"};
function iconHtml(a){
 if(window.__ICONS&&window.__ICONS[a.name])return '<img class="icon" src="'+window.__ICONS[a.name]+'" alt="">';
 if(ICON_URLS[a.name])return '<img class="icon" src="'+ICON_URLS[a.name]+'" alt="" style="background:#f2f2f7;padding:6px;box-sizing:border-box">';
 var key=a.name;
 if(iconCache[key])return '<img class="icon" src="'+esc(iconCache[key])+'" alt="">';
 if(/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(key)&&key.indexOf(".")>0&&!key.startsWith("com.")){
  return '<img class="icon" src="https://www.google.com/s2/favicons?domain='+esc(key)+'&sz=64" alt="">';
 }
 if(key.indexOf(".")>0){
  fetch("https://itunes.apple.com/lookup?bundleId="+encodeURIComponent(key)+"&country=JP")
   .then(function(r){return r.json()}).then(function(j){
    var url=j.results&&j.results[0]&&j.results[0].artworkUrl100;
    if(url){iconCache[key]=url;try{localStorage.setItem("app-icons",JSON.stringify(iconCache))}catch(e){}renderApps(visible())}
   }).catch(function(){});
 }
 return '<div class="icon" style="background:'+a.color+'">'+esc(displayName(key).charAt(0).toUpperCase())+'</div>';
}
function showToast(msg){
 var t=$("toast");t.textContent=msg;t.hidden=false;
 setTimeout(function(){t.hidden=true},5000);
}
window.addEventListener("error",function(e){showToast("エラー: "+e.message)});
document.addEventListener("touchend",function(e){
 var el=e.target.closest?e.target.closest("[data-cal-tip]"):null;
 if(el){
  var tip=$("chart-tip"),parts=el.dataset.calTip.split("|");
  tip.innerHTML='<div style="font-weight:700">'+esc(parts[0])+'</div><div>'+esc(parts[2])+" · "+esc(parts[3])+'</div><div style="color:var(--muted)">'+esc(parts[1])+" · "+esc(parts[4])+"</div>";
  tip.hidden=false;tip.style.left="16px";tip.style.top="80px";
  setTimeout(function(){tip.hidden=true},3000);
 }
},{passive:true});
document.addEventListener("pointermove",function(e){
 var el=e.target.closest?e.target.closest("[data-cal-tip]"):null;
 if(!el)return;
 var tip=$("chart-tip"),parts=el.dataset.calTip.split("|");
 tip.innerHTML='<div style="font-weight:700">'+esc(parts[0])+'</div><div>'+esc(parts[2])+" · "+esc(parts[3])+'</div><div style="color:var(--muted)">'+esc(parts[1])+" · "+esc(parts[4])+"</div>";
 tip.hidden=false;
 tip.style.left=Math.min(innerWidth-220,e.clientX+14)+"px";
 tip.style.top=Math.max(8,e.clientY-20)+"px";
});
document.addEventListener("click",function(e){
 var row=e.target.closest?e.target.closest("[data-app]"):null;
 if(row)showAppDetail(row.dataset.app);
});
function deviceSort(a,b){var order=["mac","iPhone 12 Pro","iPhone SE3","iPad Pro M2","Apple Watch","android_zenphone7","android"];var ia=order.indexOf(a),ib=order.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)||a.localeCompare(b)}
function showPage(name){
 document.querySelectorAll("h1,.sub,#signin").forEach(function(el){
  el.style.display=name==="calendar"?"none":""});
 document.querySelectorAll(".segmented,.datenav,.chips,#device-checks").forEach(function(el){
  if(el.closest(".page"))return;
  el.style.display=name==="calendar"?"none":(el.id==="device-checks"?"flex":"");
 });
 document.querySelectorAll(".page").forEach(function(pg){
  pg.classList.toggle("active",pg.dataset.page===name)});
 document.querySelectorAll("[data-tab]").forEach(function(b){
  b.setAttribute("aria-pressed",String(b.dataset.tab===name))});
 window.scrollTo({top:0});
 if(name==="calendar"){renderDateStrip();renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}))}
}
document.querySelectorAll("[data-tab]").forEach(function(b){
 b.addEventListener("click",function(){showPage(b.dataset.tab)})});
var statsDays=7,statsSegs=null,statsPrevSegs=null,checkedDevices=null;
async function fetchRange(start,end){
 var items=[],pageToken="";
 do{
  var url="https://www.googleapis.com/calendar/v3/calendars/"+encodeURIComponent(CALENDAR_ID)+"/events"
   +"?timeMin="+encodeURIComponent(start.toISOString())
   +"&timeMax="+encodeURIComponent(end.toISOString())
   +"&singleEvents=true&orderBy=startTime&maxResults=2500"
   +"&fields=nextPageToken,items(summary,description,start,end,extendedProperties)"
   +(pageToken?"&pageToken="+encodeURIComponent(pageToken):"");
  var resp=await fetch(url,{headers:{Authorization:"Bearer "+state.token}});
  if(!resp.ok)break;
  var data=await resp.json();
  items=items.concat(data.items||[]);
  pageToken=data.nextPageToken||"";
 }while(pageToken);
 return items.map(parseEvent).filter(Boolean).filter(function(s){
  return !/carousel|springboard|control-center/.test(s.appId||s.app)});
}
async function loadStats(){
 if(!state.token)return;
 $("loading").hidden=false;
 var end=parseDate(state.date);end.setDate(end.getDate()+1);
 var start=new Date(end);start.setDate(start.getDate()-statsDays);
 var prevStart=new Date(start);prevStart.setDate(prevStart.getDate()-statsDays);
 statsSegs=await fetchRange(start,end);
 statsPrevSegs=await fetchRange(prevStart,start);
 $("loading").hidden=true;
 renderPrevCompare();renderMonthly();
}
function renderPrevCompare(){
 if(!statsSegs||!statsPrevSegs)return;
 var sum=function(list){var m={};list.forEach(function(s){
  var k=s.domain||s.app;m[k]=(m[k]||0)+s.sec});return m};
 var cur=sum(statsSegs),prev=sum(statsPrevSegs);
 var keys={};Object.keys(cur).concat(Object.keys(prev)).forEach(function(k){keys[k]=1});
 var rows=Object.keys(keys).map(function(k){
  return{name:k,diff:(cur[k]||0)-(prev[k]||0)}})
  .filter(function(r){return Math.abs(r.diff)>=60})
  .sort(function(a,b){return Math.abs(b.diff)-Math.abs(a.diff)}).slice(0,10);
 var max=rows.length?Math.max.apply(null,rows.map(function(r){return Math.abs(r.diff)})):1;
 var catSum=function(list){var m={};list.forEach(function(s){
  var k=categoryOf(s).name;m[k]=(m[k]||0)+s.sec});return m};
 var curCat=catSum(statsSegs),prevCat=catSum(statsPrevSegs);
 var catRows=CATEGORIES.map(function(c){
  return{name:c.name,color:c.color,diff:(curCat[c.name]||0)-(prevCat[c.name]||0)}})
  .filter(function(r){return Math.abs(r.diff)>=60});
 var catMax=catRows.length?Math.max.apply(null,catRows.map(function(r){return Math.abs(r.diff)})):1;
 $("prev-compare").innerHTML="<h3 style='font-size:15px'>カテゴリ増減</h3>"
  +catRows.map(function(r){
   return '<div class="row"><div class="name"><b>'+esc(r.name)+"</b>"
    +'<div class="bar"><i style="width:'+Math.round(Math.abs(r.diff)/catMax*100)
    +'%;background:'+r.color+'"></i></div></div>'
    +'<div class="time">'+(r.diff>=0?"+":"−")+fmt(Math.abs(r.diff))+"</div></div>"}).join("")
  +"<h3 style='font-size:15px'>前期間との増減</h3>"
  +rows.map(function(r){
   return '<div class="row"><div class="name"><b>'+esc(displayName(r.name))+"</b>"
    +'<div class="bar"><i style="width:'+Math.round(Math.abs(r.diff)/max*100)
    +'%;background:'+(r.diff>=0?"#ff375f":"#30d158")+'"></i></div></div>'
    +'<div class="time">'+(r.diff>=0?"+":"−")+fmt(Math.abs(r.diff))+"</div></div>"}).join("");
}
function renderMonthly(){
 if(!statsSegs)return;
 var canvas=$("monthly"),ctx=canvas.getContext("2d");
 ctx.clearRect(0,0,canvas.width,canvas.height);
 var byMonth={};
 statsSegs.forEach(function(s){
  var k=s.start.getFullYear()+"-"+String(s.start.getMonth()+1).padStart(2,"0");
  byMonth[k]=(byMonth[k]||0)+s.sec});
 var entries=Object.entries(byMonth).sort();window.__monthlyEntries=entries;
 var max=Math.max(60,Math.max.apply(null,entries.map(function(e){return e[1]}).concat([0])));
 var bw=(canvas.width-64)/Math.max(1,entries.length);
 ctx.fillStyle="rgba(140,140,145,.95)";ctx.font="11px sans-serif";ctx.textAlign="center";
 entries.forEach(function(e,i){
  var h=(canvas.height-48)*e[1]/max;
  ctx.fillStyle="#0a84ff";ctx.beginPath();
  ctx.fillRect(56+i*bw+2,canvas.height-24-h,bw-4,h);
  ctx.fillStyle="rgba(140,140,145,.95)";
  ctx.fillText(e[0].slice(5)+"月",56+i*bw+bw/2,canvas.height-6);
 });
}
document.querySelectorAll("#stats-period button").forEach(function(b){
 b.addEventListener("click",function(){
  statsDays=Number(b.dataset.days);
  document.querySelectorAll("#stats-period button").forEach(function(x){
   x.setAttribute("aria-pressed",String(x===b))});
  loadStats();
 })});
$("stats-range").addEventListener("click",async function(){
 var from=$("stats-from").value,to=$("stats-to").value;
 if(!from||!to)return;
 statsDays=Math.max(1,Math.round((parseDate(to)-parseDate(from))/86400000)+1);
 state.date=to;await loadStats();
});
// デバイス複数選択
function renderDeviceChecks(){
 var devices=[];state.segs.forEach(function(s){
  if(devices.indexOf(s.device)<0)devices.push(s.device)});
 if(!checkedDevices)checkedDevices=new Set(devices);
 devices.forEach(function(d){
  if(!checkedDevices.has(d)&&!window.__uncheckedDevices?.has(d))checkedDevices.add(d)});
 $("device-checks").innerHTML=devices.map(function(d){
  return '<label class="check" style="margin:0"><input type="checkbox" data-device-check="'+esc(d)+'"'
   +(checkedDevices.has(d)?" checked":"")+"> "+esc(d)+"</label>"}).join("");
 document.querySelectorAll("[data-device-check]").forEach(function(cb){
  cb.addEventListener("change",function(){
   window.__uncheckedDevices=window.__uncheckedDevices||new Set();
   if(cb.checked){checkedDevices.add(cb.dataset.deviceCheck);
    window.__uncheckedDevices.delete(cb.dataset.deviceCheck)}
   else{checkedDevices.delete(cb.dataset.deviceCheck);
    window.__uncheckedDevices.add(cb.dataset.deviceCheck)}
   render();
  })});
}
// 日付ストリップ
function renderDateStrip(){
 var base=parseDate(state.date),html="";
 for(var i=-15;i<=15;i++){
  var d=new Date(base);d.setDate(d.getDate()+i);
  var key=fmtDate(d);
  html+='<button data-strip="'+key+'" style="flex:none;border:0;border-radius:999px;padding:8px 12px;min-height:44px;cursor:pointer;font:inherit;'
   +(key===state.date?"background:var(--accent);color:#fff;font-weight:600":"background:var(--seg);color:var(--text)")
   +'">'+(d.getMonth()+1)+"/"+d.getDate()+"</button>";
 }
 $("date-strip").innerHTML=html;
 document.querySelectorAll("[data-strip]").forEach(function(b){
  b.addEventListener("click",function(){state.date=b.dataset.strip;fetchSegs()})});
 var active=document.querySelector('[data-strip="'+state.date+'"]');
 if(active){var strip=$("date-strip");
  strip.scrollLeft=active.getBoundingClientRect().left
   -strip.getBoundingClientRect().left+strip.scrollLeft
   -strip.clientWidth/2+active.clientWidth/2;}
}
// カレンダーピンチズーム（Ctrl+ホイール／ピンチ）
var calScale=40;
var zoomPending=false;
function setCalScale(v){
 var grid=$("calgrid");
 calScale=Math.min(11520,Math.max(10,v));
 if(zoomPending)return;zoomPending=true;
 requestAnimationFrame(function(){zoomPending=false;renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}))});
}
$("cal-date").value=state.date;
$("cal-date").addEventListener("change",function(){
 state.date=$("cal-date").value;fetchSegs()});
$("cal-today").addEventListener("click",function(){
 state.date=todayStr();$("cal-date").value=state.date;fetchSegs()});
document.addEventListener("gesturestart",function(e){e.preventDefault()});
var gestureScale=null;
$("calgrid").addEventListener("mouseleave",function(){$("chart-tip").hidden=true});
$("calgrid").addEventListener("gesturechange",function(e){
 e.preventDefault();
 if(gestureScale===null)gestureScale=calScale;
 setCalScale(gestureScale*e.scale);
});
$("calgrid").addEventListener("gestureend",function(){gestureScale=null});
$("cal-zoom-in").addEventListener("click",function(){animateCalScale(calScale*1.5)});
$("cal-zoom-out").addEventListener("click",function(){animateCalScale(calScale/1.5)});
function animateCalScale(target){
 var grid=$("calgrid"),inner=grid.lastElementChild;
 var startScale=calScale,startTime=performance.now();
 var savedScroll=grid.scrollTop;
 function step(now){
  var t=Math.min(1,(now-startTime)/220);
  var eased=1-Math.pow(1-t,3);
  var scale=startScale+(target-startScale)*eased;
  if(inner){inner.style.transformOrigin="0 "+(grid.scrollTop+grid.clientHeight/2)+"px";
   inner.style.transform="scaleY("+(scale/startScale)+")"}
  if(t<1)requestAnimationFrame(step);
  else{calScale=target;renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}));
   grid.scrollTop=(savedScroll+grid.clientHeight/2)*(target/startScale)-grid.clientHeight/2}
 }
 requestAnimationFrame(step);
}
var pinchDist=null,pinchScale=null,pinchMidY=null;
$("calgrid").addEventListener("touchmove",function(e){
 if(e.touches.length!==2)return;
 e.preventDefault();
 var dx=e.touches[0].clientX-e.touches[1].clientX;
 var dy=e.touches[0].clientY-e.touches[1].clientY;
 var dist=Math.hypot(dx,dy);
 var midY=(e.touches[0].clientY+e.touches[1].clientY)/2;
 if(pinchDist===null){pinchDist=dist;pinchScale=calScale;pinchMidY=midY;return}
 $("calgrid").scrollTop-=midY-pinchMidY;pinchMidY=midY;
 calScale=Math.min(11520,Math.max(10,pinchScale*dist/pinchDist));
 var inner=$("calgrid").lastElementChild;
 if(inner){inner.style.transformOrigin="0 "+($("calgrid").scrollTop+$("calgrid").clientHeight/2)+"px";
  inner.style.transform="scaleY("+(calScale/pinchScale)+")"}
},{passive:false});
$("calgrid").addEventListener("touchend",function(){
 if(pinchDist!==null){var st=$("calgrid").scrollTop;
  renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}));$("calgrid").scrollTop=(st+$("calgrid").clientHeight/2)*(calScale/pinchScale)-$("calgrid").clientHeight/2}
 pinchDist=null;pinchScale=null;pinchMidY=null});
$("calgrid").addEventListener("wheel",function(e){
 if(!e.ctrlKey)return;
 e.preventDefault();
 var grid=$("calgrid"),rect=grid.getBoundingClientRect();
 var cursorY=e.clientY-rect.top;
 var oldScale=calScale;
 calScale=Math.min(11520,Math.max(10,calScale*Math.exp(-e.deltaY*0.01)));
 grid.scrollTop=(grid.scrollTop+cursorY)*(calScale/oldScale)-cursorY;
 if(zoomPending)return;
 zoomPending=true;
 requestAnimationFrame(function(){zoomPending=false;renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}))});
},{passive:false});
// プルリフレッシュ
var pullStartY=null;
document.addEventListener("touchstart",function(e){
 if(window.scrollY===0)pullStartY=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",function(e){
 if(pullStartY!==null&&e.changedTouches[0].clientY-pullStartY>90)fetchSegs();
 pullStartY=null},{passive:true});
function renderTimeline(segs){
 var list=segs.slice().sort(function(a,b){return b.start-a.start}).slice(0,100);
 $("timeline").innerHTML=list.map(function(s){
  var t=function(d){return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
  return '<div class="row"><div class="icon" style="background:'+categoryOf(s).color+';width:12px;height:12px;border-radius:50%"></div>'
   +'<div class="name"><b>'+esc(displayName(s.domain||s.app))+'</b><span>'+t(s.start)+"–"+t(s.end)+" · "+esc(s.device)+'</span></div>'
   +'<div class="time">'+fmt(s.sec)+"</div></div>"}).join("")||'<p class="note">記録がありません。</p>';
}
var calMode="1";
document.querySelectorAll("[data-cal]").forEach(function(b){
 b.addEventListener("click",function(){
  calMode=b.dataset.cal;
  if(calMode==="3"||calMode==="7"||calMode==="month"){
   var days=calMode==="month"?31:Number(calMode);
   var start=parseDate(state.date);
   var end=new Date(start);end.setDate(end.getDate()+days);
   fetchRange(start,end).then(function(segs){
    var keys={};state.segs.forEach(function(x){keys[x.start.getTime()+"-"+x.app]=1});
    segs.forEach(function(x){
     if(!keys[x.start.getTime()+"-"+x.app])state.segs.push(x)});
    renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}));
   });
  }
  document.querySelectorAll("[data-cal]").forEach(function(x){
   x.setAttribute("aria-pressed",String(x.dataset.cal===calMode))});
  renderCalGrid(state.segs.filter(function(s){return !/carousel|springboard|NanoClock|clock|PosterBoard/.test(s.appId||s.app)}));
 })});
function renderCalMonth(segs){
 var dayStart=parseDate(state.date);
 var first=new Date(dayStart.getFullYear(),dayStart.getMonth(),1);
 var startDow=(first.getDay()+6)%7;
 var daysInMonth=new Date(dayStart.getFullYear(),dayStart.getMonth()+1,0).getDate();
 var byDay={};
 segs.forEach(function(s){
  var key=fmtDate(s.start);
  if(!byDay[key])byDay[key]={total:0,cats:{}};
  byDay[key].total+=s.sec;
  var c=categoryOf(s);byDay[key].cats[c.name]=(byDay[key].cats[c.name]||0)+s.sec;
 });
 var html='<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;padding:8px">';
 ["月","火","水","木","金","土","日"].forEach(function(d){
  html+='<div style="text-align:center;font-size:11px;color:var(--muted)">'+d+"</div>"});
 for(var i=0;i<startDow;i++)html+="<div></div>";
 for(var d=1;d<=daysInMonth;d++){
  var date=new Date(dayStart.getFullYear(),dayStart.getMonth(),d);
  var info=byDay[fmtDate(date)]||{total:0,cats:{}};
  var areas=Object.entries(info.cats).map(function(e){
   var cat=CATEGORIES.filter(function(c){return c.name===e[0]})[0];
   return '<i style="display:block;height:'+(info.total?e[1]/info.total*100:0)+'%;background:'+(cat?cat.color:"#8e8e93")+'"></i>'}).join("");
  html+='<button data-calday="'+fmtDate(date)+'" style="border:0;background:var(--card);border-radius:8px;padding:4px;min-height:64px;text-align:left;cursor:pointer;color:var(--text);font:inherit">'
   +'<b style="font-size:12px">'+d+"</b>"
   +'<span style="display:block;height:28px;border-radius:4px;overflow:hidden;background:var(--seg);margin:3px 0">'+areas+"</span>"
   +'<span style="font-size:10px;color:var(--muted)">'+(info.total?fmt(info.total):"")+"</span></button>";
 }
 html+="</div>";
 $("calgrid").innerHTML=html;
 document.querySelectorAll("[data-calday]").forEach(function(b){
  b.addEventListener("click",function(){
   state.date=b.dataset.calday;calMode="1";fetchSegs();showPage("today")})});
}
function renderCalGrid(segs){
 if(calMode==="month"){renderCalMonth(segs);return}
 var devices=[];segs.forEach(function(s){if(devices.indexOf(s.device)<0)devices.push(s.device)});devices.sort(deviceSort);
 var dayStart=parseDate(state.date);
 var dayCount=calMode==="3"?3:calMode==="7"?7:1;
 var html="";
 var header='<div style="position:sticky;top:0;z-index:5;background:var(--seg)"><div style="display:flex;margin-left:48px">';
 for(var di=0;di<dayCount;di++){
  var hd=new Date(dayStart);hd.setDate(hd.getDate()+di);
  var isToday=fmtDate(hd)===todayStr();
  header+='<div style="flex:1;text-align:center;padding:6px 0">'
   +'<div style="font-size:11px;color:var(--muted)">'+["日","月","火","水","木","金","土"][hd.getDay()]+"</div>"
   +'<div style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;font-size:18px;'
   +(isToday?"background:var(--accent);color:#fff;font-weight:700":"")+'">'+hd.getDate()+"</div></div>";
 }
 header+="</div>";
 header+='<div style="display:flex;margin-left:48px">'
  +devices.map(function(d){
    return '<div style="flex:1;text-align:center;font-size:11px;font-weight:600;color:var(--muted);padding:4px 0;border-left:1px solid var(--line);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(d)+"</div>"}).join("")
  +"</div></div>";
 for(var h=0;h<24;h++){html+='<div style="position:absolute;left:44px;right:0;top:'+(h*calScale)+'px;height:'+calScale+'px;border-top:1px solid rgba(140,140,145,.45)"></div>'
  +'<div style="position:absolute;left:4px;top:'+(h*calScale+2)+'px;font-size:10px;color:var(--muted)">'+h+':00</div>'}
 segs.forEach(function(s){
  var dayIndex0=Math.floor((s.start-dayStart)/86400000);
  var startMin=(s.start-dayStart)/60000-dayIndex0*1440;
  var endMin=(s.end-dayStart)/60000-dayIndex0*1440;
  if(endMin<0||startMin>1440)return;
  var dayIndex=Math.floor((s.start-dayStart)/86400000);
  if(dayIndex<0||dayIndex>=dayCount)return;
  var lane=Math.max(0,devices.indexOf(s.device));
  var lanes=Math.max(1,devices.length)*dayCount;
  var left=48+(dayIndex*devices.length+lane)*(100/lanes)*0.92;
  html+='<div data-cal-tip="'+esc(displayName(s.domain||s.app)+"|"+s.device+"|"
   +String(s.start.getHours()).padStart(2,"0")+":"+String(s.start.getMinutes()).padStart(2,"0")
   +"–"+String(s.end.getHours()).padStart(2,"0")+":"+String(s.end.getMinutes()).padStart(2,"0")
   +"|"+fmt(s.sec)+"|"+categoryOf(s).name)+'" style="position:absolute;overflow:hidden;color:#fff;font-size:11px;font-weight:600;padding:2px 6px;box-sizing:border-box;top:'+(Math.max(0,startMin)/60*calScale)+'px;height:'+Math.max(1,(Math.min(1440,endMin)-Math.max(0,startMin))/60*calScale)+'px;left:calc(48px + '+(dayIndex*devices.length+lane)+' * (100% - 48px) / '+lanes+');width:calc((100% - 48px) / '+lanes+' - 4px);background:'+categoryOf(s).color+';border-radius:0;opacity:.92">'+(((Math.min(1440,endMin)-Math.max(0,startMin))/60*calScale)>16?esc(displayName(s.domain||s.app)):'')+"</div>";
 });
 var now=new Date();
 if(state.date===todayStr()){var nm=(now-dayStart)/60000;
  html+='<div style="position:absolute;left:44px;right:0;top:'+(nm/60*calScale)+'px;height:2px;background:#ff3b30"></div>'
   +'<div style="position:absolute;left:38px;top:'+(nm/60*calScale-5)+'px;width:12px;height:12px;border-radius:50%;background:#ff3b30"></div>'}
 $("calgrid").innerHTML=header
  +'<div style="position:relative;height:'+(24*calScale)+'px">'+html+"</div>";
 var gridEl=$("calgrid");
 var focusMin=state.date===todayStr()?(new Date()-dayStart)/60000:9*60;
 if(!window.__calScrolled){gridEl.scrollTop=Math.max(0,focusMin/60*calScale-120);window.__calScrolled=true}
}
function renderAnalysis(allSegs,totalAll){
 var targetSel=$("stats-target"),deviceSel=$("stats-device");
 var apps={};allSegs.forEach(function(s){apps[s.domain||s.app]=1});
 var devices={};allSegs.forEach(function(s){devices[s.device]=1});
 var curTarget=targetSel.value||"all",curDevice=deviceSel.value||"all";
 targetSel.innerHTML='<option value="all">すべての対象</option>'
  +CATEGORIES.map(function(c){return '<option value="cat:'+esc(c.name)+'">'+esc(c.name)+"</option>"}).join("")
  +Object.keys(apps).sort().map(function(a){return '<option value="app:'+esc(a)+'">'+esc(displayName(a))+"</option>"}).join("");
 deviceSel.innerHTML='<option value="all">すべてのデバイス</option>'
  +Object.keys(devices).sort().map(function(d){return '<option value="'+esc(d)+'">'+esc(d)+"</option>"}).join("");
 targetSel.value=[...targetSel.options].some(function(o){return o.value===curTarget})?curTarget:"all";
 deviceSel.value=[...deviceSel.options].some(function(o){return o.value===curDevice})?curDevice:"all";
 var segs=allSegs.filter(function(s){
  if(deviceSel.value!=="all"&&s.device!==deviceSel.value)return false;
  if(targetSel.value.indexOf("cat:")===0)return categoryOf(s).name===targetSel.value.slice(4);
  if(targetSel.value.indexOf("app:")===0)return (s.domain||s.app)===targetSel.value.slice(4);
  return true;
 });
 var total=segs.reduce(function(a,s){return a+s.sec},0);
 var days=state.mode==="week"?7:1;
 var byDevice={},byCat={};
 segs.forEach(function(s){
  byDevice[s.device]=(byDevice[s.device]||0)+s.sec;
  var c=categoryOf(s).name;byCat[c]=(byCat[c]||0)+s.sec;
 });
 var longest=segs.reduce(function(a,s){return Math.max(a,s.sec)},0);
 $("analysis").innerHTML=[
  [fmt(total/days),"1日平均"],[segs.length+" 回","セッション"],
  [fmt(longest),"最長セッション"],
  [fmt(total*365/Math.max(1,days)),"年換算"]
 ].map(function(e){return '<div class="stat"><b>'+e[0]+"</b><span>"+e[1]+"</span></div>"}).join("");
 var barRows=function(obj){
  var entries=Object.entries(obj).sort(function(a,b){return b[1]-a[1]});
  var max=entries.length?entries[0][1]:1;
  return entries.map(function(e){
   return '<div class="row"><div class="name"><b>'+esc(e[0])+'</b>'
    +'<div class="bar"><i style="width:'+Math.round(e[1]/max*100)+'%;background:var(--accent)"></i></div></div>'
    +'<div class="time">'+fmt(e[1])+"</div></div>"}).join("");
 };
 $("by-device").innerHTML=barRows(byDevice);
 var byFocus={};segs.forEach(function(s){if(s.focus&&s.focus!=="off")byFocus[s.focus]=(byFocus[s.focus]||0)+s.sec});
 $("by-focus").innerHTML=barRows(byFocus)||'<p class="note">記録がありません。</p>';
 var sorted=segs.slice().sort(function(a,b){return a.start-b.start});
 var overlapSec=0,switches=0,prevEnd=null,prevDevice=null;
 sorted.forEach(function(s){
  if(prevEnd&&s.start<prevEnd&&s.device!==prevDevice)overlapSec+=(Math.min(s.end,prevEnd)-s.start)/1000;
  if(prevDevice&&s.device!==prevDevice)switches++;
  if(!prevEnd||s.end>prevEnd){prevEnd=s.end;prevDevice=s.device}
 });
 $("overlap").innerHTML=[
  [fmt(overlapSec),"同時使用"],[switches+" 回","デバイス切り替え"],
  [fmt(Math.max(0,total-overlapSec)),"実経過換算"]
 ].map(function(e){return '<div class="stat"><b>'+e[0]+"</b><span>"+e[1]+"</span></div>"}).join("");
 $("by-category").innerHTML=barRows(byCat);
 var canvas=$("heatmap"),ctx=canvas.getContext("2d");
 ctx.clearRect(0,0,canvas.width,canvas.height);
 var grid=[];for(var d=0;d<7;d++){grid.push([]);for(var h=0;h<24;h++)grid[d].push(0)}
 segs.forEach(function(s){grid[(s.start.getDay()+6)%7][s.start.getHours()]+=s.sec});window.__heatmapGrid=grid;
 var max=1;grid.forEach(function(r){r.forEach(function(v){if(v>max)max=v})});
 var cw=(canvas.width-40)/24,ch=(canvas.height-30)/7;
 grid.forEach(function(r,d){r.forEach(function(v,h){
  ctx.fillStyle="rgba(10,132,255,"+(v?0.15+0.85*v/max:0.06)+")";
  ctx.beginPath();ctx.roundRect(36+h*cw+1,d*ch+1,cw-2,ch-2,3);ctx.fill();
 })});
 ctx.fillStyle="rgba(140,140,145,.95)";ctx.font="11px sans-serif";ctx.textAlign="right";
 ["月","火","水","木","金","土","日"].forEach(function(label,d){ctx.fillText(label,30,d*ch+ch/2+4)});
}
async function showAppDetail(name){
 try{
  if(!statsSegs||statsDays<30){
   var cacheKey="usage-30d-"+todayStr();
   var cached=null;
   try{cached=JSON.parse(localStorage.getItem(cacheKey)||"null")}catch(e){}
   if(cached&&cached.length){
    statsSegs=cached.map(function(s){s.start=new Date(s.start);s.end=new Date(s.end);return s});
   }else{
    var end=new Date();end.setHours(23,59,59,999);
    var start=new Date(end);start.setDate(start.getDate()-29);start.setHours(0,0,0,0);
    statsSegs=await fetchRange(start,end);
    try{localStorage.setItem(cacheKey,JSON.stringify(statsSegs))}catch(e){}
   }
   statsDays=30;
  }
  showAppDetailInner(name);
 }catch(e){showToast("詳細表示エラー: "+e.message)}
}
function showAppDetailInner(name){
 var segs=visible().filter(function(s){return (s.domain||s.app)===name});
 var total=segs.reduce(function(a,s){return a+s.sec},0);
 $("detail-title").textContent=displayName(name)+" · "+fmt(total);
 var hours=new Array(24).fill(0);
 segs.forEach(function(s){hours[s.start.getHours()]+=s.sec});
 var canvas=$("detail-chart"),ctx=canvas.getContext("2d");
 ctx.clearRect(0,0,canvas.width,canvas.height);
 var max=Math.max(60,Math.max.apply(null,hours));
 var bw=(canvas.width-64)/24;
 ctx.strokeStyle="rgba(140,140,145,.35)";ctx.fillStyle="rgba(140,140,145,.95)";
 ctx.font="11px sans-serif";ctx.textAlign="right";
 for(var gi=0;gi<=2;gi++){var gy=(canvas.height-24)-(canvas.height-48)*gi/2;
  ctx.beginPath();ctx.moveTo(48,gy);ctx.lineTo(canvas.width-8,gy);ctx.stroke();
  ctx.fillText(Math.round(max/60*gi/2)+"分",44,gy+4)}
 hours.forEach(function(v,h){if(!v)return;
  var bh=(canvas.height-48)*v/max;
  ctx.fillStyle="#bf5af2";ctx.beginPath();
  ctx.roundRect(56+h*bw+2,canvas.height-24-bh,bw-4,bh,3);ctx.fill()});
 var peak=hours.indexOf(Math.max.apply(null,hours));
 var longest=segs.reduce(function(a,s){return Math.max(a,s.sec)},0);
 $("detail-stats").innerHTML=[
  [segs.length+" 回","セッション"],[fmt(segs.length?total/segs.length:0),"平均"],
  [fmt(longest),"最長"],[peak+"時","ピーク"]
 ].map(function(e){return '<div class="stat"><b>'+e[0]+"</b><span>"+e[1]+"</span></div>"}).join("");
 var byDevice={};segs.forEach(function(s){byDevice[s.device]=(byDevice[s.device]||0)+s.sec});
 $("detail-devices").innerHTML=Object.entries(byDevice).map(function(e){
  return '<div class="row"><div class="name"><b>'+esc(e[0])+'</b></div><div class="time">'+fmt(e[1])+"</div></div>"}).join("");
 var byDay={};
 var dailySource=(statsSegs&&statsSegs.length?statsSegs:segs).filter(function(x){return (x.domain||x.app)===name});
 dailySource.forEach(function(s){var k=fmtDate(s.start);byDay[k]=(byDay[k]||0)+s.sec});
 var dayKeys=[];for(var di=29;di>=0;di--){var dd=new Date();dd.setDate(dd.getDate()-di);dayKeys.push(fmtDate(dd))}
 var dc=$("detail-daily"),dctx=dc.getContext("2d");
 dctx.clearRect(0,0,dc.width,dc.height);
 var entries=dayKeys.map(function(k){return [k,byDay[k]||0]});
 var dmax=Math.max(60,Math.max.apply(null,entries.map(function(e){return e[1]}).concat([0])));
 var dbw=(dc.width-64)/Math.max(1,entries.length);
 entries.forEach(function(e,i){
  var h=(dc.height-40)*e[1]/dmax;
  dctx.fillStyle="#0a84ff";dctx.beginPath();
  dctx.roundRect(56+i*dbw+2,dc.height-20-h,dbw-4,h,3);dctx.fill();
 });
 window.__detailHours=hours;window.__detailEntries=entries;
 var modal=$("app-detail");document.body.appendChild(modal);modal.hidden=false;modal.style.visibility="visible";modal.style.setProperty("display","flex","important");
}
function renderApps(segs){
 var byApp=new Map();
 segs.forEach(function(s){
  var key=displayName(s.domain||s.app);
  if(!byApp.has(key))byApp.set(key,{name:key,app:s.app,sec:0,count:0,color:categoryOf(s).color});
  var a=byApp.get(key);a.sec+=s.sec;a.count++;
 });
 var apps=[...byApp.values()].sort(function(a,b){return b.sec-a.sec}).slice(0,15);
 var max=apps.length?apps[0].sec:1;
 $("apps").innerHTML=apps.length?apps.map(function(a){
  return '<div class="row" data-app="'+esc(a.name)+'" style="cursor:pointer">'+iconHtml(a)
   +'<div class="name"><b>'+esc(displayName(a.name))+'</b><span>'+a.count+' 回</span>'
   +'<div class="bar"><i style="width:'+Math.round(a.sec/max*100)+'%;background:'+a.color+'"></i></div></div>'
   +'<div class="time">'+fmt(a.sec)+"</div></div>"}).join("")
  :'<p class="note">記録がありません。</p>';
 document.querySelectorAll("[data-app]").forEach(function(row){
  row.addEventListener("click",function(){showAppDetail(row.dataset.app)})});
}
function renderFocus(segs){
 var r=range();
 var dayStart=parseDate(state.date),dayEnd=new Date(dayStart);dayEnd.setDate(dayEnd.getDate()+1);
 var bands=segs.filter(function(s){return s.focus&&s.focus!=="off"&&s.start<dayEnd&&s.end>dayStart});
 var byMode=new Map();
 bands.forEach(function(s){byMode.set(s.focus,(byMode.get(s.focus)||0)+s.sec)});
 var html='<div class="focus-band">'+bands.map(function(s){
   var left=Math.max(0,(s.start-dayStart)/86400000*100);
   var width=Math.max(.3,(Math.min(s.end,dayEnd)-Math.max(s.start,dayStart))/86400000*100);
   return '<i title="'+esc(s.focus)+'" style="left:'+left+"%;width:"+width+'%"></i>'}).join("")+"</div>"
  +'<div class="hours"><span>0時</span><span>6時</span><span>12時</span><span>18時</span><span>24時</span></div>';
 html+=byMode.size?[...byMode.entries()].sort(function(a,b){return b[1]-a[1]}).map(function(e){
   return '<div class="row"><div class="icon" style="background:#5e5ce6">◐</div><div class="name"><b>'+esc(e[0])+'</b></div><div class="time">'+fmt(e[1])+"</div></div>"}).join("")
  :'<p class="note">この日の集中モード記録がありません。</p>';
 $("focus").innerHTML=html;
}
function drawBattery(){
 var canvas=$("battery"),ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
 ctx.clearRect(0,0,W,H);
 var dayStart=parseDate(state.date);
 var byDevice=new Map();
 state.segs.forEach(function(s){
  if(state.device!=="all"&&s.device!==state.device)return;
  var pct=parseFloat(s.battery);if(!isFinite(pct))return;
  if(s.start.toDateString()!==dayStart.toDateString())return;
  if(!byDevice.has(s.device))byDevice.set(s.device,[]);
  byDevice.get(s.device).push([(s.start-dayStart)/86400000,pct]);
  byDevice.get(s.device).push([(s.end-dayStart)/86400000,pct]);
 });
 var colors=["#30d158","#0a84ff","#ff453a","#bf5af2","#ff9f0a"];
 ctx.strokeStyle="rgba(140,140,145,.35)";ctx.fillStyle="rgba(140,140,145,.95)";ctx.font="11px sans-serif";
 [0,50,100].forEach(function(pct){var y=H-22-(H-36)*pct/100;
  ctx.beginPath();ctx.moveTo(38,y);ctx.lineTo(W-8,y);ctx.stroke();ctx.fillText(pct+"%",4,y+3)});
 for(var h=0;h<=24;h+=6)ctx.fillText(h+"時",38+(W-46)*h/24-8,H-5);
 var i=0,legend=[];
 byDevice.forEach(function(points,device){
  points.sort(function(a,b){return a[0]-b[0]});
  ctx.strokeStyle=colors[i%colors.length];ctx.lineWidth=2.5;ctx.beginPath();
  points.forEach(function(pt,j){var x=38+(W-46)*pt[0],y=H-22-(H-36)*pt[1]/100;
   j?ctx.lineTo(x,y):ctx.moveTo(x,y)});
  ctx.stroke();legend.push({device:device,color:colors[i%colors.length]});i++;
 });
 window.__batteryPts=[];
 byDevice.forEach(function(points,device){points.forEach(function(pt){
  window.__batteryPts.push({x:pt[0],label:device+" "+Math.floor(pt[0]*24)+":"+String(Math.floor(pt[0]*1440)%60).padStart(2,"0"),value:pt[1]})})});
 window.__batteryPts.sort(function(a,b){return a.x-b.x});
 $("battery-legend").innerHTML=legend.length?legend.map(function(l){
  return '<span style="margin-right:12px"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+l.color+';margin-right:5px"></i>'+esc(l.device)+"</span>"}).join("")
 :"この日のバッテリー記録がありません。";
}
function renderLayout(){
 var secs=Number($("layout-slider").value);
 var at=parseDate(state.date);at.setSeconds(secs);
 $("layout-time").textContent=String(Math.floor(secs/3600)).padStart(2,"0")+":"
  +String(Math.floor(secs/60)%60).padStart(2,"0")+":"+String(secs%60).padStart(2,"0");
 var segs=state.segs.filter(function(s){
  return s.bounds.every(Number.isFinite)&&s.bounds[2]>0
   &&s.start.toDateString()===at.toDateString()&&s.start<=at});
 var latest=new Map();segs.forEach(function(s){latest.set(s.app,s)});
 var rects=[...latest.values()];
 var maxX=Math.max(1512,Math.max.apply(null,rects.map(function(s){return Math.max(s.bounds[0]+s.bounds[2],s.screen?s.screen[0]:0)}).concat([0])));
 var maxY=Math.max(982,Math.max.apply(null,rects.map(function(s){return Math.max(s.bounds[1]+s.bounds[3],s.screen?s.screen[1]:0)}).concat([0])));
 var box=$("layout");box.style.aspectRatio=maxX+"/"+maxY;
 var active=rects.find(function(s){return s.start<=at&&at<s.end});
 box.innerHTML=rects.map(function(s){
  var b=s.bounds,isActive=s===active;
  return '<div title="'+esc(s.app)+'" style="position:absolute;left:'+(b[0]/maxX*100)+"%;top:"+(b[1]/maxY*100)
   +"%;width:"+(b[2]/maxX*100)+"%;height:"+(b[3]/maxY*100)
   +"%;border:2px solid "+(isActive?"var(--accent)":"var(--line)")
   +";background:"+(isActive?"rgba(10,132,255,.25)":"rgba(140,140,145,.12)")
   +';border-radius:8px;padding:4px;font-size:11px;overflow:hidden">'+esc(s.domain||s.app)+"</div>"}).join("");
 $("layout-note").textContent=rects.length
  ?"その時刻までに現れたウィンドウ "+rects.length+" 件。青い枠が前面です。"+(active&&active.battery?" バッテリー "+active.battery:"")
  :"この日の配置記録がありません。";
}
function renderStats(segs,total){
 var sns=segs.filter(function(s){return categoryOf(s).name==="SNS"})
  .reduce(function(a,s){return a+s.sec},0);
 var longest=segs.reduce(function(a,s){return Math.max(a,s.sec)},0);
 var days=state.mode==="week"?7:1;
 var items=[
  [fmt(total/days),"1日平均"],[fmt(sns),"SNS"],[segs.length+" 回","切り替え"],
  [fmt(longest),"最長セッション"],[fmt(total/days*365),"年換算（1日平均から）"]
 ];
 $("stats").innerHTML=items.map(function(i){
  return '<div class="stat"><b>'+esc(i[0])+"</b><span>"+esc(i[1])+"</span></div>"}).join("");
}
function statsJson(segs,total){
 var byApp={},byCategory={},byDevice={},byFocus={};
 segs.forEach(function(s){
  var key=displayName(s.domain||s.app);byApp[key]=(byApp[key]||0)+Math.round(s.sec);
  var c=categoryOf(s).name;byCategory[c]=(byCategory[c]||0)+Math.round(s.sec);
  byDevice[s.device]=(byDevice[s.device]||0)+Math.round(s.sec);
  if(s.focus)byFocus[s.focus]=(byFocus[s.focus]||0)+Math.round(s.sec);
 });
 var r=range();
 return{schema:"app-usage-stats/v1",mode:state.mode,date:state.date,device:state.device,
  range:{start:r.start.toISOString(),end:r.end.toISOString()},
  total_seconds:Math.round(total),sessions:segs.length,
  by_app_seconds:byApp,by_category_seconds:byCategory,
  by_device_seconds:byDevice,by_focus_seconds:byFocus};
}
// --- 操作 ---
document.querySelectorAll("[data-mode]").forEach(function(b){
 b.addEventListener("click",function(){state.mode=b.dataset.mode;fetchSegs()})});
$("date").addEventListener("click",function(){
 var input=$("date"); if(input.showPicker)input.showPicker(); else input.focus();
});
$("date").addEventListener("change",function(){state.date=$("date").value||todayStr();fetchSegs()});
$("today").addEventListener("click",function(){state.date=todayStr();fetchSegs()});
function shift(days){var d=parseDate(state.date);d.setDate(d.getDate()+days*(state.mode==="month"?30:state.mode==="week"?7:1));
 state.date=fmtDate(d);fetchSegs()}
$("prev").addEventListener("click",function(){shift(-1)});
$("next").addEventListener("click",function(){shift(1)});
$("exclude-idle").addEventListener("change",render);
$("layout-slider").addEventListener("input",renderLayout);
var layoutTimer=null;
$("layout-play").addEventListener("click",function(){
 if(layoutTimer){clearInterval(layoutTimer);layoutTimer=null;$("layout-play").textContent="再生";return}
 $("layout-play").textContent="停止";
 layoutTimer=setInterval(function(){var sl=$("layout-slider");
  sl.value=(Number(sl.value)+60)%86400;renderLayout()},200);
});
$("signin-btn").addEventListener("click",async function(){
 await requestToken(true);fetchSegs()});
$("stats-target").addEventListener("change",render);
$("stats-device").addEventListener("change",render);
$("detail-chart").addEventListener("pointermove",function(e){
 var rect=e.target.getBoundingClientRect();
 var idx=Math.floor((e.clientX-rect.left)/rect.width*24);
 if(idx<0||idx>23)return;
 var tip=$("chart-tip");
 tip.innerHTML='<div style="font-weight:700">'+idx+'時</div><div>'+fmt((window.__detailHours||[])[idx]||0)+"</div>";
 tip.hidden=false;tip.style.left=Math.min(innerWidth-180,e.clientX+12)+"px";tip.style.top=Math.max(8,e.clientY-16)+"px";
});
$("detail-daily").addEventListener("pointermove",function(e){
 var rect=e.target.getBoundingClientRect();
 var entries=window.__detailEntries||[];
 var idx=Math.floor((e.clientX-rect.left)/rect.width*entries.length);
 if(idx<0||idx>=entries.length)return;
 var tip=$("chart-tip");
 tip.innerHTML='<div style="font-weight:700">'+entries[idx][0]+'</div><div>'+fmt(entries[idx][1])+"</div>";
 tip.hidden=false;tip.style.left=Math.min(innerWidth-180,e.clientX+12)+"px";tip.style.top=Math.max(8,e.clientY-16)+"px";
});
function tipAt(e,html){var tip=$("chart-tip");tip.innerHTML=html;tip.hidden=false;
 tip.style.left=Math.min(innerWidth-200,e.clientX+12)+"px";tip.style.top=Math.max(8,e.clientY-16)+"px"}
$("monthly").addEventListener("pointermove",function(e){
 var entries=window.__monthlyEntries||[];if(!entries.length)return;
 var rect=e.target.getBoundingClientRect();
 var idx=Math.floor((e.clientX-rect.left)/rect.width*entries.length);
 if(idx<0||idx>=entries.length)return;
 tipAt(e,'<div style="font-weight:700">'+entries[idx][0]+'</div><div>'+fmt(entries[idx][1])+"</div>");
});
$("heatmap").addEventListener("pointermove",function(e){
 var grid=window.__heatmapGrid;if(!grid)return;
 var rect=e.target.getBoundingClientRect();
 var day=Math.floor((e.clientY-rect.top)/rect.height*7);
 var hour=Math.floor((e.clientX-rect.left)/rect.width*24);
 if(day<0||day>6||hour<0||hour>23)return;
 tipAt(e,'<div style="font-weight:700">'+["月","火","水","木","金","土","日"][day]+" "+hour+'時</div><div>'+fmt(grid[day][hour])+"</div>");
});
$("battery").addEventListener("pointermove",function(e){
 var pts=window.__batteryPts||[];if(!pts.length)return;
 var rect=e.target.getBoundingClientRect();
 var frac=((e.clientX-rect.left)/rect.width*720-38)/(720-46);
 var idx=0,best=1e9;pts.forEach(function(pt,i){var d=Math.abs(pt.x-frac);if(d<best){best=d;idx=i}});
 if(idx<0||idx>=pts.length)return;
 tipAt(e,'<div style="font-weight:700">'+pts[idx].label+'</div><div>'+pts[idx].value+"%</div>");
});
function closeDetail(){var m=$("app-detail");m.hidden=true;m.style.display="none";m.style.visibility="hidden"}
$("detail-close").addEventListener("click",closeDetail);
$("app-detail").addEventListener("click",function(e){if(e.target===$("app-detail"))closeDetail()});
var detailTouchY=null;
$("app-detail").addEventListener("touchstart",function(e){detailTouchY=e.touches[0].clientY},{passive:true});
$("app-detail").addEventListener("touchmove",function(e){
 if(detailTouchY!==null&&e.touches[0].clientY-detailTouchY>80){closeDetail();detailTouchY=null}
},{passive:true});
$("export-csv").addEventListener("click",function(){
 var rows=[["start","end","device","app","domain","seconds"]];
 visible().forEach(function(s){rows.push([s.start.toISOString(),s.end.toISOString(),s.device,s.app,s.domain,Math.round(s.sec)])});
 var blob=new Blob([rows.map(function(r){return r.join(",")}).join(String.fromCharCode(10))],{type:"text/csv"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="app-usage.csv";a.click();
});
$("export-json2").addEventListener("click",function(){
 var blob=new Blob([JSON.stringify(visible().map(function(s){return{start:s.start,end:s.end,device:s.device,app:s.app,domain:s.domain,seconds:Math.round(s.sec)}}),null,2)],{type:"application/json"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="app-usage.json";a.click();
});
$("copy-json").addEventListener("click",function(){
 var segs=visible(),total=segs.reduce(function(a,s){return a+s.sec},0);
 var text=JSON.stringify(statsJson(segs,total),null,2);
 $("json-preview").hidden=false;$("json-preview").textContent=text;
 navigator.clipboard&&navigator.clipboard.writeText(text);
});
$("download-json").addEventListener("click",function(){
 var segs=visible(),total=segs.reduce(function(a,s){return a+s.sec},0);
 var blob=new Blob([JSON.stringify(statsJson(segs,total),null,2)],{type:"application/json"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="usage-"+state.date+".json";a.click();URL.revokeObjectURL(a.href);
});
$("date").value=state.date;
fetchSegs();
</script>
</body>
</html>
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return new Response("ok");
    if (url.pathname === "/usage/api") {
      return Response.json({
        schema: "app-usage-stats/v1",
        description: "統計JSONは認証後に /usage?format=json&mode=day|week&date=YYYY-MM-DD&device=all|<device> で取得できます。カレンダー認証が必要なため、このエンドポイント自体はデータを返しません。",
        example: "/usage?format=json&mode=day&date=2026-12-27&device=all",
      });
    }
    if (url.pathname === "/usage") return new Response(USAGE_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    return new Response(HTML.replace('</head>','<script>window.__ICONS='+JSON.stringify(ICONS)+'</script></head>'), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
  }
};
