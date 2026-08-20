import {
  writingTypeScreen,
  themeWithWritingFlow,
  wordCardsScreen,
  reviewWithCompletionFlow,
  completionWithOutputScreen,
  selfWritingOnlyScreen,
  funQuestScreen,
  myQuestDashboardWithStatus
} from "./screen.js";
import { createDraft, createFunQuestDraft, polishDraft } from "./ai.js";
export const wordQuestHandler = async (c) => {
  const { step } = c.req.query();
  if (!step || step === "1") return c.html(writingTypeScreen());
  if (step === "2") return c.html(themeWithWritingFlow());
  if (step === "3") return c.html(wordCardsScreen());
  if (step === "4" && c.req.method === "POST") return createDraft(c);
  if (step === "5") return c.html(reviewWithCompletionFlow());
  if (step === "6") return c.html(completionWithOutputScreen());
  if (step === "7") return c.html(selfWritingOnlyScreen());
  if (step === "8" && c.req.method === "POST") return polishDraft(c);
  if (step === "fun") return c.html(funQuestScreen());
  if (step === "fun-create" && c.req.method === "POST") return createFunQuestDraft(c);
  return c.json({ message: "処理中にエラーが発生しました" });
};
export const myQuestHandler = (c) => c.html(myQuestDashboardWithStatus());
