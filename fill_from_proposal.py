from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

SRC = r"C:\Users\ishid\OneDrive\Desktop\WORD_QUEST\都知事杯オープンデータ・ハッカソン2026_作品提出フォーム入力項目_技術詳細追記版.docx"
OUT = r"C:\Users\ishid\OneDrive\Desktop\WORD_QUEST\都知事杯オープンデータ・ハッカソン2026_作品提出フォーム回答案_企画書反映版.docx"

answers = {
    "1-9. 運用体制のイメージ": "まずはWebアプリとして自分たちで運用・改善を続けます。利用者の反応を踏まえて、学校・教育支援関係者や自治体等との実証・協働を検討し、言語化支援とオープンデータ学習を継続的に提供できる体制を目指します。",
    "2-3. サービスの詳細": "WORD QUESTは、自分の考えをうまく文章にできない人を支援するWebアプリです。利用者が入力した単語やフレーズを、AIが意味を付け足さず文章として整え、本人が「自分の言いたかったことか」を確認できます。DATA QUESTでは東京都等のオープンデータを使った三択クイズで社会を知り、言葉と知識の「かけら」を集めます。自分の内側の言葉と外側の社会を、ことばでつなぐ体験を提供します。",
    "2-4. 着目した課題・背景": "頭の中には言いたいことがあるのに、文章として外に出せない人がいます。特に、文章のアウトプットやワーキングメモリーに難しさを感じる中学生にとって、「文章を書いて」という課題は大きな負担です。生成AIに任せれば整った文章は作れますが、本人らしい言葉や、まだ整理されていない考えまでAIが補ってしまい、「本当に自分の言葉なのか」が分からなくなる課題があります。",
    "2-5. 課題・背景の解決方法": "最初から文章を書くことを求めず、利用者は思いついた単語やフレーズをカードとして入力します。AIは新しい内容を代筆せず、本人の言葉を残したまま助詞・句読点・最小限の接続詞で文章化します。利用者自身が完成文を評価し、違う場合は言葉を追加・削除して再生成することで、考えを確認しながら言語化を学べます。さらにDATA QUESTで社会のデータを知る機会をつくり、自分の考えを持つ材料へつなげます。",
    "3-1. 技術選定の理由": "Cloudflare Workers上にJavaScriptで実装し、軽量WebフレームワークHonoで画面とAPIを一体化しました。サーバーレス構成により運用負荷を抑え、スマートフォンでも利用しやすくしています。東京都等の公開データはJSON API／CSVから取得し、正解・選択肢・解説をコード側で検証してからAIに問題文だけを整形させることで、誤情報の混入を防いでいます。利用履歴はブラウザ内に保存し、個人情報を外部DBへ送らない設計です。",
    "3-2. 生成AI等の活用方法": "Cloudflare Workers AIのLlama 3.3 70B／Llama 3.1 8Bを用途別に使用しています。WORD QUESTでは、利用者が入力した言葉を増やさず、助詞・句読点・最小限の接続詞だけで文章化します。DATA QUESTでは、公開データからコードで確定した正解・選択肢・解説を変更させず、AIには中高生向けの自然な問題文作成だけを担当させます。出力形式と内容を自動検証し、不正な場合はコード生成の問題へ戻す仕組みです。",
}

for key in ["2-3. サービスの詳細", "2-4. 着目した課題・背景", "2-5. 課題・背景の解決方法", "3-1. 技術選定の理由", "3-2. 生成AI等の活用方法"]:
    assert len(answers[key]) <= 310, (key, len(answers[key]))

data_rows = [
    ("東京都の人口（推計）", "https://service.api.metro.tokyo.lg.jp/api/t000003d2000001136-0310824f94095cd662a64d7d6d9b5ce3-0/json"),
    ("都市公園・都立公園一覧", "https://www.opendata.metro.tokyo.lg.jp/ota/131113_otaku_toshitoritukouen.csv"),
    ("ごみ分別一覧", "https://www.opendata.metro.tokyo.lg.jp/setagaya/131121_setagayaku_garbage_separate.csv"),
    ("公共施設", "https://www.opendata.metro.tokyo.lg.jp/shinagawa/kokyoshisetsu.csv"),
    ("東京都公立図書館調査（令和6年度）", "https://www.library.metro.tokyo.lg.jp/lib_info_tokyo/uploads/R6_koutochou_ippan_1.csv"),
    ("新宿御苑の自然・庭園", "https://policies.env.go.jp/national-garden/shinjukugyoen/"),
]

def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = tcPr.find(qn('w:shd'))
    if shd is None:
        shd = OxmlElement('w:shd')
        tcPr.append(shd)
    shd.set(qn('w:fill'), fill)

def margins(cell, value=120):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = tcPr.first_child_found_in('w:tcMar')
    if tcMar is None:
        tcMar = OxmlElement('w:tcMar')
        tcPr.append(tcMar)
    for name in ('top', 'start', 'bottom', 'end'):
        node = tcMar.find(qn('w:' + name))
        if node is None:
            node = OxmlElement('w:' + name)
            tcMar.append(node)
        node.set(qn('w:w'), str(value))
        node.set(qn('w:type'), 'dxa')

def repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    el = OxmlElement('w:tblHeader')
    el.set(qn('w:val'), 'true')
    trPr.append(el)

def answer_box(doc, label, text, status='記入可', limit=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(4)
    r = p.add_run(label)
    r.bold = True
    r.font.color.rgb = RGBColor.from_string('1F4E78')
    badge = p.add_run('　' + status)
    badge.bold = True
    badge.font.size = Pt(8)
    badge.font.color.rgb = RGBColor.from_string('2E7D32' if status == '記入可' else '8A5A00')
    table = doc.add_table(rows=1, cols=1)
    table.autofit = False
    table.columns[0].width = Inches(6.8)
    cell = table.cell(0, 0)
    margins(cell, 150)
    shade(cell, 'EAF4EA' if status == '記入可' else 'FFF4CE')
    cell.paragraphs[0].add_run(text)
    if limit:
        note = doc.add_paragraph(f'文字数：{len(text)}文字／上限{limit}文字')
        note.paragraph_format.space_after = Pt(3)
        for run in note.runs:
            run.font.size = Pt(8)
            run.font.color.rgb = RGBColor.from_string('6B7280')

doc = Document(SRC)
doc.add_page_break()
doc.add_heading('企画書をもとにしたフォーム回答案', level=1)
lead = doc.add_paragraph('企画整理レポートと実装内容から記入できる項目をまとめました。緑色はそのまま入力できる候補、黄色は運用方針として最終確認が必要な案です。')
lead.paragraph_format.space_after = Pt(10)

answer_box(doc, '1-9. 運用体制のイメージ（任意）', answers['1-9. 運用体制のイメージ'], status='要確認案')
answer_box(doc, '2-1. 取り組んだ課題の種類（必須）', '自由課題（独自に設定した課題）')
answer_box(doc, '2-2. 作品名（必須）', 'WORD QUEST')
answer_box(doc, '2-3. サービスの詳細（必須）', answers['2-3. サービスの詳細'], limit=310)
answer_box(doc, '2-4. 着目した課題・背景（必須）', answers['2-4. 着目した課題・背景'], limit=310)
answer_box(doc, '2-5. 課題・背景の解決方法（必須）', answers['2-5. 課題・背景の解決方法'], limit=310)
answer_box(doc, '3-1. 技術選定の理由（必須）', answers['3-1. 技術選定の理由'], limit=310)
answer_box(doc, '3-2. 生成AI等の活用方法（任意）', answers['3-2. 生成AI等の活用方法'], limit=310)
answer_box(doc, '3-7. ハードウェアを含むか（必須）', 'いいえ')

doc.add_heading('4-1. 利用データ一覧（必須）', level=2)
table = doc.add_table(rows=1, cols=2)
table.style = 'Table Grid'
table.autofit = False
table.columns[0].width = Inches(2.15)
table.columns[1].width = Inches(4.65)
repeat_header(table.rows[0])
for index, text in enumerate(('データ名', 'URL')):
    cell = table.rows[0].cells[index]
    margins(cell)
    shade(cell, 'D9EAF7')
    cell.paragraphs[0].add_run(text).bold = True
for name, url in data_rows:
    cells = table.add_row().cells
    margins(cells[0]); margins(cells[1])
    cells[0].text = name
    cells[1].text = url
    for p in cells[1].paragraphs:
        for r in p.runs:
            r.font.size = Pt(8)

doc.add_heading('企画書だけでは確定できない項目', level=1)
unknowns = [
    '1-1～1-8：チーム名、フリガナ、人数、連絡担当者、メール、学生賞対象、メンバー構成',
    '3-3：公開用デモURL',
    '3-5：管理画面などのその他URL',
    '3-6：デモURLを一般公開してよいか',
    '3-8：60秒以内のデモ操作動画URL（ソフトウェア系のため任意）',
    '5-1：2分間プレゼン資料ファイル',
    '5-2：画面キャプチャ最大3枚',
    '6-1～6-3：収録方法、収録日時、収録言語',
    '7：各ライセンス・募集要項・個人情報保護方針の確認と同意',
    '備考：審査時に配慮してほしい事項',
]
for text in unknowns:
    doc.add_paragraph(text, style='List Bullet')

doc.add_heading('企画書から読み取った作品の核', level=2)
for text in [
    '「わかっている。でも、うまく言葉にできない。」という状態を支援する。',
    'AIは代筆者ではなく、本人の言葉を文章として整える支援者とする。',
    'WORD QUESTで自分の内側を言葉にし、DATA QUESTで社会を知る。',
    '自分の中の点と社会にある点を、ことばでつなぐ。',
]:
    doc.add_paragraph(text, style='List Bullet')

for p in doc.paragraphs[-50:]:
    for run in p.runs:
        run.font.name = 'Yu Gothic'
        run._element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:eastAsia'), 'Yu Gothic')

doc.core_properties.title = '都知事杯オープンデータ・ハッカソン2026 作品提出フォーム回答案（企画書反映版）'
doc.save(OUT)

print(OUT)
for key, value in answers.items():
    print(f'{key}: {len(value)}文字')
