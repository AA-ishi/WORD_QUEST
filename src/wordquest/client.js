export const clientScripts = {
  writingType: `<script>
const cards = document.querySelectorAll(".type-card");
const next = document.querySelector("#next");
let selected = "";
cards.forEach((card) => card.addEventListener("click", () => {
  window.WordQuestSound?.play("select");
  cards.forEach((item) => {
    item.classList.remove("selected");
    item.setAttribute("aria-pressed", "false");
  });
  card.classList.add("selected");
  card.setAttribute("aria-pressed", "true");
  selected = card.dataset.type;
  next.disabled = false;
  next.textContent = "「" + selected + "」で次へ";
}));
next.addEventListener("click", () => {
  if (!selected) return;
  localStorage.setItem("wordQuestDraft", JSON.stringify({ selection: selected }));
  location.href = selected === "文章を作る" ? "/wordquest?step=3" : selected === "FUN QUEST" ? "/wordquest?step=fun" : "/wordquest?step=2";
});
</script>`,

  theme: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const type = document.querySelector("#writingType");
const theme = document.querySelector("#theme");
const count = document.querySelector("#count");
const next = document.querySelector("#next");
const hint = document.querySelector("#hint");
type.textContent = draft.selection || "未選択";
theme.value = draft.theme || "";
function update() {
  count.textContent = theme.value.length;
  next.disabled = !theme.value.trim();
}
update();
theme.addEventListener("input", update);
document.querySelectorAll(".idea").forEach((button) => button.addEventListener("click", () => {
  theme.value = button.textContent;
  theme.focus();
  update();
}));
document.querySelector("#back").addEventListener("click", () => location.href = "/wordquest?step=1");
next.addEventListener("click", () => {
  if (!theme.value.trim()) return;
  localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, theme: theme.value.trim() }));
  hint.textContent = "テーマを保存しました。次は思いついた言葉を集める画面を作ります。";
});
</script>`,

  themeToWriting: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const type = document.querySelector("#writingType");
const theme = document.querySelector("#theme");
const count = document.querySelector("#count");
const next = document.querySelector("#next");
type.textContent = draft.selection || "未選択";
theme.value = draft.theme || "";

function update() {
  count.textContent = theme.value.length;
  next.disabled = !theme.value.trim();
}

update();
theme.addEventListener("input", update);
document.querySelectorAll(".idea").forEach((button) => button.addEventListener("click", () => {
  theme.value = button.textContent;
  theme.focus();
  update();
}));
document.querySelector("#back").addEventListener("click", () => {
  location.href = "/wordquest?step=1";
});
next.addEventListener("click", () => {
  if (!theme.value.trim()) return;
  localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, theme: theme.value.trim() }));
  location.href = "/wordquest?step=7";
});
</script>`,

  wordCards: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const word = document.querySelector("#word");
const add = document.querySelector("#add");
const cards = document.querySelector("#cards");
const next = document.querySelector("#next");
const message = document.querySelector("#message");
let words = Array.isArray(draft.words) ? draft.words : [];
function render() {
  cards.innerHTML = "";
  if (!words.length) {
    cards.innerHTML = '<p class="empty">言葉を追加すると、ここにカードが並びます。</p>';
  } else {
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
        render();
      });
      card.append(remove);
      cards.append(card);
    });
  }
  next.disabled = !words.length;
}
function addWord() {
  const value = word.value.trim();
  if (!value) return;
  if (words.includes(value)) {
    message.textContent = "同じ言葉はすでに追加されています。";
    return;
  }
  words.push(value);
  window.WordQuestSound?.play("card");
  word.value = "";
  message.textContent = "";
  render();
  word.focus();
}
add.addEventListener("click", addWord);
word.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addWord();
  }
});
next.addEventListener("click", async () => {
  if (!words.length) return;
  next.disabled = true;
  next.textContent = "文章を整えています…";
  message.textContent = "";
  try {
    const response = await fetch("/wordquest?step=4", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ words }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "文章を作れませんでした");
    localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, words, generatedText: data.text }));
    location.href = "/wordquest?step=5";
  } catch (error) {
    message.textContent = error.message;
    next.textContent = "この言葉で文章にする";
    render();
  }
});
render();
</script>`,

  funQuest: `<script>
