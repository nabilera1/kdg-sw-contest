먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 가까운 점부터 차례로 방문하므로 | 걸음 수가 작은 점을 모두 본 뒤에 더 먼 점을 봅니다. |
| 2 | 2 | 3 → 4 → 5입니다. |
| 3 | 2번 | 선마다 비용이 다르기 때문입니다. |
| 4 | 행, 열, 열쇠를 가졌는지 | 같은 칸이라도 열쇠가 있으면 갈 수 있는 곳이 다릅니다. |
| 5 | 뒤에 남은 칸은 걸음 수가 같거나 더 크므로 | 더 짧은 길이 나중에 나올 수 없습니다. |

## 실습 하 풀이. 몇 다리 건너면 아는 사이

### 풀이 1. 너비 우선 탐색

```python
"""29차시 실습 하: 몇 다리 건너면 아는 사이

입력: 첫째 줄에 사람 수 N과 친구 관계의 수 M / 다음 M개의 줄에 친구인 두 사람
출력: 1번부터 N번까지, 1번에서 몇 다리를 건너야 하는지 (이어지지 않으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
friends = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].append(b)
    friends[b].append(a)

steps = [-1] * (n + 1)  # -1은 아직 방문하지 않았다는 뜻이다.
steps[1] = 0
queue = deque([1])

while queue:
    person = queue.popleft()
    for other in friends[person]:
        if steps[other] == -1:
            steps[other] = steps[person] + 1  # 한 다리 더 건넌다.
            queue.append(other)

print(*steps[1:])
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch29/easy.py)

### 풀이 2. 한 다리씩 집합으로 넓히기

```python
n, m = map(int, input().split())
friends = [set() for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].add(b)
    friends[b].add(a)
steps = {1: 0}
layer = {1}
count = 0
while layer:
    count += 1
    layer = set().union(*(friends[p] for p in layer)) - steps.keys()
    steps.update(dict.fromkeys(layer, count))
print(*(steps.get(p, -1) for p in range(1, n + 1)))
```

같은 거리에 있는 사람들을 한꺼번에 다룹니다.

### 풀이 3. 짧아지지 않을 때까지 고치기

```python
n, m = map(int, input().split())
pairs = [tuple(map(int, input().split())) for _ in range(m)]
far = n
steps = [far] * (n + 1)
steps[1] = 0
changed = True
while changed:
    changed = False
    for a, b in pairs:
        for x, y in ((a, b), (b, a)):
            if steps[x] + 1 < steps[y]:
                steps[y] = steps[x] + 1
                changed = True
print(*(-1 if s == far else s for s in steps[1:]))
```

관계를 하나씩 보며 더 짧은 길이 있으면 고칩니다. N명이면 거리는 아무리 멀어도 N - 1이므로, N을 "닿지 않음"으로 썼습니다.

### 풀이 4. 모든 두 사람의 거리 구하기

```python
n, m = map(int, input().split())
far = 10 ** 9
dist = [[far] * n for _ in range(n)]
for i in range(n):
    dist[i][i] = 0
for _ in range(m):
    a, b = map(int, input().split())
    dist[a - 1][b - 1] = dist[b - 1][a - 1] = 1
for k in range(n):
    for i in range(n):
        for j in range(n):
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
print(*(-1 if d >= far else d for d in dist[0]))
```

"k를 거쳐 가면 더 짧은가?"를 모든 k에 대해 묻습니다. **플로이드 워셜**이라는 방법이며, 출발하는 사람이 여러 명일 때 좋습니다.

풀이 1과 2는 O(N + M), 풀이 3은 O(N × M), 풀이 4는 O(N³)입니다.

### 테스트케이스

```text
[입력]
7 6
1 2
1 3
2 4
3 4
4 5
6 7
[출력]
0 1 1 2 3 -1 -1

[입력]
1 0
[출력]
0
```

## 실습 중 풀이. 나이트의 여행

### 풀이 1. 너비 우선 탐색

```python
"""29차시 실습 중: 나이트의 여행

입력: 첫째 줄에 판의 크기 N / 둘째 줄에 출발 칸과 도착 칸의 행과 열
출력: 체스의 나이트가 도착하는 데 필요한 최소 이동 횟수 (갈 수 없으면 -1)
"""
from collections import deque

n = int(input())
r1, c1, r2, c2 = map(int, input().split())

