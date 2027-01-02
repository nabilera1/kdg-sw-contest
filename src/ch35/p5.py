"""35차시 모의 대회 2회, 문제 5: 무거운 짐 나르기

입력: 첫째 줄에 장소의 수 N과 다리의 수 M / 다음 M개의 줄에 다리가 잇는 두 장소와 견디는 무게
출력: 1번에서 N번까지 한 번에 나를 수 있는 가장 무거운 짐의 무게 (갈 수 없으면 0)
"""
import heapq

n, m = map(int, input().split())
bridges = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b, limit = map(int, input().split())
    bridges[a].append((b, limit))
    bridges[b].append((a, limit))

best = {}                        # 장소마다 나를 수 있는 가장 무거운 짐
heap = [(-float("inf"), 1)]      # 무거운 것부터 꺼내려고 음수로 넣는다.

while heap:
    weight, place = heapq.heappop(heap)
    if place in best:
        continue
    best[place] = -weight
    for other, limit in bridges[place]:
        if other not in best:    # 길에서 가장 약한 다리가 무게를 정한다.
            heapq.heappush(heap, (-min(-weight, limit), other))

print(best.get(n, 0))