const durationButtons = [...document.querySelectorAll(".duration")];
const start = document.querySelector("#start");
const timer = document.querySelector("#timer");
const status = document.querySelector("#status");
const word = document.querySelector("#word");
const add = document.querySelector("#add");
const cards = document.querySelector("#cards");
const submit = document.querySelector("#submit");
const result = document.querySelector("#result");
const resultText = document.querySelector("#resultText");
const modal = document.querySelector("#modal");
const modalTitle = document.querySelector("#modalTitle");
const modalMessage = document.querySelector("#modalMessage");
let duration = 30;
let remaining = 30;
let words = [];
let timerId = null;
let phase = "idle";
const failureMessages = [
  "カードが足りません！あなたの言葉はどこへ行ったのだ…！",
  "あわてすぎて言葉が逃げちゃいましたね！"
];
function failureMessage() {
  return failureMessages[(/* @__PURE__ */ new Date()).getSeconds() % failureMessages.length];
}
function updateSubmit() {
  submit.disabled = phase !== "running" || words.length < 2;
}
function renderCards() {
  cards.innerHTML = "";
  if (!words.length) {
    cards.innerHTML = '<p class="empty">言葉を追加すると、ここにカードが並びます。</p>';
  } else {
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
        if (phase !== "running") return;
        words = words.filter((_, i) => i !== index);
        renderCards();
      });
      card.append(remove);
      cards.append(card);
    });
  }
  updateSubmit();
}
function setControls(running) {
  word.disabled = !running;
  add.disabled = !running;
  durationButtons.forEach((button) => button.disabled = running);
  start.disabled = running;
}
function resetGame() {
  if (timerId) clearInterval(timerId);
  timerId = null;
  phase = "idle";
  remaining = duration;
  words = [];
  timer.textContent = remaining;
  status.textContent = "時間を選んで、スタートを押してください。";
  setControls(false);
  submit.disabled = true;
  result.hidden = true;
  modal.hidden = true;
  renderCards();
}
durationButtons.forEach((button) => button.addEventListener("click", () => {
  if (phase !== "idle") return;
  window.WordQuestSound?.play("select");
  duration = Number(button.dataset.seconds);
  remaining = duration;
  timer.textContent = remaining;
  durationButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
}));
function startGame() {
  if (timerId) clearInterval(timerId);
  window.WordQuestSound?.play("start");
  phase = "running";
  remaining = duration;
  words = [];
  timer.textContent = remaining;
  status.textContent = "急いで！カードを2枚以上集めよう。";
  result.hidden = true;
  modal.hidden = true;
  setControls(true);
  renderCards();
  word.focus();
  timerId = setInterval(() => {
    remaining -= 1;
    timer.textContent = Math.max(0, remaining);
    if (remaining <= 0) expire();
  }, 1e3);
}
function addWord() {
  if (phase !== "running") return;
  const value = word.value.trim();
  if (!value || words.includes(value)) return;
  words.push(value);
  window.WordQuestSound?.play("card");
  word.value = "";
  renderCards();
  word.focus();
}
function showFailure(title, message = failureMessage()) {
  phase = "failed";
  window.WordQuestSound?.play("retry");
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modal.hidden = false;
  document.querySelector("#modalRetry").focus();
}
function expire() {
  if (phase !== "running") return;
  phase = "expired";
  if (timerId) clearInterval(timerId);
  timerId = null;
  setControls(false);
  submit.disabled = true;
  status.textContent = "時間切れ！カードが消えていきます…";
  const cardElements = [...cards.querySelectorAll(".card")];
  if (!cardElements.length) {
    showFailure("カードが消えました！");
    return;
  }
  cardElements.forEach((card, index) => {
    setTimeout(() => {
      window.WordQuestSound?.play("vanish");
      card.classList.add("vanish");
      setTimeout(() => {
        card.remove();
        if (index === cardElements.length - 1) {
          words = [];
          showFailure("カードが消えました！");
        }
      }, 640);
    }, index * 260);
  });
}
async function makeSentence() {
  if (phase !== "running" || words.length < 2) return;
  phase = "submitting";
  if (timerId) clearInterval(timerId);
  timerId = null;
  setControls(false);
  submit.disabled = true;
  submit.textContent = "文章を判定しています…";
  status.textContent = "本人の言葉だけで文章になるか、AIが確認しています。";
  try {
    const response = await fetch("/wordquest?step=fun-create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ words }) });
    const data = await response.json();
    if (!response.ok || !data.text) throw new Error(data.error || "文章を作れませんでした");
    phase = "success";
    window.WordQuestSound?.play("success");
    timer.textContent = "CLEAR";
    status.textContent = "QUEST SUCCESS！本人の言葉で文章ができました。";
    resultText.textContent = data.text;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    showFailure("おしい！文章になりませんでした", error.message || failureMessage());
    status.textContent = "本人の言葉だけでは、まだ文章になりませんでした。";
  } finally {
    submit.textContent = "消える前に文章にする！";
  }
}
start.addEventListener("click", startGame);
add.addEventListener("click", addWord);
word.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addWord();
  }
});
submit.addEventListener("click", makeSentence);
document.querySelector("#modalRetry").addEventListener("click", resetGame);
document.querySelector("#retry").addEventListener("click", resetGame);
resetGame();
</script>`,

  review: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const text = draft.generatedText || "";
document.querySelector("#draft").textContent = text || "文章が見つかりません。言葉カードの画面から、もう一度作ってみてください。";
document.querySelectorAll(".choice").forEach((button) => button.addEventListener("click", () => {
  const answer = button.dataset.answer;
  localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, feedback: answer }));
  window.WordQuestSound?.play(answer === "yes" ? "success" : "retry");
  document.querySelector("#message").textContent = answer === "yes" ? "よかった！ あなたの言葉の欠片を獲得しました。" : answer === "almost" ? "言葉カードに戻って、直したい言葉を追加・削除してみよう。" : "言葉カードに戻って、あなたの言葉をもう一度集めよう。";
  if (answer !== "yes") setTimeout(() => location.href = "/wordquest?step=3", 900);
}));
</script>`,

  reviewEditor: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
