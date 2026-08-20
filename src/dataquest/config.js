export const DATAQUEST_CONFIG = {
  aiModel: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",

  // true：何度でも確認でき、かけらは保存しません。
  testMode: true,

  // true：全問正解した日は、翌日まで新しいQUESTを開始できません。
  dailyLimitEnabled: false,

  questionCount: 3,

  // 数字が大きいデータほど、ランダム出題で選ばれやすくなります。
  sourceWeights: {
    population: 40,
    parks: 1,
    garbage: 25,
    facilities: 1,
    "library-stats": 40,
    "shinjuku-gyoen": 30,
    "red-list": 30,
    "food-poisoning": 25,
    "natural-parks": 20,
  },
};
