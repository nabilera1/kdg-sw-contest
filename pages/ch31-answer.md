먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 선마다 비용이 다르고 모두 0 이상일 때 | 비용이 같으면 너비 우선 탐색이 더 간단합니다. |
| 2 | 시간이 짧은 것이 아니라 번호가 작은 것이 먼저 나오므로 | 튜플은 앞의 값부터 비교합니다. |
| 3 | 10분 | 1 → 3 → 2 → 4로 2 + 2 + 6입니다. |
| 4 | 버린다 | 더 짧거나 같은 시간으로 이미 확정했기 때문입니다. |
| 5 | 2번 | 돈을 돌려받는 길은 비용이 음수입니다. 3번은 너비 우선 탐색이 더 간단하지만 다익스트라로도 풀립니다. |

## 실습 하 풀이. 이 길로 가면 몇 분

### 풀이 1. 길을 딕셔너리로

```python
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
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch31/easy.py)

### 풀이 2. 표로 저장하기

```python
n, m = map(int, input().split())
cost = [[0] * (n + 1) for _ in range(n + 1)]   # 0은 길이 없다는 뜻
for _ in range(m):
    a, b, c = map(int, input().split())
    cost[a][b] = cost[b][a] = c
k = int(input())
route = list(map(int, input().split()))

total = 0
for i in range(k - 1):
    step = cost[route[i]][route[i + 1]]
    if step == 0:
        total = -1
        break
    total += step
print(total)
```

### 풀이 3. 예외로 처리하기

```python
from itertools import pairwise

n, m = map(int, input().split())
cost = {}
for _ in range(m):
    a, b, c = map(int, input().split())
    cost[frozenset((a, b))] = c
input()
route = map(int, input().split())
try:
    print(sum(cost[frozenset(step)] for step in pairwise(route)))
except KeyError:
    print(-1)
```

`frozenset`은 순서가 없으므로 길을 한 번만 저장해도 됩니다. `pairwise`는 이웃한 것끼리 짝지어 줍니다.

### 풀이 4. 이웃 목록을 따라가기

```python
n, m = map(int, input().split())
roads = [{} for _ in range(n + 1)]
for _ in range(m):
    a, b, c = map(int, input().split())
    roads[a][b] = c
    roads[b][a] = c
input()
now, *rest = map(int, input().split())
total = 0
for other in rest:
    if other not in roads[now]:
        print(-1)
        break
    total += roads[now][other]
    now = other
else:
    print(total)
```

`for`에 붙은 `else`는 `break` 없이 끝났을 때만 실행됩니다.

풀이 1, 3, 4는 O(M + K)이고, 풀이 2는 표를 만드는 데 O(N²)이 더 듭니다.

### 테스트케이스

```text
[입력]
5 6
1 2 4
1 3 1
3 2 2
2 4 5
3 4 8
4 5 3
4
1 2 4 5
[출력]
12

[입력]
5 6
1 2 4
1 3 1
3 2 2
2 4 5
3 4 8
4 5 3
3
1 3 5
[출력]
-1

[입력]
1 0
1
1
[출력]
0

[입력]
2 1
1 2 7
4
1 2 1 2
[출력]
21
```

## 실습 중 풀이. 어디에서 만날까

### 풀이 1. 친구마다 다익스트라

```python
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
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch31/medium.py)

### 풀이 2. 모든 두 장소의 시간 구하기

```python
n, m, k = map(int, input().split())
far = 10 ** 9
time = [[0 if i == j else far for j in range(n + 1)] for i in range(n + 1)]
for _ in range(m):
    a, b, cost = map(int, input().split())
    time[a][b] = time[b][a] = cost
for via in range(1, n + 1):
    for a in range(1, n + 1):
        for b in range(1, n + 1):
            time[a][b] = min(time[a][b], time[a][via] + time[via][b])
friends = list(map(int, input().split()))
latest = [max(time[p][f] for f in friends) for p in range(1, n + 1)]
print(latest.index(min(latest)) + 1, min(latest))
```

29차시에서 만난 플로이드 워셜입니다. N이 50이면 12만 5천 번이므로 충분하고, 코드가 가장 짧습니다.

### 풀이 3. 바뀌지 않을 때까지 줄이기

```python
n, m, k = map(int, input().split())
roads = [tuple(map(int, input().split())) for _ in range(m)]
worst = [0] * (n + 1)
for friend in map(int, input().split()):
    time = [float("inf")] * (n + 1)
    time[friend] = 0
    changed = True
    while changed:
        changed = False
        for a, b, cost in roads:
            for x, y in ((a, b), (b, a)):
                if time[x] + cost < time[y]:
                    time[y] = time[x] + cost
                    changed = True
    worst = [max(w, t) for w, t in zip(worst, time)]
place = min(range(1, n + 1), key=lambda p: worst[p])
print(place, worst[place])
```

길을 하나씩 보며 시간을 줄이는 **벨만 포드** 방식입니다. `min`은 같은 값이 여럿이면 먼저 나온 것을 고르므로 번호가 작은 곳이 답이 됩니다.

### 풀이 4. 힙 없는 다익스트라

