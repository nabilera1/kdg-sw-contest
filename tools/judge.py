"""내 코드를 교재의 테스트케이스로 채점한다.

사용법: python tools/judge.py 차시 문제 내코드.py
예시:   python tools/judge.py 34 p1 my_code.py
문제 이름은 src/chNN 폴더의 파일 이름과 같다. (ex01, easy, medium, hard, p1, p2, ...)
"""
import subprocess
import sys
from pathlib import Path

TIME_LIMIT = 5  # 초

if len(sys.argv) != 4:
    sys.exit(__doc__)
lesson, name, my_code = sys.argv[1:]
tests = Path(__file__).resolve().parent.parent / "src" / f"ch{int(lesson):02}" / "tests"
cases = sorted(tests.glob(f"{name}-*.in"))
if not cases:
    sys.exit(f"{lesson}차시에 {name} 테스트케이스가 없습니다.")
if not Path(my_code).is_file():
    sys.exit(f"{my_code} 파일이 없습니다.")

passed = 0
for case in cases:
    want = case.with_suffix(".out").read_text(encoding="utf-8").split()
    try:
        result = subprocess.run([sys.executable, "-X", "utf8", my_code], input=case.read_text(encoding="utf-8"),
                                capture_output=True, encoding="utf-8", timeout=TIME_LIMIT)
    except subprocess.TimeoutExpired:
        verdict = "시간 초과"
    else:
        if result.returncode:
            verdict = "실행 오류: " + (result.stderr.strip().splitlines() or ["알 수 없음"])[-1]
        else:
            verdict = "정답" if result.stdout.split() == want else "오답"
    passed += verdict == "정답"
    print(f"{case.stem}: {verdict}")
print(f"{len(cases)}개 중 {passed}개 통과")
