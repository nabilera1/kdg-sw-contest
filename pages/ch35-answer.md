먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 한눈에 보는 해설

| 문제 | 핵심 생각 | 다시 볼 차시 |
|---|---|---|
| 1. 빙고 카드 | 줄을 모두 모아 한꺼번에 확인 | 8, 9 |
| 2. 퍼지는 소식 | 여러 곳에서 함께 출발하는 너비 우선 탐색 | 28, 29 |
| 3. 함께 전시할 수 없는 작품 | N이 18이므로 모든 경우 | 18, 21 |
| 4. 거꾸로 읽어도 같은 간판 | 구간을 상태로 삼는 동적 계획법 | 25 |
| 5. 무거운 짐 나르기 | 다익스트라의 기준 바꾸기, 답을 정하고 확인 | 16, 31 |

## 문제 1 풀이. 빙고 카드

### 풀이 1. 칠한 표에서 줄 모으기

```python
"""35차시 모의 대회 2회, 문제 1: 빙고 카드

입력: 다섯 줄에 카드의 수 다섯 개씩 / 다음 줄에 불린 수의 개수 K / 마지막 줄에 불린 수 K개
출력: 다섯 칸이 모두 불린 줄의 수 (가로 5줄, 세로 5줄, 대각선 2줄)
"""

card = [input().split() for _ in range(5)]
input()
called = set(input().split())

marked = [[number in called for number in row] for row in card]

lines = marked + [list(column) for column in zip(*marked)]
lines.append([marked[i][i] for i in range(5)])
lines.append([marked[i][4 - i] for i in range(5)])

print(sum(all(line) for line in lines))
```

[소스코드 보기: p1.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch35/p1.py)

### 풀이 2. 줄마다 남은 칸 세기

```python
rows, cols, diagonals = [5] * 5, [5] * 5, [5, 5]
place = {}
for r in range(5):
    for c, number in enumerate(input().split()):
        place[number] = (r, c)
input()
for number in input().split():
    if number in place:
        r, c = place[number]
        rows[r] -= 1
        cols[c] -= 1
        diagonals[0] -= r == c
        diagonals[1] -= r + c == 4
print((rows + cols + diagonals).count(0))
```

수를 부를 때마다 답을 알아야 하는 문제로 바뀌어도 그대로 쓸 수 있습니다.

### 풀이 3. 줄을 집합으로 보기

```python
card = [input().split() for _ in range(5)]
input()
called = set(input().split())
lines = [set(row) for row in card] + [set(column) for column in zip(*card)]
lines += [{card[i][i] for i in range(5)}, {card[i][4 - i] for i in range(5)}]
print(sum(line <= called for line in lines))
```

`line <= called`는 줄의 모든 수가 불렸는지 묻습니다.

### 풀이 4. 한 줄로 펴서 번호로 찾기

```python
card = []
for _ in range(5):
    card += input().split()
input()
called = set(input().split())
done = [number in called for number in card]
starts = [(5 * r, 1) for r in range(5)] + [(c, 5) for c in range(5)] + [(0, 6), (4, 4)]
print(sum(all(done[first + step * i] for i in range(5)) for first, step in starts))
```

줄마다 시작하는 번호와 건너뛰는 폭만 다릅니다. 왼쪽 위에서 내려가는 대각선은 6칸씩, 오른쪽 위에서 내려가는 대각선은 4칸씩 건너뜁니다.

카드의 크기가 정해져 있으므로 네 풀이 모두 O(K)입니다.

### 테스트케이스

```text
[입력]
1 2 3 4 5
6 7 8 9 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
8
1 2 3 4 5 7 13 19
[출력]
1

[입력]
1 2 3 4 5
6 7 8 9 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
9
1 7 13 19 25 5 9 17 21
[출력]
2

[입력]
1 2 3 4 5
6 7 8 9 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
1
75
[출력]
0

[입력]
1 2 3 4 5
6 7 8 9 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
25
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25
[출력]
12
```

