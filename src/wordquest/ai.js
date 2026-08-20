const USE_PLACEHOLDER_DRAFT = false;
const WORDQUEST_AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const FUNQUEST_COMPOSITION_MODEL = "@cf/meta/llama-3.1-8b-instruct-fast";
const FUNQUEST_JUDGE_MODEL = "@cf/meta/llama-3.1-8b-instruct-fast";
function readAiText(result) {
  const content = result?.choices?.[0]?.message?.content;
  return typeof result?.response === "string" ? result.response.trim() : typeof result?.output === "string" ? result.output.trim() : typeof content === "string" ? content.trim() : "";
}
function readFunQuestResult(result) {
  const raw = result?.response ?? result?.output ?? result?.choices?.[0]?.message?.content;
  if (raw && typeof raw === "object") return raw;
  if (typeof raw !== "string") return null;
  try {
    return JSON.parse(raw.replace(/^```json\s*|\s*```$/g, "").trim());
  } catch {
    return null;
  }
}
const FUN_QUEST_STATE_ENDINGS = [
  "好き",
  "嫌い",
  "元気",
  "静か",
  "きれい",
  "大切",
  "大事",
  "大変",
  "不安",
  "心配",
  "幸せ",
  "残念",
  "ざんねん",
  "得意",
  "苦手",
  "ほしい",
  "欲しい",
  "かわいい",
  "可愛い",
  "楽しい",
  "うれしい",
  "嬉しい",
  "悲しい",
  "こわい",
  "怖い",
  "つらい",
  "面白い",
  "おもしろい",
  "必要",
  "不思議"
];
const FUN_QUEST_PREDICATE_PATTERNS = [
  /(?:する|作る|した|している|していた|される|された|行く|行った|来る|来た|帰る|帰った|食べる|食べた|飲む|飲んだ|見る|見た|読む|読んだ|書く|書いた|遊ぶ|遊んだ|走る|走った|歩く|歩いた|寝る|寝た|起きる|起きた|思う|思った|感じる|感じた|いる|いた|ある|あった|なる|なった)(?:と|なら|のは|のが|こと|時|とき)?$/u,
  /(?:たい|たくない|ない|なかった|です|ます|でした|だった)(?:と|ね|よ|かな|かも)?$/u,
  /(?:気持ち|きもち|気になる|どうなの|なのかな|かな|かも|と思う|気がする)$/u
];
function hasClearFunQuestPredicate(word) {
  const value = word.trim().replace(/[。！？!?、,\s]+$/gu, "");
  if (!value) return false;
  if (FUN_QUEST_STATE_ENDINGS.some((ending) => value.endsWith(ending))) return true;
  if (/[ぁ-ん一-龠々]{1,}い$/u.test(value)) return true;
  return FUN_QUEST_PREDICATE_PATTERNS.some((pattern) => pattern.test(value));
}
function addsFunQuestMeaning(text, words) {
  const original = words.join("");
  return [
    "なので",
    "ので",
    "だから",
    "から",
    "そのため",
    "なぜなら",
    "けれど",
    "しかし",
    "でした",
    "ました",
    "です",
    "ます"
  ].some((addition) => text.includes(addition) && !original.includes(addition));
}
function normalizeFunQuestText(value) {
  return value.replace(/[\s。！？!?、,「」『』（）()]+/gu, "");
}
function areFunQuestCardsPreserved(text, words) {
  const normalizedText = normalizeFunQuestText(text);
  return words.every((word) => normalizedText.includes(normalizeFunQuestText(word)));
}
function areFunQuestCardsInOrder(text, words) {
  const normalizedText = normalizeFunQuestText(text);
  let position = 0;
  return words.every((word) => {
    const normalizedWord = normalizeFunQuestText(word);
    const index = normalizedText.indexOf(normalizedWord, position);
    if (index < 0) return false;
    position = index + normalizedWord.length;
    return true;
  });
}
function orderFunQuestWordsForComposition(words) {
  const dependentEnding = /(?:は|が|を|に|で|と|も|の|へ|から|まで|より|なら|けど|けれど)$/u;
  const rank = (word) => {
    const value = word.replace(/[。！？!?、,\s]+$/gu, "");
    if (FUN_QUEST_STATE_ENDINGS.some((ending) => value.endsWith(ending)) || /(?:かな|かも|と思う|気がする)$/u.test(value)) return 2;
    if (dependentEnding.test(value) || FUN_QUEST_PREDICATE_PATTERNS.some((pattern) => pattern.test(value)))
      return 1;
    return 0;
  };
  return words.map((word, index) => ({ word, index, rank: rank(word) })).sort((a, b) => a.rank - b.rank || a.index - b.index).map((item) => item.word);
}
function composeFunQuestFallback(words) {
  const joinToNext = /(?:は|が|を|に|で|と|も|の|へ|から|まで|より|なら|けど|けれど)$/u;
  const first = words[0] || "";
  const firstValue = first.replace(/[。！？!?、,\s]+$/gu, "");
  const firstCanBeTopic = words.length > 1 && !FUN_QUEST_STATE_ENDINGS.some((ending) => firstValue.endsWith(
    ending
  )) && !joinToNext.test(firstValue) && !FUN_QUEST_PREDICATE_PATTERNS.some((pattern) => pattern.test(firstValue));
  const initial = firstCanBeTopic ? `${first}${first.length >= 8 ? "は、" : "は"}` : first;
  const text = words.slice(1).reduce((sentence, word) => {
    if (!sentence) return word;
    if (/[。！？!?、,]$/u.test(sentence) || joinToNext.test(sentence)) return `${sentence}${word}`;
    return `${sentence}。${word}`;
  }, initial);
  return /[。！？!?]$/u.test(text) ? text : `${text}。`;
}
export async function polishDraft(c) {
  const body = await c.req.json().catch(() => ({}));
  const text = typeof body.text === "string" ? body.text.trim().slice(0, 3e3) : "";
  const words = Array.isArray(body.words) ? body.words.filter((word) => typeof word === "string" && word.trim()).slice(0, 30) : [];
  if (!text && !words.length) return c.json(
    { error: "文章または言葉を入力してください。" },
    400
  );
  if (USE_PLACEHOLDER_DRAFT) return c.json({ text: text || words.join("。") + "。", placeholder: true });
  if (!c.env.AI) return c.json({ error: "AIの準備ができていません。" }, 503);
  const prompt = `次の本人が書いた文章を、誤字、句読点、助詞、最小限の接続詞だけ整えてください。事実、気持ち、理由、説明、表現を追加・削除・言い換えしてはいけません。完成した文章だけを返してください。

文章：
${text}

使いたい言葉：
${words.join("、")}`;
  let result;
  try {
    result = await c.env.AI.run(WORDQUEST_AI_MODEL, { messages: [
      { role: "system", content: "本人の言葉を増やさず、指示どおりに文章を整えてください。完成した文章だけを返してください。" },
      { role: "user", content: prompt }
    ], temperature: 0, max_tokens: 300 });
  } catch {
    return c.json({ text: text || words.join("。") + "。", fallback: true });
  }
  const polished = readAiText(result);
  if (!polished) return c.json({ error: "文章を整えられませんでした。" }, 502);
  return c.json({ text: polished });
}
export async function createDraft(c) {
  const body = await c.req.json().catch(() => ({}));
  const words = Array.isArray(body.words) ? body.words.filter((word) => typeof word === "string" && word.trim()).slice(0, 30) : [];
  if (!words.length) return c.json(
    { error: "文章にしたい言葉を1つ以上追加してください。" },
    400
  );
  if (USE_PLACEHOLDER_DRAFT) {
    const text2 = words.map((word) => word.trim().replace(/[。！？!?]+$/u, "")).filter(Boolean).join(
      "。"
    ) + "。";
    return c.json({ text: text2, placeholder: true });
  }
  if (!c.env.AI) return c.json({ error: "AIの準備ができていません。" }, 503);
  const prompt = `あなたは文章を整える編集者です。次の「本人の言葉カード」を材料に、読みやすい短い文章を完成させてください。

絶対のルール：
- すべてのカードの文字を、そのまま一度ずつ出力に含める。
- カードの順番は、読みやすくなるように入れ替えてよい。
- カードにない事実、気持ち、理由、比喩、評価は絶対に追加しない。
- 助詞・句読点・最小限の接続詞だけは、カードとカードの間に加えてよい。
- 説明、見出し、前置き、引用符は書かない。完成した文章だけを出力する。

本人の言葉カード：
${words.map((word, index) => `【${index + 1}】${word.trim()}`).join("\n")}`;
  let result;
  try {
    result = await c.env.AI.run(WORDQUEST_AI_MODEL, {
      messages: [
        {
          role: "system",
          content: "本人の言葉を増やさず、各カードの文字をそのまま使用し、助詞・句読点・最小限の接続詞を使用して読みやすい文章を完成させてください。完成した文章だけを返してください。カードの順序は読みやすくなるように入れ替えてかまいません。",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0,
      max_tokens: 450,
    });
  } catch {
    return c.json({ text: words.map((word) => word.trim().replace(/[。！？!?]+$/u, "")).filter(Boolean).join("。") + "。", fallback: true });
  }
  const text = readAiText(result).replace(/^\s*\d+[.)、]\s*/gm, "").trim();
  const cardsArePreserved = words.every((word) => text.includes(word.trim()));
  if (!text || !cardsArePreserved) {
    const fallback = words.map((word) => word.trim().replace(/[。！？!?]+$/u, "")).filter(Boolean).join("。") + "。";
    return c.json({ text: fallback, fallback: true });
  }
  return c.json({ text, aiUsed: true });
}
export async function createFunQuestDraft(c) {
  const body = await c.req.json().catch(() => ({}));
  const words = Array.isArray(body.words) ? body.words.filter((word) => typeof word === "string" && word.trim()).map((word) => word.trim()).slice(0, 30) : [];
  if (words.length < 2) return c.json(
    { error: "ゲームのルールとして、カードは2枚以上追加してください。" },
    400
  );
  if (!c.env.AI) return c.json({ error: "AIの準備ができていません。" }, 503);
  const hasClearPredicate = words.some(hasClearFunQuestPredicate);
  const compositionWords = orderFunQuestWordsForComposition(words);
  const prompt = `FUN QUESTの言葉カードを判定し、文章にしてください。

成功条件：
- カードは2枚以上ある。
- カード全体に、動き・気持ち・状態のいずれかが本人の言葉として含まれている。
- 全カードの文字をそのまま一度ずつ使い、助詞・句読点・最小限の接続詞だけをカードの間に加えることで、読みやすい日本語の文章にできる。
- 下に提示するカードは、主題・説明・気持ちや状態の順に整理済みなので、その順番を変えない。
- カードを単に句点で並べず、可能な範囲で主題・説明・気持ちや状態が自然につながる文章にする。

禁止事項：
- カードにない主語、動作、気持ち、状態、事実、理由、評価を補わない。
- カード内の文字を言い換えたり、削除したり、カードの途中へ別の文字を差し込んだりしない。
- 名詞を並べただけの場合は成功にしない。
- 「ので」「から」「ため」「だから」など、本人が書いていない理由や因果関係を作る言葉は加えない。
- 接続詞が必要な場合は「そして」「また」など、意味を変えない並列のものだけを最小限に使う。
- カードは一つのかたまりとして扱い、カードの途中に助詞や句読点を差し込まない。

判定例：
- 「犬」「公園」→失敗（動き・気持ち・状態がない）
- 「犬」「かわいい」→成功。出力例は「犬はかわいい。」
- 「犬」「公園に行った」→成功
- 「雨」「外に出たくない」→成功。出力例は「雨で外に出たくない。」。「なので」は加えない。
- 「犬は可愛い」「毎日いっしょにいる」→成功。出力例は「犬は可愛い。毎日いっしょにいる。」
- 「犬は可愛い」だけ→文章でもカードが1枚なので失敗

本人の言葉カード：
${JSON.stringify(compositionWords)}

上のカードは、主題になりやすいもの、説明になるもの、気持ち・状態を表すものの順に整理済みです。この順番を変更せず、カードの間に助詞・句読点・最小限の接続詞を加えて自然な文章にしてください。

コードによる事前判定：${hasClearPredicate ? "動き・気持ち・状態が明確に含まれています。成功は確定です。成否を再判定せず、文章化だけを行ってください。" : "明確な表現を検出できませんでした。上の成功条件で判定してください。"}`;
  if (hasClearPredicate) {
    try {
      const result = await c.env.AI.run(FUNQUEST_COMPOSITION_MODEL, {
        messages: [
          { role: "system", content: "文章として成立する材料があることは確認済みです。成否を再判定しないでください。ユーザーが入力した順番はすでに主題・説明・気持ちや状態の順に整理してあります。提示されたカードの順番を変更せず、全カードの文字をそのまま一度ずつ使い、カードの間に助詞・句読点・最小限の接続詞だけを加えて読みやすい文章にしてください。カードを句点で並べただけの文章は避けてください。完成した文章だけを返してください。" },
          { role: "user", content: prompt }
        ],
        temperature: 0,
        max_tokens: 250
      });
      const candidate = readAiText(result).replace(/【\d+】/gu, "").trim();
      if (candidate && areFunQuestCardsPreserved(candidate, words) && areFunQuestCardsInOrder(
        candidate,
        compositionWords
      ) && !addsFunQuestMeaning(candidate, words)) {
        const text2 = /[。！？!?]$/u.test(candidate) ? candidate : `${candidate}。`;
        return c.json({ text: text2, aiUsed: true });
      }
    } catch (error) {
      console.error(JSON.stringify({ message: "fun quest AI composition failed", error: error instanceof Error ? error.message : String(error) }));
    }
    return c.json({ text: composeFunQuestFallback(compositionWords), fallback: true });
  }
  let judged = null;
  try {
    const result = await c.env.AI.run(FUNQUEST_JUDGE_MODEL, {
      messages: [
        { role: "system", content: "あなたは中高生向け文章ゲームの判定役です。本人の言葉を増やさず、条件を満たす場合だけ成功にしてください。指定されたJSONだけを返してください。" },
        { role: "user", content: prompt }
      ],
      temperature: 0,
      max_tokens: 300,
      response_format: {
        type: "json_schema",
        json_schema: {
          type: "object",
          properties: { success: { type: "boolean" }, text: { type: "string" }, reason: { type: "string" } },
          required: ["success", "text", "reason"]
        }
      }
    });
    const parsed = readFunQuestResult(result);
    if (parsed && typeof parsed.success === "boolean" && typeof parsed.text === "string") judged = parsed;
  } catch (error) {
    console.error(JSON.stringify({ message: "fun quest AI judgment failed", error: error instanceof Error ? error.message : String(error) }));
  }
  if (!judged) return c.json(
    { error: "AIの判定結果を確認できませんでした。もう一度挑戦してください。" },
    502
  );
  if (!judged.success) {
    return c.json(
      { error: "動き・気持ち・状態が伝わるカードを入れて、もう一度挑戦しよう。" },
      422
    );
  }
  const polished = judged.text.replace(/【\d+】/gu, "").trim();
  const text = /[。！？!?]$/u.test(polished) ? polished : `${polished}。`;
  const cardsArePreserved = areFunQuestCardsPreserved(text, words);
  if (!text || !cardsArePreserved || addsFunQuestMeaning(text, words)) {
    return c.json(
      { error: "カードの言葉だけでは文章にできませんでした。もう一度挑戦しよう。" },
      422
    );
  }
  return c.json({ text, aiUsed: true });
}
