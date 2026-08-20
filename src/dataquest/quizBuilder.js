import { DATAQUEST_SOURCES } from "../content/dataquest/sources.js";
import { makeDailyQuizWithAi, makeMixedQuizWithAi } from "./aiGenerator.js";
import { DATAQUEST_CONFIG } from "./config.js";
import { loadSourceFacts } from "./dataLoader.js";

async function loadAvailableSources() {
  const loadedSources = await Promise.all(
    DATAQUEST_SOURCES.map(async (source) => {
      try {
        return {
          source,
          facts: await loadSourceFacts(source),
        };
      } catch {
        return null;
      }
    }),
  );

  return loadedSources.filter(Boolean);
}

export async function buildQuiz(env, requestedSourceId = "") {
  const requestedSource = DATAQUEST_SOURCES
    .find((source) => source.id === requestedSourceId);

  if (requestedSource) {
    const facts = await loadSourceFacts(requestedSource);
    return makeDailyQuizWithAi(env, requestedSource, facts);
  }

  const availableSources = await loadAvailableSources();

  if (availableSources.length < DATAQUEST_CONFIG.questionCount) {
    throw new Error(
      `異なる${DATAQUEST_CONFIG.questionCount}分野の問題材料を用意できませんでした。`,
    );
  }

  return makeMixedQuizWithAi(env, availableSources);
}
