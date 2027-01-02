먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 약 15만 번 | 칸의 수 × 한 칸의 시간입니다. |
| 2 | 큰 쪽부터 거꾸로 | 아직 고치지 않은 값을 보아야 합니다. |
| 3 | 같은 문제를 여러 번 푼 점수가 나온다 | 이미 이 문제를 푼 칸에 또 더하게 됩니다. |
| 4 | 1번 | 오른쪽으로 왔다면 왼쪽에서, 아래로 왔다면 위에서 왔습니다. |
| 5 | 칸이 10억 개나 필요하기 때문에 | 시간과 메모리가 모두 모자랍니다. |

## 실습 하 풀이. 점수 줍는 길

### 풀이 1. 판에 바로 적기

```python
"""25차시 실습 하: 점수 줍는 길

입력: 첫째 줄에 N과 M / 다음 N개의 줄에 칸의 점수 M개
출력: 왼쪽 위에서 오른쪽 아래까지 오른쪽이나 아래로만 갈 때 점수 합의 최댓값
"""

n, _ = map(int, input().split())
board = [list(map(int, input().split())) for _ in range(n)]

for r, row in enumerate(board):
    for c in range(len(row)):
        # 이 칸에는 위나 왼쪽에서만 올 수 있다. 더 큰 쪽에 이 칸의 점수를 더한다.
        above = board[r - 1][c] if r > 0 else 0
        left = row[c - 1] if c > 0 else 0
        row[c] += max(above, left)

print(board[-1][-1])
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch25/easy.py)

### 풀이 2. 한 줄만 기억하기

```python
n, m = map(int, input().split())
best = [0] * (m + 1)
for _ in range(n):
    for c, points in enumerate(map(int, input().split()), start=1):
        best[c] = max(best[c], best[c - 1]) + points
print(best[m])
```

`best[c]`는 고치기 전에는 위 칸, `best[c - 1]`은 이미 고친 왼쪽 칸입니다. 맨 앞의 0은 판의 바깥입니다.

### 풀이 3. 메모하는 재귀

```python
from functools import cache

n, m = map(int, input().split())
board = [list(map(int, input().split())) for _ in range(n)]


@cache
def best(r, c):
    if r < 0 or c < 0:
        return 0
    return max(best(r - 1, c), best(r, c - 1)) + board[r][c]


print(best(n - 1, m - 1))
```

### 풀이 4. 도착점에서 거꾸로

```python
n, m = map(int, input().split())
board = [list(map(int, input().split())) for _ in range(n)]
best = [[0] * (m + 1) for _ in range(n + 1)]
for r in range(n - 1, -1, -1):
    for c in range(m - 1, -1, -1):
        best[r][c] = board[r][c] + max(best[r + 1][c], best[r][c + 1])
print(best[0][0])
```

칸의 뜻을 "여기서 도착점까지 얻을 수 있는 가장 큰 합"으로 바꾸었습니다. 이렇게 하면 출발점에서부터 더 큰 쪽을 따라가며 길을 바로 말할 수 있습니다.

모두 O(N × M)입니다. 모든 길을 시험하면 50 × 50 격자에서 길의 수가 28자리 수가 됩니다.

### 테스트케이스

```text
[입력]
3 4
1 3 1 2
2 1 5 1
4 1 1 3
[출력]
14

[입력]
1 1
7
[출력]
7

[입력]
2 2
1 9
2 1
[출력]
11
```

## 실습 중 풀이. 정확히 맞추어 내는 방법

### 풀이 1. 동전을 하나씩 더해 가기

```python
"""25차시 실습 중: 정확히 맞추어 내는 방법

입력: 첫째 줄에 동전 종류의 수 K와 금액 M / 둘째 줄에 동전의 값 K개
출력: 동전을 얼마든지 써서 M원을 만드는 방법의 수 (순서는 생각하지 않음)
"""

_, money = map(int, input().split())
coins = list(map(int, input().split()))

# ways[m]은 지금까지 본 동전들로 m원을 만드는 방법의 수이다.
ways = [1] + [0] * money

for coin in coins:
    # 작은 금액부터 채우면 같은 동전을 여러 번 쓰는 경우까지 세어진다.
    # 동전을 바깥 반복에 두어야 순서만 다른 것을 따로 세지 않는다.
    for m in range(coin, money + 1):
        ways[m] += ways[m - coin]

print(ways[money])
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch25/medium.py)

두 반복의 순서를 바꾸면 1 + 5와 5 + 1을 다르게 셉니다. 24차시의 계단 오르기가 바로 그런 문제였습니다.

### 풀이 2. 몇 개를 쓸지 정하는 재귀

```python
from functools import cache

k, money = map(int, input().split())
coins = list(map(int, input().split()))


@cache
def ways(i, left):
    """i번째 동전부터 써서 left원을 만드는 방법의 수"""
    if i == k:
        return int(left == 0)
    return sum(ways(i + 1, left - used) for used in range(0, left + 1, coins[i]))


print(ways(0, money))
```

### 풀이 3. 동전마다 새 줄 만들기

```python
_, money = map(int, input().split())
row = [1] + [0] * money
for coin in map(int, input().split()):
    new = row[:]
    for m in range(coin, money + 1):
        new[m] = row[m] + new[m - coin]
    row = new
print(row[money])
```

`row[m]`은 이 동전을 쓰지 않는 방법, `new[m - coin]`은 이 동전을 하나 이상 쓰는 방법입니다. 이 줄들을 모두 모으면 2차원 표입니다.

