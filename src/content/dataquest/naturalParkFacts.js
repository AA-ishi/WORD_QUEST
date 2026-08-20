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
  format,
}) {
  const sortedRows = [...rows].sort((a, b) => b[valueKey] - a[valueKey]);
  const facts = [];

  for (let index = 0; index + 2 < sortedRows.length; index += 3) {
    const group = sortedRows.slice(index, index + 3);
    const answer = group[0];
    const display = format || ((value) => Number(value).toLocaleString("ja-JP"));

    facts.push(createFact(
      `${prefix}-${index / 3 + 1}`,
      category,
      `${year}の公式統計で、次のうち${label}が最も多いのはどれでしょう？`,
      answer.name,
      group.map((item) => item.name),
      `${answer.name}の${label}は${display(answer[valueKey])}${unit}です。`,
    ));
  }

  return facts;
}

const NATURAL_PARK_PREFECTURES = [
  { name: "北海道", area: 867540, ratio: 10.4 },
  { name: "青森県", area: 114587, ratio: 11.88 },
  { name: "岩手県", area: 72102, ratio: 4.72 },
  { name: "宮城県", area: 171199, ratio: 23.5 },
  { name: "秋田県", area: 123777, ratio: 10.64 },
  { name: "山形県", area: 155810, ratio: 16.71 },
  { name: "福島県", area: 179096, ratio: 12.99 },
  { name: "茨城県", area: 90896, ratio: 14.91 },
  { name: "栃木県", area: 133443, ratio: 20.82 },
  { name: "群馬県", area: 88970, ratio: 13.98 },
  { name: "埼玉県", area: 124583, ratio: 33.06 },
  { name: "千葉県", area: 28537, ratio: 5.53 },
  { name: "東京都", area: 79889, ratio: 36.52 },
  { name: "神奈川県", area: 55138, ratio: 22.82 },
  { name: "新潟県", area: 316891, ratio: 25.18 },
  { name: "富山県", area: 125554, ratio: 29.56 },
  { name: "石川県", area: 52564, ratio: 12.56 },
  { name: "福井県", area: 61190, ratio: 14.6 },
  { name: "山梨県", area: 121153, ratio: 27.13 },
  { name: "長野県", area: 278548, ratio: 20.54 },
  { name: "岐阜県", area: 195093, ratio: 18.37 },
  { name: "静岡県", area: 83777, ratio: 10.77 },
  { name: "愛知県", area: 88873, ratio: 17.21 },
  { name: "三重県", area: 201896, ratio: 34.95 },
  { name: "滋賀県", area: 149957, ratio: 37.33 },
  { name: "京都府", area: 25738, ratio: 5.58 },
  { name: "大阪府", area: 20039, ratio: 10.56 },
  { name: "兵庫県", area: 166015, ratio: 19.77 },
  { name: "奈良県", area: 63328, ratio: 17.16 },
  { name: "和歌山県", area: 50311, ratio: 10.64 },
  { name: "鳥取県", area: 49061, ratio: 13.99 },
  { name: "島根県", area: 40496, ratio: 6.04 },
  { name: "岡山県", area: 80664, ratio: 11.34 },
  { name: "広島県", area: 37853, ratio: 4.46 },
  { name: "山口県", area: 42667, ratio: 6.98 },
  { name: "徳島県", area: 38706, ratio: 9.33 },
  { name: "香川県", area: 20534, ratio: 10.94 },
  { name: "愛媛県", area: 41121, ratio: 7.24 },
  { name: "高知県", area: 47504, ratio: 6.69 },
  { name: "福岡県", area: 88107, ratio: 17.7 },
  { name: "佐賀県", area: 26884, ratio: 11.02 },
  { name: "長崎県", area: 74091, ratio: 18.05 },
  { name: "熊本県", area: 155636, ratio: 21.02 },
  { name: "大分県", area: 174849, ratio: 27.58 },
  { name: "宮崎県", area: 91919, ratio: 11.88 },
  { name: "鹿児島県", area: 86143, ratio: 9.37 },
  { name: "沖縄県", area: 51195, ratio: 22.49 },
];

const NATIONAL_PARK_VISITORS = [
  { name: "利尻礼文サロベツ国立公園", visitors: 84 },
  { name: "知床国立公園", visitors: 169 },
  { name: "阿寒国立公園", visitors: 347 },
  { name: "釧路湿原国立公園", visitors: 40 },
  { name: "大雪山国立公園", visitors: 420 },
  { name: "支笏洞爺国立公園", visitors: 835 },
  { name: "十和田八幡平国立公園", visitors: 428 },
  { name: "陸中海岸国立公園", visitors: 46 },
  { name: "磐梯朝日国立公園", visitors: 681 },
  { name: "日光国立公園", visitors: 1339 },
  { name: "尾瀬国立公園", visitors: 35 },
  { name: "上信越高原国立公園", visitors: 2516 },
  { name: "秩父多摩甲斐国立公園", visitors: 1287 },
  { name: "小笠原国立公園", visitors: 4 },
  { name: "富士箱根伊豆国立公園", visitors: 10413 },
  { name: "中部山岳国立公園", visitors: 863 },
  { name: "白山国立公園", visitors: 79 },
  { name: "南アルプス国立公園", visitors: 51 },
  { name: "伊勢志摩国立公園", visitors: 748 },
  { name: "吉野熊野国立公園", visitors: 618 },
  { name: "山陰海岸国立公園", visitors: 571 },
  { name: "瀬戸内海国立公園", visitors: 3809 },
  { name: "大山隠岐国立公園", visitors: 930 },
  { name: "足摺宇和海国立公園", visitors: 158 },
  { name: "西海国立公園", visitors: 439 },
  { name: "雲仙天草国立公園", visitors: 624 },
  { name: "阿蘇くじゅう国立公園", visitors: 2227 },
  { name: "霧島屋久国立公園", visitors: 1003 },
  { name: "西表石垣国立公園", visitors: 140 },
];

export const NATURAL_PARK_FACTS = [
  ...createRankingFacts({
    prefix: "natural-area",
    category: "自然",
    rows: NATURAL_PARK_PREFECTURES,
    valueKey: "area",
    label: "自然公園面積",
    year: "平成26年",
    unit: "ha",
  }),
  ...createRankingFacts({
    prefix: "natural-ratio",
    category: "自然",
    rows: NATURAL_PARK_PREFECTURES,
    valueKey: "ratio",
    label: "都道府県の面積に占める自然公園の割合",
    year: "平成26年",
    unit: "％",
    format: (value) => Number(value).toFixed(2),
  }),
  ...createRankingFacts({
    prefix: "natural-visitors",
    category: "自然",
    rows: NATIONAL_PARK_VISITORS,
    valueKey: "visitors",
    label: "年間利用者数",
    year: "平成23年",
    unit: "万人",
  }),
];
