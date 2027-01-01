"""content/*.md의 모든 풀이를 실제로 실행해 예시와 채점 자료로 검증한다."""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def run(code, text):
    p = subprocess.run([sys.executable, "-I", "-c", code], input=text + "\n",
                       capture_output=True, text=True, timeout=10, encoding="utf-8")
    return p.stdout.rstrip() if p.returncode == 0 else "ERROR " + p.stderr[-300:]


def order(path):
    return int(re.sub(r"\D", "", path.stem))


def parse(path):
    md = path.read_text(encoding="utf-8")
    examples = re.findall(r"```입력\n(.*?)\n```\n```출력\n(.*?)\n```", md, re.S)
    sols = re.findall(r"## 풀이 \d+\. .*?```python\n(.*?)\n```", md, re.S)
    tests = re.search(r"<!-- tests\n(.*?)\n-->", md, re.S)[1].split("\n---\n")
    return examples, sols, tests


def main():
    bad = total = 0
    with ThreadPoolExecutor(8) as pool:
        for path in sorted((ROOT / "content").glob("[0-9]*.md"), key=order):
            examples, sols, tests = parse(path)
            assert len(sols) >= 4 and examples, path
            want = list(pool.map(lambda t: run(sols[0], t), tests))
            jobs = [(k, i, o) for k in range(len(sols)) for i, o in [*examples, *zip(tests, want)]]
            for (k, i, o), got in zip(jobs, pool.map(lambda j: run(sols[j[0]], j[1]), jobs)):
                total += 1
                if got != o or got == "" or got.startswith("ERROR"):
                    bad += 1
                    print(f"{path.name} 풀이 {k + 1} 입력 {i!r}: 기대 {o!r}, 결과 {got!r}")
    print(f"검사 {total}건, 실패 {bad}건")
    return bad


if __name__ == "__main__":
    sys.exit(bool(main()))
