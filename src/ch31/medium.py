"""31차시 실습 중: 어디에서 만날까

입력: 첫째 줄에 N, M, 친구의 수 K / 다음 M개의 줄에 두 장소와 시간 / 마지막 줄에 친구들이 있는 장소 K개
출력: 가장 늦는 친구의 시간이 가장 짧은 장소의 번호와 그 시간 (여럿이면 번호가 작은 곳)
"""
import heapq

n, m, k = map(int, input().split())
roads = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b, cost = map(int, input().split())
    roads[a].append((b, cost))
    roads[b].append((a, cost))


def times_from(start):
    """start에서 모든 장소까지의 최소 시간"""
    best = {}
    heap = [(0, start)]
    while heap:
        time, place = heapq.heappop(heap)
        if place in best:
            continue
        best[place] = time
        for other, cost in roads[place]:
            if other not in best:
                heapq.heappush(heap, (time + cost, other))
    return best


tables = [times_from(friend) for friend in map(int, input().split())]

# (가장 늦는 친구의 시간, 번호)가 가장 작은 곳을 고른다.
latest, place = min((max(table[p] for table in tables), p) for p in range(1, n + 1))
print(place, latest)
