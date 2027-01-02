먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `f` | 1행은 `def`이고, 그중 2열은 `f`입니다. |
| 2 | 2행 3열 | 번호는 0부터 시작하므로 개수보다 1 작습니다. |
| 3 | 5 | 두 줄이 같은 리스트이므로 함께 바뀝니다. |
| 4 | 2번 | 행은 그대로이고 열이 1 줄어듭니다. |
| 5 | 9개 | 가장자리를 뺀 가운데 3 × 3칸입니다. |

## 실습 하 풀이. 매점 판매표

가로 합은 쉽고, 세로 합이 문제입니다. 리스트는 줄 단위로 저장되어 있기 때문입니다.

### 풀이 1. 열 번호를 고정하고 더하기

```python
"""8차시 실습 하: 매점 판매표

입력: 첫째 줄에 요일 수 R과 상품 수 C / 다음 R개의 줄에 상품별 판매량 C개
출력: 첫째 줄에 요일별 합계, 둘째 줄에 상품별 합계
"""

r, c = map(int, input().split())
table = [list(map(int, input().split())) for _ in range(r)]

# 한 줄이 리스트 하나이므로 가로 합은 sum으로 바로 구한다.
row_sums = [sum(row) for row in table]

# 세로 합은 열 번호를 고정하고, 모든 행에서 그 열의 값을 모아 더한다.
col_sums = [sum(table[i][j] for i in range(r)) for j in range(c)]

print(*row_sums)
print(*col_sums)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch08/easy.py)

### 풀이 2. zip으로 행과 열 바꾸기

```python
r, c = map(int, input().split())
table = [list(map(int, input().split())) for _ in range(r)]
print(*map(sum, table))
print(*map(sum, zip(*table)))
```

`zip(*table)`은 모든 줄에서 같은 위치의 값을 묶습니다. 그러면 세로줄이 하나씩 나옵니다. 파이썬에서 행과 열을 바꾸는 대표적인 방법입니다.

### 풀이 3. 읽으면서 누적하기

```python
r, c = map(int, input().split())
row_sums = [0] * r
col_sums = [0] * c
for i in range(r):
    for j, value in enumerate(map(int, input().split())):
        row_sums[i] += value
        col_sums[j] += value
print(*row_sums)
print(*col_sums)
```

값 하나를 볼 때마다 가로 합과 세로 합에 함께 더합니다. 표 전체를 저장하지 않아도 됩니다.

### 풀이 4. 줄끼리 더하기

```python
r, c = map(int, input().split())
days = []
products = [0] * c
for _ in range(r):
    row = list(map(int, input().split()))
    days.append(sum(row))
    products = [a + b for a, b in zip(products, row)]
print(*days)
print(*products)
```

지금까지의 상품별 합계에 오늘의 줄을 통째로 더합니다. 줄 하나를 한 덩어리로 보는 생각입니다.

네 풀이 모두 O(R × C)입니다. 표의 모든 값을 읽어야 하므로 이보다 빠를 수는 없습니다.

### 테스트케이스

```text
[입력]
2 3
3 5 2
4 0 6
[출력]
10 10
7 5 8

[입력]
1 1
7
[출력]
7
7

[입력]
3 1
1
2
3
[출력]
1 2 3
6
```

## 실습 중 풀이. 보물 주변의 숫자

### 풀이 1. 빈칸마다 여덟 칸 세기

```python
"""8차시 실습 중: 보물 주변의 숫자

입력: 첫째 줄에 R과 C / 다음 R개의 줄에 지도 (*은 보물, .은 빈칸)
출력: 빈칸을 이웃한 여덟 칸의 보물 수로 바꾼 지도
"""

r, c = map(int, input().split())
board = [input() for _ in range(r)]


def count_treasure(row, col):
    """(row, col)을 둘러싼 여덟 칸에 있는 보물의 수를 센다."""
    total = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            nr, nc = row + dr, col + dc
            # 가운데 칸은 빈칸일 때만 부르므로, 함께 보아도 0이 더해질 뿐이다.
            if 0 <= nr < r and 0 <= nc < c and board[nr][nc] == "*":
                total += 1
    return total


for row in range(r):
    line = ""
    for col in range(c):
        if board[row][col] == "*":
            line += "*"
        else:
            line += str(count_treasure(row, col))
    print(line)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch08/medium.py)

### 풀이 2. 슬라이싱으로 3 × 3칸 자르기

```python
r, c = map(int, input().split())
board = [input() for _ in range(r)]


def number(i, j):
    rows = board[max(i - 1, 0):i + 2]
    return sum(row[max(j - 1, 0):j + 2].count("*") for row in rows)


for i, row in enumerate(board):
    print("".join(ch if ch == "*" else str(number(i, j)) for j, ch in enumerate(row)))
```

슬라이싱은 끝이 넘쳐도 괜찮으므로 시작하는 쪽만 `max`로 막으면 됩니다. 시작이 -1이 되면 뒤에서부터 세므로 꼭 막아야 합니다.

### 풀이 3. 보물이 이웃에게 알리기

```python
r, c = map(int, input().split())
board = [input() for _ in range(r)]
count = [[0] * c for _ in range(r)]
for i in range(r):
    for j in range(c):
        if board[i][j] == "*":
            for y in range(max(i - 1, 0), min(i + 2, r)):
                for x in range(max(j - 1, 0), min(j + 2, c)):
                    count[y][x] += 1
for i in range(r):
    print("".join("*" if board[i][j] == "*" else str(count[i][j]) for j in range(c)))
```

빈칸이 보물을 찾는 대신, 보물이 이웃한 칸의 수를 1씩 늘립니다. 보물이 적을 때 빠른 방법입니다.

### 풀이 4. 테두리 두르기

