먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 행, 열, 지나간 칸들 | 이 값들만 알면 다음 단계를 계산할 수 있습니다. |
| 2 | 행이 1 줄고, 열은 그대로 | 행은 위에서 아래로 셉니다. |
| 3 | 0, -1 | 아래를 보다가 오른쪽으로 돌면 왼쪽을 봅니다. |
| 4 | 2번 | 옮기기 전에 확인하면 되돌릴 일이 없습니다. |
| 5 | 먼저 바뀐 칸이 다른 칸의 계산에 영향을 주지 않게 하려고 | 모든 칸이 바뀌기 전의 모습을 보아야 합니다. |

## 실습 하 풀이. 엘리베이터가 걸린 시간

### 풀이 1. 지금 층을 기억하며 따라가기

```python
"""19차시 실습 하: 엘리베이터가 걸린 시간

입력: 첫째 줄에 들를 층의 수 N / 둘째 줄에 들를 층 N개
출력: 1층에서 출발해 차례로 모두 들르는 데 걸린 시간 (한 층에 2초, 설 때마다 5초)
"""

input()
now = 1
seconds = 0

for floor in map(int, input().split()):
    seconds += abs(floor - now) * 2  # 올라가든 내려가든 층의 차이만큼 움직인다.
    seconds += 5                     # 문을 열고 닫는 시간
    now = floor

print(seconds)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch19/easy.py)

### 풀이 2. 앞뒤 층을 짝짓기

```python
n = int(input())
floors = [1, *map(int, input().split())]
moved = sum(abs(a - b) for a, b in zip(floors, floors[1:]))
print(moved * 2 + n * 5)
```

움직인 시간과 문을 여닫는 시간을 따로 구합니다. 맨 앞에 출발한 1층을 넣는 것이 요령입니다.

### 풀이 3. 한 층씩 움직이기

```python
input()
now, seconds = 1, 0
for target in map(int, input().split()):
    while now != target:
        now += 1 if now < target else -1
        seconds += 2
    seconds += 5
print(seconds)
```

실제 엘리베이터처럼 한 층씩 움직입니다. 지나가는 층마다 무언가를 해야 하는 문제로 바뀌어도 쓸 수 있습니다.

### 풀이 4. pairwise

```python
from itertools import pairwise

n = int(input())
stops = ["1"] + input().split()
print(sum(2 * abs(int(a) - int(b)) + 5 for a, b in pairwise(stops)))
```

`pairwise`는 이웃한 두 개씩 짝지어 주며, 파이썬 3.10부터 쓸 수 있습니다.

풀이 1, 2, 4는 O(N), 풀이 3은 건물의 층수를 F라고 하면 O(N × F)입니다.

### 테스트케이스

```text
[입력]
3
5 2 2
[출력]
29

[입력]
1
1
[출력]
5

[입력]
2
100 1
[출력]
406
```

## 실습 중 풀이. 달팽이 숫자판

### 풀이 1. 막히면 돌기

```python
"""19차시 실습 중: 달팽이 숫자판

입력: 한 변의 길이 N
출력: 왼쪽 위에서 시작해 시계 방향으로 감아 들어가며 1부터 채운 숫자판
"""

n = int(input())
board = [[0] * n for _ in range(n)]
row, col = 0, 0
dr, dc = 0, 1  # 처음에는 오른쪽으로 간다.

for number in range(1, n * n + 1):
    board[row][col] = number

    # 다음 칸이 판 밖이거나 이미 채워졌으면 오른쪽으로 90도 돈다.
    nr, nc = row + dr, col + dc
    if not (0 <= nr < n and 0 <= nc < n) or board[nr][nc]:
        dr, dc = dc, -dr
    row, col = row + dr, col + dc

for line in board:
    print(*line)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch19/medium.py)

### 풀이 2. 벽을 안쪽으로 밀기

```python
n = int(input())
board = [[0] * n for _ in range(n)]
top, bottom, left, right = 0, n - 1, 0, n - 1
number = 1
while top <= bottom:
    cells = [(top, c) for c in range(left, right + 1)]
    cells += [(r, right) for r in range(top + 1, bottom + 1)]
    cells += [(bottom, c) for c in range(right - 1, left - 1, -1)]
    cells += [(r, left) for r in range(bottom - 1, top, -1)]
    for r, c in dict.fromkeys(cells):
        board[r][c] = number
        number += 1
    top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
for line in board:
    print(*line)
```