# 나이트는 한쪽으로 두 칸, 다른 쪽으로 한 칸 움직인다. 모두 여덟 가지이다.
JUMPS = [(dr, dc) for dr in (-2, -1, 1, 2) for dc in (-2, -1, 1, 2) if abs(dr) != abs(dc)]

moves = {(r1, c1): 0}
queue = deque([(r1, c1)])
while queue:
    r, c = queue.popleft()
    for dr, dc in JUMPS:
        cell = (r + dr, c + dc)
        if 1 <= cell[0] <= n and 1 <= cell[1] <= n and cell not in moves:
            moves[cell] = moves[r, c] + 1
            queue.append(cell)

print(moves.get((r2, c2), -1))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch29/medium.py)

### 풀이 2. 양쪽에서 만나기

```python
n = int(input())
r1, c1, r2, c2 = map(int, input().split())


def spread(cells):
    """cells에서 한 번에 갈 수 있는 모든 칸"""
    return {(r + dr, c + dc) for r, c in cells for dr in (-2, -1, 1, 2) for dc in (-2, -1, 1, 2)
            if abs(dr) != abs(dc) and 1 <= r + dr <= n and 1 <= c + dc <= n}


front, back = {(r1, c1)}, {(r2, c2)}
seen_front, seen_back = set(front), set(back)
moves = 0
while front and back and not seen_front & seen_back:
    if len(front) <= len(back):
        front = spread(front) - seen_front
        seen_front |= front
    else:
        back = spread(back) - seen_back
        seen_back |= back
    moves += 1
print(moves if seen_front & seen_back else -1)
```

출발점과 도착점에서 함께 넓혀 가다가 만나면 멈춥니다. 나이트의 이동은 되돌아갈 수 있으므로 도착점에서 거꾸로 가도 됩니다.

### 풀이 3. 판 전체에 횟수 적기

```python
n = int(input())
r1, c1, r2, c2 = map(int, input().split())
board = [[-1] * (n + 4) for _ in range(n + 4)]
jumps = ((1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2))
cells = [(r1, c1)]
board[r1][c1] = 0
for r, c in cells:
    for dr, dc in jumps:
        y, x = r + dr, c + dc
        if 1 <= y <= n and 1 <= x <= n and board[y][x] == -1:
            board[y][x] = board[r][c] + 1
            cells.append((y, x))
print(board[r2][c2])
```

파이썬에서는 리스트를 `for`로 돌면서 뒤에 덧붙이면 새로 붙인 것도 이어서 봅니다. 꺼내지 않고 뒤에 붙이기만 하므로 리스트가 그대로 큐 역할을 합니다.

### 풀이 4. 횟수를 늘려 가며 확인하기

```python
n = int(input())
r1, c1, r2, c2 = map(int, input().split())
reached = {(r1, c1)}
moves = 0
while (r2, c2) not in reached:
    wider = reached | {(r + a, c + b) for r, c in reached for a, b in
                       ((1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2))
                       if 1 <= r + a <= n and 1 <= c + b <= n}
    if len(wider) == len(reached):
        moves = -1
        break
    reached = wider
    moves += 1
print(moves)
```

`moves`번 안에 갈 수 있는 칸을 통째로 들고 있습니다. 더 늘지 않는데 도착하지 못했다면 갈 수 없는 것입니다.

풀이 1, 2, 3은 O(N²)입니다. 풀이 4는 같은 칸을 매번 다시 보므로 이동 횟수를 K라고 하면 O(N² × K)입니다.

### 테스트케이스

```text
[입력]
8
1 1 8 8
[출력]
6

[입력]
3
1 1 2 2
[출력]
-1

[입력]
5
3 3 3 3
[출력]
0

[입력]
4
1 1 1 2
[출력]
3
```

## 실습 상 풀이. 벽을 한 번만 뚫기

방문 표시를 칸에만 하면 틀립니다. 벽을 뚫고 빨리 온 사람이 칸을 차지해 버리면, 나중에 벽을 뚫지 않고 온 사람이 그 칸을 지나지 못합니다. 뒤에 벽이 또 있다면 뒤의 사람만 통과할 수 있습니다.

### 풀이 1. 뚫은 횟수도 상태에 넣기

