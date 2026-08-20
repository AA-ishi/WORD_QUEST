import { DATAQUEST_CONFIG } from "./config.js";

const CHOICES_PER_QUESTION = 3;

export function readModelText(result) {
  const content = result?.choices?.[0]?.message?.content;
  if (typeof result?.response === "string") return result.response.trim();
  if (typeof result?.output === "string") return result.output.trim();
  return typeof content === "string" ? content.trim() : "";
}

function isSafeQuestion(question, fact) {
  return typeof question.question === "string"
    && question.question.length > 5
    && question.explanation === fact.explanation
    && question.answer === fact.answer
    && Array.isArray(question.choices)
    && question.choices.length === CHOICES_PER_QUESTION
    && new Set(question.choices).size === CHOICES_PER_QUESTION
    && question.choices.includes(fact.answer)
    && question.choices.every((choice) => fact.choices.includes(choice));
}

export function isSafeAiQuiz(candidate, facts) {
  if (
    !Array.isArray(candidate?.questions)
    || candidate.questions.length !== DATAQUEST_CONFIG.questionCount
  ) {
    return false;
  }

  const factsById = new Map(facts.map((fact) => [fact.id, fact]));
  const usedFactIds = new Set();

  return candidate.questions.every((question) => {
    const fact = factsById.get(question?.factId);

    if (!fact || usedFactIds.has(fact.id)) return false;

    usedFactIds.add(fact.id);
    return isSafeQuestion(question, fact);
  });
}

export function addQuestionMetadata(questions, facts) {
  const factsById = new Map(facts.map((fact) => [fact.id, fact]));

  return questions.map((question) => {
    const fact = factsById.get(question.factId);
    return fact?.category ? { ...question, category: fact.category } : question;
  });
}
