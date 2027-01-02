"""33차시 실습 상: 진실만 말하는 사람과 거짓만 말하는 사람

입력: 첫째 줄에 사람 수 N과 말의 수 M / 다음 M개의 줄에 A B T (A가 "B는 진실파(1) 또는 거짓파(0)"라고 말함)
출력: 말과 어긋나지 않는 경우의 수와, 그중 진실파가 가장 많을 때의 수 (없으면 0 0)
"""

n, m = map(int, input().split())
words = [tuple(map(int, input().split())) for _ in range(m)]

count = most = 0
for mask in range(1 << n):  # 켜진 비트가 진실파이다.
    honest = [mask >> i & 1 for i in range(n)]
    # 진실파의 말은 사실이고, 거짓파의 말은 사실이 아니어야 한다.
    if all((honest[b - 1] == t) == honest[a - 1] for a, b, t in words):
        count += 1
        most = max(most, sum(honest))

print(count, most)
