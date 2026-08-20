import { DATAQUEST_CONFIG } from "./config.js";

const DATAQUEST_CLIENT_CONFIG = JSON.stringify({
  testMode: DATAQUEST_CONFIG.testMode,
  dailyLimitEnabled: DATAQUEST_CONFIG.dailyLimitEnabled,
  questionCount: DATAQUEST_CONFIG.questionCount,
});

export const DATAQUEST_CLIENT_SCRIPT = `<script>
const DATAQUEST_SETTINGS = ${DATAQUEST_CLIENT_CONFIG};
const DATAQUEST_TEST_MODE = DATAQUEST_SETTINGS.testMode;
const DAILY_LIMIT_ENABLED = DATAQUEST_SETTINGS.dailyLimitEnabled;
const QUESTIONS_PER_QUIZ = DATAQUEST_SETTINGS.questionCount;
const PROGRESS_STORAGE_KEY = "wordQuestProgress";
const QUIZ_STORAGE_PREFIX = "dataQuestQuiz:";
const today = new Date().toLocaleDateString("sv-SE");
const progress = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "{}");
const daily = document.querySelector("#daily");
const quizBox = document.querySelector("#quiz");
const submit = document.querySelector("#submit");
const result = document.querySelector("#result");
let quiz;
let answers = [];
const completedToday = !DATAQUEST_TEST_MODE
  && DAILY_LIMIT_ENABLED
  && progress.dataQuestDate === today;
const shouldCacheDailyQuiz = !DATAQUEST_TEST_MODE && DAILY_LIMIT_ENABLED;

function showAnswers() {
  quiz.questions.forEach((question, index) => {
    const item = document.createElement("p");
    item.className = "answer";
    item.innerHTML = "<strong>Q"
      + (index + 1)
      + " 正解："
      + question.answer
      + "</strong><br>"
      + question.explanation;
    result.append(item);
  });
}

function tryAgain() {
  answers = [];
  quizBox.querySelectorAll(".choice").forEach((button) => button.classList.remove("selected"));
  submit.disabled = true;
  submit.classList.remove("hidden");
  result.classList.add("hidden");
  quizBox.scrollIntoView({ behavior: "smooth", block: "start" });
}

function shuffle(items) {
  const result2 = [...items];
  for (let index = result2.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result2[index], result2[swap]] = [result2[swap], result2[index]];
  }
  return result2;
}

function renderQuiz() {
  quiz.questions.forEach((item, index) => {
    const section = document.createElement("section");
    section.className = "question";
    section.innerHTML = '<p class="number">QUESTION '
      + (index + 1)
      + ' / '
      + QUESTIONS_PER_QUIZ
      + '</p><h2></h2><div class="choices"></div>';
    section.querySelector("h2").textContent = item.question;
    const choices = section.querySelector(".choices");
    shuffle(item.choices).forEach((choice) => {
      const button = document.createElement("button");
      button.className = "choice";
      button.type = "button";
      button.textContent = choice;
      button.addEventListener("click", () => {
        answers[index] = choice;
        choices.querySelectorAll(".choice").forEach((item2) => {
          item2.classList.remove("selected");
        });
        button.classList.add("selected");
        submit.disabled = answers.filter(Boolean).length !== QUESTIONS_PER_QUIZ;
      });
      choices.append(button);
    });
    quizBox.append(section);
  });
}

function saveSuccessfulQuest() {
  const fragments = Array.isArray(progress.knowledgeFragments)
    ? progress.knowledgeFragments
    : [];

  fragments.push({ date: today, createdAt: new Date().toISOString() });
  progress.knowledgeFragments = fragments;
  progress.dataQuestDate = today;
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}

function successActions() {
  if (DATAQUEST_TEST_MODE) {
    return '<div class="actions">'
      + '<a class="action" href="/dataquest">新しい問題を作る</a>'
      + '<a class="action" href="/">スタート画面へ</a>'
      + '</div>';
  }

  if (!DAILY_LIMIT_ENABLED) {
    return '<div class="actions">'
      + '<a class="action primary" href="/dataquest">新しい問題を作る</a>'
      + '<a class="action" href="/myquest">My Questを見る</a>'
      + '</div>';
  }

  return '<div class="actions">'
    + '<a class="action primary" href="/">スタート画面へ</a>'
    + '<a class="action" href="/myquest">My Questを見る</a>'
    + '</div>';
}

function retryActions() {
  return '<div class="actions">'
    + '<button class="action primary" id="retry" type="button">もう一度挑戦する</button>'
    + '<a class="action" href="/">スタート画面へ</a>'
    + '</div>';
}

if (completedToday) {
  daily.textContent = "今日のQUESTは終了！ また明日、新しい問題に挑戦しよう。";
  submit.classList.add("hidden");
} else {
  daily.textContent = DATAQUEST_TEST_MODE
    ? "確認モード：ページを開き直すたびに新しい問題を作ります。"
    : "今日のクエスト："
      + QUESTIONS_PER_QUIZ
      + "問すべて正解で知識のかけらを獲得！";
  const quizKey = QUIZ_STORAGE_PREFIX + today;
  try {
    quiz = shouldCacheDailyQuiz
      ? JSON.parse(localStorage.getItem(quizKey) || "null")
      : null;
  } catch {
  }
  if (quiz?.questions?.length === QUESTIONS_PER_QUIZ) {
    renderQuiz();
  } else {
    fetch("/dataquest?mode=quiz")
      .then((response) => response.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        quiz = data;
        if (shouldCacheDailyQuiz) {
          localStorage.setItem(quizKey, JSON.stringify(data));
        }
        renderQuiz();
      })
      .catch((error) => {
        daily.textContent = "問題を読み込めませんでした：" + error.message;
      });
  }
}
submit.addEventListener("click", () => {
  if (!quiz) return;
  const correct = quiz.questions.filter(
    (question, index) => question.answer === answers[index],
  ).length;
  const questSucceeded = correct === QUESTIONS_PER_QUIZ;

  if (questSucceeded) {
    window.WordQuestSound?.play("success");
    if (!DATAQUEST_TEST_MODE) saveSuccessfulQuest();

    if (DATAQUEST_TEST_MODE) {
      daily.textContent = "確認モード：開き直すと新しい問題を作れます。";
    } else if (DAILY_LIMIT_ENABLED) {
      daily.textContent = "今日のQUESTは終了！ また明日、新しい問題に挑戦しよう。";
    } else {
      daily.textContent = "QUEST SUCCESS！ 新しい問題にも挑戦できます。";
    }
    result.className = "result success";
    result.innerHTML = DATAQUEST_TEST_MODE
      ? "<h2>確認できました！</h2><p>確認モードのため、かけらは追加されません。</p>"
      : "<h2>QUEST SUCCESS! 🎉</h2><p>"
        + QUESTIONS_PER_QUIZ
        + "問全問正解！ 知識のかけらを1個獲得しました。</p>";
  } else {
    window.WordQuestSound?.play("retry");
    result.className = "result";
    result.innerHTML = "<h2>おしい！ もう一度挑戦しよう。</h2><p>"
      + correct
      + " / "
      + QUESTIONS_PER_QUIZ
      + " 問正解でした。正解を確認して、もう一度挑戦できます。</p>";
  }

  showAnswers();
  result.insertAdjacentHTML(
    "beforeend",
    questSucceeded ? successActions() : retryActions(),
  );

  if (!questSucceeded) {
    result.querySelector("#retry").addEventListener("click", tryAgain);
  }
  submit.classList.add("hidden");
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth" });
});
<\/script>`;
export const DATAQUEST_RESET_SCRIPT = `<script>
if (new URLSearchParams(location.search).get("reset") === "1") {
  const saved = JSON.parse(localStorage.getItem("wordQuestProgress") || "{}");
  delete saved.dataQuestDate;
  localStorage.setItem("wordQuestProgress", JSON.stringify(saved));
  location.replace("/dataquest");
}
<\/script>`;