바깥 테두리를 한 바퀴씩 채웁니다. 한가운데에 한 칸만 남았을 때도 안전하도록 `dict.fromkeys`로 겹친 칸을 뺐습니다.

### 풀이 3. 가는 거리의 규칙 찾기

```python
n = int(input())
board = [[0] * n for _ in range(n)]
row, col, number = 0, -1, 1
dr, dc = 0, 1
lengths = [n] + [k for k in range(n - 1, 0, -1) for _ in range(2)]
for length in lengths:
    for _ in range(length):
        row, col = row + dr, col + dc
        board[row][col] = number
        number += 1
    dr, dc = dc, -dr
for line in board:
    print(*line)
```

한 방향으로 가는 거리는 N, N-1, N-1, N-2, N-2, ..., 1, 1입니다. 칸이 비었는지 확인하지 않아도 됩니다.

### 풀이 4. 안쪽부터 돌려 가며 만들기

```python
n = int(input())
board = []
number = n * n + 1
while number > 1:
    width = len(board) or 1
    row = list(range(number - width, number))
    number -= width
    board = [row] + [list(line) for line in zip(*board[::-1])]
for line in board:
    print(*line)
```

가장 큰 수에서 거꾸로 갑니다. 지금까지 만든 판을 시계 방향으로 90도 돌리고, 위에 새 줄을 얹습니다. 8차시에서 배운 `zip(*board[::-1])`이 판을 돌려 줍니다.

풀이 1, 2, 3은 O(N²)입니다. 풀이 4는 판을 약 2N번 돌리므로 O(N³)이지만 N이 50이라 충분합니다.

### 테스트케이스

```text
[입력]
4
[출력]
1 2 3 4
12 13 14 5
11 16 15 6
10 9 8 7

[입력]
1
[출력]
1

[입력]
2
[출력]
1 2
4 3
```

## 실습 상 풀이. 같은 색 타일 터뜨리기

예시는 이렇게 바뀝니다.

```text
처음     1번 터짐   떨어짐    2번 터짐   떨어짐
BGGB     BGGB      B...     B...      ....
GRRR     G...      GGGB     ...B      B..B
RBBG     RBBG      RBBG     RBBG      RBBG
```

찾으면서 바로 지우면, 가로와 세로가 겹친 모양에서 한쪽을 놓칩니다. 그래서 먼저 모두 찾고 나중에 지웁니다.

### 풀이 1. 세 칸씩 확인하기

```python
"""19차시 실습 상: 같은 색 타일 터뜨리기

입력: 첫째 줄에 N, M / 다음 N개의 줄에 타일의 색 (영어 대문자)
출력: 터진 횟수 / 마지막 모습 (빈칸은 .)
"""

n, m = map(int, input().split())
board = [list(input()) for _ in range(n)]
rounds = 0


def find_burst():
    """가로나 세로로 같은 색이 3개 이어진 칸을 모두 모은다."""
    burst = set()
    for r in range(n):
        for c in range(m):
            for dr, dc in ((0, 1), (1, 0)):
                cells = [(r + dr * k, c + dc * k) for k in range(3)]
                if cells[2][0] >= n or cells[2][1] >= m:
                    continue
                colors = {board[y][x] for y, x in cells}
                if len(colors) == 1 and "." not in colors:
                    burst.update(cells)
    return burst


while burst := find_burst():
    # 찾는 일이 모두 끝난 뒤에 한꺼번에 지운다.
    rounds += 1
    for r, c in burst:
        board[r][c] = "."

    # 열마다 남은 타일을 아래로 모으고, 위는 빈칸으로 채운다.
    for c in range(m):
        left = [board[r][c] for r in range(n) if board[r][c] != "."]
        column = ["."] * (n - len(left)) + left
        for r in range(n):
            board[r][c] = column[r]

print(rounds)
for line in board:
    print("".join(line))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch19/hard.py)

5개가 이어져 있어도 세 칸씩 세 번 확인하며 모두 모입니다.

### 풀이 2. 이어진 묶음 찾기

```python
from itertools import groupby

