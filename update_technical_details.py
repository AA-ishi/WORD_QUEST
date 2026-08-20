from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.oxml.ns import qn

SRC = r"C:\Users\ishid\OneDrive\Desktop\WORD_QUEST\都知事杯オープンデータ・ハッカソン2026_作品提出フォーム入力項目.docx"
OUT = r"C:\Users\ishid\OneDrive\Desktop\WORD_QUEST\都知事杯オープンデータ・ハッカソン2026_作品提出フォーム入力項目_技術詳細追記版.docx"

answer_31 = "Cloudflare Workers上にJavaScriptで実装し、軽量WebフレームワークHonoで画面とAPIを一体化しました。サーバーレス構成により運用負荷を抑え、スマートフォンでも利用しやすくしています。東京都等の公開データはJSON API／CSVから取得し、正解・選択肢・解説をコード側で検証してからAIに問題文だけを整形させることで、誤情報の混入を防いでいます。利用履歴はブラウザ内に保存し、個人情報を外部DBへ送らない設計です。"

answer_32 = "Cloudflare Workers AIのLlama 3.3 70B／Llama 3.1 8Bを用途別に使用しています。WORD QUESTでは、利用者が入力した言葉を増やさず、助詞・句読点・最小限の接続詞だけで文章化します。DATA QUESTでは、公開データからコードで確定した正解・選択肢・解説を変更させず、AIには中高生向けの自然な問題文作成だけを担当させます。出力形式と内容を自動検証し、不正な場合はコード生成の問題へ戻す仕組みです。"

assert len(answer_31) <= 310, len(answer_31)
assert len(answer_32) <= 310, len(answer_32)

doc = Document(SRC)
doc.add_page_break()
doc.add_heading('技術詳細：フォーム貼り付け用回答案', level=1)

def add_answer(title, text):
    p = doc.add_paragraph()
    r = p.add_run(title)
    r.bold = True
    r.font.color.rgb = RGBColor.from_string('1F4E78')
    p.paragraph_format.space_after = Pt(5)
    body = doc.add_paragraph(text)
    body.paragraph_format.space_after = Pt(4)
    count = doc.add_paragraph(f'文字数：{len(text)}文字／上限310文字')
    count.paragraph_format.space_after = Pt(12)
    for run in count.runs:
        run.font.size = Pt(8)
        run.font.color.rgb = RGBColor.from_string('6B7280')

add_answer('3-1. 技術選定の理由（必須）', answer_31)
add_answer('3-2. 生成AI等の活用方法（任意）', answer_32)

doc.add_heading('技術構成の確認メモ', level=2)
items = [
    ('実行基盤', 'Cloudflare Workers（サーバーレス／エッジ実行）'),
    ('言語・画面', 'JavaScript、HTML、CSS。レスポンシブ対応のWebアプリ'),
    ('Webフレームワーク', 'Hono 4'),
    ('AI基盤', 'Cloudflare Workers AI'),
    ('AIモデル', 'Llama 3.3 70B Instruct（文章化・クイズ文）／Llama 3.1 8B Instruct Fast（FUN QUEST）'),
    ('データ連携', '東京都オープンデータ等のJSON API・CSVを実行時に取得'),
    ('データ分野', '人口、公園、ごみ分別、公共施設、図書館、新宿御苑の自然・庭園'),
    ('保存方式', 'localStorage。名前、学年、進捗、作成文章を利用端末のブラウザ内に保存'),
    ('安全設計', 'AIが正解等を変更していないか検証し、不正時は確定済みデータを使うフォールバック'),
    ('主な機能', '言葉カードからの文章化、時間制FUN QUEST、公開データ三択クイズ、進捗・称号、文章保存・コピー・印刷'),
]
for label, value in items:
    p = doc.add_paragraph(style='List Bullet')
    r = p.add_run(label + '：')
    r.bold = True
    p.add_run(value)

doc.add_heading('実装上の工夫', level=2)
for value in [
    '文章生成では温度を0に設定し、本人が入力していない意味をAIが付け足さないよう指示と事後検証を組み合わせています。',
    'DATA QUESTでは、データ解析・正解決定をJavaScriptで行い、AIの役割を問題文の読みやすさ調整に限定しています。',
    '出力JSONの形式、問題数、選択肢、正解、解説を検証し、条件を満たさないAI出力は採用しません。',
    'データベースを使わず端末内保存とすることで、試作品段階の個人情報収集を最小限にしています。',
    '1日1回のクイズ、かけら、称号を組み合わせ、言語化と社会データの学習を継続しやすい体験にしています。',
]:
    doc.add_paragraph(value, style='List Bullet')

for p in doc.paragraphs[-30:]:
    for r in p.runs:
        r.font.name = 'Yu Gothic'
        r._element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:eastAsia'), 'Yu Gothic')

doc.core_properties.title = '都知事杯オープンデータ・ハッカソン2026 作品提出フォーム入力項目（技術詳細追記版）'
doc.save(OUT)
print(f'{OUT}\n3-1={len(answer_31)} chars, 3-2={len(answer_32)} chars')
