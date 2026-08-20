import { FOOD_POISONING_FACTS } from "../content/dataquest/foodPoisoningFacts.js";
import { NATURAL_PARK_FACTS } from "../content/dataquest/naturalParkFacts.js";
import { RED_LIST_FACTS } from "../content/dataquest/redListFacts.js";
import { SHINJUKU_GYOEN_FACTS } from "../content/shinjukuGyoenFacts.js";

const LIBRARY_FIELDS = {
  books: "B　蔵書数図書総数(冊)",
  children: "B　蔵書数図書総数(冊)内訳うち児童資料",
  visitors: "C　サービス・貸出・予約来館者数(人)",
  loans: "C　サービス・貸出・予約個人貸出貸出冊数貸出総数(冊)",
  libraries: "A　施設各自治体の図書館(設置)条例に記載された図書館数",
  internet: "D　電子資料等の利用利用者向けインターネット情報の利用可能館数",
  ebooks: "D　電子資料等の利用利用者向け電子書籍サービスの利用館外貸出可能館数",
};

function numberInMan(value) {
  return "約" + Math.round(Number(value) / 1e4).toLocaleString("ja-JP") + "万人";
}
function threeChoices(answer, candidates) {
  return [answer, ...[...new Set(candidates)].filter((value) => value && value !== answer).slice(0, 2)];
}
function countChoices(count, unit = "件") {
  const gap = count >= 300 ? 40 : count >= 100 ? 20 : count >= 30 ? 5 : count >= 10 ? 3 : 2;
  return threeChoices(count.toLocaleString("ja-JP") + unit, [
    Math.max(1, count - gap).toLocaleString("ja-JP") + unit,
    (count + gap).toLocaleString("ja-JP") + unit
  ]);
}
function countFact(id, questionHint, count, unit, explanation) {
  const answer = count.toLocaleString("ja-JP") + unit;
  return { id, questionHint, answer, choices: countChoices(count, unit), explanation };
}
function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        value += '"';
        index += 1;
      } else quoted = !quoted;
    } else if (character === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(value);
      if (row.some((item) => item.trim())) rows.push(row);
      row = [];
      value = "";
    } else value += character;
  }
  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }
  const headers = (rows.shift() || []).map((header) => header.replace(/^\uFEFF/, "").trim());
  return rows.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}
