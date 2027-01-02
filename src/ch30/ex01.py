"""30차시 대표 예제: 요리 순서 정하기

입력: 첫째 줄에 단계의 수 N과 규칙의 수 M / 둘째 줄에 단계 이름 N개 / 다음 M개의 줄에 A B (A를 해야 B를 함)
출력: 할 수 있는 단계 중 이름이 사전에서 앞선 것부터 한 순서 (모두 할 수 없으면 IMPOSSIBLE)
"""
import heapq

n, m = map(int, input().split())
names = input().split()

after = {name: [] for name in names}   # 이 단계를 마친 뒤에 할 수 있게 되는 단계들
waiting = {name: 0 for name in names}  # 아직 끝나지 않은, 먼저 해야 할 단계의 수

for _ in range(m):
    a, b = input().split()
    after[a].append(b)
    waiting[b] += 1

# 먼저 해야 할 것이 없는 단계부터 시작한다. 힙이 이름 순서로 꺼내 준다.
ready = [name for name in names if waiting[name] == 0]
heapq.heapify(ready)
order = []

while ready:
    step = heapq.heappop(ready)
    order.append(step)
    for later in after[step]:
        waiting[later] -= 1
        if waiting[later] == 0:  # 기다리던 것이 모두 끝났다.
            heapq.heappush(ready, later)

# 서로를 기다리는 단계가 있으면 끝내 꺼내지지 않아 개수가 모자란다.
print(*(order if len(order) == n else ["IMPOSSIBLE"]))
