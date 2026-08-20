from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

OUT = r"C:\Users\ishid\OneDrive\Desktop\WORD_QUEST\都知事杯オープンデータ・ハッカソン2026_作品提出フォーム入力項目.docx"

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
sec.top_margin = sec.bottom_margin = Inches(0.75)
sec.left_margin = sec.right_margin = Inches(0.8)
sec.header_distance = sec.footer_distance = Inches(0.4)

styles = doc.styles
normal = styles['Normal']
normal.font.name = 'Yu Gothic'
normal._element.rPr.rFonts.set(qn('w:eastAsia'), 'Yu Gothic')
normal.font.size = Pt(10)
normal.paragraph_format.space_after = Pt(5)
normal.paragraph_format.line_spacing = 1.15

for name, size, color, before, after in [
    ('Title', 22, '17365D', 0, 8), ('Subtitle', 10, '5B6573', 0, 14),
    ('Heading 1', 16, '1F4E78', 14, 7), ('Heading 2', 12, '2E74B5', 10, 5),
]:
    s = styles[name]
    s.font.name = 'Yu Gothic'
    s._element.rPr.rFonts.set(qn('w:eastAsia'), 'Yu Gothic')
    s.font.size = Pt(size)
    s.font.color.rgb = RGBColor.from_string(color)
    s.font.bold = name != 'Subtitle'
    s.paragraph_format.space_before = Pt(before)
    s.paragraph_format.space_after = Pt(after)

def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = tcPr.find(qn('w:shd'))
    if shd is None:
        shd = OxmlElement('w:shd'); tcPr.append(shd)
    shd.set(qn('w:fill'), fill)

def set_cell_margins(cell, top=90, start=120, bottom=90, end=120):
    tc = cell._tc; tcPr = tc.get_or_add_tcPr()
    tcMar = tcPr.first_child_found_in('w:tcMar')
    if tcMar is None:
        tcMar = OxmlElement('w:tcMar'); tcPr.append(tcMar)
    for m, v in [('top',top),('start',start),('bottom',bottom),('end',end)]:
        node = tcMar.find(qn('w:'+m))
        if node is None: node = OxmlElement('w:'+m); tcMar.append(node)
        node.set(qn('w:w'), str(v)); node.set(qn('w:type'),'dxa')

def set_repeat_table_header(row):
    trPr = row._tr.get_or_add_trPr(); el = OxmlElement('w:tblHeader'); el.set(qn('w:val'),'true'); trPr.append(el)

def add_note(text, fill='EAF2F8'):
    t = doc.add_table(rows=1, cols=1); t.autofit = False; t.columns[0].width = Inches(6.9)
    c=t.cell(0,0); shade(c,fill); set_cell_margins(c,120,160,120,160)
    p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(0); r=p.add_run(text); r.bold=True; r.font.color.rgb=RGBColor.from_string('17365D')

def add_section(title, rows):
    doc.add_heading(title, level=1)
    t=doc.add_table(rows=1, cols=4); t.style='Table Grid'; t.autofit=False
    widths=[0.55,1.85,0.72,3.75]
    for i,w in enumerate(widths): t.columns[i].width=Inches(w)
    hdr=t.rows[0]; set_repeat_table_header(hdr)
    for i,txt in enumerate(['No.','入力項目','区分','準備する内容・注意点']):
        c=hdr.cells[i]; shade(c,'D9EAF7'); set_cell_margins(c); r=c.paragraphs[0].add_run(txt); r.bold=True
    for no,label,kind,note in rows:
        cells=t.add_row().cells
        for i,txt in enumerate([no,label,kind,note]):
            set_cell_margins(cells[i]); cells[i].text=txt
            for p in cells[i].paragraphs:
                p.paragraph_format.space_after=Pt(2)
                for r in p.runs:
                    r.font.name='Yu Gothic'; r._element.rPr.rFonts.set(qn('w:eastAsia'),'Yu Gothic'); r.font.size=Pt(9)
        if kind == '必須': shade(cells[2],'FFF2CC')
    doc.add_paragraph()