```python
n, m, k = map(int, input().split())
roads = [{} for _ in range(n + 1)]
for _ in range(m):
    a, b, cost = map(int, input().split())
    roads[a][b] = roads[b][a] = cost
friends = list(map(int, input().split()))


def latest(place):
    """place에서 가장 먼 친구까지의 시간"""
    known, best = {place: 0}, {}
    while known:
        now = min(known, key=known.get)
        best[now] = known.pop(now)
        for other, cost in roads[now].items():
            if other not in best:
                known[other] = min(known.get(other, 10 ** 9), best[now] + cost)
    return max(best[f] for f in friends)


time, place = min((latest(p), p) for p in range(1, n + 1))
print(place, time)
```

길은 양쪽으로 다닐 수 있으므로, 친구에게서 재는 대신 모일 장소에서 재어도 같습니다.

풀이 1은 O(K × M log M), 풀이 2는 O(N³), 풀이 3은 O(K × N × M)입니다. 풀이 4는 장소마다 O(N² + M)이 들어 모두 O(N³)입니다.

### 테스트케이스

```text
[입력]
5 6 3
1 2 4
1 3 1
3 2 2
2 4 5
3 4 8
4 5 3
1 4 5
[출력]
2 8

[입력]
3 2 2
1 2 4
2 3 4
1 3
[출력]
2 4

[입력]
2 1 2
1 2 5
1 2
[출력]
1 5

[입력]
1 0 1
1
[출력]
1 0
```

## 실습 상 풀이. 반값 할인권 한 장

### 풀이 1. 할인권을 썼는지도 상태에 넣기

```python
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
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch31/hard.py)

29차시의 "벽을 한 번만 뚫기"와 같은 생각입니다.

### 풀이 2. 양쪽에서 재고 길마다 할인해 보기

```python
import heapq

n, m = map(int, input().split())
edges = [tuple(map(int, input().split())) for _ in range(m)]
roads = [[] for _ in range(n + 1)]
for a, b, cost in edges:
    roads[a].append((b, cost))
    roads[b].append((a, cost))


def fares(start):
    best, heap = {}, [(0, start)]
    while heap:
        total, place = heapq.heappop(heap)
        if place not in best:
            best[place] = total
            for other, cost in roads[place]:
                heapq.heappush(heap, (total + cost, other))
    return best


front, back = fares(1), fares(n)
totals = [front[n]] if n in front else []
for a, b, cost in edges:
    for x, y in ((a, b), (b, a)):
        if x in front and y in back:
            totals.append(front[x] + cost // 2 + back[y])
print(min(totals, default=-1))
```

할인할 길을 정하면, 그 앞과 뒤는 할인 없이 가장 싸게 가면 됩니다. 다익스트라는 두 번이면 충분합니다.

### 풀이 3. 지도를 두 층으로 만들기

```python
import heapq

n, m = map(int, input().split())
roads = [[] for _ in range(2 * n + 1)]   # p + n번은 할인권을 쓴 뒤의 p번
for _ in range(m):
    a, b, cost = map(int, input().split())
    for x, y in ((a, b), (b, a)):
        roads[x].append((y, cost))
        roads[x + n].append((y + n, cost))
        roads[x].append((y + n, cost // 2))

best = [float("inf")] * (2 * n + 1)
best[1] = 0
heap = [(0, 1)]
while heap:
    total, place = heapq.heappop(heap)
    if total > best[place]:
        continue
    for other, cost in roads[place]:
        if total + cost < best[other]:
            best[other] = total + cost
            heapq.heappush(heap, (best[other], other))
answer = min(best[n], best[2 * n])
print(-1 if answer == float("inf") else answer)
```

할인하는 길은 아래층에서 위층으로 올라가는 길입니다. 지도만 바꾸면 다익스트라는 그대로 쓸 수 있습니다.

### 풀이 4. 바뀌지 않을 때까지 줄이기

```python
n, m = map(int, input().split())
edges = []
for _ in range(m):
    a, b, cost = map(int, input().split())
    edges += [(a, b, cost), (b, a, cost)]
far = float("inf")
full, half = [far] * (n + 1), [far] * (n + 1)   # 할인 전과 할인 후의 최소 요금
full[1] = half[1] = 0
changed = True
while changed:
    changed = False
    for a, b, cost in edges:
        new = min(full[b], full[a] + cost), min(half[b], half[a] + cost, full[a] + cost // 2)
        if new != (full[b], half[b]):
            full[b], half[b] = new
            changed = True
print(-1 if half[n] == far else half[n])
```

`half`는 "할인권을 써도 되는 경우"의 최소 요금입니다. 짧지만 길 전체를 여러 번 훑습니다.

풀이 1, 2, 3은 O(N + M log M), 풀이 4는 O(N × M)입니다.

### 테스트케이스

```text
[입력]
4 4
1 2 6
2 4 6
1 3 2
3 4 12
[출력]
8

[입력]
3 1
1 2 4
[출력]
-1

[입력]
1 0
[출력]
0

[입력]
2 1
1 2 10
[출력]
5
```

## 스스로 점검하기

- 힙에 시간을 먼저 넣었나요?
- 길을 양쪽 방향으로 모두 저장했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
