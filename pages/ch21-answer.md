먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 바꾼 것을 되돌리기 | 그래야 다음 선택을 깨끗한 상태에서 시험할 수 있습니다. |
| 2 | 2줄 | 같은 글자를 이어 쓸 수 없으므로 `aba`, `bab`뿐입니다. |
| 3 | 2번 | 2 + 5 = 7이고 4 + 3 = 7입니다. |
| 4 | 멈추고 돌아간다 | 양수를 더하면 합은 커지기만 해서 20이 될 수 없습니다. |
| 5 | 안 된다 | 음수를 더하면 다시 20이 될 수 있습니다. |

## 실습 하 풀이. 나란히 앉지 않기

### 풀이 1. 한 자리씩 정하기

```python
"""21차시 실습 하: 나란히 앉지 않기

입력: 첫째 줄에 의자의 수 N
출력: 이웃한 두 의자에 함께 앉지 않는 모든 모습 (앉음 1, 빔 0)을 작은 것부터
"""


def choose(seats):
    """지금까지 정한 모습 seats의 뒤를 이어서 정한다."""
    if len(seats) == n:
        print(seats)
        return

    choose(seats + "0")
    # 바로 앞 의자에 앉았다면 이번에는 앉을 수 없으므로 그 길은 가지 않는다.
    if not seats.endswith("1"):
        choose(seats + "1")


n = int(input())
choose("")
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch21/easy.py)

0을 먼저 시험하므로 저절로 사전 순서가 됩니다. 문자열은 더할 때마다 새로 만들어지므로 되돌리는 코드가 필요 없습니다.

### 풀이 2. 고르고 되돌리는 틀 그대로

```python
n = int(input())
seats = []


def choose():
    if len(seats) == n:
        print("".join(seats))
        return
    for state in "01":
        if state == "1" and seats and seats[-1] == "1":
            continue
        seats.append(state)
        choose()
        seats.pop()


choose()
```

### 풀이 3. 모두 만들고 걸러 내기

```python
n = int(input())
for number in range(2 ** n):
    seats = f"{number:0{n}b}"
    if "11" not in seats:
        print(seats)
```

18차시의 완전 탐색입니다. `f"{number:0{n}b}"`는 수를 n자리 이진수로 나타냅니다.

### 풀이 4. 짧은 줄에서 긴 줄 만들기

```python
rows = [""]
for _ in range(int(input())):
    rows = [seats + state for seats in rows for state in "01" if (seats + state)[-2:] != "11"]
print(*rows, sep="\n")
```

의자가 하나 적은 답의 뒤에 한 자리를 붙입니다. 안 되는 모습은 그때그때 버리므로 가지치기를 반복문으로 한 셈입니다.

N = 12일 때 풀이 3은 4,096가지를 모두 보고, 나머지는 답이 될 수 있는 것만 만듭니다. 답은 377가지입니다.

### 테스트케이스

```text
[입력]
3
[출력]
000
001
010
100
101

[입력]
1
[출력]
0
1
```

## 실습 중 풀이. 딱 맞는 무게 만들기

### 풀이 1. 두 가지 가지치기

```python
"""21차시 실습 중: 딱 맞는 무게 만들기

입력: 첫째 줄에 추의 수 N과 목표 무게 S / 둘째 줄에 추의 무게 N개
출력: 추를 골라 무게의 합을 정확히 S로 만드는 방법의 수
"""

n, target = map(int, input().split())
weights = sorted(map(int, input().split()), reverse=True)  # 무거운 것부터 정하면 일찍 접힌다.

# rest[i]는 i번째부터 끝까지의 무게를 모두 더한 값이다.
rest = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    rest[i] = rest[i + 1] + weights[i]


def ways(i, need):
    """i번째 추부터 골라 need를 만드는 방법의 수"""
    if need < 0 or need > rest[i]:  # 이미 넘쳤거나, 모두 더해도 모자란다.
        return 0
    if i == n:
        return 1
    return ways(i + 1, need - weights[i]) + ways(i + 1, need)


print(ways(0, target))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch21/medium.py)

넘치는 것과 모자라는 것을 모두 확인합니다. 무거운 추부터 정하면 넘치거나 모자라는 것을 더 일찍 알 수 있습니다.

