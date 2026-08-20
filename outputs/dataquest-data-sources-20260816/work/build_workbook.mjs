import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Workbook, SpreadsheetFile } from "@oai/artifact-tool";

const root = process.argv[2];
const outputDir = process.argv[3];
if (!root || !outputDir) throw new Error("root and outputDir are required");

const { DATAQUEST_SOURCES } = await import(
  pathToFileURL(path.join(root, "src/content/dataQuestSources.js")).href
);
const { SHINJUKU_GYOEN_FACTS } = await import(
  pathToFileURL(path.join(root, "src/content/shinjukuGyoenFacts.js")).href
);

const COLORS = {
  navy: "#111A34",
  navy2: "#1D2A4D",
  cyan: "#43D7FF",
  paleCyan: "#DFF7FF",
  cream: "#FFF9E9",
  white: "#FFFFFF",
  text: "#1F2937",
  muted: "#64748B",
  border: "#CBD5E1",
  green: "#DDF7E8",
  amber: "#FFF1C7",
};

const priorityFor = (weight) => {
  if (weight >= 40) return "最高";
  if (weight >= 30) return "高";
  if (weight >= 20) return "中";
  return "低（たまに出題）";
};

const licenseFor = (source) =>
  source.id === "shinjuku-gyoen"
    ? "環境省サイト利用規約に従い出典表示"
    : "CC BY（出典表示）";

const sourcePageForFact = (factId) => {
  const base = "https://policies.env.go.jp/national-garden/shinjukugyoen";
  if (["gyoen-area", "gyoen-trees", "gyoen-endangered-plants"].includes(factId)) return `${base}/intro/overview/`;
  if (["gyoen-formal-garden", "gyoen-plane-tree-rows", "gyoen-japanese-garden", "gyoen-mother-child-forest"].includes(factId)) return `${base}/intro/garden/`;
  if (factId === "gyoen-roses") return `${base}/highlights/rose/`;
  if (factId.includes("sakura") || factId.includes("someiyoshino") || factId.includes("october-cherry")) return `${base}/highlights/sakura/`;
  if (factId.includes("greenhouse") || factId === "gyoen-cacao" || factId === "gyoen-sagaribana") return `${base}/highlights/greenhouse/`;
  if (factId === "gyoen-rakushou") return `${base}/highlights/tree/`;
  return `${base}/highlights/wildlife/`;
};

const wb = Workbook.create();

function styleTitle(sheet, lastColumn, title, subtitle) {
  sheet.showGridLines = false;
  sheet.mergeCells(`A1:${lastColumn}1`);
  sheet.getRange("A1").values = [[title]];
  sheet.getRange(`A1:${lastColumn}1`).format = {
    fill: COLORS.navy,
    font: { bold: true, color: COLORS.white, size: 20 },
    verticalAlignment: "center",
  };
  sheet.getRange("A1").format.horizontalAlignment = "left";
  sheet.getRange("A1").format.rowHeight = 34;

  sheet.mergeCells(`A2:${lastColumn}2`);
  sheet.getRange("A2").values = [[subtitle]];
  sheet.getRange(`A2:${lastColumn}2`).format = {
    fill: COLORS.navy2,
    font: { color: COLORS.paleCyan, size: 10 },
    verticalAlignment: "center",
    wrapText: true,
  };
  sheet.getRange("A2").format.rowHeight = 28;
}

function styleHeader(range) {
  range.format = {
    fill: COLORS.navy2,
    font: { bold: true, color: COLORS.white },
    horizontalAlignment: "center",
    verticalAlignment: "center",
    wrapText: true,
    borders: { preset: "all", style: "thin", color: COLORS.border },
  };
  range.format.rowHeight = 30;
}

function styleBody(range) {
  range.format = {
    font: { color: COLORS.text, size: 10 },
    verticalAlignment: "top",
    wrapText: true,
    borders: { preset: "all", style: "thin", color: COLORS.border },
  };
}

function styleSummary(range, fill) {
  range.format = {
    fill,
    font: { bold: true, color: COLORS.navy },
    horizontalAlignment: "center",
    verticalAlignment: "center",
    borders: { preset: "outside", style: "thin", color: COLORS.border },
  };
  range.format.rowHeight = 28;
}

