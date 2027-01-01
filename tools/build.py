"""content/의 마크다운 원고로 사이트 자료(docs/content.js), 그림(docs/img), 책 원고(book/)를 만든다.

사용법: python tools/check.py && python tools/build.py
"""
import html
import json
import re

from check import ROOT, order, parse, run
from figures import FIGURES

SITE = "https://nabilera1.github.io/kdg-sw-contest"


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)


def to_html(md):
    out = []
    for block in re.split(r"\n\s*\n", md.strip()):
        if block.startswith("- "):
            out.append("<ul>" + "".join(f"<li>{inline(x[2:])}</li>" for x in block.split("\n")) + "</ul>")
        elif block:
            out.append(f"<p>{inline(block)}</p>")
    return "".join(out)


def sections(md):
    head, *rest = re.split(r"^## ", md, flags=re.M)
    return head, [tuple(x.split("\n", 1)) for x in rest]


def split_code(body):
    m = re.search(r"```python\n(.*?)\n```", body, re.S)
    return m[1], body[:m.start()] + body[m.end():]


def problem(path):
    md = path.read_text(encoding="utf-8")
    examples, sols, tests = parse(path)
    head, secs = sections(re.sub(r"<!--.*?-->", "", md, flags=re.S))
    title, meta, body = re.match(r"# (.*?)\n(.*?)\n(.*)", head, re.S).groups()
    level, topic = re.match(r"난이도: (\d) · 주제: (.*)", meta).groups()
    by = dict(secs)
    solutions = []
    for name, text in secs:
        if name.startswith("풀이"):
            code, note = split_code(text)
            solutions.append({"title": name.split(". ", 1)[1], "code": code, "note": to_html(note)})
    return {"id": path.stem, "title": title, "level": int(level), "topic": topic, "body": to_html(body),
            "examples": examples, "hints": to_html(by["생각 열기"]), "solutions": solutions,
            "wrap": to_html(by["정리"]), "more": to_html(by["한 걸음 더"]), "fig": FIGURES[path.stem]() if path.stem in FIGURES else "",
            "tests": [[t, run(sols[0], t)] for t in tests]}


def unit(path):
    head, secs = sections(path.read_text(encoding="utf-8"))
    title, intro = re.match(r"# \d+단원\. (.*?)\n(.*)", head, re.S).groups()
    panes = []
    for name, text in secs:
        code, note = split_code(text)
        panes.append({"title": name, "code": code, "note": to_html(note)})
    return {"n": order(path), "title": title, "intro": intro.strip(), "panes": panes}


def book(path, out):
    md = re.sub(r"\n*<!--.*?-->\n*", "\n", path.read_text(encoding="utf-8"), flags=re.S)
    k = path.stem
    if k in FIGURES:
        alt = re.search(r"<title>(.*?)</title>", FIGURES[k]())[1]
        md = md.replace("\n## 예시", f"\n![{alt}]({SITE}/img/{k}.svg)\n\n## 예시", 1)
    md = md.replace("```입력", "입력\n```text").replace("```출력", "출력\n```text")
    if k.isdigit():
        md = re.sub(r"^# ", f"# {k[:-1]}-{k[-1]}. ", md)
    (out / f"{k}.md").write_text(md, encoding="utf-8")


def main():
    content, docs, out = ROOT / "content", ROOT / "docs", ROOT / "book"
    (docs / "img").mkdir(parents=True, exist_ok=True)
    out.mkdir(exist_ok=True)
    data = {"units": [unit(p) for p in sorted(content.glob("u*.md"), key=order)],
            "problems": [problem(p) for p in sorted(content.glob("[0-9]*.md"), key=order)]}
    (docs / "content.js").write_text(
        "window.BOOK = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    for k, fn in FIGURES.items():
        (docs / "img" / f"{k}.svg").write_text(fn(), encoding="utf-8")
    for p in content.glob("*.md"):
        book(p, out)
    print(len(data["units"]), "단원,", len(data["problems"]), "문제, 그림", len(FIGURES), "개")


if __name__ == "__main__":
    main()
