import fs from 'node:fs/promises';
import path from 'node:path';
import { SpreadsheetFile, Workbook } from '@oai/artifact-tool';
import { DATAQUEST_SOURCES } from '../../../src/content/dataQuestSources.js';

const outputDir = path.resolve('..');
const workbook = Workbook.create();
const list = workbook.worksheets.add('使用データ一覧');
const rules = workbook.worksheets.add('運用ルール');

const navy = '#172554';
const blue = '#2563EB';
const paleBlue = '#EFF6FF';
const paleGreen = '#ECFDF5';
const text = '#1F2937';
const muted = '#64748B';
const border = '#CBD5E1';

list.showGridLines = false;
list.getRange('A1:J1').merge();
list.getRange('A1').values = [['DATA QUEST 使用データ一覧']];
list.getRange('A1:J1').format = {
  fill: navy,
  font: { bold: true, color: '#FFFFFF', size: 18 },
  verticalAlignment: 'center'
};
list.getRange('A1:J1').format.rowHeight = 34;
list.getRange('A2:J2').merge();
list.getRange('A2').values = [['東京都の公式オープンデータから、出題に使用するデータを管理します。']];
list.getRange('A2:J2').format = { fill: paleBlue, font: { color: muted }, verticalAlignment: 'center' };
list.getRange('A2:J2').format.rowHeight = 26;

list.getRange('A4:J4').values = [[
  'No.', '分野', 'データタイトル', '提供元', '公式URL',
  '取得方式', 'データ形式', '出題材料', '検証方法', '利用状況'
]];

const rows = DATAQUEST_SOURCES.map((source, index) => [
  index + 1,
  source.category,
  source.title,
  source.provider,
  source.catalogUrl,
  source.accessMethod,
  source.format,
  source.questionMaterial,
  '元データの正解・選択肢・解説と完全一致を確認',
  '利用中'
]);
list.getRange(`A5:J${4 + rows.length}`).values = rows;

const tableRange = `A4:J${4 + rows.length}`;
const table = list.tables.add(tableRange, true, 'DataQuestSources');
table.style = 'TableStyleMedium2';
table.showBandedRows = true;
table.showFilterButton = true;

list.getRange('L1:M1').merge();
list.getRange('L1').values = [['登録状況']];
list.getRange('L1:M1').format = { fill: blue, font: { bold: true, color: '#FFFFFF' }, horizontalAlignment: 'center' };
list.getRange('L2:L4').values = [['利用中データ'], ['公式CSV接続'], ['直接API接続']];
list.getRange('M2').formulas = [[`=COUNTIF(J5:J${4 + rows.length},"利用中")`]];
list.getRange('M3').formulas = [[`=COUNTIF(F5:F${4 + rows.length},"東京都オープンデータの公式CSVへ直接接続")`]];
list.getRange('M4').formulas = [[`=COUNTIF(F5:F${4 + rows.length},"東京都オープンデータAPIへ直接接続")`]];
list.getRange('L2:M4').format = { fill: paleGreen, borders: { preset: 'outside', style: 'thin', color: border } };
list.getRange('M2:M4').format = { font: { bold: true, color: navy }, numberFormat: '#,##0', horizontalAlignment: 'center' };

list.getRange(`A4:J${4 + rows.length}`).format = {
  verticalAlignment: 'center',
  wrapText: true,
  font: { color: text }
};
list.getRange('A4:J4').format = { fill: blue, font: { bold: true, color: '#FFFFFF' }, horizontalAlignment: 'center', verticalAlignment: 'center', wrapText: true };
list.getRange('A5:A8').format.horizontalAlignment = 'center';
list.getRange('J5:J8').format = { fill: paleGreen, font: { bold: true, color: '#047857' }, horizontalAlignment: 'center' };
list.getRange('A4:J4').format.rowHeight = 30;
list.getRange('A5:J8').format.rowHeight = 54;
list.getRange('A:A').format.columnWidth = 6;
list.getRange('B:B').format.columnWidth = 11;
list.getRange('C:C').format.columnWidth = 26;
list.getRange('D:D').format.columnWidth = 14;
list.getRange('E:E').format.columnWidth = 38;
list.getRange('F:F').format.columnWidth = 27;
list.getRange('G:G').format.columnWidth = 19;
list.getRange('H:H').format.columnWidth = 28;
list.getRange('I:I').format.columnWidth = 31;
list.getRange('J:J').format.columnWidth = 11;
list.getRange('K:K').format.columnWidth = 3;
list.getRange('L:L').format.columnWidth = 18;
list.getRange('M:M').format.columnWidth = 11;
list.freezePanes.freezeRows(4);