## 문제 2 풀이. 퍼지는 소식

### 풀이 1. 함께 출발하는 너비 우선 탐색

```python
"""35차시 모의 대회 2회, 문제 2: 퍼지는 소식

입력: 첫째 줄에 N과 M / 다음 N개의 줄에 교실 배치 (O: 소식을 아는 사람, X: 모르는 사람, .: 빈자리)
출력: 모두가 소식을 알게 되는 데 걸리는 시간(분), 끝내 모르는 사람이 있으면 -1
"""
from collections import deque

n, m = map(int, input().split())
room = [input() for _ in range(n)]

# 처음에 아는 사람을 모두 큐에 넣고 한꺼번에 출발한다.
minute = {(r, c): 0 for r in range(n) for c in range(m) if room[r][c] == "O"}
queue = deque(minute)

while queue:
    r, c = queue.popleft()
    for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        if 0 <= cell[0] < n and 0 <= cell[1] < m and room[cell[0]][cell[1]] == "X" and cell not in minute:
            minute[cell] = minute[r, c] + 1
            queue.append(cell)

people = sum(seat != "." for row in room for seat in row)
print(max(minute.values()) if len(minute) == people else -1)
```

[소스코드 보기: p2.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch35/p2.py)

처음에 아는 학생이 여러 명이면 모두 0분으로 큐에 넣습니다. 나머지는 미로 문제와 같습니다.

### 풀이 2. 1분마다 새로 안 사람들

```python
n, m = map(int, input().split())
new, waiting = set(), set()
for r in range(n):
    for c, seat in enumerate(input()):
        if seat == "O":
            new.add((r, c))
        elif seat == "X":
            waiting.add((r, c))
minutes = 0
while waiting and new:
    new = {cell for r, c in new for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1))} & waiting
    waiting -= new
    minutes += 1
print(-1 if waiting else minutes)
```

### 풀이 3. 1분마다 교실을 다시 그리기

```python
n, m = map(int, input().split())
room = ["." * (m + 2)] + ["." + input() + "." for _ in range(n)] + ["." * (m + 2)]
minutes = 0
while True:
    after = ["." * (m + 2)]
    for r in range(1, n + 1):
        row = "."
        for c in range(1, m + 1):
            near = room[r - 1][c] + room[r + 1][c] + room[r][c - 1] + room[r][c + 1]
            row += "O" if room[r][c] == "X" and "O" in near else room[r][c]
        after.append(row + ".")
    after.append("." * (m + 2))
    if after == room:
        break
    room = after
    minutes += 1
print(-1 if any("X" in row for row in room) else minutes)
```

19차시의 시뮬레이션입니다. 둘레에 빈자리를 한 줄 둘러서 범위 검사를 없앴습니다.

### 풀이 4. 모르는 사람마다 가장 이른 시각 고치기

```python
n, m = map(int, input().split())
room = [input() for _ in range(n)]
far = n * m
time = {(r, c): 0 if room[r][c] == "O" else far
        for r in range(n) for c in range(m) if room[r][c] != "."}
changed = True
while changed:
    changed = False
    for r, c in time:
        for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if time.get(cell, far) + 1 < time[r, c]:
                time[r, c] = time[cell] + 1
                changed = True
latest = max(time.values())
print(-1 if latest == far else latest)
```

풀이 1은 O(N × M)이고, 풀이 2도 학생마다 한 번씩만 새로 알게 되므로 평균 O(N × M)입니다. 풀이 3과 4는 걸리는 시간을 T라고 하면 많아야 O(N × M × T)입니다.

### 테스트케이스

```text
[입력]
3 4
OX.X
.XXX
X..X
[출력]
-1

[입력]
3 4
OX.X
.XXX
.X.O
[출력]
3

[입력]
1 1
O
[출력]
0

[입력]
2 2
O.
.X
[출력]
-1
```

## 문제 3 풀이. 함께 전시할 수 없는 작품

