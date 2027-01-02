"""31차시 대표 예제: 가장 빠른 통학로

입력: 첫째 줄에 장소의 수 N과 길의 수 M / 다음 M개의 줄에 길이 잇는 두 장소와 걸리는 시간
출력: 1번(집)에서 N번(학교)까지 가는 최소 시간 (갈 수 없으면 -1)
"""
import heapq

n, m = map(int, input().split())
roads = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b, cost = map(int, input().split())
    roads[a].append((b, cost))
    roads[b].append((a, cost))

best = {}          # 최소 시간이 확정된 장소
heap = [(0, 1)]    # (집에서 걸린 시간, 장소). 시간이 짧은 것부터 나온다.

while heap:
    time, place = heapq.heappop(heap)
    if place in best:  # 더 빠른 길로 이미 확정했다.
        continue
    best[place] = time
    for other, cost in roads[place]:
        if other not in best:
            heapq.heappush(heap, (time + cost, other))

print(best.get(n, -1))