rules.showGridLines = false;
rules.getRange('A1:F1').merge();
rules.getRange('A1').values = [['DATA QUEST データ選別・問題生成ルール']];
rules.getRange('A1:F1').format = { fill: navy, font: { bold: true, color: '#FFFFFF', size: 18 }, verticalAlignment: 'center' };
rules.getRange('A1:F1').format.rowHeight = 34;

const ruleRows = [
  ['段階', '担当', '内容', '採用条件', '不採用条件', '備考'],
  ['1. データ選別', 'アプリの登録表', '登録済みデータから1種類を選ぶ', '東京都公式、機械で取得可能、3択を作れる', '個人情報、出典不明、選択肢不足', '現在は4種類。追加は登録表へ1件追記'],
  ['2. 事実抽出', 'アプリの処理', '元データから問題・正解・誤答候補・解説を作る', '正解が元データから一意に確認できる', '欠損、重複、曖昧な値', 'この段階ではAIを使用しない'],
  ['3. 問題文作成', 'Workers AI', '中高生向けの自然な問題文に整える', '問題文だけを編集する', '正解・選択肢・解説の変更、情報の補足', '使用モデルはCloudflare Workers AI'],
  ['4. 自動検証', 'アプリの処理', 'AIの出力を元データ由来の事実と照合する', '正解・3択・解説が完全一致', '一致しない、選択肢重複、問題数不足', '不合格時は安全な定型問題を表示'],
  ['5. 出題', '画面', '検証済みの3問を選択肢の順番を変えて表示', '3問すべて正解でQUEST成功', '未検証問題は表示しない', '確認期間中は再読み込みで問題を更新']
];
rules.getRange('A3:F8').values = ruleRows;
const rulesTable = rules.tables.add('A3:F8', true, 'DataQuestRules');
rulesTable.style = 'TableStyleMedium2';
rulesTable.showBandedRows = true;
rules.getRange('A3:F8').format = { wrapText: true, verticalAlignment: 'center', font: { color: text } };
rules.getRange('A3:F3').format = { fill: blue, font: { bold: true, color: '#FFFFFF' }, horizontalAlignment: 'center', verticalAlignment: 'center' };
rules.getRange('A4:A8').format = { fill: paleBlue, font: { bold: true, color: navy } };
rules.getRange('A3:F3').format.rowHeight = 30;
rules.getRange('A4:F8').format.rowHeight = 60;
rules.getRange('A:A').format.columnWidth = 18;
rules.getRange('B:B').format.columnWidth = 18;
rules.getRange('C:C').format.columnWidth = 34;
rules.getRange('D:D').format.columnWidth = 33;
rules.getRange('E:E').format.columnWidth = 33;
rules.getRange('F:F').format.columnWidth = 31;
rules.freezePanes.freezeRows(3);

const listCheck = await workbook.inspect({
  kind: 'table',
  range: `使用データ一覧!A1:M8`,
  include: 'values,formulas',
  tableMaxRows: 10,
  tableMaxCols: 13
});
console.log('LIST_CHECK');
console.log(listCheck.ndjson);

const rulesCheck = await workbook.inspect({
  kind: 'table',
  range: '運用ルール!A1:F8',
  include: 'values,formulas',
  tableMaxRows: 10,
  tableMaxCols: 6
});
console.log('RULES_CHECK');
console.log(rulesCheck.ndjson);

const errors = await workbook.inspect({
  kind: 'match',
  searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A',
  options: { useRegex: true, maxResults: 100 },
  summary: 'final formula error scan'
});
console.log('ERROR_SCAN');
console.log(errors.ndjson);

await fs.mkdir(outputDir, { recursive: true });
for (const [sheetName, fileName, range] of [
  ['使用データ一覧', 'preview-data-sources.png', 'A1:M8'],
  ['運用ルール', 'preview-rules.png', 'A1:F8']
]) {
  const preview = await workbook.render({ sheetName, range, scale: 1.5, format: 'png' });
  await fs.writeFile(path.join(outputDir, fileName), new Uint8Array(await preview.arrayBuffer()));
}

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(path.join(outputDir, 'DATA_QUEST_使用データ一覧.xlsx'));
console.log('EXPORTED', path.join(outputDir, 'DATA_QUEST_使用データ一覧.xlsx'));