점수가 높은 작품부터 고르면 틀립니다. 예시 1에서 6점을 먼저 고르는 것은 우연히 맞지만, 점수가 4, 5, 4이고 가운데 작품이 양쪽과 함께 둘 수 없으면 5보다 4 + 4가 낫습니다. N이 18이라는 제한을 보고 모든 경우를 떠올려야 합니다.

### 풀이 1. 작은 모음의 답으로 큰 모음 풀기

```python
"""35차시 모의 대회 2회, 문제 3: 함께 전시할 수 없는 작품

입력: 첫째 줄에 작품 수 N과 규칙의 수 M / 둘째 줄에 작품의 인기 점수 / 다음 M개의 줄에 함께 둘 수 없는 두 작품
출력: 규칙을 지키며 고른 작품들의 인기 점수 합의 최댓값
"""

n, m = map(int, input().split())
scores = list(map(int, input().split()))

clash = [0] * n  # clash[i]는 i번 작품과 함께 둘 수 없는 작품의 모음(비트)
for _ in range(m):
    a, b = (int(v) - 1 for v in input().split())
    clash[a] |= 1 << b
    clash[b] |= 1 << a

# best[mask]는 mask에 든 작품 중에서 고를 때의 최댓값이다.
best = [0] * (1 << n)
for mask in range(1, 1 << n):
    top = mask.bit_length() - 1        # mask에서 번호가 가장 큰 작품
    rest = mask & ~(1 << top)
    best[mask] = max(best[rest], scores[top] + best[rest & ~clash[top]])

print(best[-1])
```

[소스코드 보기: p3.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch35/p3.py)

가장 번호가 큰 작품을 **빼거나**, **고르고 부딪히는 작품을 모두 빼거나** 둘 중 하나입니다.

### 풀이 2. 고르고 되돌리기

```python
n, m = map(int, input().split())
scores = list(map(int, input().split()))
clash = [set() for _ in range(n)]
for _ in range(m):
    a, b = (int(v) - 1 for v in input().split())
    clash[a].add(b)
    clash[b].add(a)
after = [sum(scores[i:]) for i in range(n + 1)]
best = 0


def choose(i, chosen, total):
    global best
    best = max(best, total)
    if i == n or total + after[i] <= best:   # 남은 것을 다 골라도 못 이기면 그만둔다.
        return
    if not clash[i] & chosen:
        choose(i + 1, chosen | {i}, total + scores[i])
    choose(i + 1, chosen, total)


choose(0, set(), 0)
print(best)
```

21차시의 백트래킹과 가지치기입니다.

### 풀이 3. 모든 모음을 그대로 확인하기

```python
n, m = map(int, input().split())
scores = list(map(int, input().split()))
rules = []
for _ in range(m):
    a, b = (int(v) - 1 for v in input().split())
    rules.append(1 << a | 1 << b)
best = 0
for mask in range(1 << n):
    if all(mask & rule != rule for rule in rules):
        best = max(best, sum(scores[i] for i in range(n) if mask >> i & 1))
print(best)
```

규칙 하나도 비트로 나타내면 "둘 다 골랐는가"를 한 번에 물을 수 있습니다.

### 풀이 4. 가능한 모음만 키워 가기

```python
n, m = map(int, input().split())
scores = list(map(int, input().split()))
clash = [set() for _ in range(n)]
for _ in range(m):
    a, b = (int(v) - 1 for v in input().split())
    clash[a].add(b)
    clash[b].add(a)
plans = [(frozenset(), 0)]
for i in range(n):
    plans += [(chosen | {i}, total + scores[i]) for chosen, total in plans if not chosen & clash[i]]
print(max(total for _, total in plans))
```

규칙에 어긋나는 모음은 처음부터 만들지 않습니다.

풀이 1은 O(2ᴺ), 풀이 3은 O(2ᴺ × (N + M))입니다. 풀이 2와 4는 가장 나쁠 때 2ᴺ가지를 보지만 규칙이 많을수록 빨라집니다.

