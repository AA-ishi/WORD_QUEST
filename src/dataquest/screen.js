import { DATAQUEST_CLIENT_SCRIPT, DATAQUEST_RESET_SCRIPT } from "./client.js";
import { DATAQUEST_CONFIG } from "./config.js";

const DATAQUEST_STYLES = `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
main {
  width: min(760px, 100%);
  margin: auto;
  padding: 28px 24px 52px;
}
.top {
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  text-decoration: none;
}
.eyebrow {
  margin: 48px 0 11px;
  color: var(--lime);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .16em;
}
h1 {
  margin: 0 0 12px;
  font-size: clamp(2.4rem, 8vw, 4rem);
  letter-spacing: -.07em;
}
.lead {
  margin: 0;
  color: var(--muted);
  line-height: 1.75;
}
.daily {
  margin: 25px 0;
  padding: 13px 15px;
  border: 1px solid rgba(182, 255, 112, .25);
  border-radius: 13px;
  color: #e5ffca;
  background: rgba(182, 255, 112, .08);
  font-size: .87rem;
}
.question {
  margin-top: 20px;
  padding: 21px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: rgba(18, 26, 53, .76);
}
.number {
  color: var(--cyan);
  font-size: .77rem;
  font-weight: 800;
  letter-spacing: .12em;
}
.question h2 {
  margin: 11px 0 16px;
  font-size: 1.2rem;
  line-height: 1.55;
}
.choices {
  display: grid;
  gap: 9px;
}
.choice {
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 13px;
  color: var(--text);
  font: inherit;
  text-align: left;
  background: rgba(8, 13, 30, .55);
  cursor: pointer;
}
.choice.selected {
  border-color: var(--cyan);
  background: rgba(88, 226, 255, .11);
}
.submit {
  width: 100%;
  margin-top: 24px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  color: #091024;
  font: inherit;
  font-weight: 800;
  background:
    linear-gradient(
      135deg,
      #b6ff70,
      #58e2ff);
  cursor: pointer;
  opacity: .45;
}
.submit:enabled {
  opacity: 1;
}
.result {
  margin-top: 24px;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: rgba(18, 26, 53, .76);
}
.result.success {
  border-color: rgba(182, 255, 112, .55);
}
.result h2 {
  margin: 0 0 10px;
}
.answer {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  line-height: 1.65;
}
.answer strong {
  color: var(--text);
}
.hidden {
  display: none;
}
.actions {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}
.action {
  width: 100%;
  padding: 15px;
  border: 1px solid var(--line);
  border-radius: 14px;
  color: var(--text);
  font: inherit;
  font-weight: 800;
  text-align: center;
  text-decoration: none;
  background: rgba(8, 13, 30, .55);
  cursor: pointer;
}
.action.primary {
  border: 0;
  color: #091024;
  background:
    linear-gradient(
      135deg,
      #b6ff70,
      #58e2ff);
}
.data-sources {
  margin-top: 42px;
  color: rgba(170, 181, 208, .68);
  font-size: .7rem;
  line-height: 1.75;
}
.data-sources a {
  color: inherit;
}
</style>`;

const DATAQUEST_DOCUMENT_START = [
  "<!doctype html>",
  '<html lang="ja">',
  "<head>",
  '<meta charset="UTF-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '<meta name="theme-color" content="#070b18">',
  "<title>DATA QUEST | WORD QUEST</title>",
].join("");

const DATAQUEST_DOCUMENT_BODY = [
  "</head>",
  "<body>",
  "<main>",
  '<a class="top" href="/">← WORD QUEST</a>',
  '<p class="eyebrow">DISCOVER SOCIETY</p>',
  "<h1>DATA QUEST</h1>",
  '<p class="lead">オープンデータから、社会の新しい一面を見つけよう。<br>',
  `今日の${DATAQUEST_CONFIG.questionCount}問に挑戦しよう。</p>`,
  '<p class="daily" id="daily">読み込み中…</p>',
  '<section id="quiz">',
  "</section>",
  '<button class="submit" id="submit" disabled>答え合わせをする</button>',
  '<section class="result hidden" id="result">',
  "</section>",
  '<footer class="data-sources">',
  "参考データ：<br>",
  "東京都オープンデータカタログ<br>",
  "新宿御苑公式サイト（事実情報をもとに作成）<br>",
  "e-Govデータポータル（環境省・厚生労働省の公開データ）<br>",
  '<a href="https://www.env.go.jp/nature/kisho/hozen/redlist/rank.html" ',
  'target="_blank" rel="noopener noreferrer">',
  "環境省「レッドリストのカテゴリー」",
  "</a><br>",
  "各提供元のオープンデータを集計し、",
  "WORD QUESTがクイズ用に加工して作成",
  "</footer>",
  "</main>",
].join("");

const DATAQUEST_DOCUMENT_END = [
  "</body>",
  "</html>",
].join("");

export function dataQuestScreen() {
  return [
    DATAQUEST_DOCUMENT_START,
    DATAQUEST_STYLES,
    DATAQUEST_DOCUMENT_BODY,
    DATAQUEST_RESET_SCRIPT,
    DATAQUEST_CLIENT_SCRIPT,
    DATAQUEST_DOCUMENT_END,
  ].join("");
}
