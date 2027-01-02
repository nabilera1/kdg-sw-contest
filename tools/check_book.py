"""교재(TOC.md, pages/, src/)를 검사한다.

1. src/의 모든 풀이와 정답 페이지의 모든 풀이를 테스트케이스로 실행한다.
2. 위키독스 원고 규칙(목차, 제목, 빈 줄, 그림, 소스코드 링크)을 확인한다.
"""
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOB = "https://github.com/nabilera1/kdg-sw-contest/blob/main/"
TREE = "https://github.com/nabilera1/kdg-sw-contest/tree/main/"
LEVELS = {"하": "easy", "중": "medium", "상": "hard"}
bad = []
jobs = []


def check(ok, message):
    if not ok:
        bad.append(message)


def run(code, folder, name, label):
    """실행할 일을 모아 두고, 마지막에 한꺼번에 실행한다."""
    cases = sorted((folder / "tests").glob(f"{name}-*.in"))
    check(cases, f"{label}: 테스트케이스 없음")
    jobs.extend((code, case, label) for case in cases)


def execute(job):
    code, case, label = job
    want = case.with_suffix(".out").read_text(encoding="utf-8").rstrip()
    try:
        p = subprocess.run([sys.executable, "-I", "-X", "utf8", "-c", code], timeout=10, encoding="utf-8",
                           input=case.read_text(encoding="utf-8"), capture_output=True)
    except subprocess.TimeoutExpired:
        return f"{label} {case.name}: 시간 초과"
    if p.returncode or p.stdout.rstrip() != want:
        return f"{label} {case.name}: {p.stdout[:80]!r} {p.stderr[-200:]}"


def code_blocks(md):
    return re.findall(r"^```python\n(.*?)\n```$", md, re.S | re.M)


def check_code():
    for folder in sorted((ROOT / "src").glob("ch*")):
        sources = {p.stem: p.read_text(encoding="utf-8").rstrip() for p in folder.glob("*.py")}
        pages = [ROOT / "pages" / f"{folder.name}{x}.md" for x in ("", "-answer")]
        text = [p.read_text(encoding="utf-8") for p in pages]
        for name, code in sources.items():
            run(code, folder, name, f"{folder.name}/{name}.py")
            check(any(code in code_blocks(t) for t in text), f"{folder.name}/{name}.py: 본문의 코드와 다름")
        # 모의 대회 차시는 "실습 하" 대신 "문제 1"을 쓰고, 코드 이름은 p1.py이다.
        parts = re.findall(r"^## (실습|문제) (.) 풀이\.(.*?)(?=^## |\Z)", text[1], re.S | re.M)
        check(len(parts) >= 3, f"{folder.name}: 풀이가 있는 문제가 3개보다 적음")
        for kind, level, body in parts:
            codes = code_blocks(body)
            label = f"{folder.name} {kind} {level}"
            check(len(codes) >= 4, f"{label}: 풀이가 4개보다 적음")
            for i, code in enumerate(codes, 1):
                run(code, folder, LEVELS.get(level, f"p{level}"), f"{label} 풀이 {i}")


def check_pages():
    links = re.findall(r"^ *- \[(.+?)\]\((.+?)\)$", (ROOT / "TOC.md").read_text(encoding="utf-8"), re.M)
    check(len({t for t, _ in links}) == len(links), "TOC.md: 제목이 겹침")
    files = {f for _, f in links}
    for f in files:
        check((ROOT / f).is_file(), f"TOC.md: {f} 없음")
    for path in sorted((ROOT / "pages").glob("*.md")):
        name = f"pages/{path.name}"
        check(name in files, f"{name}: 목차에 없음")
        md = path.read_text(encoding="utf-8")
        for url in re.findall(rf"(?:{re.escape(BLOB)}|{re.escape(TREE)})([^)\s]+)", md):
            check((ROOT / url).exists(), f"{name}: 링크한 {url} 없음")
        lines, in_code, level = ["", *md.split("\n"), ""], False, 1
        for i, line in enumerate(lines):
            around = (lines[i - 1], lines[min(i + 1, len(lines) - 1)])
            if line.startswith("```"):
                check(around[in_code] == "", f"{name}:{i} 코드 블록 위아래에 빈 줄 필요")
                in_code = not in_code
            elif in_code:
                continue
            elif m := re.match(r"(#+) ", line):
                check(2 <= len(m[1]) <= level + 1 and len(m[1]) <= 3, f"{name}:{i} 제목 단계 오류")
                check(around == ("", ""), f"{name}:{i} 제목 위아래에 빈 줄 필요")
                level = len(m[1])
            elif m := re.match(r"!\[.+\]\((.+?)\)$", line):
                check((path.parent / m[1]).is_file(), f"{name}:{i} 그림 {m[1]} 없음")
                check(around == ("", ""), f"{name}:{i} 그림 위아래에 빈 줄 필요")
            else:
                check(not re.search(r"<(br|div|span|img|details)\b", line), f"{name}:{i} HTML 사용")
        check(not in_code, f"{name}: 코드 블록이 닫히지 않음")


check_code()
check_pages()
with ThreadPoolExecutor() as pool:
    bad.extend(filter(None, pool.map(execute, jobs)))
print(*bad, sep="\n")
print(f"실행 {len(jobs)}건, 문제 {len(bad)}건")
sys.exit(bool(bad))