### 테스트케이스

```text
[입력]
4 3
5 6 5 4
1 2
2 3
3 4
[출력]
10

[입력]
3 3
4 9 6
1 2
2 3
1 3
[출력]
9

[입력]
1 0
7
[출력]
7

[입력]
3 0
1 2 3
[출력]
6
```

## 문제 4 풀이. 거꾸로 읽어도 같은 간판

양 끝 글자가 같으면 그 둘은 짝이 되고 안쪽만 고치면 됩니다. 다르면 둘 중 하나의 짝을 끼워 넣어야 합니다. 이렇게 하면 문제가 **더 짧은 구간**으로 줄어듭니다.

### 풀이 1. 짧은 구간부터 표 채우기

```python
"""35차시 모의 대회 2회, 문제 4: 거꾸로 읽어도 같은 간판

입력: 영어 소문자로 된 문자열
출력: 거꾸로 읽어도 같은 말이 되도록 끼워 넣을 글자의 최소 개수
"""

word = input().strip()
n = len(word)

# need[i][j]는 word[i]부터 word[j]까지를 고치는 데 필요한 글자 수이다.
need = [[0] * n for _ in range(n)]
for length in range(2, n + 1):           # 짧은 구간부터 채운다.
    for i in range(n - length + 1):
        j = i + length - 1
        if word[i] == word[j]:
            need[i][j] = need[i + 1][j - 1]
        else:                            # 한쪽 끝 글자의 짝을 끼워 넣는다.
            need[i][j] = 1 + min(need[i + 1][j], need[i][j - 1])

print(need[0][n - 1])
```

[소스코드 보기: p4.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch35/p4.py)

### 풀이 2. 재귀와 기억하기

```python
from functools import cache

word = input().strip()


@cache
def need(i, j):
    """word[i]부터 word[j]까지를 고치는 데 필요한 글자 수"""
    if i >= j:
        return 0
    if word[i] == word[j]:
        return need(i + 1, j - 1)
    return 1 + min(need(i + 1, j), need(i, j - 1))


print(need(0, len(word) - 1))
```

길이가 300 이하이므로 재귀의 깊이도 괜찮습니다.

### 풀이 3. 뒤집은 말과 견주기

```python
word = input().strip()
back = word[::-1]
previous = [0] * (len(word) + 1)   # 공통으로 남길 수 있는 글자 수
for a in word:
    current = [0]
    for j, b in enumerate(back):
        current.append(previous[j] + 1 if a == b else max(previous[j + 1], current[j]))
    previous = current
print(len(word) - previous[-1])
```

이미 짝이 맞는 글자를 가장 많이 남기면 끼워 넣을 글자가 가장 적습니다. 그 수는 원래 말과 뒤집은 말에서 **순서를 지키며 공통으로 고를 수 있는 글자 수**와 같습니다.

### 풀이 4. 표를 한 줄로 줄이기

```python
word = input().strip()
n = len(word)
need = [0] * n                     # need[j]: word[i]부터 word[j]까지의 답
for i in range(n - 2, -1, -1):
    inner = 0                      # 바로 아랫줄의 왼쪽 칸 (i + 1부터 j - 1까지)
    for j in range(i + 1, n):
        below = need[j]
        need[j] = inner if word[i] == word[j] else 1 + min(below, need[j - 1])
        inner = below
    need[i] = 0
print(need[n - 1])
```

`need[i] = 0`은 한 글자짜리 구간입니다. 배열이 0으로 시작하므로 값은 이미 0이지만 뜻을 밝히려고 적었습니다.

네 풀이 모두 O(N²)입니다. 메모리는 풀이 1과 2가 O(N²), 풀이 3과 4가 O(N)입니다.

### 테스트케이스

```text
[입력]
minimal
[출력]
2

[입력]
level
[출력]
0

[입력]
a
[출력]
0

[입력]
ab
[출력]
1
```

