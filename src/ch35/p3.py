"""35차시 모의 대회 2회, 문제 3: 함께 전시할 수 없는 작품

입력: 첫째 줄에 작품 수 N과 규칙의 수 M / 둘째 줄에 작품의 인기 점수 / 다음 M개의 줄에 함께 둘 수 없는 두 작품
출력: 규칙을 지키며 고른 작품들의 인기 점수 합의 최댓값
"""

n, m = map(int, input().split())
scores = list(map(int, input().split()))

clash = [0] * n  # clash[i]는 i번 작품과 함께 둘 수 없는 작품의 모음(비트)
for _ in range(m):
    a, b = (int(v) - 1 for v in input().split())
    clash[a] |= 1 << b
    clash[b] |= 1 << a

# best[mask]는 mask에 든 작품 중에서 고를 때의 최댓값이다.
best = [0] * (1 << n)
for mask in range(1, 1 << n):
    top = mask.bit_length() - 1        # mask에서 번호가 가장 큰 작품
    rest = mask & ~(1 << top)
    best[mask] = max(best[rest], scores[top] + best[rest & ~clash[top]])

print(best[-1])