// Sheet 1: concise source list
const list = wb.worksheets.add("使用データ一覧");
styleTitle(
  list,
  "J",
  "DATA QUEST 使用データ一覧",
  "現在アプリに登録されている6系統のデータ。毎回、異なる3系統をウェイト付きで選び、事実と選択肢を検証してから出題します。"
);

[["A3:B3", "#DFF7FF"], ["C3:D3", "#E6F4EA"], ["E3:F3", "#FFF1C7"], ["G3:H3", "#F1E8FF"], ["I3:J3", "#E8EEF8"]].forEach(([addr, fill]) => {
  list.mergeCells(addr);
  styleSummary(list.getRange(addr), fill);
});
list.getRange("A3").formulas = [[`="利用中データ "&COUNTA($C$6:$C$11)&"件"`]];
list.getRange("C3").formulas = [[`="API接続 "&COUNTIF($E$6:$E$11,"JSON API")&"件"`]];
list.getRange("E3").formulas = [[`="CSV接続 "&COUNTIF($E$6:$E$11,"CSV")&"件"`]];
list.getRange("G3").formulas = [[`="検証済みJSON "&COUNTIF($E$6:$E$11,"公式Web情報を検証したJSON")&"件"`]];
list.getRange("I3").values = [["更新日 2026-08-16"]];

const listHeaders = [["No.", "分野", "データタイトル", "提供元", "形式", "問題に使う内容", "出題優先度", "ウェイト", "登録ウェイト比", "状況"]];
list.getRange("A5:J5").values = listHeaders;
styleHeader(list.getRange("A5:J5"));

const listRows = DATAQUEST_SOURCES.map((source, i) => [
  i + 1,
  source.category,
  source.title,
  source.provider,
  source.format,
  source.questionMaterial,
  priorityFor(source.weight),
  source.weight,
  null,
  "利用中",
]);
list.getRange(`A6:J${5 + listRows.length}`).values = listRows;
styleBody(list.getRange(`A6:J${5 + listRows.length}`));
list.getRange("I6").formulas = [["=H6/SUM($H$6:$H$11)"]];
list.getRange("I6:I11").fillDown();
list.getRange("I6:I11").format.numberFormat = "0.0%";
list.getRange("A6:A11").format.horizontalAlignment = "center";
list.getRange("B6:B11").format.horizontalAlignment = "center";
list.getRange("E6:E11").format.horizontalAlignment = "center";
list.getRange("G6:J11").format.horizontalAlignment = "center";
list.getRange("J6:J11").format.fill = COLORS.green;
list.getRange("G6:G11").format.fill = COLORS.cream;
list.getRange("A6:J11").format.rowHeight = 50;
list.tables.add("A5:J11", true, "DataQuestSourcesTable");
list.freezePanes.freezeRows(5);

const widths1 = [7, 11, 27, 18, 19, 45, 17, 10, 15, 12];
widths1.forEach((w, i) => list.getRangeByIndexes(0, i, 11, 1).format.columnWidth = w);

// Sheet 2: connection and attribution details
const detail = wb.worksheets.add("接続・出典情報");
styleTitle(
  detail,
  "J",
  "接続・出典情報",
  "データの取得先と利用条件。URLは公式のデータ本体または案内ページです。"
);
detail.getRange("A4:J4").values = [["No.", "ID", "データタイトル", "取得方式", "文字コード", "公式データURL", "公式案内ページ", "利用条件", "データの役割", "備考"]];
styleHeader(detail.getRange("A4:J4"));
const detailRows = DATAQUEST_SOURCES.map((source, i) => [
  i + 1,
  source.id,
  source.title,
  source.accessMethod,
  source.encoding || "—",
  source.url,
  source.catalogUrl,
  licenseFor(source),
  source.id === "shinjuku-gyoen" ? "検証済みの問題材料を提供" : "最新データから問題材料を抽出",
  source.id === "shinjuku-gyoen" ? "20件の問題材料を登録済み" : "取得失敗時は代替データを使用",
]);
detail.getRange("A5:J10").values = detailRows;
styleBody(detail.getRange("A5:J10"));
detail.getRange("A5:A10").format.horizontalAlignment = "center";
detail.getRange("E5:E10").format.horizontalAlignment = "center";
detail.getRange("F5:G10").format.font = { color: "#0563C1", underline: true, size: 9 };
detail.getRange("A5:J10").format.rowHeight = 72;
detail.tables.add("A4:J10", true, "DataQuestConnectionsTable");
detail.freezePanes.freezeRows(4);
const widths2 = [7, 19, 27, 34, 13, 55, 50, 27, 31, 28];
widths2.forEach((w, i) => detail.getRangeByIndexes(0, i, 10, 1).format.columnWidth = w);

