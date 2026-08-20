import { styles } from "./styles.js";
import { clientScripts } from "./client.js";
import { storageScripts } from "./storage.js";
import { fragmentStages } from "../content/fragmentMessages.js";
const writingTypes = [
  { icon: "✨", title: "文章を作る", description: "頭に浮かんだ言葉を並べて、文章を作ってみよう。" },
  { icon: "📝", title: "自分で文章を書く", description: "感想文やまとめなど、自分で書いた文章を少し整えよう。" },
  { icon: "⏱️", title: "FUN QUEST", description: "消えちゃう前に言葉を集める、文章作りのタイムトライアル！" }
];
export function writingTypeScreen() {
  const options = writingTypes.map((type) => `
    <button class="type-card" type="button" data-type="${type.title}" aria-pressed="false">
      <span class="type-icon">${type.icon}</span>
      <span class="type-copy">` +
    `<strong>${type.title}</strong>` +
    `<small>${type.description}</small>` +
    `</span>
      <span class="check" aria-hidden="true">✓</span>
    </button>`).join("");
  return `<!doctype html>
  <html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>文章の種類を選ぶ | WORD QUEST</title>
  ${styles.writingType}</head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress" aria-label="全5ステップ中の1ステップ目">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 1 / 5</p>` +
    `<h1>どんな文章を<br>書いてみる？</h1>` +
    `<p class="lead">QUESTの種類を選んでください。あとから変更もできます。</p>` +
    `<section class="types" aria-label="文章の種類">${options}</section>` +
    `<button class="next" id="next" type="button" disabled>選んで次へ</button>` +
    `<p class="hint" id="hint" aria-live="polite">` +
    `</p>` +
    `</main>${clientScripts.writingType}</body>` +
    `</html>`;
}
export function themeScreen(script = clientScripts.theme) {
  return `<!doctype html>
  <html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>テーマを入力 | WORD QUEST</title>
  ${styles.theme}
  </head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress" aria-label="全5ステップ中の2ステップ目">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 2 / 5</p>` +
    `<h1>何について<br>書いてみる？</h1>` +
    `<p class="lead">テーマは、ひとことでも大丈夫。思いつくままに書いてみよう。</p>` +
    `<p class="selected">選んだ種類：<strong id="writingType">読み込み中</strong>` +
    `</p>` +
    `<label for="theme">今回のテーマ</label>` +
    `<textarea id="theme" maxlength="200" placeholder="例：夏休みに家族と海へ行った思い出">` +
    `</textarea>` +
    `<p class="count">` +
    `<span id="count">0</span> / 200</p>` +
    `<div class="ideas">` +
    `<span>テーマのヒント</span>` +
    `<button class="idea" type="button">最近あったできごと</button>` +
    `<button class="idea" type="button">心に残った本や映画</button>` +
    `<button class="idea" type="button">好きなもの・好きな場所</button>` +
    `</div>` +
    `<div class="actions">` +
    `<button class="back" id="back" type="button">← 種類を選び直す</button>` +
    `<button class="next" id="next" type="button" disabled>テーマを決める</button>` +
    `</div>` +
    `<p class="hint" id="hint" aria-live="polite">` +
    `</p>` +
    `</main>${script}</body>` +
    `</html>`;
}
export function wordCardsScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>言葉を集める | WORD QUEST</title>${styles.wordCards}</head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress" aria-label="全5ステップ中の3ステップ目">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 3 / 5</p>` +
    `<h1>書きたい言葉を<br>集めよう</h1>` +
    `<p class="lead">単語でも短い文でも大丈夫。あなたが使いたい言葉を、そのままカードにして並べます。</p>` +
    `<div class="add">` +
    `<input id="word" maxlength="80" placeholder="例：海がきれいだった">` +
    `<button id="add" type="button">追加</button>` +
    `</div>` +
    `<section class="cards" id="cards" aria-label="集めた言葉">` +
    `<p class="empty">言葉を追加すると、ここにカードが並びます。</p>` +
    `</section>` +
    `<p class="note">AIは、ここに並んだ言葉をもとに文章の形を整えるだけです。新しい内容や気持ちは追加しません。</p>` +
    `<button class="next" id="next" type="button" disabled>この言葉で文章にする</button>` +
    `<p class="message" id="message" aria-live="polite">` +
    `</p>` +
    `</main>${clientScripts.wordCards}</body>` +
    `</html>`;
}
export function funQuestScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>FUN QUEST | WORD QUEST</title>
  ${styles.funQuest}
  </head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/wordquest?step=1">` +
    `<span class="mark">FQ</span> WORD QUESTへ戻る</a>` +
    `<p class="eyebrow">TIME TRIAL / FUN QUEST</p>` +
    `<h1>消えちゃう前に<br>言葉をつかまえろ！</h1>` +
    `<p class="lead">時間内に言葉カードを集めて、文章にしよう。迷っていると、カードがしゅわ〜っと消えてしまうよ！</p>` +
    `<section class="settings">` +
    `<p class="settings-label">制限時間を選ぶ</p>` +
    `<div class="durations">` +
    `<button class="duration" data-seconds="15" aria-pressed="false" type="button">15秒</button>` +
    `<button class="duration" data-seconds="30" aria-pressed="true" type="button">30秒</button>` +
    `<button class="duration" data-seconds="45" aria-pressed="false" type="button">45秒</button>` +
    `</div>` +
    `<button class="start" id="start" type="button">タイムトライアル開始！</button>` +
    `</section>` +
    `<div class="timer-wrap">` +
    `<div>` +
    `<div class="timer-label">TIME LEFT</div>` +
    `<div class="timer" id="timer">30</div>` +
    `</div>` +
    `<p class="status" id="status">時間を選んで、スタートを押してください。</p>` +
    `</div>` +
    `<div class="add">` +
    `<input id="word" maxlength="80" placeholder="言葉や短い文を入力" disabled>` +
    `<button id="add" type="button" disabled>追加</button>` +
    `</div>` +
    `<section class="cards" id="cards" aria-label="集めた言葉カード">` +
    `<p class="empty">スタートすると、ここにカードを追加できます。</p>` +
    `</section>` +
    `<p class="rule">ゲームのルールとしてカードは2枚以上必要です。本人の言葉だけで、動き・気持ち・状態のある文章になれば成功！ AIは新しい内容や気持ちを足しません。</p>` +
    `<button class="submit" id="submit" type="button" disabled>消える前に文章にする！</button>` +
    `<section class="result" id="result" hidden>` +
    `<small>QUEST SUCCESS!</small>` +
    `<h2>言葉をつかまえました！</h2>` +
    `<p id="resultText">` +
    `</p>` +
    `<div class="result-actions">` +
    `<button id="retry" type="button">もう一度あそぶ</button>` +
    `<a href="/wordquest?step=1">WORD QUESTへ戻る</a>` +
    `</div>` +
    `</section>` +
    `</main>` +
    `<section class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" hidden>` +
    `<div class="dialog">` +
    `<div class="poof">💨</div>` +
    `<h2 id="modalTitle">カードが消えました！</h2>` +
    `<p id="modalMessage">` +
    `</p>` +
    `<button id="modalRetry" type="button">もう一度挑戦する</button>` +
    `</div>` +
    `</section>
  ${clientScripts.funQuest}</body>` +
    `</html>`;
}
export function reviewScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>文章を確認 | WORD QUEST</title>${styles.review}</head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress" aria-label="全5ステップ中の4ステップ目">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 4 / 5</p>` +
    `<h1>この文章は<br>あなたらしい？</h1>` +
    `<p class="lead">AIが整えた文章です。自分の言葉になっているか、正直に選んでください。</p>` +
    `<p class="draft" id="draft">文章を読み込んでいます…</p>` +
    `<p class="question">あなたの気持ちや言葉と合っていますか？</p>` +
    `<div class="choices">` +
    `<button class="choice" data-answer="yes" type="button">👍 合っている</button>` +
    `<button class="choice" data-answer="almost" type="button">🤔 少し違う</button>` +
    `<button class="choice" data-answer="no" type="button">😕 全然違う</button>` +
    `</div>` +
    `<p class="message" id="message" aria-live="polite">` +
    `</p>` +
    `</main>${clientScripts.review}</body>` +
    `</html>`;
}
export function reviewAndEditScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>文章を確認 | WORD QUEST</title>${styles.reviewEditor}</head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress" aria-label="全5ステップ中の4ステップ目">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 4 / 5</p>` +
    `<h1>この文章は<br>あなたらしい？</h1>` +
    `<p class="lead">あなたの言葉カードから整えた文章です。内容と気持ちが合っているかを確認してください。</p>` +
    `<p class="draft" id="draft">文章を読み込んでいます…</p>` +
    `<p class="question" id="question">あなたの気持ちや言葉と合っていますか？</p>` +
    `<div class="choices" id="choices">` +
    `<button class="choice" data-answer="yes" type="button">👍 合っている</button>` +
    `<button class="choice" data-answer="almost" type="button">🤔 少し違う</button>` +
    `<button class="choice" data-answer="no" type="button">😕 全然違う</button>` +
    `</div>` +
    `<section class="editor" id="editor">` +
    `<h2>言葉カードを見直そう</h2>` +
    `<p>追加・削除して、もう一度文章にします。修正はあと <strong id="remaining">3</strong> 回です。</p>` +
    `<div class="add">` +
    `<input id="word" maxlength="80" placeholder="追加したい言葉">` +
    `<button id="add" type="button">追加</button>` +
    `</div>` +
    `<div class="cards" id="cards">` +
    `</div>` +
    `<button class="regenerate" id="regenerate" type="button">このカードでもう一度文章にする</button>` +
    `</section>` +
    `<p class="message" id="message" aria-live="polite">` +
    `</p>` +
    `</main>${clientScripts.reviewEditor}</body>` +
    `</html>`;
}
export function finalReviewScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>文章を確認 | WORD QUEST</title>${styles.finalReview}</head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 4 / 5</p>` +
    `<h1>この文章は<br>あなたらしい？</h1>` +
    `<p class="lead">あなたの言葉カードから整えた文章です。内容と気持ちが合っているかを確認してください。</p>` +
    `<p class="draft" id="draft">` +
    `</p>` +
    `<p class="question" id="question">あなたの気持ちや言葉と合っていますか？</p>` +
    `<div class="choices" id="choices">` +
    `<button class="button" data-answer="yes">👍 合っている</button>` +
    `<button class="button" data-answer="almost">🤔 少し違う</button>` +
    `<button class="button" data-answer="no">😕 全然違う</button>` +
    `</div>` +
    `<section class="editor" id="editor">` +
    `<h2>言葉カードを見直そう</h2>` +
    `<p>追加・削除して、もう一度文章にします。修正はあと <strong id="remaining">` +
    `</strong> 回です。</p>` +
    `<div class="add">` +
    `<input id="word" maxlength="80" placeholder="追加したい言葉">` +
    `<button id="add">追加</button>` +
    `</div>` +
    `<div class="cards" id="cards">` +
    `</div>` +
    `<button class="button primary" id="regenerate">このカードでもう一度文章にする</button>` +
    `</section>` +
    `<section class="save-area" id="saveArea">` +
    `<h2>My Questに文章を追加しますか？</h2>` +
    `<p>言葉の欠片はすでに獲得済みです。文章を残すかどうかを選んでください。</p>` +
    `<div class="save-choices">` +
    `<button class="button primary" id="save">追加する</button>` +
    `<button class="button" id="skip">今回は追加しない</button>` +
    `</div>` +
    `</section>` +
    `<p class="message" id="message" aria-live="polite">` +
    `</p>` +
    `</main>${storageScripts.finalReview}</body>` +
    `</html>`;
}
export function unifiedReviewScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>文章を確認 | WORD QUEST</title>
  ${styles.unifiedReview}
  </head>` +
    `<body>` +
    `<main class="shell">` +
    `<a class="top" href="/">` +
    `<span class="mark">WQ</span> WORD QUEST</a>` +
    `<div class="progress" aria-label="全5ステップ中の4ステップ目">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 4 / 5</p>` +
    `<h1>この文章は<br>あなたらしい？</h1>` +
    `<p class="lead" id="lead">AIが整えた文章です。内容と気持ちが合っているかを確認してください。</p>` +
    `<p class="draft" id="draft">` +
    `</p>` +
    `<p class="question" id="question">あなたの気持ちや言葉と合っていますか？</p>` +
    `<div class="choices" id="choices">` +
    `<button class="button" data-answer="yes" type="button">👍 合っている</button>` +
    `<button class="button" data-answer="almost" type="button">🤔 少し違う</button>` +
    `<button class="button" data-answer="no" type="button">😕 全然違う</button>` +
    `</div>
  <section class="editor" id="writingEditor">` +
    `<h2>文章を修正しよう</h2>` +
    `<p>表示されていた文章を直接直せます。修正して整えられるのは、あと <strong id="writingRemaining">` +
    `</strong> 回です。</p>` +
    `<textarea class="writing-editor" id="revisedText" maxlength="3000" aria-label="修正する文章">` +
    `</textarea>` +
    `<button class="button primary regenerate" id="repolish" type="button">文章を整える</button>` +
    `</section>
  <section class="editor" id="cardEditor">` +
    `<h2>言葉カードを見直そう</h2>` +
    `<p>追加・削除して、もう一度文章にします。修正はあと <strong id="cardRemaining">` +
    `</strong> 回です。</p>` +
    `<div class="add">` +
    `<input id="word" maxlength="80" placeholder="追加したい言葉">` +
    `<button id="add" type="button">追加</button>` +
    `</div>` +
    `<div class="cards" id="cards">` +
    `</div>` +
    `<button class="button primary regenerate" id="regenerate" type="button">このカードでもう一度文章にする</button>` +
    `</section>
  <section class="save-area" id="saveArea">` +
    `<h2>My Questに文章を追加しますか？</h2>` +
    `<p>言葉のかけらはすでに獲得済みです。文章を残すかどうかを選んでください。</p>` +
    `<div class="save-choices">` +
    `<button class="button primary" id="save" type="button">追加する</button>` +
    `<button class="button" id="skip" type="button">今回は追加しない</button>` +
    `</div>` +
    `</section>` +
    `<p class="message" id="message" aria-live="polite">` +
    `</p>` +
    `</main>
  ${storageScripts.unifiedReview}</body>` +
    `</html>`;
}
export function themeWithWritingFlow() {
  return themeScreen(clientScripts.themeToWriting);
}
export function selfWritingScreen({ simplified = false, script = clientScripts.selfWriting } = {}) {
  const writingLabel = simplified
    ? `<p class="theme-title" id="themeTitle"></p>`
    : `<label for="writing">あなたの文章</label>`;
  const optionalWords = simplified
    ? `<p class="hint">AIは、誤字・句読点・助詞・接続の不自然さだけを整えます。内容や気持ちを追加・削除・言い換えすることはありません。</p>`
    : `<label for="words">使いたい言葉（任意）</label>` +
      `<input id="words" maxlength="300" placeholder="例：楽しかった、家族、海（読点で区切る）">` +
      `<p class="hint">書いた内容や気持ちをAIが追加・言い換えすることはありません。</p>`;

  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>文章を書く | WORD QUEST</title>${styles.selfWriting}${simplified ? styles.selfWritingThemeTitle : ""}</head>` +
    `<body>` +
    `<main>` +
    `<a class="top" href="/wordquest?step=2">← テーマを見直す</a>` +
    `<div class="progress">` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `<span>` +
    `</span>` +
    `</div>` +
    `<p class="eyebrow">STEP 3 / 5</p>` +
    `<h1>自分の言葉で<br>書いてみよう</h1>` +
    `<p class="lead">途中まででも大丈夫。AIは内容を足さず、誤字・句読点・助詞・接続の不自然さだけを整えます。</p>` +
    writingLabel +
    `<textarea id="writing" maxlength="3000" placeholder="ここに自分で書いた文章を入力してください。">` +
    `</textarea>` +
    optionalWords +
    `<button class="next" id="next" disabled>文章を少し整える</button>` +
    `<p class="message" id="message">` +
    `</p>` +
    `</main>${script}</body>` +
    `</html>`;
}
export function selfWritingOnlyScreen() {
  return selfWritingScreen({
    simplified: true,
    script: clientScripts.selfWritingOnly,
  });
}
export function reviewWithCompletionFlow() {
  return unifiedReviewScreen();
}
export function completionScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>クエスト完了 | WORD QUEST</title>${styles.completion}</head>` +
    `<body>` +
    `<main>` +
    `<div class="mark">WQ</div>` +
    `<p class="done">QUEST COMPLETE</p>` +
    `<h1>クエスト<br>完了！</h1>` +
    `<p class="lead">自分の言葉を集めて、文章にできました。<br>今日の一歩を、次の言葉につなげよう。</p>` +
    `<p class="reward" id="reward">言葉の欠片を確認しています…</p>` +
    `<div class="actions">` +
    `<a class="action primary" href="/">スタート画面へ</a>` +
    `<a class="action" href="/myquest">My Questを見る</a>` +
    `</div>` +
    `</main>${clientScripts.completion}</body>` +
    `</html>`;
}
export function completionWithOutputScreen() {
  return completionScreen()
    .replace("</head>", `${styles.completionOutput}</head>`)
    .replace(
    /<p class="reward"[\s\S]*?<\/div><\/main><script>[\s\S]*?<\/script>/,
    `<p class="reward" id="reward">言葉の欠片を確認しています…</p>` +
    `<article class="output" id="output">` +
    `</article>` +
    `<p class="status" id="status">` +
    `</p>` +
    `<div class="actions">` +
    `<button class="action primary" id="copy" type="button">文章をコピー</button>` +
    `<button class="action" id="pdf" type="button">PDFで保存</button>` +
    `<button class="action" id="save" type="button">My Questに追加</button>` +
    `<a class="action" href="/">スタート画面へ</a>` +
    `<a class="action" href="/myquest">My Questを見る</a>` +
    `</div>` +
    `</main>${storageScripts.completionOutput}`
    );
}
export function myQuestScreen() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>My Quest | WORD QUEST</title>${styles.savedEntries}</head>` +
    `<body>` +
    `<main>` +
    `<a class="top" href="/">← WORD QUEST</a>` +
    `<p class="eyebrow">MY QUEST</p>` +
    `<h1>残した文章</h1>` +
    `<section id="entries">` +
    `</section>` +
    `</main>${storageScripts.savedEntries}</body>` +
    `</html>`;
}
export function myQuestDashboard() {
  return `<!doctype html>` +
    `<html lang="ja">` +
    `<head>` +
    `<meta charset="UTF-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1.0">` +
    `<meta name="theme-color" content="#070b18">` +
    `<title>MY QUEST | WORD QUEST</title>${styles.myQuestDashboard}</head>` +
    `<body>` +
    `<main>` +
    `<a class="top" href="/">← スタート画面へ</a>` +
    `<p class="eyebrow">MY QUEST</p>` +
    `<h1>集めたかけらと<br>自分の文章</h1>` +
    `<p class="lead">ここには、あなたが達成したクエストと残した文章が集まります。</p>` +
    `<section class="stats">` +
    `<article class="stat word">` +
    `<small>言葉のかけら</small>` +
    `<strong id="wordCount">0</strong>` +
    `</article>` +
    `<article class="stat knowledge">` +
    `<small>知識のかけら</small>` +
    `<strong id="knowledgeCount">0</strong>` +
    `</article>` +
    `</section>` +
    `<section class="history" id="history">` +
    `</section>` +
    `<h2>保存した文章</h2>` +
    `<section id="entries">` +
    `</section>` +
    `</main>${storageScripts.myQuestDashboard}</body>` +
    `</html>`;
}
export function myQuestDashboardWithStatus() {
  const stages = JSON.stringify(fragmentStages);
  const profileAndReset = `<section id="entries">` +
    `</section>` +
    `<section class="profile-meta" id="profileMeta">` +
    `</section>` +
    `<section class="reset">` +
    `<p>名前・学年・かけら・保存した文章など、この端末の記録をすべて消します。</p>` +
    `<button id="resetApp" type="button">このアプリの記録をリセット</button>${storageScripts.profileAndReset}</section>` +
    `</main>`;

  return myQuestDashboard()
    .replace("</head>", `${styles.myQuestStatus}</head>`)
    .replace('<section id="entries"></section></main>', profileAndReset)
    .replace("</body>", `${storageScripts.fragmentProgress(stages)}</body>`);
}
