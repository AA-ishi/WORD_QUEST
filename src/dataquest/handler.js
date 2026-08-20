import { buildQuiz } from "./quizBuilder.js";
import { dataQuestScreen } from "./screen.js";

export const dataQuestHandler = async (c) => {
  const mode = c.req.query("mode");

  if (mode === "quiz") {
    try {
      const requestedSourceId = c.req.query("source");
      const quiz = await buildQuiz(c.env, requestedSourceId);
      return c.json(quiz);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return c.json({ error: message }, 500);
    }
  }

  return c.html(dataQuestScreen());
};
