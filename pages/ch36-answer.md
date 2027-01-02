먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 가장 큰 N을 넣은 계산 횟수 | 답은 맞으므로 전략의 속도를 봅니다. |
| 2 | 손으로 따라가며 원인을 찾을 수 있으므로 | 입력이 크면 틀렸다는 것만 알 수 있습니다. |
| 3 | 고치면서 맞던 것을 망가뜨릴 수 있으므로 | 모아 둔 테스트케이스가 여기서 쓰입니다. |
| 4 | 3번 | 다음에 무엇을 확인해야 하는지 알 수 있습니다. |
| 5 | 무엇이 문제였는지 바로 알 수 있으므로 | 듣는 사람이 함께 생각하게 됩니다. |

## 실습 하 풀이. 할인 영수증

원인은 **소수 오차**입니다. 700원을 30% 할인하면 490원이지만, 컴퓨터가 계산한 `700 * (1 - 30 / 100)`은 490보다 아주 조금 작은 수여서 `int`가 489로 만듭니다.

### 풀이 1. 정수로만 계산하기

```python
"""36차시 실습 하: 할인 영수증

입력: 첫째 줄에 물건의 수 N과 할인율 D(%) / 둘째 줄에 물건 값 N개
출력: 물건마다 D%를 할인하고 1원 미만을 버린 값의 합
"""

n, d = map(int, input().split())
# 소수를 쓰지 않고, 먼저 곱한 뒤에 나누면 오차가 생기지 않는다.
print(sum(price * (100 - d) // 100 for price in map(int, input().split())))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch36/easy.py)

### 풀이 2. 할인 금액을 올림해서 빼기

```python
n, d = map(int, input().split())
total = 0
for price in map(int, input().split()):
    discount = -(-price * d // 100)   # 낼 돈을 버리면 할인은 올림이 된다.
    total += price - discount
print(total)
```

### 풀이 3. 분수로 계산하기

```python
from fractions import Fraction

n, d = map(int, input().split())
rate = 1 - Fraction(d, 100)
print(sum(int(price * rate) for price in map(int, input().split())))
```

`Fraction`은 분모와 분자를 정수로 들고 있어서 오차가 없습니다.

### 풀이 4. 십진수로 계산하기

```python
from decimal import Decimal

n, d = map(int, input().split())
rate = 1 - Decimal(d) / 100
print(sum(int(Decimal(price) * rate) for price in input().split()))
```

`Decimal`은 0.3 같은 십진 소수를 그대로 나타냅니다. 돈을 다루는 프로그램에서 자주 씁니다.

네 풀이 모두 O(N)이며, 풀이 1이 가장 빠르고 간단합니다.

### 테스트케이스

```text
[입력]
3 30
700 1300 990
[출력]
2093

[입력]
1 0
700
[출력]
700

[입력]
2 100
500 700
[출력]
0

[입력]
2 50
1 3
[출력]
1
```

## 실습 중 풀이. 가장 비슷한 두 기록

원인은 **계산 횟수**입니다. N이 100,000이면 짝이 약 50억 개입니다.

### 풀이 1. 정렬하고 이웃만 보기

```python
"""36차시 실습 중: 가장 비슷한 두 기록

입력: 첫째 줄에 N / 둘째 줄에 기록 N개
출력: 서로 다른 두 사람의 기록 차이 중 가장 작은 값
"""

n = int(input())
records = sorted(map(int, input().split()))

# 정렬하면 차이가 가장 작은 두 기록은 반드시 이웃한다.
print(min(b - a for a, b in zip(records, records[1:])))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch36/medium.py)

### 풀이 2. 넣을 자리의 양옆만 보기

```python
from bisect import bisect_left

n = int(input())
ordered = []
best = 1_000_000
for record in map(int, input().split()):
    i = bisect_left(ordered, record)
    for near in ordered[max(0, i - 1):i + 1]:
        best = min(best, abs(near - record))
    ordered.insert(i, record)
print(best)
```

기록이 하나씩 들어올 때마다 답을 알 수 있습니다. 리스트에 끼워 넣는 데 O(N)이 들지만 실제로는 매우 빠릅니다.

### 풀이 3. 기록의 범위 이용하기

```python
n = int(input())
seen = bytearray(1_000_001)
best = 1_000_000
for record in map(int, input().split()):
    if seen[record]:
        best = 0
    seen[record] = 1
previous = seen.find(1)
while best and (record := seen.find(1, previous + 1)) != -1:
    best = min(best, record - previous)
    previous = record
print(best)
```

기록이 100만 이하이므로 나온 수를 표에 표시하고 차례로 훑습니다. `:=`는 값을 넣으면서 바로 견주는 기호입니다.

### 풀이 4. 나누고 합치기

```python
n = int(input())


def solve(records):
    """(정렬한 기록, 가장 작은 차이)"""
    if len(records) == 1:
        return records, 1_000_000
    middle = len(records) // 2
    left, best_left = solve(records[:middle])
    right, best_right = solve(records[middle:])
    merged = sorted(left + right)
    return merged, min(best_left, best_right, *(b - a for a, b in zip(merged, merged[1:])))


print(solve(list(map(int, input().split())))[1])
```

23차시의 분할 정복입니다. 이 문제에서는 마지막에 합칠 때 전체를 다시 보므로 풀이 1보다 좋아지는 점은 없습니다. 더 복잡한 방법이 늘 더 나은 것은 아닙니다.