n, m = map(int, input().split())
board = [list(input()) for _ in range(n)]


def marks(lines):
    """줄마다 같은 색이 3개 이상 이어진 자리를 True로 나타낸다."""
    result = []
    for line in lines:
        flags = []
        for color, group in groupby(line):
            size = len(list(group))
            flags += [color != "." and size >= 3] * size
        result.append(flags)
    return result


rounds = 0
while True:
    across = marks(board)
    down = list(zip(*marks(zip(*board))))
    if not any(map(any, across)) and not any(map(any, down)):
        break
    rounds += 1
    columns = []
    for c in range(m):
        left = [board[r][c] for r in range(n)
                if board[r][c] != "." and not across[r][c] and not down[r][c]]
        columns.append(["."] * (n - len(left)) + left)
    board = [list(line) for line in zip(*columns)]

print(rounds)
for line in board:
    print("".join(line))
```

`groupby`는 이어진 같은 값을 묶어 줍니다. 세로는 판을 `zip(*board)`로 뒤집어 같은 함수로 처리합니다.

### 풀이 3. 정규식으로 찾기

```python
import re

n, m = map(int, input().split())
board = [input() for _ in range(n)]
rounds = 0


def spots(lines):
    return {(r, c) for r, line in enumerate(lines)
            for found in re.finditer(r"([A-Z])\1\1+", line)
            for c in range(*found.span())}


while True:
    columns = ["".join(line) for line in zip(*board)]
    burst = spots(board) | {(r, c) for c, r in spots(columns)}
    if not burst:
        break
    rounds += 1
    fallen = []
    for c, column in enumerate(columns):
        left = "".join(ch for r, ch in enumerate(column) if (r, c) not in burst and ch != ".")
        fallen.append(left.rjust(n, "."))
    board = ["".join(line) for line in zip(*fallen)]

print(rounds, *board, sep="\n")
```

`([A-Z])\1\1+`는 "글자 하나, 그리고 같은 글자가 두 번 이상"이라는 모양입니다. `rjust`로 글자를 오른쪽에 붙이면 타일이 아래로 떨어집니다.

### 풀이 4. 기둥으로 생각하기

```python
n, m = map(int, input().split())
rows = [input() for _ in range(n)]
columns = [[rows[r][c] for r in range(n - 1, -1, -1)] for c in range(m)]
rounds = 0


def color(c, h):
    return columns[c][h] if 0 <= c < m and 0 <= h < len(columns[c]) else None


def bursts(c, h):
    me = color(c, h)
    for dc, dh in ((1, 0), (0, 1)):
        for shift in (-2, -1, 0):
            if all(color(c + dc * (shift + k), h + dh * (shift + k)) == me for k in range(3)):
                return True
    return False


while True:
    after = [[ch for h, ch in enumerate(column) if not bursts(c, h)] for c, column in enumerate(columns)]
    if after == columns:
        break
    columns = after
    rounds += 1

print(rounds)
for h in range(n - 1, -1, -1):
    print("".join(color(c, h) or "." for c in range(m)))
```

열마다 아래에서 위로 쌓은 리스트로 나타냅니다. 타일이 없어지면 리스트가 짧아지므로, **떨어지는 일을 따로 쓰지 않아도** 됩니다.

한 번 터질 때마다 O(N × M)이고, 적어도 3개씩 없어지므로 터지는 횟수는 N × M ÷ 3번을 넘지 않습니다. 전체는 O((N × M)²)입니다.

### 테스트케이스

```text
[입력]
3 4
BGGB
GRRR
RBBG
[출력]
2
....
B..B
RBBG

[입력]
1 2
AA
[출력]
0
AA

[입력]
3 3
AAA
AAA
AAA
[출력]
1
...
...
...

[입력]
3 3
ABC
AAA
ACC
[출력]
1
...
.BC
.CC
```

## 스스로 점검하기

- 문제의 규칙을 하나씩 번호를 매겨 코드와 맞추어 보았나요?
- 동시에 일어나는 일을 차례로 처리하지 않았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