### 풀이 4. 가장 큰 번호의 동전으로 나누기

```python
_, money = map(int, input().split())
coins = list(map(int, input().split()))
table = [[1] * len(coins)]
for m in range(1, money + 1):
    count = 0
    row = []
    for i, coin in enumerate(coins):
        if coin <= m:
            count += table[m - coin][i]
        row.append(count)
    table.append(row)
print(table[money][-1])
```

`table[m][i]`는 0번부터 i번까지의 동전으로 m원을 만드는 방법의 수입니다. 금액을 바깥 반복에 두고도, 동전의 번호를 칸에 넣어 순서가 다른 것을 한 번만 셉니다.

풀이 1, 3, 4는 O(K × M)입니다. 풀이 2는 동전이 작으면 O(K × M²)까지 늘어날 수 있습니다.

### 테스트케이스

```text
[입력]
3 10
1 5 2
[출력]
10

[입력]
1 7
2
[출력]
0

[입력]
2 5
5 1
[출력]
2
```

## 실습 상 풀이. 단어 고쳐 쓰기

`cost[i][j]`는 첫 단어의 앞 i글자를 둘째 단어의 앞 j글자로 고치는 최소 횟수입니다. 마지막에 한 일이 빼기, 넣기, 바꾸기(또는 그대로 두기) 중 무엇인지로 나눕니다.

```text
        ""  p  l  a  n  t  s
    ""   0  1  2  3  4  5  6
    p    1  0  1  2  3  4  5
    l    2  1  0  1  2  3  4
    a    3  2  1  0  1  2  3
    n    4  3  2  1  0  1  2
    e    5  4  3  2  1  1  2
    t    6  5  4  3  2  1  2
```

### 풀이 1. 한 줄씩 채우기

```python
"""25차시 실습 상: 단어 고쳐 쓰기

입력: 첫째 줄에 지금 단어 / 둘째 줄에 바꿀 단어
출력: 글자 하나를 넣기, 빼기, 바꾸기로 둘째 단어를 만드는 최소 횟수
"""

before = input()
after = input()

# 표의 한 줄: cost[j]는 before의 앞 i글자를 after의 앞 j글자로 고치는 최소 횟수
cost = list(range(len(after) + 1))  # 빈 글자에서 시작하면 j번 넣어야 한다.

for i, a in enumerate(before, start=1):
    new = [i]  # 빈 글자로 만들려면 i번 빼야 한다.
    for j, b in enumerate(after, start=1):
        new.append(min(
            cost[j] + 1,             # a를 뺀다
            new[j - 1] + 1,          # b를 넣는다
            cost[j - 1] + (a != b),  # 같으면 그대로, 다르면 바꾼다
        ))
    cost = new

print(cost[-1])
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch25/hard.py)

### 풀이 2. 표 전체 만들기

```python
before, after = input(), input()
n, m = len(before), len(after)
cost = [[i + j for j in range(m + 1)] for i in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if before[i - 1] == after[j - 1]:
            cost[i][j] = cost[i - 1][j - 1]
        else:
            cost[i][j] = 1 + min(cost[i - 1][j], cost[i][j - 1], cost[i - 1][j - 1])
print(cost[n][m])
```

표를 모두 남겨 두면, 오른쪽 아래에서 거꾸로 따라가며 어떻게 고쳤는지도 알 수 있습니다.

### 풀이 3. 메모하는 재귀

```python
from functools import cache

before, after = input(), input()


@cache
def cost(i, j):
    """before의 i번째부터를 after의 j번째부터로 고치는 최소 횟수"""
    if i == len(before):
        return len(after) - j
    if j == len(after):
        return len(before) - i
    if before[i] == after[j]:
        return cost(i + 1, j + 1)
    return 1 + min(cost(i + 1, j), cost(i, j + 1), cost(i + 1, j + 1))


print(cost(0, 0))
```

### 풀이 4. 횟수마다 갈 수 있는 가장 먼 곳

```python
before, after = input(), input()
n, m = len(before), len(after)
seen = set()
now = {(0, 0)}
steps = 0
while (n, m) not in seen:
    following = set()
    while now:
        i, j = now.pop()
        while (i, j) not in seen:
            seen.add((i, j))
            following |= {(i + 1, j), (i, j + 1), (i + 1, j + 1)}
            if not (i < n and j < m and before[i] == after[j]):
                break
            i, j = i + 1, j + 1
    now = {(i, j) for i, j in following if i <= n and j <= m} - seen
    steps += 1
print(steps - 1)
```

0번 고쳐서 갈 수 있는 칸, 1번 고쳐서 갈 수 있는 칸의 순서로 넓혀 갑니다. 글자가 같으면 공짜로 나아갑니다. 28차시에서 배울 너비 우선 탐색의 생각이며, 두 단어가 비슷하면 표의 일부만 봅니다.

두 단어의 길이를 N, M이라고 하면 모두 O(N × M)입니다.

### 테스트케이스

```text
[입력]
planet
plants
[출력]
2

[입력]
a
b
[출력]
1

[입력]
abc
abc
[출력]
0

[입력]
abcd
bcde
[출력]
2
```

## 스스로 점검하기

- 답을 정하는 데 필요한 정보가 모두 칸에 들어 있나요?
- 채우는 순서가 맞아, 필요한 칸이 항상 먼저 채워지나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
