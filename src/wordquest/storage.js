export const storageScripts = {
  finalReview: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
let words = Array.isArray(draft.words) ? draft.words : [];
let revisionCount = Number(draft.revisionCount || 0);
const box = document.querySelector("#draft"), editor = document.querySelector("#editor"), cards = document.querySelector("#cards"), word = document.querySelector("#word"), message = document.querySelector("#message");
box.textContent = draft.generatedText || "文章が見つかりません。";
document.querySelector("#remaining").textContent = Math.max(0, 3 - revisionCount);
function saveDraft(extra = {}) {
  localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, words, revisionCount, ...extra }));
}
function render() {
  cards.innerHTML = "";
  if (!words.length) {
    cards.innerHTML = '<p class="empty">言葉カードがありません。</p>';
    return;
  }
  words.forEach((value, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.append(document.createTextNode(value));
    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      words = words.filter((_, i) => i !== index);
      render();
    });
    card.append(remove);
    cards.append(card);
  });
}
function addWord() {
  const value = word.value.trim();
  if (!value || words.includes(value)) return;
  words.push(value);
  window.WordQuestSound?.play("card");
  word.value = "";
  render();
}
document.querySelector("#add").addEventListener("click", addWord);
word.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addWord();
  }
});
async function regenerate() {
  if (!words.length) return;
  const button = document.querySelector("#regenerate");
  button.disabled = true;
  button.textContent = "文章を整えています…";
  try {
    const response = await fetch("/wordquest?step=4", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ words }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    saveDraft({ generatedText: data.text, revisionCount: revisionCount + 1 });
    location.reload();
  } catch (error) {
    message.textContent = error.message;
    button.disabled = false;
    button.textContent = "このカードでもう一度文章にする";
  }
}
document.querySelector("#regenerate").addEventListener("click", regenerate);
function award() {
  if (draft.rewardGranted) return "言葉の欠片はすでに獲得済みです。";
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE");
  const progress = JSON.parse(localStorage.getItem("wordQuestProgress") || "{}");
  const fragments = Array.isArray(progress.wordFragments) ? progress.wordFragments : [];
  const todayCount = fragments.filter((item) => item.date === today).length;
  if (todayCount < 2) {
    fragments.push({ date: today, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
    localStorage.setItem("wordQuestProgress", JSON.stringify({ ...progress, wordFragments: fragments }));
    saveDraft({ feedback: "yes", rewardGranted: true });
    return "言葉の欠片を1個獲得しました。";
  }
  saveDraft({ feedback: "yes", rewardGranted: true });
  return "今日はすでに2個の言葉の欠片を獲得しています。";
}
document.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => {
  const answer = button.dataset.answer;
  if (answer === "yes") {
    window.WordQuestSound?.play("success");
    message.textContent = award();
    document.querySelector("#choices").style.display = "none";
    document.querySelector("#saveArea").classList.add("open");
    return;
  }
  if (answer === "no" || revisionCount >= 3) {
    window.WordQuestSound?.play("retry");
    saveDraft({ feedback: "no", revisionCount: 0 });
    location.href = "/wordquest?step=3";
    return;
  }
  window.WordQuestSound?.play("retry");
  editor.classList.add("open");
  document.querySelector("#question").textContent = "どの言葉を足したり、外したりしたい？";
  editor.scrollIntoView({ behavior: "smooth", block: "start" });
}));
document.querySelector("#save").addEventListener("click", () => {
  const entries = JSON.parse(localStorage.getItem("wordQuestEntries") || "[]");
  if (!draft.savedToMyQuest) {
    entries.push({ text: draft.generatedText, words, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
    localStorage.setItem("wordQuestEntries", JSON.stringify(entries));
    saveDraft({ savedToMyQuest: true });
  }
  message.textContent = "My Questに文章を追加しました。";
  document.querySelector("#saveArea").style.display = "none";
});
document.querySelector("#skip").addEventListener("click", () => {
  message.textContent = "文章は保存しませんでした。言葉の欠片は獲得済みです。";
  document.querySelector("#saveArea").style.display = "none";
});
render();
</script>`,

  unifiedReview: `<script>
let state = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
let words = Array.isArray(state.words) ? state.words : [];
let revisionCount = Number(state.revisionCount || 0);
const selfWriting = state.mode === "selfWriting";
const box = document.querySelector("#draft");
const message = document.querySelector("#message");
const writingEditor = document.querySelector("#writingEditor");
const cardEditor = document.querySelector("#cardEditor");
const revisedText = document.querySelector("#revisedText");
const cards = document.querySelector("#cards");
const word = document.querySelector("#word");
const regenerate = document.querySelector("#regenerate");
const repolish = document.querySelector("#repolish");
box.textContent = state.generatedText || "文章が見つかりません。";
if (!selfWriting) document.querySelector("#lead").textContent = "あなたの言葉カードから整えた文章です。内容と気持ちが合っているかを確認してください。";
document.querySelector("#writingRemaining").textContent = Math.max(0, 3 - revisionCount);
document.querySelector("#cardRemaining").textContent = Math.max(0, 3 - revisionCount);
function saveDraft(extra = {}) {
  state = { ...state, words, revisionCount, ...extra };
  localStorage.setItem("wordQuestDraft", JSON.stringify(state));
}
function renderCards() {
  cards.innerHTML = "";
  if (!words.length) {
    cards.innerHTML = '<p class="empty">言葉カードがありません。</p>';
    regenerate.disabled = true;
    return;
  }
  regenerate.disabled = false;
  words.forEach((value, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.append(document.createTextNode(value));
    const remove = document.createElement("button");
    remove.className = "remove";
    remove.type = "button";
    remove.setAttribute("aria-label", value + "を削除");
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      words = words.filter((_, i) => i !== index);
      renderCards();
    });
    card.append(remove);
    cards.append(card);
  });
}
function addWord() {
  const value = word.value.trim();
  if (!value || words.includes(value)) return;
  words.push(value);
  window.WordQuestSound?.play("card");
  word.value = "";
  renderCards();
}
document.querySelector("#add").addEventListener("click", addWord);
word.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addWord();
  }
});
async function regenerateCards() {
  if (!words.length) return;
  regenerate.disabled = true;
  regenerate.textContent = "文章を整えています…";
  try {
    const response = await fetch("/wordquest?step=4", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ words }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "文章を作れませんでした");
    revisionCount += 1;
    saveDraft({ generatedText: data.text, revisionCount });
    location.reload();
  } catch (error) {
    message.textContent = error.message;
    regenerate.textContent = "このカードでもう一度文章にする";
    renderCards();
  }
}
async function repolishText() {
  const text = revisedText.value.trim();
  if (!text) return;
  repolish.disabled = true;
  repolish.textContent = "文章を整えています…";
  try {
    const response = await fetch("/wordquest?step=8", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, words: [] }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "文章を整えられませんでした");
    revisionCount += 1;
    saveDraft({ originalText: text, generatedText: data.text, revisionCount });
    location.reload();
  } catch (error) {
    message.textContent = error.message;
    repolish.disabled = false;
    repolish.textContent = "文章を整える";
  }
}
regenerate.addEventListener("click", regenerateCards);
repolish.addEventListener("click", repolishText);
revisedText.addEventListener("input", () => {
  repolish.disabled = !revisedText.value.trim();
});
function returnToStepThree(feedback) {
  const target = selfWriting ? "/wordquest?step=7" : "/wordquest?step=3";
  const extra = selfWriting ? { feedback, revisionCount: 0, originalText: state.generatedText || state.originalText || "" } : { feedback, revisionCount: 0 };
  saveDraft(extra);
  location.href = target;
}
function award() {
  if (state.rewardGranted) return "言葉のかけらはすでに獲得済みです。";
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE");
  const progress = JSON.parse(localStorage.getItem("wordQuestProgress") || "{}");
  const fragments = Array.isArray(progress.wordFragments) ? progress.wordFragments : [];
  const todayCount = fragments.filter((item) => item.date === today).length;
  if (todayCount < 2) {
    fragments.push({ date: today, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
    localStorage.setItem("wordQuestProgress", JSON.stringify({ ...progress, wordFragments: fragments }));
    saveDraft({ feedback: "yes", rewardGranted: true });
    return "言葉のかけらを1個獲得しました。";
  }
  saveDraft({ feedback: "yes", rewardGranted: true });
  return "今日はすでに2個の言葉のかけらを獲得しています。";
}
document.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => {
  const answer = button.dataset.answer;
  if (answer === "yes") {
    window.WordQuestSound?.play("success");
    message.textContent = award();
    document.querySelector("#choices").style.display = "none";
    document.querySelector("#saveArea").classList.add("open");
    return;
  }
  if (answer === "no") {
    window.WordQuestSound?.play("retry");
    returnToStepThree("no");
    return;
  }
  if (revisionCount >= 3) {
    window.WordQuestSound?.play("retry");
    returnToStepThree("almost");
    return;
  }
  window.WordQuestSound?.play("retry");
  document.querySelector("#question").textContent = selfWriting ? "文章を直して、もう一度整えてみよう。" : "どの言葉を足したり、外したりしたい？";
  if (selfWriting) {
    revisedText.value = state.generatedText || state.originalText || "";
    box.style.display = "none";
    writingEditor.classList.add("open");
    repolish.disabled = !revisedText.value.trim();
    writingEditor.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    cardEditor.classList.add("open");
    cardEditor.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}));
document.querySelector("#save").addEventListener("click", () => {
  const entries = JSON.parse(localStorage.getItem("wordQuestEntries") || "[]");
  if (!state.savedToMyQuest) {
    entries.push({ text: state.generatedText, words, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
    localStorage.setItem("wordQuestEntries", JSON.stringify(entries));
    saveDraft({ savedToMyQuest: true });
  }
  location.href = "/wordquest?step=6";
});
document.querySelector("#skip").addEventListener("click", () => {
  location.href = "/wordquest?step=6";
});
renderCards();
</script>`,

  completionOutput: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const text = draft.generatedText || "";
const output = document.querySelector("#output");
const status = document.querySelector("#status");
const saveButton = document.querySelector("#save");
output.textContent = text || "文章が見つかりません。";
document.querySelector("#reward").textContent = draft.rewardGranted ? "言葉の欠片を獲得しました。" : "クエストを完了しました。";
if (draft.savedToMyQuest) {
  saveButton.textContent = "My Questに追加済み";
  saveButton.disabled = true;
}
async function copyText() {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "コピーしました。提出先の画面で貼り付けてください。";
  } catch (error) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(output);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "文章を選択しました。長押しまたはコピー操作でコピーしてください。";
  }
}
document.querySelector("#copy").addEventListener("click", copyText);
document.querySelector("#pdf").addEventListener("click", () => window.print());
saveButton.addEventListener("click", () => {
  if (draft.savedToMyQuest) return;
  const entries = JSON.parse(localStorage.getItem("wordQuestEntries") || "[]");
  entries.push({ text, words: draft.words || [], createdAt: (/* @__PURE__ */ new Date()).toISOString() });
  localStorage.setItem("wordQuestEntries", JSON.stringify(entries));
  localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, savedToMyQuest: true }));
  saveButton.textContent = "My Questに追加済み";
  saveButton.disabled = true;
  status.textContent = "My Questに文章を追加しました。";
});
</script>`,

  savedEntries: `<script>
const entries = JSON.parse(localStorage.getItem("wordQuestEntries") || "[]");
const box = document.querySelector("#entries");
if (!entries.length) {
  box.innerHTML = '<p class="empty">保存した文章はまだありません。</p>';
} else {
  entries.slice().reverse().forEach((entry) => {
    const item = document.createElement("article");
    item.className = "entry";
    item.textContent = entry.text;
    box.append(item);
  });
}
</script>`,

  myQuestDashboard: `<script>
const progress = JSON.parse(localStorage.getItem("wordQuestProgress") || "{}");
const entries = JSON.parse(localStorage.getItem("wordQuestEntries") || "[]");
const word = Array.isArray(progress.wordFragments) ? progress.wordFragments : [];
const knowledge = Array.isArray(progress.knowledgeFragments) ? progress.knowledgeFragments : [];
document.querySelector("#wordCount").textContent = word.length + " 個";
document.querySelector("#knowledgeCount").textContent = knowledge.length + " 個";
document.querySelector("#history").textContent = "これまでに言葉のかけらを " + word.length + " 個、知識のかけらを " + knowledge.length + " 個集めました。";
const box = document.querySelector("#entries");
if (!entries.length) {
  box.innerHTML = '<p class="empty">まだ保存した文章はありません。WORD QUESTを終えたあと、「My Questに追加」を選ぶとここに残ります。</p>';
} else {
  entries.slice().reverse().forEach((entry) => {
    const item = document.createElement("article");
    item.className = "entry";
    const date = document.createElement("time");
    date.textContent = new Date(entry.createdAt).toLocaleDateString("ja-JP");
    const text = document.createElement("p");
    text.textContent = entry.text;
    const copy = document.createElement("button");
    copy.className = "copy";
    copy.textContent = "文章をコピー";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(entry.text);
        copy.textContent = "コピーしました";
      } catch {
        copy.textContent = "文章を長押ししてコピーできます";
      }
    });
    item.append(date, text, copy);
    box.append(item);
  });
}
</script>`,

  profileAndReset: `<script>
let profile = JSON.parse(localStorage.getItem("wordQuestProfile") || "null");
if (profile) {
  if (!profile.startedAt) {
    profile = { ...profile, startedAt: (/* @__PURE__ */ new Date()).toISOString() };
    localStorage.setItem("wordQuestProfile", JSON.stringify(profile));
  }
  const started = new Date(profile.startedAt).toLocaleDateString("ja-JP");
  document.querySelector("#profileMeta").textContent = "名前：" + profile.name + "　｜　学年：" + (profile.grade || "未設定") + "　｜　利用開始：" + started;
}
document.querySelector("#resetApp").addEventListener("click", () => {
  if (!confirm("この端末のWORD QUESTの記録をすべて消して、最初から始めますか？"))
    return;
  ["wordQuestProfile", "wordQuestProgress", "wordQuestEntries", "wordQuestDraft"].forEach((key) => localStorage.removeItem(key));
  location.href = "/setup";
});
</script>`,

  fragmentProgress: (stages) => `<script>
(() => {
  const stages = ${stages};
  const progress = JSON.parse(localStorage.getItem("wordQuestProgress") || "{}");
  const word = (progress.wordFragments || []).length;
  const knowledge = (progress.knowledgeFragments || []).length;
  const total = word + knowledge;
  const balanced = total > 0 && word / total >= 0.25 && knowledge / total >= 0.25;
  const box = document.querySelector("#history");
  if (word < 1 || knowledge < 1 || !balanced) {
    box.style.display = "none";
    return;
  }
  const stage = [...stages].reverse().find((item) => total >= item.minimumTotal);
  if (!stage) {
    box.style.display = "none";
    return;
  }
  const week = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1e3));
  const message = stage.messages[week % stage.messages.length];
  const index = stages.indexOf(stage);
  const next = stages[index + 1];
  const ratio = next ? Math.min(100, Math.round(total / next.minimumTotal * 100)) : 100;
  box.innerHTML = '<p class="journey-title">' + stage.title + '</p><p class="journey-message"></p><div class="progress-label"><span>次の段階まで</span><span></span></div><div class="progress-bar"><div class="progress-value"></div></div>';
  box.querySelector(".journey-message").textContent = message;
  box.querySelector(".progress-label span:last-child").textContent = next ? next.minimumTotal - total + " 個" : "すべての段階を達成";
  box.querySelector(".progress-value").style.width = ratio + "%";
})();
</script>`,
};
