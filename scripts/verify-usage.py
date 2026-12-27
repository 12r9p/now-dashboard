#!/usr/bin/env python3
"""デプロイ前検証: 埋め込みページのID参照・関数定義・モーダル初期状態を確認する"""
import pathlib, re, sys
html = pathlib.Path(sys.argv[1]).read_text()
errors = []
# $("id") で参照されるIDがHTMLに存在するか
ids_in_html = set(re.findall(r'id="([^"]+)"', html)) | set(re.findall(r'\.id\s*=\s*"([^"]+)"', html))
for ref in sorted(set(re.findall(r'\$\("([^"]+)"\)', html))):
    if ref not in ids_in_html:
        errors.append(f"参照IDがHTMLにない: {ref}")
# onclick等で呼ばれる自前関数が定義されているか
defined = set(re.findall(r"function\s+([A-Za-z_$][\w$]*)", html))
usage_script = html.split("スクリーンタイム", 1)[-1]
for call in sorted(set(re.findall(r"(?<![\w$.])(show\w+|request\w+|fetch\w+|render\w*)\(", usage_script))):
    if call not in defined:
        errors.append(f"未定義関数を呼んでいる: {call}")
# モーダルは初期非表示であること
for match in re.finditer(r'id="([^"]*modal[^"]*)"[^>]*style="([^"]*)"', html):
    if "display:flex" in match.group(2) and "hidden" in match.group(0):
        errors.append(f"モーダルが初期表示になっている: {match.group(1)}")
if errors:
    print("\n".join(errors))
    sys.exit(1)
print("verify-usage: OK")