function field(row, key) {
  return typeof row?.[key] === "string" ? row[key].trim() : "";
}
function numericField(row, key) {
  const value = Number(field(row, key).replace(/,/g, ""));
  return Number.isFinite(value) ? value : null;
}
function buildPopulationFacts(data) {
  const rows = Array.isArray(data.hits) ? data.hits : [];
  const total = rows.find((row) => row["地域"] === "総数");
  const areas = rows.filter((row) => row["階層コード"] === 1);
  const populationKey = Object.keys(total || {}).find((key) => key.startsWith("人口総数／"));
  const changeKey = "前年同月との比較／増減数";
  const byPopulation = [...areas].sort((a, b) => Number(b[populationKey]) - Number(a[populationKey]));
  const increased = areas.filter((row) => Number(row[changeKey]) > 0);
  const decreased = areas.filter((row) => Number(row[changeKey]) < 0);
  const areaNames = areas.map((row) => row["地域"]);
  if (
    !total
    || !populationKey
    || areas.length < 3
    || increased.length === 0
    || decreased.length === 0
  ) {
    throw new Error("人口データの形式を確認できませんでした。");
  }

  return [
    {
      id: "total",
      questionHint: "東京都全体の人口のおよその人数をたずねる",
      answer: numberInMan(total[populationKey]),
      choices: [
        numberInMan(total[populationKey]),
        numberInMan(Number(total[populationKey]) - 23e5),
        numberInMan(Number(total[populationKey]) + 17e5),
      ],
      explanation: "東京都全体の人口は"
        + Number(total[populationKey]).toLocaleString("ja-JP")
        + "人です。",
    },
    {
      id: "largest",
      questionHint: "人口が最も多い地域をたずねる",
      answer: byPopulation[0]["地域"],
      choices: areaNames,
      explanation: byPopulation[0]["地域"]
        + "の人口は"
        + Number(byPopulation[0][populationKey]).toLocaleString("ja-JP")
        + "人です。",
    },
    {
      id: "smallest",
      questionHint: "人口が最も少ない地域をたずねる",
      answer: byPopulation.at(-1)["地域"],
      choices: areaNames,
      explanation: byPopulation.at(-1)["地域"]
        + "の人口は"
        + Number(byPopulation.at(-1)[populationKey]).toLocaleString("ja-JP")
        + "人です。",
    },
    {
      id: "increased",
      questionHint: "前年同月より人口が増えた地域をたずねる",
      answer: increased[0]["地域"],
      choices: areaNames,
      explanation: increased[0]["地域"]
        + "は前年同月より"
        + Number(increased[0][changeKey]).toLocaleString("ja-JP")
        + "人増えています。",
    },
    {
      id: "decreased",
      questionHint: "前年同月より人口が減った地域をたずねる",
      answer: decreased[0]["地域"],
      choices: areaNames,
      explanation: decreased[0]["地域"]
        + "は前年同月より"
        + Math.abs(Number(decreased[0][changeKey])).toLocaleString("ja-JP")
        + "人減っています。",
    },
  ].map((fact) => ({ ...fact, choices: threeChoices(fact.answer, fact.choices) }));
}
function buildRecordFacts(source, records) {
  const usable = records.filter((row) => row && typeof row === "object");
  if (source.kind === "parks") {
    const names = usable.map((row) => field(row, "名称")).filter(Boolean);
    const childParks = names.filter((name) => name.includes("児童公園")).length;
    const greenSpaces = names.filter((name) => name.includes("緑地")).length;
    const parkNames = names.filter((name) => name.includes("公園")).length;
    return [
      countFact(
        "parks-total",
        "大田区の一覧に掲載されている都市公園・都立公園の総数をたずねる",
        names.length,
        "件",
        "この一覧には公園が"
          + names.length.toLocaleString("ja-JP")
          + "件掲載されています。",
      ),
      countFact(
        "parks-child",
        "大田区の一覧で名称に「児童公園」を含む公園の数をたずねる",
        childParks,
        "件",
        "大田区の一覧で名称に「児童公園」を含む公園は"
          + childParks.toLocaleString("ja-JP")
          + "件あります。",
      ),
      countFact(
        "parks-green",
        "大田区の一覧で名称に「緑地」を含む場所の数をたずねる",
        greenSpaces,
        "件",
        "大田区の一覧で名称に「緑地」を含む場所は"
          + greenSpaces.toLocaleString("ja-JP")
          + "件あります。",
      ),
      countFact(
        "parks-named-park",
        "大田区の一覧で名称に「公園」を含む場所の数をたずねる",
        parkNames,
        "件",
        "大田区の一覧で名称に「公園」を含む場所は"
          + parkNames.toLocaleString("ja-JP")
          + "件あります。",
      ),
      {
        id: "parks-compare",
        questionHint: "大田区の一覧で「児童公園」と「緑地」のどちらが多いかをたずねる",
        answer: "児童公園",
        choices: ["児童公園", "緑地", "同じ数"],
        explanation: "大田区の一覧では児童公園が"
          + childParks.toLocaleString("ja-JP")
          + "件、緑地が"
          + greenSpaces.toLocaleString("ja-JP")
          + "件です。",
      },
    ];
  }
  if (source.kind === "garbage") {
    const itemNames = usable.map((item) => field(item, "ゴミの分別方法_品目"));
    return usable
      .slice(0, 100)
      .map((row, index) => {
        const category = field(row, "ゴミの分別方法_分別区分");
        const itemName = field(row, "ゴミの分別方法_品目");
        return {
          id: "garbage-" + index,
          questionHint: "「" + category + "」の分別方法をたずねる",
          answer: itemName,
          choices: threeChoices(itemName, itemNames),
          explanation: category + "は「" + itemName + "」に分別します。",
        };
      })
      .filter((fact) => (
        !fact.questionHint.includes("「」")
        && fact.answer
        && fact.choices.length === 3
      ));
  }
  if (source.kind === "facilities") {
    const categoryCounts = new Map();
    usable.forEach((row) => {
      const category = field(row, "カテゴリ");
      if (category) categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    });
    const count = (category) => categoryCounts.get(category) || 0;
    const ranked = [...categoryCounts.entries()].sort((a, b) => b[1] - a[1]);
    return [
      countFact(
        "facilities-elementary",
        "品川区の公共施設データに小学校が何校掲載されているかをたずねる",
        count("小学校"),
        "校",
        "品川区の公共施設データには小学校が"
          + count("小学校").toLocaleString("ja-JP")
          + "校掲載されています。",
      ),
      countFact(
        "facilities-junior-high",
        "品川区の公共施設データに中学校が何校掲載されているかをたずねる",
        count("中学校"),
        "校",
        "品川区の公共施設データには中学校が"
          + count("中学校").toLocaleString("ja-JP")
          + "校掲載されています。",
      ),
      countFact(
        "facilities-compulsory",
        "品川区の公共施設データに義務教育学校が何校掲載されているかをたずねる",
        count("義務教育学校"),
        "校",
        "品川区の公共施設データには義務教育学校が"
          + count("義務教育学校").toLocaleString("ja-JP")
          + "校掲載されています。",
      ),
      countFact(
        "facilities-total",
        "品川区の公共施設データに掲載されている施設の総数をたずねる",
        usable.length,
        "件",
        "この公共施設データには施設が"
          + usable.length.toLocaleString("ja-JP")
          + "件掲載されています。",
      ),
      countFact(
        "facilities-categories",
        "品川区の公共施設データに何種類の施設カテゴリがあるかをたずねる",
        categoryCounts.size,
        "種類",
        "公共施設は"
          + categoryCounts.size.toLocaleString("ja-JP")
          + "種類のカテゴリに分けられています。",
      ),
      {
        id: "facilities-largest-category",
        questionHint: "品川区の公共施設データで掲載件数が最も多い施設カテゴリをたずねる",
        answer: ranked[0][0],
        choices: ranked.slice(0, 3).map(([category]) => category),
        explanation: "最も多いのは「"
          + ranked[0][0]
          + "」で、"
          + ranked[0][1].toLocaleString("ja-JP")
          + "件です。",
      },
    ].filter((fact) => fact.answer && fact.choices.length === 3);
  }
  if (source.kind === "library_stats") {
    const municipalityRows = usable.filter((row) => {
      const name = field(row, "自治体名");
      return /[区市町村]$/.test(name) && name !== "23区" && !name.endsWith("地区");
    });
    const wardRows = municipalityRows.filter((row) => field(row, "自治体名").endsWith("区"));
    const rankedBy = (rows, value) => rows
      .map((row) => ({ row, value: value(row) }))
      .filter((item) => Number.isFinite(item.value))
      .sort((a, b) => b.value - a.value);
    const factFromRanking = (id, questionHint, ranked, explanation) => ({
      id,
      questionHint,
      answer: field(ranked[0].row, "自治体名"),
      choices: ranked.slice(0, 3).map((item) => field(item.row, "自治体名")),
      explanation: explanation(ranked[0])
    });
    const books = rankedBy(wardRows, (row) => numericField(row, LIBRARY_FIELDS.books));
    const booksPerPerson = rankedBy(wardRows, (row) => {
      const booksValue = numericField(row, LIBRARY_FIELDS.books);
      const population = numericField(row, "人口");
      return booksValue !== null && population ? booksValue / population : null;
    });
    const children = rankedBy(
      wardRows,
      (row) => numericField(row, LIBRARY_FIELDS.children),
    );
    const visitors = rankedBy(
      wardRows,
      (row) => numericField(row, LIBRARY_FIELDS.visitors),
    );
    const loans = rankedBy(
      wardRows,
      (row) => numericField(row, LIBRARY_FIELDS.loans),
    );
    const libraries = rankedBy(
      municipalityRows,
      (row) => numericField(row, LIBRARY_FIELDS.libraries),
    );
    const internet = rankedBy(
      wardRows,
      (row) => numericField(row, LIBRARY_FIELDS.internet),
    );
    const ebooks = rankedBy(
      wardRows,
      (row) => numericField(row, LIBRARY_FIELDS.ebooks),
    );
    return [
      factFromRanking(
        "library-books",
        "令和6年度の東京都公立図書館調査で、23区のうち図書の蔵書総数が最も多い区をたずねる",
        books,
        ({ row, value }) => field(row, "自治体名")
          + "の図書の蔵書総数は"
          + value.toLocaleString("ja-JP")
          + "冊です。",
      ),
      factFromRanking(
        "library-books-per-person",
        "令和6年度の東京都公立図書館調査で、23区のうち人口1人あたりの図書の蔵書数が最も多い区をたずねる",
        booksPerPerson,
        ({ row, value }) => field(row, "自治体名")
          + "は人口1人あたり約"
          + value.toFixed(1)
          + "冊です。",
      ),
      factFromRanking(
        "library-children",
        "令和6年度の東京都公立図書館調査で、23区のうち児童資料の蔵書数が最も多い区をたずねる",
        children,
        ({ row, value }) => field(row, "自治体名")
          + "の児童資料は"
          + value.toLocaleString("ja-JP")
          + "冊です。",
      ),
      factFromRanking(
        "library-visitors",
        "令和6年度の東京都公立図書館調査で、23区のうち年間来館者数が最も多い区をたずねる",
        visitors,
        ({ row, value }) => field(row, "自治体名")
          + "の年間来館者数は"
          + value.toLocaleString("ja-JP")
          + "人です。",
      ),
      factFromRanking(
        "library-loans",
        "令和6年度の東京都公立図書館調査で、23区のうち図書館の貸出総数が最も多い区をたずねる",
        loans,
        ({ row, value }) => field(row, "自治体名")
          + "の貸出総数は"
          + value.toLocaleString("ja-JP")
          + "冊です。",
      ),
      factFromRanking(
        "library-count",
        "令和6年度の東京都公立図書館調査で、東京都内の自治体のうち条例に記載された図書館数が最も多い自治体をたずねる",
        libraries,
        ({ row, value }) => field(row, "自治体名")
          + "の図書館数は"
          + value.toLocaleString("ja-JP")
          + "館です。",
      ),
      factFromRanking(
        "library-internet",
        "令和6年度の東京都公立図書館調査で、23区のうち利用者がインターネット情報を使える図書館数が最も多い区をたずねる",
        internet,
        ({ row, value }) => field(row, "自治体名")
          + "ではインターネット情報を利用できる図書館が"
          + value.toLocaleString("ja-JP")
          + "館あります。",
      ),
      factFromRanking(
        "library-ebooks",
        "令和6年度の東京都公立図書館調査で、23区のうち電子書籍を館外貸出できる図書館数が最も多い区をたずねる",
        ebooks,
        ({ row, value }) => field(row, "自治体名")
          + "では電子書籍を館外貸出できる図書館が"
          + value.toLocaleString("ja-JP")
          + "館あります。",
      ),
    ].filter((fact) => fact.answer && fact.choices.length === 3 && new Set(fact.choices).size === 3);
  }
  return [];
}

async function loadPopulationFacts(source) {
  const response = await fetch(source.url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });

  if (!response.ok) {
    throw new Error(
      "東京都の人口データを取得できませんでした (" + response.status + ")",
    );
  }

  return buildPopulationFacts(await response.json());
}

async function loadCsvFacts(source) {
  const response = await fetch(source.url);

  if (!response.ok) {
    throw new Error(source.title + "を取得できませんでした (" + response.status + ")");
  }

  const buffer = await response.arrayBuffer();
  const text = new TextDecoder(source.encoding || "utf-8").decode(buffer);
  const facts = buildRecordFacts(source, parseCsv(text));

  if (facts.length < 3) {
    throw new Error(source.title + "から出題材料を作れませんでした。");
  }

  return facts;
}

export async function loadSourceFacts(source) {
  const staticFacts = {
    shinjuku_gyoen: SHINJUKU_GYOEN_FACTS,
    red_list: RED_LIST_FACTS,
    food_poisoning: FOOD_POISONING_FACTS,
    natural_parks: NATURAL_PARK_FACTS,
  };

  if (staticFacts[source.kind]) return staticFacts[source.kind];
  if (source.kind === "population") return loadPopulationFacts(source);

  return loadCsvFacts(source);
}
