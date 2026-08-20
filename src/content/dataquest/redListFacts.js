function createFact(
  id,
  category,
  questionHint,
  answer,
  choices,
  explanation,
) {
  return {
    id,
    category,
    questionHint,
    answer,
    choices,
    explanation,
  };
}

function createRankingFacts({
  prefix,
  category,
  rows,
  valueKey,
  label,
  year,
  unit,
}) {
  const sortedRows = [...rows].sort((a, b) => b[valueKey] - a[valueKey]);
  const facts = [];

  for (let index = 0; index + 2 < sortedRows.length; index += 3) {
    const group = sortedRows.slice(index, index + 3);
    const answer = group[0];

    facts.push(createFact(
      `${prefix}-${index / 3 + 1}`,
      category,
      `${year}の公式統計で、次のうち${label}が最も多いのはどれでしょう？`,
      answer.name,
      group.map((item) => item.name),
      `${answer.name}の${label}は${Number(answer[valueKey]).toLocaleString("ja-JP")}${unit}です。`,
    ));
  }

  return facts;
}

const RED_LIST_CATEGORIES = [
  {
    name: "絶滅",
    code: "EX",
    description: "我が国ではすでに絶滅したと考えられる種",
  },
  {
    name: "絶滅危惧IA類",
    code: "CR",
    description: "ごく近い将来に野生で絶滅する危険性が極めて高い種",
  },
  {
    name: "絶滅危惧IB類",
    code: "EN",
    description: "IA類ほどではないものの、近い将来に野生で絶滅する危険性が高い種",
  },
  {
    name: "絶滅危惧II類",
    code: "VU",
    description: "絶滅の危険が増大している種",
  },
  {
    name: "準絶滅危惧",
    code: "NT",
    description: "現時点の危険度は小さいものの、生息条件によって絶滅危惧へ移行する可能性がある種",
  },
  {
    name: "情報不足",
    code: "DD",
    description: "カテゴリーを判定するための情報が不足している種",
  },
  {
    name: "絶滅のおそれのある地域個体群",
    code: "LP",
    description: "地域的に孤立した個体群で、絶滅のおそれが高いもの",
  },
];

const RED_LIST_COUNTS = [
  {
    name: "鳥類",
    total: 170,
    EX: 14,
    CR: 23,
    EN: 39,
    VU: 46,
    NT: 30,
    DD: 18,
  },
  {
    name: "爬虫類",
    total: 63,
    CR: 6,
    EN: 13,
    VU: 17,
    NT: 18,
    DD: 7,
    LP: 2,
  },
  {
    name: "両生類",
    total: 77,
    CR: 7,
    EN: 31,
    VU: 22,
    NT: 15,
    DD: 2,
  },
];

const RED_LIST_CHANGES = [
  ["サカツラガン", "鳥類", "DD", "CR"],
  ["アカハジロ", "鳥類", "DD", "CR"],
  ["アカアシシギ", "鳥類", "VU", "CR"],
  ["オガサワラミズナギドリ", "鳥類", "EN", "CR"],
  ["サンカノゴイ", "鳥類", "EN", "CR"],
  ["ダイトウコノハズク", "鳥類", "VU", "CR"],
  ["アカモズ", "鳥類", "EN", "CR"],
  ["コトラツグミ", "鳥類", "DD", "CR"],
  ["ツルシギ", "鳥類", "VU", "EN"],
  ["オオセグロカモメ", "鳥類", "NT", "EN"],
  ["オオアジサシ", "鳥類", "VU", "EN"],
  ["コアジサシ", "鳥類", "VU", "EN"],
  ["タイマイ", "爬虫類", "EN", "CR"],
  ["ミヤコトカゲ", "爬虫類", "VU", "CR"],
  ["ミヤラヒメヘビ", "爬虫類", "VU", "CR"],
  ["リュウキュウヤマガメ", "爬虫類", "VU", "EN"],
  ["ヤエヤマイシガメ", "爬虫類", "VU", "EN"],
  ["クロイワトカゲモドキ", "爬虫類", "VU", "EN"],
  ["クメトカゲモドキ", "爬虫類", "CR", "EN"],
  ["ミヤコカナヘビ", "爬虫類", "CR", "EN"],
  ["ニホンイシガメ", "爬虫類", "NT", "VU"],
  ["サドガエル", "両生類", "EN", "CR"],
  ["アベサンショウウオ", "両生類", "CR", "EN"],
  ["ヤマグチサンショウウオ", "両生類", "VU", "EN"],
  ["イヨシマサンショウウオ", "両生類", "VU", "EN"],
  ["トウキョウサンショウウオ", "両生類", "VU", "EN"],
];

function findCategory(code) {
  return RED_LIST_CATEGORIES.find((category) => category.code === code);
}

function categoryChoices(correctIndex, property) {
  return [0, 1, 2].map((offset) => {
    const index = (correctIndex + offset) % RED_LIST_CATEGORIES.length;
    return RED_LIST_CATEGORIES[index][property];
  });
}

const redListDefinitionFacts = RED_LIST_CATEGORIES.flatMap((item, index) => [
  createFact(
    `red-code-${item.code.toLowerCase()}`,
    "自然",
    `環境省レッドリストで「${item.name}」を表す英字はどれでしょう？`,
    item.code,
    categoryChoices(index, "code"),
    `${item.name}は「${item.code}」と表します。`,
  ),
  createFact(
    `red-meaning-${item.code.toLowerCase()}`,
    "自然",
    `環境省レッドリストの「${item.name}」の意味として最も近いものはどれでしょう？`,
    item.description,
    categoryChoices(index, "description"),
    `${item.name}は「${item.description}」を表すカテゴリーです。`,
  ),
]);

const redListCountFacts = [
  createFact(
    "red-group-total",
    "自然",
    "第5次レッドリストで、鳥類・爬虫類・両生類のうち掲載数が最も多い分類はどれでしょう？",
    "鳥類",
    ["鳥類", "爬虫類", "両生類"],
    "第5次レッドリストの掲載数は、鳥類170種、両生類77種、爬虫類63種です。",
  ),
  ...RED_LIST_COUNTS.flatMap((group) => {
    const rows = Object.entries(group)
      .filter(([key]) => !["name", "total"].includes(key))
      .map(([code, count]) => ({
        name: findCategory(code)?.name || code,
        count,
      }));

    return createRankingFacts({
      prefix: `red-count-${group.name}`,
      category: "自然",
      rows,
      valueKey: "count",
      label: `${group.name}の掲載数`,
      year: "第5次レッドリスト",
      unit: "種",
    });
  }),
];

const redListChangeFacts = RED_LIST_CHANGES.map(
  ([name, group, oldCode, newCode], index) => {
    const newCategory = findCategory(newCode);
    const oldCategory = findCategory(oldCode);
    const alternatives = [
      newCode,
      newCode === "CR" ? "EN" : "CR",
      newCode === "VU" ? "NT" : "VU",
    ];

    return createFact(
      `red-change-${index + 1}`,
      "自然",
      `${name}（${group}）が第5次レッドリストで評価された新しいカテゴリーはどれでしょう？`,
      `${newCategory.name}（${newCode}）`,
      alternatives.map((code) => {
        const category = findCategory(code);
        return `${category.name}（${code}）`;
      }),
      `${name}は2020年版の${oldCategory.name}（${oldCode}）から、`
        + `第5次レッドリストでは${newCategory.name}（${newCode}）になりました。`,
    );
  },
);

export const RED_LIST_FACTS = [
  ...redListDefinitionFacts,
  ...redListCountFacts,
  ...redListChangeFacts,
];