title=doc.add_paragraph(style='Title'); title.alignment=WD_ALIGN_PARAGRAPH.LEFT
title.add_run('都知事杯オープンデータ・ハッカソン2026\n作品提出フォーム 入力項目・準備シート')
sub=doc.add_paragraph(style='Subtitle'); sub.add_run('フォーム確認日：2026年8月18日　｜　提出期限：2026年8月23日（日）17:00（日本時間）')
add_note('重要：期限後は提出・修正ができません。チーム名と作品名は提出後に変更できないため、表記を確定してから送信してください。')
doc.add_paragraph('確認元：https://form.jotform.com/261870604352051')

doc.add_heading('提出前に先に用意するもの', level=1)
for item in [
    'チーム名・作品名の確定表記（提出後は変更不可）',
    '連絡担当者の本名、フリガナ、確認用を含むメールアドレス',
    '各310文字以内の説明文：サービス詳細／課題・背景／解決方法／技術選定理由／生成AI活用方法',
    '利用するオープンデータの「データ名」と「URL」',
    '2分間プレゼン資料（PowerPointまたはPDF、16:9、最大100MB）',
    '画面キャプチャ（JPEG/PNG、最大3枚、推奨1600×900px）',
    '公開アクセス可能なデモURL（ある場合）と、60秒以内の操作動画URL（条件に応じて）',
    'First Stageの収録方法・日時・言語の希望',
    'ライセンス、募集要項の留意事項、個人情報保護方針への同意確認',
]:
    p=doc.add_paragraph(style='List Bullet'); p.add_run(item)

add_section('1. チーム情報', [
('1-1','チーム名','必須','Webサイト上に公開。提出後は変更不可。'),
('1-2','チーム名のフリガナ','必須','チーム名の読み方をカタカナで記入。'),
('1-3','チーム人数','必須','チームの総人数を数字で記入。'),
('1-4','連絡担当者氏名','必須','姓／ミドルネーム／名。事務局の連絡窓口となる方の本名。Webサイトには非公開。'),
('1-5','連絡担当者氏名のフリガナ','必須','読み方をカタカナで記入。'),
('1-6','連絡担当者メールアドレス','必須','メールアドレスと確認用メールアドレスを入力。'),
('1-7','学生賞の対象か','必須','「はい／いいえ」。全員が高校生・高専生・専門学生・大学生（大学院生除く）の場合が対象。職業・年齢不問のアドバイザー1名まで可。'),
('1-8','メンバー構成と役割','必須','氏名（ニックネーム可）と役割を「/」区切りで列記。Web公開。実名掲載は本人同意が必要。'),
('1-9','運用体制のイメージ','任意','提出後の運用方針。例：自社・団体運営、NPO・自治体・企業との協働、権利譲渡、OSS公開など。'),
])

add_section('2. 提出作品（プロダクト・サービス）の概要', [
('2-1','取り組んだ課題の種類','必須','「自由課題」または「テーマあり」を選択。'),
('2-2','作品名（サービス名・プロダクト名）','必須','Webサイト上に公開。提出後は変更不可。'),
('2-3','サービスの詳細','必須','作品内容を具体的に記入。Webサイトには要約して公開。310文字以内。'),
('2-4','着目した課題・背景','必須','「誰の、どんな悩みか」を明確に記入。310文字以内。'),
('2-5','課題・背景の解決方法','必須','2-4の課題がこのサービスでどう解決されるかを記入。310文字以内。'),
])

add_section('3. 技術詳細', [
('3-1','技術選定の理由','必須','使用技術（言語、フレームワーク、サービス、API等）と選定理由。310文字以内。'),
('3-2','生成AI等の活用方法','任意','利用した生成AIツール名と工夫した点。310文字以内。'),
('3-3','デモURL','任意','審査用URL。共有リンクは第三者がアクセスできる設定にする。'),
('3-5','その他のURL','任意','管理者画面など、デモ以外に確認してほしいURL。Webには非公開。'),
('3-6','デモURLの一般公開可否','任意','「はい／いいえ」を選択。'),
('3-7','ハードウェアを含むか','必須','「はい／いいえ」を選択。'),
('3-8','デモの操作動画（URL）','条件付','60秒以内。ハードウェア系は必須、ソフトウェア系は任意。音声利用作品以外は無音。3-3のデモURLは再記入不要。'),
])