let words = Array.isArray(draft.words) ? draft.words : [];
let revisionCount = Number(draft.revisionCount || 0);
const text = draft.generatedText || "";
const draftBox = document.querySelector("#draft");
const editor = document.querySelector("#editor");
const cards = document.querySelector("#cards");
const word = document.querySelector("#word");
const add = document.querySelector("#add");
const regenerate = document.querySelector("#regenerate");
const message = document.querySelector("#message");
draftBox.textContent = text || "文章が見つかりません。言葉カードの画面から、もう一度作ってみてください。";
document.querySelector("#remaining").textContent = Math.max(0, 3 - revisionCount);
function save(extra = {}) {
  localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, words, revisionCount, ...extra }));
}
function render() {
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
      render();
    });
    card.append(remove);
    cards.append(card);
  });
}
function addWord() {
  const value = word.value.trim();
  if (!value) return;
  if (words.includes(value)) {
    message.textContent = "同じ言葉はすでにあります。";
    return;
  }
  words.push(value);
  window.WordQuestSound?.play("card");
  word.value = "";
  message.textContent = "";
  render();
  word.focus();
}
add.addEventListener("click", addWord);
word.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addWord();
  }
});
async function regenerateText() {
  if (!words.length) return;
  regenerate.disabled = true;
  regenerate.textContent = "文章を整えています…";
  try {
    const response = await fetch("/wordquest?step=4", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ words }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "文章を作れませんでした");
    save({ generatedText: data.text, revisionCount: revisionCount + 1 });
    location.reload();
  } catch (error) {
    message.textContent = error.message;
    regenerate.textContent = "このカードでもう一度文章にする";
    render();
  }
}
regenerate.addEventListener("click", regenerateText);
document.querySelectorAll(".choice").forEach((button) => button.addEventListener("click", () => {
  const answer = button.dataset.answer;
  if (answer === "yes") {
    window.WordQuestSound?.play("success");
    save({ feedback: "yes" });
    message.textContent = "よかった！ あなたの言葉の欠片を獲得しました。";
    return;
  }
  if (answer === "no" || revisionCount >= 3) {
    window.WordQuestSound?.play("retry");
    save({ feedback: "no", revisionCount: 0 });
    message.textContent = "言葉カードに戻って、あなたの言葉をもう一度集めよう。";
    setTimeout(() => location.href = "/wordquest?step=3", 700);
    return;
  }
  window.WordQuestSound?.play("retry");
  editor.classList.add("open");
  document.querySelector("#question").textContent = "どの言葉を足したり、外したりしたい？";
  message.textContent = "カードを見直して、もう一度文章にしてみよう。";
  editor.scrollIntoView({ behavior: "smooth", block: "start" });
}));
render();
</script>`,

  selfWriting: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const writing = document.querySelector("#writing");
const words = document.querySelector("#words");
const next = document.querySelector("#next");
const message = document.querySelector("#message");
writing.value = draft.originalText || "";
words.value = Array.isArray(draft.words) ? draft.words.join("、") : "";
function update() {
  next.disabled = !writing.value.trim() && !words.value.trim();
}
writing.addEventListener("input", update);
words.addEventListener("input", update);
next.addEventListener("click", async () => {
  next.disabled = true;
  next.textContent = "文章を整えています…";
  const wordList = words.value.split(/[、,，]/).map((item) => item.trim()).filter(Boolean);
  try {
    const response = await fetch("/wordquest?step=8", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: writing.value.trim(), words: wordList }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "文章を整えられませんでした");
    localStorage.setItem("wordQuestDraft", JSON.stringify({ ...draft, mode: "selfWriting", originalText: writing.value.trim(), words: wordList, generatedText: data.text }));
    location.href = "/wordquest?step=5";
  } catch (error) {
    message.textContent = error.message;
    next.textContent = "文章を少し整える";
    update();
  }
});
update();
</script>`,

  selfWritingOnly: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