## 문제 5 풀이. 무거운 짐 나르기

길에서 **가장 약한 다리**가 나를 수 있는 무게를 정합니다. 길마다 가장 약한 다리를 구하고, 그중 가장 큰 값을 찾는 문제입니다.

### 풀이 1. 다익스트라의 기준 바꾸기

```python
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
```

[소스코드 보기: p5.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch35/p5.py)

시간의 합이 가장 작은 곳 대신, 나를 수 있는 무게가 가장 큰 곳부터 확정합니다. 길을 더 가면 무게가 늘어나는 일은 없으므로 같은 까닭으로 옳습니다.

### 풀이 2. 답을 정하고 확인하기

```python
n, m = map(int, input().split())
bridges = [[] for _ in range(n + 1)]
limits = {0}
for _ in range(m):
    a, b, limit = map(int, input().split())
    bridges[a].append((b, limit))
    bridges[b].append((a, limit))
    limits.add(limit)


def can_carry(weight):
    """weight 이상을 견디는 다리만으로 N번에 갈 수 있는가"""
    seen = {1}
    stack = [1]
    while stack:
        for other, limit in bridges[stack.pop()]:
            if limit >= weight and other not in seen:
                seen.add(other)
                stack.append(other)
    return n in seen


limits = sorted(limits)
low, high = 0, len(limits) - 1     # 답은 다리의 무게 중 하나이거나 0이다.
while low < high:
    middle = (low + high + 1) // 2
    if can_carry(limits[middle]):
        low = middle
    else:
        high = middle - 1
print(limits[low])
```

`low`가 0이면 `limits[0]`인 0이 출력됩니다. 갈 수 없을 때의 답과 같습니다.

### 풀이 3. 튼튼한 다리부터 놓기

```python
n, m = map(int, input().split())
bridges = sorted((tuple(map(int, input().split())) for _ in range(m)), key=lambda b: -b[2])
group = {island: {island} for island in range(1, n + 1)}   # 서로 오갈 수 있는 섬들
answer = 0
for a, b, limit in bridges:
    small, large = sorted((group[a], group[b]), key=len)
    if small is not large:
        large |= small
        for island in small:
            group[island] = large
    if group[1] is group[n]:
        answer = limit
        break
print(answer)
```

튼튼한 다리부터 하나씩 놓다가, 1번과 N번이 처음 이어지는 순간의 다리가 답입니다. 작은 묶음을 큰 묶음에 넣으므로 섬 하나가 옮겨지는 횟수는 많아야 log N번입니다.

### 풀이 4. 바뀌지 않을 때까지 늘리기

```python
n, m = map(int, input().split())
bridges = [tuple(map(int, input().split())) for _ in range(m)]
best = [0] * (n + 1)
best[1] = float("inf")
changed = True
while changed:
    changed = False
    for a, b, limit in bridges:
        for x, y in ((a, b), (b, a)):
            weight = min(best[x], limit)
            if weight > best[y]:
                best[y] = weight
                changed = True
print(best[n])
```

가장 짧지만, 길이 길게 이어진 모양에서는 O(N × M)이 걸립니다.

풀이 1은 O(N + M log M), 풀이 2는 O((N + M) log M), 풀이 3은 O(M log M + N log N)입니다.

### 테스트케이스

```text
[입력]
4 5
1 2 9
2 4 3
1 3 5
3 4 6
2 3 7
[출력]
6

[입력]
3 2
1 2 10
2 3 4
[출력]
4

[입력]
3 1
1 2 5
[출력]
0

[입력]
2 1
1 2 1000000000
[출력]
1000000000
```

## 스스로 점검하기

- 1회와 견주어 틀린 까닭이 어떻게 달라졌나요?
- 어려운 문제에서 부분 점수를 얻으려고 해 보았나요?
- 36차시에서 발표할 문제를 하나 골라 적어 보세요.
