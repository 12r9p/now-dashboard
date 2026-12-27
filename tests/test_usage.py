import pathlib, re
html_src = pathlib.Path(__file__).parent.parent.joinpath("src/worker.js").read_text()
def test_categories_exist():
    for name in ["SNS","動画","AI","仕事・開発","コミュニケーション","その他"]:
        assert name in html_src
def test_system_exclusion():
    assert "carousel" in html_src and "springboard" in html_src
def test_app_names():
    assert "setlog" in html_src and "GoodNotes" in html_src
def test_no_css_brace_error():
    assert "transition:background .15s}border" not in html_src