### 풀이 2. 모든 부분집합 보기

```python
from itertools import combinations

n, target = map(int, input().split())
weights = list(map(int, input().split()))
print(sum(sum(chosen) == target for size in range(n + 1) for chosen in combinations(weights, size)))
```

N이 16이면 65,536가지이므로 완전 탐색도 가능합니다.

### 풀이 3. 합마다 방법의 수 세기

```python
from collections import Counter

_, target = map(int, input().split())
ways = Counter({0: 1})
for weight in map(int, input().split()):
    for total, count in list(ways.items()):
        ways[total + weight] += count
print(ways[target])
```

추를 하나씩 보며, 만들 수 있는 합마다 방법이 몇 가지인지 기억합니다. `list`로 복사한 것을 보므로 같은 추를 두 번 쓰지 않습니다.

### 풀이 4. 절반씩 나누어 짝 맞추기

```python
from collections import Counter

n, target = map(int, input().split())
weights = list(map(int, input().split()))


def all_sums(items):
    sums = [0]
    for item in items:
        sums += [s + item for s in sums]
    return sums


left = all_sums(weights[:n // 2])
right = Counter(all_sums(weights[n // 2:]))
print(sum(right[target - s] for s in left))
```

절반씩 나누면 각각 256가지뿐입니다. 왼쪽의 합마다 필요한 오른쪽의 합을 세면 됩니다. N이 30쯤 되어도 쓸 수 있습니다.

풀이 1과 2는 가장 나쁠 때 2의 N제곱가지를 봅니다. 풀이 3은 만들 수 있는 합의 가짓수를 T라고 하면 O(N × T)이고, 풀이 4는 O(2의 N/2제곱)입니다.

### 테스트케이스

```text
[입력]
5 10
2 3 5 7 8
[출력]
3

[입력]
3 100
1 2 3
[출력]
0

[입력]
4 2
1 1 1 1
[출력]
6
```

## 실습 상 풀이. 작은 스도쿠

### 풀이 1. 빈칸을 차례로 채우기

```python
"""21차시 실습 상: 작은 스도쿠

입력: 6줄의 숫자판 (빈칸은 0)
출력: 가로줄, 세로줄, 2행 3열짜리 상자마다 1부터 6까지 한 번씩 들어가도록 채운 판
"""

board = [list(map(int, input().split())) for _ in range(6)]
blanks = [(r, c) for r in range(6) for c in range(6) if board[r][c] == 0]


def candidates(row, col):
    """(row, col)에 넣을 수 있는 숫자의 집합"""
    used = set(board[row]) | {board[r][col] for r in range(6)}
    top, left = row // 2 * 2, col // 3 * 3
    used |= {board[top + i][left + j] for i in range(2) for j in range(3)}
    return {1, 2, 3, 4, 5, 6} - used


def fill(i):
    """i번째 빈칸부터 채운다. 모두 채웠으면 True를 돌려준다."""
    if i == len(blanks):
        return True

    row, col = blanks[i]
    for number in candidates(row, col):
        board[row][col] = number
        if fill(i + 1):
            return True        # 답을 찾았으므로 더 시험하지 않는다.
        board[row][col] = 0    # 막혔으므로 지우고 다음 숫자를 시험한다.
    return False


fill(0)
for line in board:
    print(*line)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch21/hard.py)

답을 찾으면 `True`를 돌려주어 되돌리지 않고 바로 빠져나옵니다.

### 풀이 2. 후보가 가장 적은 빈칸부터

```python
board = [list(map(int, input().split())) for _ in range(6)]