// Sheet 3: verified Shinjuku Gyoen facts
const gyoen = wb.worksheets.add("新宿御苑20問");
styleTitle(
  gyoen,
  "I",
  "新宿御苑：検証済み問題材料 20件",
  "環境省の公式情報をもとにした問題材料です。AIは内容を増やさず、中高生向けの質問文に整えて出題します。"
);
gyoen.mergeCells("A3:I3");
gyoen.getRange("A3").formulas = [[`="登録数 "&COUNTA($C$5:$C$24)&"件　｜　植物 "&COUNTIF($B$5:$B$24,"植物")&"　スポット "&COUNTIF($B$5:$B$24,"スポット")&"　季節 "&COUNTIF($B$5:$B$24,"季節")&"　鳥 "&COUNTIF($B$5:$B$24,"鳥")`]];
styleSummary(gyoen.getRange("A3:I3"), COLORS.paleCyan);
gyoen.getRange("A4:I4").values = [["No.", "カテゴリ", "問題材料", "正解", "選択肢1", "選択肢2", "選択肢3", "解説", "公式根拠ページ"]];
styleHeader(gyoen.getRange("A4:I4"));
const gyoenRows = SHINJUKU_GYOEN_FACTS.map((fact, i) => [
  i + 1,
  fact.category,
  fact.questionHint,
  fact.answer,
  fact.choices[0],
  fact.choices[1],
  fact.choices[2],
  fact.explanation,
  sourcePageForFact(fact.id),
]);
gyoen.getRange("A5:I24").values = gyoenRows;
styleBody(gyoen.getRange("A5:I24"));
gyoen.getRange("A5:B24").format.horizontalAlignment = "center";
gyoen.getRange("D5:G24").format.horizontalAlignment = "center";
gyoen.getRange("I5:I24").format.font = { color: "#0563C1", underline: true, size: 9 };
gyoen.getRange("A5:I24").format.rowHeight = 58;
gyoen.tables.add("A4:I24", true, "ShinjukuGyoenFactsTable");
gyoen.freezePanes.freezeRows(4);
const widths3 = [7, 12, 44, 23, 23, 23, 23, 48, 55];
widths3.forEach((w, i) => gyoen.getRangeByIndexes(0, i, 24, 1).format.columnWidth = w);

await fs.mkdir(outputDir, { recursive: true });

const inspectList = await wb.inspect({
  kind: "region",
  sheetId: "使用データ一覧",
  range: "A1:J11",
  include: "values,formulas",
  tableMaxRows: 15,
  tableMaxCols: 12,
  maxChars: 12000,
});
console.log(inspectList.ndjson);

const inspectGyoen = await wb.inspect({
  kind: "region",
  sheetId: "新宿御苑20問",
  range: "A1:I24",
  include: "values,formulas",
  tableMaxRows: 26,
  tableMaxCols: 10,
  maxChars: 22000,
});
console.log(inspectGyoen.ndjson);

const errors = await wb.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 300 },
  summary: "final formula error scan",
});
console.log(errors.ndjson);

for (const sheetName of ["使用データ一覧", "接続・出典情報", "新宿御苑20問"]) {
  const preview = await wb.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  await fs.writeFile(path.join(outputDir, `${sheetName}.png`), new Uint8Array(await preview.arrayBuffer()));
}

const xlsx = await SpreadsheetFile.exportXlsx(wb);
const outputPath = path.join(outputDir, "DATA_QUEST_使用データ一覧_最新版.xlsx");
await xlsx.save(outputPath);
console.log(`OUTPUT=${outputPath}`);