```python
r, c = map(int, input().split())
edge = "." * (c + 2)
board = [edge] + ["." + input() + "." for _ in range(r)] + [edge]
for i in range(1, r + 1):
    line = []
    for j in range(1, c + 1):
        around = board[i - 1][j - 1:j + 2] + board[i][j - 1:j + 2] + board[i + 1][j - 1:j + 2]
        line.append("*" if board[i][j] == "*" else str(around.count("*")))
    print("".join(line))
```

지도를 빈칸으로 한 겹 둘러싸면 범위를 확인할 필요가 없습니다. 대회에서 실수를 줄이려고 자주 쓰는 방법입니다.

칸마다 아홉 칸 이하만 보므로 네 풀이 모두 O(R × C)입니다.

### 테스트케이스

```text
[입력]
3 4
*...
..*.
....
[출력]
*211
12*1
0111

[입력]
1 1
.
[출력]
0

[입력]
2 2
**
**
[출력]
**
**

[입력]
3 3
***
*.*
***
[출력]
***
*8*
***
```

## 실습 상 풀이. 가장 긴 한 줄

오른쪽으로 이어진 줄과 왼쪽으로 이어진 줄은 같은 줄입니다. 그래서 여덟 방향이 아니라 **네 방향**만 보면 됩니다.

### 풀이 1. 모든 칸에서 네 방향으로 걷기

```python
"""8차시 실습 상: 가장 긴 한 줄

입력: 첫째 줄에 N / 다음 N개의 줄에 N x N 그림 (#은 칠한 칸, .은 빈칸)
출력: 가로, 세로, 대각선으로 곧게 이어진 칠한 칸의 가장 긴 길이
"""

n = int(input())
grid = [input() for _ in range(n)]

# 반대 방향은 같은 줄이므로 네 방향이면 충분하다.
# 오른쪽, 아래, 오른쪽 아래, 왼쪽 아래
DIRECTIONS = [(0, 1), (1, 0), (1, 1), (1, -1)]


def filled(row, col):
    """그림 안의 칠한 칸이면 True를 돌려준다."""
    return 0 <= row < n and 0 <= col < n and grid[row][col] == "#"


best = 0
for row in range(n):
    for col in range(n):
        for dr, dc in DIRECTIONS:
            # (row, col)에서 시작해 한 방향으로 끝까지 걸어간다.
            length = 0
            y, x = row, col
            while filled(y, x):
                length += 1
                y += dr
                x += dc
            best = max(best, length)

print(best)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch08/hard.py)

### 풀이 2. 줄의 시작점에서만 걷기

```python
n = int(input())
grid = [input() for _ in range(n)]
cells = {(r, c) for r in range(n) for c in range(n) if grid[r][c] == "#"}
best = 0
for r, c in cells:
    for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
        if (r - dr, c - dc) in cells:
            continue
        length = 1
        while (r + dr * length, c + dc * length) in cells:
            length += 1
        best = max(best, length)
print(best)
```

바로 앞 칸이 칠해져 있으면 줄의 중간이므로 건너뜁니다. 칸마다 방향별로 한 번씩만 지나갑니다. 집합에 없는 좌표는 저절로 거짓이 되어 범위를 확인하지 않아도 됩니다.

### 풀이 3. 앞 칸의 답에 1 더하기

```python
n = int(input())
grid = [input() for _ in range(n)]
best = 0
above = [[0] * 4 for _ in range(n + 2)]
for r in range(n):
    now = [[0] * 4 for _ in range(n + 2)]
    for c in range(1, n + 1):
        if grid[r][c - 1] == "#":
            now[c] = [now[c - 1][0] + 1, above[c][1] + 1,
                      above[c - 1][2] + 1, above[c + 1][3] + 1]
            best = max(best, *now[c])
    above = now
print(best)
```

"이 칸에서 끝나는 줄의 길이"는 바로 앞 칸에서 끝나는 줄의 길이에 1을 더한 값입니다. 왼쪽, 위, 왼쪽 위, 오른쪽 위의 답을 기억해 씁니다. 24차시에서 배울 동적 계획법의 생각입니다.

### 풀이 4. 모든 줄을 문자열로 펴기

```python
n = int(input())
grid = [input() for _ in range(n)]
lines = list(grid)
lines += ["".join(column) for column in zip(*grid)]
for k in range(-n + 1, n):
    lines.append("".join(grid[i][i + k] for i in range(n) if 0 <= i + k < n))
for k in range(2 * n - 1):
    lines.append("".join(grid[i][k - i] for i in range(n) if 0 <= k - i < n))
print(max(len(part) for line in lines for part in line.split(".")))
```

가로, 세로, 두 대각선의 줄을 모두 문자열로 만들면 4차시의 "가장 긴 연속 기록"과 같은 문제가 됩니다. 한 대각선에서는 열에서 행을 뺀 값이, 다른 대각선에서는 행과 열의 합이 같습니다.

풀이 1은 칸마다 최대 N칸을 걸으므로 O(N³)이고, 풀이 2, 3, 4는 O(N²)입니다. N이 50이면 풀이 1도 충분히 빠르지만, N이 1,000이면 차이가 커집니다.

### 테스트케이스

```text
[입력]
5
#...#
.#.#.
..#..
.#.##
#...#
[출력]
5

[입력]
1
.
[출력]
0

[입력]
2
#.
.#
[출력]
2

[입력]
3
###
...
.#.
[출력]
3

[입력]
4
.#..
.#..
.#..
.#..
[출력]
4
```

## 스스로 점검하기

- 가장자리와 모퉁이의 칸을 시험해 봤나요?
- R과 C가 다른 격자에서도 맞나요? 행과 열을 바꾸어 쓰면 여기서 드러납니다.
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