const themeTitle = document.querySelector("#themeTitle");
const writing = document.querySelector("#writing");
const next = document.querySelector("#next");
const message = document.querySelector("#message");

themeTitle.textContent = draft.theme || "今回のテーマ";
writing.value = draft.originalText || "";

function update() {
  next.disabled = !writing.value.trim();
}

writing.addEventListener("input", update);
next.addEventListener("click", async () => {
  next.disabled = true;
  next.textContent = "文章を整えています…";
  const wordList = [];

  try {
    const response = await fetch("/wordquest?step=8", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: writing.value.trim(), words: wordList }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "文章を整えられませんでした");
    localStorage.setItem("wordQuestDraft", JSON.stringify({
      ...draft,
      mode: "selfWriting",
      originalText: writing.value.trim(),
      words: wordList,
      generatedText: data.text,
    }));
    location.href = "/wordquest?step=5";
  } catch (error) {
    message.textContent = error.message;
    next.textContent = "文章を少し整える";
    update();
  }
});

update();
</script>`,

  completion: `<script>
const draft = JSON.parse(localStorage.getItem("wordQuestDraft") || "{}");
document.querySelector("#reward").textContent = draft.rewardGranted ? "言葉の欠片を獲得しました。" : "クエストを完了しました。";
</script>`,
};