```python
"""29차시 실습 상: 벽을 한 번만 뚫기

입력: 첫째 줄에 N, M / 다음 N개의 줄에 미로 (. 길, # 벽)
출력: 왼쪽 위에서 오른쪽 아래까지의 최소 걸음 수, 벽은 한 칸까지 지나갈 수 있음 (갈 수 없으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
maze = [input() for _ in range(n)]

# 같은 칸이라도 벽을 뚫은 적이 있는지에 따라 앞으로 할 수 있는 일이 다르다.
# 그래서 (행, 열, 뚫은 횟수)를 점 하나로 본다.
start = (0, 0, 0)
steps = {start: 0}
queue = deque([start])
answer = -1

while queue:
    r, c, broken = queue.popleft()
    if (r, c) == (n - 1, m - 1):
        answer = steps[r, c, broken]
        break

    for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        if not (0 <= nr < n and 0 <= nc < m):
            continue
        state = (nr, nc, broken + (maze[nr][nc] == "#"))  # 벽이면 횟수가 1 늘어난다.
        if state[2] <= 1 and state not in steps:
            steps[state] = steps[r, c, broken] + 1
            queue.append(state)

print(answer)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch29/hard.py)

### 풀이 2. 양쪽 거리를 더하기

```python
from collections import deque

n, m = map(int, input().split())
maze = [input() for _ in range(n)]


def distances(start):
    """start에서 벽을 뚫지 않고 가는 거리. 벽에는 닿기만 하고 지나가지 않는다."""
    dist = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        if maze[r][c] == "#":
            continue
        for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= cell[0] < n and 0 <= cell[1] < m and cell not in dist:
                dist[cell] = dist[r, c] + 1
                queue.append(cell)
    return dist


ahead = distances((0, 0))
behind = distances((n - 1, m - 1))
print(min((ahead[cell] + behind[cell] for cell in ahead if cell in behind), default=-1))
```

벽을 뚫고 가는 길은 "출발점에서 그 벽까지"와 "그 벽에서 도착점까지"를 이은 것입니다. 너비 우선 탐색을 두 번만 하면 됩니다.

### 풀이 3. 벽을 하나씩 없애 보기

```python
from collections import deque

n, m = map(int, input().split())
maze = [list(input()) for _ in range(n)]


def shortest():
    dist = [[-1] * m for _ in range(n)]
    dist[0][0] = 0
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        for y, x in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= y < n and 0 <= x < m and maze[y][x] == "." and dist[y][x] == -1:
                dist[y][x] = dist[r][c] + 1
                queue.append((y, x))
    return dist[n - 1][m - 1]


results = [shortest()]
for r in range(n):
    for c in range(m):
        if maze[r][c] == "#":
            maze[r][c] = "."
            results.append(shortest())
            maze[r][c] = "#"
print(min((d for d in results if d >= 0), default=-1))
```

가장 쉽게 떠올릴 수 있는 방법입니다. 벽이 최대 400개이고 한 번에 400칸을 보므로 16만 번 안팎으로 충분합니다.

### 풀이 4. 두 층을 한 걸음씩 넓히기

```python
n, m = map(int, input().split())
road, wall = set(), set()
for r in range(n):
    for c, ch in enumerate(input()):
        (road if ch == "." else wall).add((r, c))


def near(cells):
    return {cell for r, c in cells for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1))}


fresh, used = {(0, 0)}, set()
seen_fresh, seen_used = {(0, 0)}, set()
steps, goal = 0, (n - 1, m - 1)
while (fresh or used) and goal not in fresh | used:
    used = (near(used) & road | near(fresh) & wall) - seen_used
    fresh = near(fresh) & road - seen_fresh
    seen_used |= used
    seen_fresh |= fresh
    steps += 1
print(steps if goal in fresh | used else -1)
```

아직 뚫지 않은 사람들(`fresh`)과 이미 뚫은 사람들(`used`)을 따로 들고 함께 나아갑니다.

풀이 1, 2, 4는 O(N × M), 풀이 3은 O((N × M)²)입니다.

### 테스트케이스

```text
[입력]
3 5
.#...
.#.#.
...#.
[출력]
6

[입력]
3 3
.##
###
##.
[출력]
-1

[입력]
1 1
.
[출력]
0

[입력]
3 3
..#
.##
##.
[출력]
-1
```

## 스스로 점검하기

- 모든 이동의 비용이 같은지 확인했나요?
- 같은 칸이라도 구별해야 할 상황이 있는지 생각했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
