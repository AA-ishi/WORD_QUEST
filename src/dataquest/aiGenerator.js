import {
  addQuestionMetadata,
  isSafeAiQuiz,
  readModelText,
} from "./quizValidator.js";
import { DATAQUEST_CONFIG } from "./config.js";

const JSON_FENCE_PATTERN = /^```json\s*|\s*```$/g;

function buildDailyPrompt(source, selectedFacts) {
  if (source.kind === "shinjuku_gyoen") {
    return [
      "あなたは中高生向けの自然学習クイズを作るAIです。",
      "以下は環境省の新宿御苑公式情報から検証した",
      "動植物・季節・園内スポットのデータです。",
      "このデータだけを使い、選択式の自然なクイズを",
      `${DATAQUEST_CONFIG.questionCount}問作ってください。`,
      "各factIdを1回ずつ使い、choices、answer、explanationは",
      "一文字も変更しないでください。",
      "questionだけを中学生から高校生向けに読みやすく整えてください。",
      "categoryは植物・鳥・季節・スポットのいずれかで、",
      "材料のcategoryをそのまま使用してください。",
      "JSON以外は返さないでください。\n\n",
      "形式：{\"questions\":[{\"factId\":\"ID\",\"question\":\"質問文\",",
      "\"choices\":[\"選択肢1\",\"選択肢2\",\"選択肢3\"],",
      "\"answer\":\"正解の選択肢\",\"explanation\":\"解説\",",
      "\"category\":\"植物\"}]}\n\n",
      "データ：",
      JSON.stringify(selectedFacts),
    ].join("");
  }

  return [
    "国や東京都の公式オープンデータ「",
    source.title,
    "」を根拠に、中高生向けの三択クイズを",
    `${DATAQUEST_CONFIG.questionCount}問作ってください。`,
    "各factIdを1回ずつ使い、choices、answer、explanationは",
    "渡した文字列を変更しないでください。",
    "questionHintに書かれた地域・年・データの範囲を必ず残し、",
    "住所の暗記ではなく、データの件数・比較・傾向や用語の意味が伝わる",
    "自然な問題文にしてください。JSON以外は返さないでください。\n\n",
    "形式：{\"questions\":[{\"factId\":\"ID\",\"question\":\"問題文\",",
    "\"choices\":[\"A\",\"B\",\"C\"],\"answer\":\"正解\",",
    "\"explanation\":\"解説\"}]}\n\n",
    "材料：",
    JSON.stringify(selectedFacts),
  ].join("");
}

function buildMixedPrompt(selectedFacts) {
  return [
    "国や東京都の公式オープンデータから異なる",
    `${DATAQUEST_CONFIG.questionCount}分野を選んだ材料です。`,
    "中高生向けの三択クイズを1分野につき1問、合計",
    `${DATAQUEST_CONFIG.questionCount}問作ってください。`,
    "各factIdを1回ずつ使い、choices、answer、explanationは",
    "渡した文字列を変更しないでください。",
    "sourceTitleとquestionHintに書かれた地域・年・データの範囲を必ず残し、",
    "データの件数・比較・傾向・用語の意味が伝わる",
    "自然な問題文にしてください。",
    "「たずねる」「たずねます」という説明表現は使わず、",
    "すべて問いかけとして「？」で終えてください。",
    "JSON以外は返さないでください。\n\n",
    "形式：{\"questions\":[{\"factId\":\"ID\",\"question\":\"問題文\",",
    "\"choices\":[\"A\",\"B\",\"C\"],\"answer\":\"正解\",",
    "\"explanation\":\"解説\"}]}\n\n",
    "材料：",
    JSON.stringify(selectedFacts),
  ].join("");
}

async function requestAiQuiz(
  env,
  { systemPrompt, userPrompt, temperature, maxTokens },
) {
  try {
    const result = await env.AI.run(DATAQUEST_CONFIG.aiModel, {
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature,
      max_tokens: maxTokens,
    });
    const modelText = readModelText(result).replace(JSON_FENCE_PATTERN, "");

    return JSON.parse(modelText);
  } catch {
    return null;
  }
}

function toCanonicalQuestion(fact) {
  return {
    factId: fact.id,
    question: fact.questionHint,
    choices: fact.choices,
    answer: fact.answer,
    explanation: fact.explanation,
  };
}

function weightedSample(items, count) {
  const remaining = [...items];
  const selected = [];

  while (remaining.length && selected.length < count) {
    const total = remaining.reduce(
      (sum, item) => {
        const weight = DATAQUEST_CONFIG.sourceWeights[item.source.id] || 1;
        return sum + Math.max(1, weight);
      },
      0,
    );
    let point = Math.random() * total;
    const index = remaining.findIndex((item) => {
      const weight = DATAQUEST_CONFIG.sourceWeights[item.source.id] || 1;
      point -= Math.max(1, weight);
      return point <= 0;
    });
    selected.push(...remaining.splice(index < 0 ? remaining.length - 1 : index, 1));
  }

  return selected;
}

export async function makeDailyQuizWithAi(env, source, facts) {
  const selectedFacts = [...facts]
    .sort(() => Math.random() - 0.5)
    .slice(0, DATAQUEST_CONFIG.questionCount);
  const canonical = {
    source: source.title,
    questions: addQuestionMetadata(selectedFacts.map(toCanonicalQuestion), selectedFacts),
  };

  if (!env.AI) return canonical;

  const candidate = await requestAiQuiz(env, {
    systemPrompt: "データにない内容を加えず、指定されたJSONだけを返してください。",
    userPrompt: buildDailyPrompt(source, selectedFacts),
    temperature: 0.7,
    maxTokens: 700,
  });

  if (!isSafeAiQuiz(candidate, selectedFacts)) return canonical;

  return {
    source: canonical.source,
    sourceId: source.id,
    questions: addQuestionMetadata(candidate.questions, selectedFacts),
    aiUsed: true,
  };
}

export async function makeMixedQuizWithAi(env, sourceFacts) {
  const selectedFacts = weightedSample(
    sourceFacts,
    DATAQUEST_CONFIG.questionCount,
  ).map(({ source, facts }) => {
    const fact = facts[Math.floor(Math.random() * facts.length)];
    return { ...fact, id: source.id + ":" + fact.id, sourceTitle: source.title };
  });
  const canonical = {
    source: "公式オープンデータ（ランダム3分野）",
    sourceId: "mixed",
    sources: selectedFacts.map((fact) => fact.sourceTitle),
    questions: addQuestionMetadata(selectedFacts.map(toCanonicalQuestion), selectedFacts),
  };

  if (!env.AI) return canonical;
  const candidate = await requestAiQuiz(env, {
    systemPrompt: "異なるデータ分野を混ぜたクイズです。データにない内容を加えず、指定されたJSONだけを返してください。",
    userPrompt: buildMixedPrompt(selectedFacts),
    temperature: 0.8,
    maxTokens: 800,
  });

  if (!isSafeAiQuiz(candidate, selectedFacts)) return canonical;

  return {
    ...canonical,
    questions: addQuestionMetadata(candidate.questions, selectedFacts),
    aiUsed: true,
  };
}
