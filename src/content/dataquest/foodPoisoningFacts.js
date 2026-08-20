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

const FOOD_POISONING_MONTHS = [
  { name: "1月", events: 113, patients: 2912 },
  { name: "2月", events: 118, patients: 2348 },
  { name: "3月", events: 111, patients: 1695 },
  { name: "4月", events: 124, patients: 1545 },
  { name: "5月", events: 76, patients: 581 },
  { name: "6月", events: 81, patients: 696 },
  { name: "7月", events: 86, patients: 695 },
  { name: "8月", events: 67, patients: 1265 },
  { name: "9月", events: 64, patients: 353 },
  { name: "10月", events: 74, patients: 803 },
  { name: "11月", events: 62, patients: 477 },
  { name: "12月", events: 61, patients: 859 },
];

const FOOD_POISONING_CAUSES = [
  { name: "サルモネラ属菌", events: 21, patients: 384 },
  { name: "ぶどう球菌", events: 21, patients: 610 },
  { name: "ボツリヌス菌", events: 1, patients: 4 },
  { name: "腸炎ビブリオ", events: 1, patients: 1 },
  { name: "腸管出血性大腸菌（VT産生）", events: 16, patients: 124 },
  { name: "その他の病原大腸菌", events: 5, patients: 105 },
  { name: "ウエルシュ菌", events: 43, patients: 1889 },
  { name: "セレウス菌", events: 2, patients: 40 },
  {
    name: "カンピロバクター・ジェジュニ／コリ",
    events: 208,
    patients: 1199,
  },
  { name: "ノロウイルス", events: 276, patients: 8656 },
  { name: "クドア", events: 23, patients: 245 },
  { name: "アニサキス", events: 330, patients: 337 },
  { name: "化学物質", events: 10, patients: 137 },
  { name: "植物性自然毒", events: 41, patients: 93 },
  { name: "動物性自然毒", events: 16, patients: 18 },
];

const FOOD_POISONING_GROUPS = [
  { name: "細菌", events: 320, patients: 4369 },
  { name: "ウイルス", events: 277, patients: 8685 },
  { name: "寄生虫", events: 355, patients: 694 },
  { name: "化学物質", events: 10, patients: 137 },
  { name: "自然毒", events: 57, patients: 111 },
  { name: "不明", events: 14, patients: 197 },
];

const FOOD_POISONING_AGES = [
  { name: "1～4歳", patients: 220 },
  { name: "5～9歳", patients: 387 },
  { name: "10～14歳", patients: 515 },
  { name: "15～19歳", patients: 1150 },
  { name: "20～29歳", patients: 2589 },
  { name: "30～39歳", patients: 1831 },
  { name: "40～49歳", patients: 1872 },
  { name: "50～59歳", patients: 1902 },
  { name: "60～69歳", patients: 1243 },
  { name: "70歳以上", patients: 2365 },
];

export const FOOD_POISONING_FACTS = [
  ...createRankingFacts({
    prefix: "food-month-patients",
    category: "健康",
    rows: FOOD_POISONING_MONTHS,
    valueKey: "patients",
    label: "食中毒患者数",
    year: "2024年",
    unit: "人",
  }),
  ...createRankingFacts({
    prefix: "food-month-events",
    category: "健康",
    rows: FOOD_POISONING_MONTHS,
    valueKey: "events",
    label: "食中毒事件数",
    year: "2024年",
    unit: "件",
  }),
  ...createRankingFacts({
    prefix: "food-cause-patients",
    category: "健康",
    rows: FOOD_POISONING_CAUSES,
    valueKey: "patients",
    label: "食中毒患者数",
    year: "2024年",
    unit: "人",
  }),
  ...createRankingFacts({
    prefix: "food-cause-events",
    category: "健康",
    rows: FOOD_POISONING_CAUSES,
    valueKey: "events",
    label: "食中毒事件数",
    year: "2024年",
    unit: "件",
  }),
  ...createRankingFacts({
    prefix: "food-group-patients",
    category: "健康",
    rows: FOOD_POISONING_GROUPS,
    valueKey: "patients",
    label: "食中毒患者数",
    year: "2024年",
    unit: "人",
  }),
  ...createRankingFacts({
    prefix: "food-group-events",
    category: "健康",
    rows: FOOD_POISONING_GROUPS,
    valueKey: "events",
    label: "食中毒事件数",
    year: "2024年",
    unit: "件",
  }),
  ...createRankingFacts({
    prefix: "food-age-patients",
    category: "健康",
    rows: FOOD_POISONING_AGES,
    valueKey: "patients",
    label: "食中毒患者数",
    year: "2024年",
    unit: "人",
  }),
];
