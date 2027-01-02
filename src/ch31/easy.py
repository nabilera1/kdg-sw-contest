"""31차시 실습 하: 이 길로 가면 몇 분

입력: 첫째 줄에 N과 M / 다음 M개의 줄에 두 장소와 시간 / 다음 줄에 K / 마지막 줄에 차례로 지나는 장소 K개
출력: 걸리는 시간의 합 (이어진 길이 없는 곳이 있으면 -1)
"""

n, m = map(int, input().split())
cost = {}
for _ in range(m):
    a, b, c = map(int, input().split())
    cost[a, b] = cost[b, a] = c  # 양쪽으로 다닐 수 있다.

k = int(input())
route = list(map(int, input().split()))

# 이웃한 두 장소를 짝지어 길을 하나씩 확인한다.
steps = list(zip(route, route[1:]))
if all(step in cost for step in steps):
    print(sum(cost[step] for step in steps))
else:
    print(-1)
