"""34차시 모의 대회 1회, 문제 4: 며칠이면 모일까

입력: 첫째 줄에 N과 Q / 둘째 줄에 날마다 모은 쿠폰 수 N개 / 다음 Q개의 줄에 시작하는 날 S와 목표 G
출력: S일부터 모을 때 G장 이상이 되는 데 걸리는 가장 적은 날의 수 (N일까지 안 되면 -1)
"""
from bisect import bisect_left
from itertools import accumulate

n, q = map(int, input().split())
total = [0, *accumulate(map(int, input().split()))]  # total[d]는 d일까지 모은 수

for _ in range(q):
    start, goal = map(int, input().split())
    # total[d] - total[start - 1]이 goal 이상인 첫 날 d를 찾는다.
    day = bisect_left(total, total[start - 1] + goal)
    print(day - start + 1 if day <= n else -1)