def candidates(row, col):
    used = set()
    for r in range(6):
        for c in range(6):
            if r == row or c == col or (r // 2, c // 3) == (row // 2, col // 3):
                used.add(board[r][c])
    return {1, 2, 3, 4, 5, 6} - used


def fill():
    blanks = [(r, c) for r in range(6) for c in range(6) if board[r][c] == 0]
    if not blanks:
        return True
    row, col = min(blanks, key=lambda cell: len(candidates(*cell)))
    for number in candidates(row, col):
        board[row][col] = number
        if fill():
            return True
    board[row][col] = 0
    return False


fill()
for line in board:
    print(*line)
```

사람이 스도쿠를 풀 때처럼 확실한 칸부터 채웁니다. 후보가 하나뿐이면 갈림길이 생기지 않아 막히는 일이 줄어듭니다.

### 풀이 3. 사용한 숫자를 표시해 두기

```python
board = [list(map(int, input().split())) for _ in range(6)]
rows, cols, boxes = ([set() for _ in range(6)] for _ in range(3))
blanks = []
for r in range(6):
    for c in range(6):
        if board[r][c]:
            for group in (rows[r], cols[c], boxes[r // 2 * 2 + c // 3]):
                group.add(board[r][c])
        else:
            blanks.append((r, c))


def fill(i):
    if i == len(blanks):
        return True
    r, c = blanks[i]
    groups = rows[r], cols[c], boxes[r // 2 * 2 + c // 3]
    for number in range(1, 7):
        if any(number in group for group in groups):
            continue
        board[r][c] = number
        for group in groups:
            group.add(number)
        if fill(i + 1):
            return True
        for group in groups:
            group.remove(number)
    return False


fill(0)
for line in board:
    print(*line)
```

대표 예제의 퀸처럼, 이미 쓴 숫자를 집합에 적어 두어 바로 확인합니다.

### 풀이 4. 한 줄씩 통째로 놓기

```python
from itertools import permutations

given = [list(map(int, input().split())) for _ in range(6)]
fits = [[line for line in permutations(range(1, 7)) if all(g in (0, x) for g, x in zip(row, line))]
        for row in given]


def stack(lines):
    r = len(lines)
    if r == 6:
        return lines
    for line in fits[r]:
        if any(a == b for above in lines for a, b in zip(above, line)):
            continue
        if r % 2 and set(lines[-1][:3]) & set(line[:3]):
            continue
        if answer := stack(lines + [line]):
            return answer
    return None


for line in stack([]):
    print(*line)
```

가로줄은 1부터 6까지의 순서 720가지 중 하나입니다. 주어진 숫자와 맞는 것만 남기고, 위의 줄들과 세로로 겹치지 않는 것을 쌓습니다. 상자는 왼쪽 절반만 겹치지 않으면 오른쪽도 저절로 겹치지 않습니다.

빈칸이 B개이면 가장 나쁠 때 6의 B제곱가지입니다. 실제로는 가지치기 덕분에 아주 일부만 봅니다. 어떤 풀이가 빠른지는 주어진 숫자판에 따라 다릅니다.

### 테스트케이스

```text
[입력]
0 4 6 2 5 3
3 5 0 0 1 0
0 0 0 5 0 0
5 0 0 6 2 1
0 2 0 0 0 5
4 0 5 0 0 2
[출력]
1 4 6 2 5 3
3 5 2 4 1 6
2 6 1 5 3 4
5 3 4 6 2 1
6 2 3 1 4 5
4 1 5 3 6 2

[입력]
0 0 3 0 0 6
1 0 0 3 0 0
0 0 5 1 2 0
0 0 0 0 0 0
6 0 0 0 0 0
0 5 4 0 6 0
[출력]
5 2 3 4 1 6
1 4 6 3 5 2
4 6 5 1 2 3
2 3 1 6 4 5
6 1 2 5 3 4
3 5 4 2 6 1

[입력]
0 0 0 3 0 0
5 0 0 0 0 2
0 0 0 0 0 0
0 6 2 1 0 0
0 0 0 0 0 0
3 0 6 0 1 0
[출력]
6 2 4 3 5 1
5 1 3 6 4 2
1 3 5 4 2 6
4 6 2 1 3 5
2 4 1 5 6 3
3 5 6 2 1 4

[입력]
0 4 6 2 5 3
3 5 2 4 1 6
2 6 1 5 3 4
5 3 4 6 2 1
6 2 3 1 4 5
4 1 5 3 6 2
[출력]
1 4 6 2 5 3
3 5 2 4 1 6
2 6 1 5 3 4
5 3 4 6 2 1
6 2 3 1 4 5
4 1 5 3 6 2
```

## 스스로 점검하기

- 고르면서 바꾼 것을 모두 되돌렸나요?
- 안 되는 경우를 가장 일찍 알 수 있는 곳에서 확인했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
