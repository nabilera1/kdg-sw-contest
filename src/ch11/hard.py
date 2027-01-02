"""11차시 실습 상: 도서관이 가장 붐빈 때

입력: 첫째 줄에 들어온 사람 수 N과 머무는 시간 K / 둘째 줄에 들어온 시각 N개 (작은 것부터)
출력: 도서관에 함께 있던 가장 많은 사람 수와, 처음 그 수가 된 시각
"""
from collections import deque

n, k = map(int, input().split())
times = list(map(int, input().split()))

inside = deque()  # 지금 도서관에 있는 사람들이 들어온 시각
best = 0
best_time = 0

for now in times:
    # 먼저 들어온 사람이 먼저 나간다.
    # 들어온 지 K분이 된 사람은 이미 나간 것이므로 <= 를 쓴다.
    while inside and inside[0] + k <= now:
        inside.popleft()

    inside.append(now)

    # 더 많아졌을 때만 바꾸므로, 처음 그 수가 된 시각이 남는다.
    if len(inside) > best:
        best = len(inside)
        best_time = now

print(best, best_time)
