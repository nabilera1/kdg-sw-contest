"""31차시 실습 상: 반값 할인권 한 장

입력: 첫째 줄에 N과 M / 다음 M개의 줄에 두 장소와 요금(짝수)
출력: 길 하나의 요금을 반으로 할 수 있을 때 1번에서 N번까지의 최소 요금 (갈 수 없으면 -1)
"""
import heapq

n, m = map(int, input().split())
roads = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b, cost = map(int, input().split())
    roads[a].append((b, cost))
    roads[b].append((a, cost))

best = {}             # (장소, 할인권을 썼는지)마다 최소 요금
heap = [(0, 1, 0)]    # (요금, 장소, 할인권을 썼는지)

while heap:
    total, place, used = heapq.heappop(heap)
    if (place, used) in best:
        continue
    best[place, used] = total
    for other, cost in roads[place]:
        heapq.heappush(heap, (total + cost, other, used))
        if not used:  # 이 길에서 할인권을 쓴다.
            heapq.heappush(heap, (total + cost // 2, other, 1))

print(min((best[n, used] for used in (0, 1) if (n, used) in best), default=-1))