add_section('4. オープンデータの利用状況', [
('4-1','利用データ一覧','必須','利用中・利用予定の各データについて「データ名」と「URL」を記入。行を追加可能。東京都以外の自治体・民間データも可。'),
])

add_section('5. プレゼン資料', [
('5-1','プレゼン資料','必須','First Stageで使う2分間プレゼン用スライド。PowerPointまたはPDF、最大100MB、16:9。'),
('5-2','画面キャプチャ','必須','JPEGまたはPNG、最大3枚。推奨1600×900px。'),
])

add_section('6. First Stage収録日予約', [
('6-1','収録方法','必須','「オンライン（Zoom）」または「対面収録（都内会場、8/29のみ）」を選択。'),
('6-2','First Stage収録予約','条件付','オンラインは8月26〜31日の予約枠、対面は8月29日の予約枠から選択。表示される空き枠は選択内容・予約状況により変動。'),
('6-3','収録時の言語','必須','「日本語／英語」を選択。'),
])

add_section('7. 技術・権利関係の確認及び同意事項', [
('7-1','提供元ライセンスへの適合','必須','データ・画像・音声・API等の利用が各提供元のライセンスに違反しないことを確認し、同意。'),
('7-2','募集要項の留意事項','必須','募集要項「11. 留意事項」の内容を確認し、すべてに同意。'),
('7-3','個人情報の取り扱い','必須','東京都の個人情報保護方針を確認し、同意。'),
('—','備考','任意','審査時に配慮してほしい事項などを記入。'),
])

doc.add_heading('提出直前チェック', level=1)
checks=[
    '必須欄（*）をすべて入力した', '各310文字欄が上限以内である',
    'チーム名・作品名の表記を最終確認した', '公開される氏名・説明・URLについて関係者の同意を得た',
    'デモ／動画／共有ファイルを、第三者がログイン不要で閲覧できるか確認した',
    'プレゼン資料は16:9・最大100MB・2分構成になっている', '画面キャプチャは最大3枚で内容が判別できる',
    '利用データのライセンスとURLを確認した', '収録日時をチーム内で確定した',
    '送信前に一時保存し、回答内容を控えた',
]
for c in checks:
    p=doc.add_paragraph(); p.paragraph_format.left_indent=Inches(0.15); p.add_run('☐  '+c)

doc.add_heading('記入内容の下書き欄', level=1)
for label in ['チーム名／作品名','2-3 サービスの詳細（310文字以内）','2-4 課題・背景（310文字以内）','2-5 解決方法（310文字以内）','3-1 技術選定の理由（310文字以内）','3-2 生成AI等の活用方法（310文字以内）','デモURL／動画URL／その他URL','利用データ名／URL','備考']:
    p=doc.add_paragraph(); r=p.add_run(label); r.bold=True; r.font.color.rgb=RGBColor.from_string('1F4E78')
    for _ in range(2 if '310' not in label else 4):
        q=doc.add_paragraph('________________________________________________________________________________'); q.paragraph_format.space_after=Pt(2)

footer=sec.footer.paragraphs[0]; footer.alignment=WD_ALIGN_PARAGRAPH.CENTER
run=footer.add_run('作品提出フォーム 入力項目・準備シート　｜　2026年8月18日確認'); run.font.size=Pt(8); run.font.color.rgb=RGBColor.from_string('6B7280')

doc.core_properties.title='都知事杯オープンデータ・ハッカソン2026 作品提出フォーム 入力項目・準備シート'
doc.core_properties.subject='Jotform提出項目の確認・下書き用'
doc.core_properties.author=''
doc.save(OUT)
print(OUT)