기록의 범위를 R이라고 하면 풀이 1은 O(N log N), 풀이 2는 최악의 경우 O(N²)이지만 옮기는 일이 가볍고, 풀이 3은 O(N + R)입니다. 풀이 4는 이웃을 훑는 일을 log N번 되풀이하므로, 이미 정렬된 두 덩어리를 빠르게 합치는 파이썬의 정렬 덕분에 O(N log N) 정도입니다.

### 테스트케이스

```text
[입력]
5
30 12 25 41 19
[출력]
5

[입력]
2
7 7
[출력]
0

[입력]
2
0 1000000
[출력]
1000000

[입력]
4
10 1 7 3
[출력]
2
```

## 실습 상 풀이. 열쇠가 있어야 여는 문

원인은 **모자란 상태**입니다. 열쇠를 가지러 지나간 칸은 이미 방문한 칸이 되어 되돌아올 수 없습니다. 열쇠가 없을 때의 칸과 있을 때의 칸을 다른 점으로 보아야 합니다.

### 풀이 1. 열쇠도 상태에 넣기

```python
"""36차시 실습 상: 열쇠가 있어야 여는 문

입력: 첫째 줄에 N과 M / 다음 N개의 줄에 지도 (S 출발, E 도착, K 열쇠, D 문, # 벽, . 길)
출력: S에서 E까지 가는 최소 걸음 수 (갈 수 없으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
maze = [input() for _ in range(n)]
start = next((r, c) for r in range(n) for c in range(m) if maze[r][c] == "S")

# 상태는 (행, 열, 열쇠를 가졌는지). 같은 칸도 열쇠가 있으면 다른 점으로 본다.
distance = {(*start, False): 0}
queue = deque(distance)
answer = -1

while queue:
    r, c, key = now = queue.popleft()
    if maze[r][c] == "E":
        answer = distance[now]
        break
    for y, x in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        if not (0 <= y < n and 0 <= x < m) or maze[y][x] == "#":
            continue
        if maze[y][x] == "D" and not key:
            continue
        state = (y, x, key or maze[y][x] == "K")
        if state not in distance:
            distance[state] = distance[now] + 1
            queue.append(state)

print(answer)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch36/hard.py)

### 풀이 2. 열쇠에서 나누어 더하기

```python
from collections import deque

n, m = map(int, input().split())
spots = {}
for r in range(n):
    for c, ch in enumerate(input()):
        if ch != "#":
            spots[r, c] = ch
where = {ch: cell for cell, ch in spots.items()}


def steps(start, goal, open_door):
    """start에서 goal까지의 걸음 수. 갈 수 없으면 무한대"""
    if start not in spots or goal not in spots:
        return float("inf")
    distance = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if cell in spots and cell not in distance and (open_door or spots[cell] != "D"):
                distance[cell] = distance[r, c] + 1
                queue.append(cell)
    return distance.get(goal, float("inf"))


start, end, key = where["S"], where["E"], where.get("K")
best = min(steps(start, end, False), steps(start, key, False) + steps(key, end, True))
print(-1 if best == float("inf") else best)
```

답은 "열쇠 없이 바로 가기"와 "열쇠에 들렀다 가기" 중 짧은 쪽입니다.

### 풀이 3. 두 무리로 한 걸음씩

```python
n, m = map(int, input().split())
cells = {}
for r in range(n):
    for c, ch in enumerate(input()):
        cells.setdefault(ch, set()).add((r, c))
doors, keys, goal = cells.get("D", set()), cells.get("K", set()), cells["E"]
floor = cells["S"] | goal | keys | cells.get(".", set())


def near(group):
    return {cell for r, c in group for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1))}


without, having = set(cells["S"]), set()
seen_without, seen_having = set(without), set()
count = 0
while (without or having) and not goal & (without | having):
    without = near(without) & floor - seen_without
    having = near(having) & (floor | doors) - seen_having
    having |= without & keys              # 열쇠를 주운 사람은 다른 무리로 옮긴다.
    seen_without |= without
    seen_having |= having
    count += 1
print(count if goal & (without | having) else -1)
```

### 풀이 4. 두 층을 번호로 나타내기

```python
n, m = map(int, input().split())
w = m + 2
grid = "#" * w + "".join("#" + input() + "#" for _ in range(n)) + "#" * w
size = len(grid)                          # 번호에 size를 더하면 열쇠를 가진 층
distance = [-1] * (2 * size)
order = [grid.index("S")]
distance[order[0]] = 0
answer = -1
for now in order:
    floor, cell = divmod(now, size)
    if grid[cell] == "E":
        answer = distance[now]
        break
    for step in (-w, w, -1, 1):
        ch = grid[cell + step]
        if ch == "#" or (ch == "D" and not floor):
            continue
        other = cell + step + size * (floor or ch == "K")
        if distance[other] == -1:
            distance[other] = distance[now] + 1
            order.append(other)
print(answer)
```

지도를 한 줄로 펴고 벽으로 둘러싸서 범위 검사를 없앴습니다.

네 풀이 모두 O(N × M)입니다.

### 테스트케이스

```text
[입력]
3 5
#K###
#.S.D
####E
[출력]
7

[입력]
1 3
SDE
[출력]
-1

[입력]
1 4
KSDE
[출력]
4

[입력]
2 2
SE
..
[출력]
1

[입력]
1 3
S#E
[출력]
-1
```

## 스스로 점검하기

- 오답마다 원인을 한 문장으로 적었나요?
- 발표한 풀이를 공책을 보지 않고 다시 쓸 수 있나요?
- 이 책에서 가장 기억에 남는 생각 하나를 적어 보세요.
