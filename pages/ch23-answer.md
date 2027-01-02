먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 나누기, 풀기, 합치기 | 풀기는 재귀에 맡깁니다. |
| 2 | 20, 10, 5, 2, 1, 0 | 2로 나눈 몫으로 줄어듭니다. |
| 3 | 32 × 32 × 2 = 2048 | 11 = 5 + 5 + 1입니다. |
| 4 | 3번 | 병합 정렬과 같습니다. |
| 5 | 빨라지지 않는다 | 모든 수를 한 번씩은 보아야 하므로 둘 다 O(N)입니다. |

## 실습 하 풀이. 결승에서 진 사람

둘째로 잘하는 사람이 항상 결승에 오르는 것은 아닙니다. 예시의 9와 8은 결승에서 만나지만, 두 사람이 같은 쪽에 있으면 그 전에 만납니다.

### 풀이 1. 절반의 우승자끼리 만난다

```python
"""23차시 실습 하: 결승에서 진 사람

입력: 첫째 줄에 사람 수 N (2의 거듭제곱) / 둘째 줄에 대진표 순서대로 서로 다른 실력 N개
출력: 결승전에서 진 사람의 실력
"""

n = int(input())
skills = list(map(int, input().split()))

# 결승은 대진표 왼쪽 절반의 우승자와 오른쪽 절반의 우승자가 만난다.
left_winner = max(skills[:n // 2])
right_winner = max(skills[n // 2:])

print(min(left_winner, right_winner))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch23/easy.py)

### 풀이 2. 경기를 그대로 진행하기

```python
input()
players = list(map(int, input().split()))
while len(players) > 2:
    players = [max(a, b) for a, b in zip(players[::2], players[1::2])]
print(min(players))
```

한 차례가 끝날 때마다 이긴 사람만 남습니다. 두 명이 남으면 결승입니다.

### 풀이 3. 재귀로 우승자 구하기

```python
input()
skills = list(map(int, input().split()))


def final(start, end):
    """(우승자, 결승에서 진 사람)을 돌려준다."""
    if end - start == 1:
        return skills[start], 0
    middle = (start + end) // 2
    a = final(start, middle)[0]
    b = final(middle, end)[0]
    return max(a, b), min(a, b)


print(final(0, len(skills))[1])
```

### 풀이 4. 우승자의 반대쪽에서 찾기

```python
n = int(input())
skills = list(map(int, input().split()))
champion = skills.index(max(skills))
half = n // 2
print(max(skills[half:] if champion < half else skills[:half]))
```

우승자는 전체에서 가장 잘하는 사람입니다. 결승의 상대는 우승자가 없는 쪽에서 가장 잘하는 사람입니다.

모두 O(N)입니다.

### 테스트케이스

```text
[입력]
8
5 9 3 7 2 8 1 6
[출력]
8

[입력]
2
4 1
[출력]
1

[입력]
4
1 2 3 4
[출력]
2
```

## 실습 중 풀이. 흑백 그림 나누기

예시는 이렇게 나뉩니다.

```text
1 1 | 0 0
1 1 | 0 0          왼쪽 위    1 조각 1개
----+----          오른쪽 위  0 조각 1개
0 0 | 0 1          왼쪽 아래  0 조각 1개
0 0 | 1 1          오른쪽 아래는 다시 네 조각: 0이 1개, 1이 3개
```

### 풀이 1. 조각을 모두 살펴보기

```python
"""23차시 실습 중: 흑백 그림 나누기

입력: 첫째 줄에 한 변의 길이 N (2의 거듭제곱) / 다음 N개의 줄에 0과 1로 된 그림
출력: 한 색이 될 때까지 네 조각으로 나누었을 때, 0 조각의 수와 1 조각의 수
"""

n = int(input())
picture = [input() for _ in range(n)]
count = {"0": 0, "1": 0}


def split(top, left, size):
    """왼쪽 위가 (top, left)이고 한 변이 size인 조각을 처리한다."""
    rows = [picture[r][left:left + size] for r in range(top, top + size)]
    colors = set("".join(rows))

    if len(colors) == 1:  # 모두 한 색이면 더 나누지 않는다.
        count[colors.pop()] += 1
        return

    half = size // 2
    for r in (top, top + half):
        for c in (left, left + half):
            split(r, c, half)


split(0, 0, n)
print(count["0"], count["1"])
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch23/medium.py)

### 풀이 2. 아래에서부터 합치기

```python
n = int(input())
picture = [input() for _ in range(n)]


def split(top, left, size):
    """(0 조각의 수, 1 조각의 수)를 돌려준다."""
    if size == 1:
        return (1, 0) if picture[top][left] == "0" else (0, 1)
    half = size // 2
    parts = [split(r, c, half) for r in (top, top + half) for c in (left, left + half)]
    zeros, ones = map(sum, zip(*parts))
    if zeros == 0:
        return 0, 1
    if ones == 0:
        return 1, 0
    return zeros, ones


print(*split(0, 0, n))
```

한 칸까지 나눈 다음, 네 조각이 모두 같은 색이면 하나로 합칩니다. 모든 칸을 한 번씩만 보므로 O(N²)입니다.

### 풀이 3. 누적 합으로 1의 개수 세기

```python
n = int(input())
total = [[0] * (n + 1) for _ in range(n + 1)]
for r in range(n):
    for c, ch in enumerate(input()):
        total[r + 1][c + 1] = total[r][c + 1] + total[r + 1][c] - total[r][c] + int(ch)
count = [0, 0]


def split(top, left, size):
    bottom, right = top + size, left + size
    ones = total[bottom][right] - total[top][right] - total[bottom][left] + total[top][left]
    if ones in (0, size * size):
        count[ones > 0] += 1
        return
    half = size // 2
    for r in (top, top + half):
        for c in (left, left + half):
            split(r, c, half)


split(0, 0, n)
print(*count)
```

17차시의 누적 합을 가로세로로 넓혔습니다. 조각이 한 색인지를 뺄셈 세 번 안팎으로 알 수 있습니다.

### 풀이 4. 조각을 리스트에 넣고 하나씩 꺼내기

```python
n = int(input())
pieces = [[input() for _ in range(n)]]
count = {"0": 0, "1": 0}
while pieces:
    piece = pieces.pop()
    text = "".join(piece)
    if text.count(text[0]) == len(text):
        count[text[0]] += 1
        continue
    half = len(piece) // 2
    for rows in (piece[:half], piece[half:]):
        pieces.append([row[:half] for row in rows])
        pieces.append([row[half:] for row in rows])
print(count["0"], count["1"])
```

재귀 대신 스택을 쓰고, 그림을 실제로 잘라 넣습니다.

풀이 1과 4는 단계마다 모든 칸을 보므로 O(N² log N), 풀이 2와 3은 O(N²)입니다.

### 테스트케이스

```text
[입력]
4
1100
1100
0001
0011
[출력]
3 4

[입력]
1
0
[출력]
1 0

[입력]
2
11
11
[출력]
0 1
```

## 실습 상 풀이. 가장 기분 좋았던 기간

답이 되는 기간은 왼쪽 절반에만 있거나, 오른쪽 절반에만 있거나, **가운데를 걸칩니다**. 앞의 둘은 재귀에 맡기고, 걸치는 경우만 직접 구합니다.

```text
-2  3 -1  4 | -6  2  2 -3
    <-------|------->
왼쪽으로 가장 좋은 합 6, 오른쪽으로 가장 좋은 합 -2, 걸치면 4
왼쪽만 보면 6, 오른쪽만 보면 4이므로 답은 6
```

### 풀이 1. 분할 정복

```python
"""23차시 실습 상: 가장 기분 좋았던 기간

입력: 첫째 줄에 날의 수 N / 둘째 줄에 날마다의 기분 점수 N개 (음수 가능)
출력: 이어진 하루 이상의 기간에서 점수 합의 최댓값
"""
from itertools import accumulate

input()
moods = list(map(int, input().split()))


def best(start, end):
    """start부터 end 바로 앞까지에서 가장 큰 구간 합"""
    if end - start == 1:
        return moods[start]

    middle = (start + end) // 2
    # 가운데를 걸치는 구간은 왼쪽으로 가장 좋은 것과 오른쪽으로 가장 좋은 것을 잇는다.
    to_left = max(accumulate(reversed(moods[start:middle])))
    to_right = max(accumulate(moods[middle:end]))

    # 답은 왼쪽에만 있거나, 오른쪽에만 있거나, 가운데를 걸친다.
    return max(best(start, middle), best(middle, end), to_left + to_right)


print(best(0, len(moods)))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch23/hard.py)

### 풀이 2. 여기서 끝나는 가장 좋은 기간

```python
input()
moods = list(map(int, input().split()))
best = ending = moods[0]
for mood in moods[1:]:
    ending = max(ending + mood, mood)
    best = max(best, ending)
print(best)
```

오늘 끝나는 기간은 "어제까지의 가장 좋은 기간에 오늘을 잇기"와 "오늘부터 새로 시작하기" 둘뿐입니다. 24차시에서 배울 동적 계획법입니다.

### 풀이 3. 누적 합에서 가장 낮은 곳 빼기

```python
input()
total = lowest = 0
best = -101
for mood in map(int, input().split()):
    total += mood
    best = max(best, total - lowest)
    lowest = min(lowest, total)
print(best)
```

구간의 합은 누적 합의 차이입니다. 끝을 정하면, 앞에서 가장 낮은 누적 합을 빼는 것이 가장 좋습니다. 13차시의 "가장 크게 오른 기온"과 같은 생각입니다.

### 풀이 4. 네 가지 값으로 합치기

```python
input()
moods = list(map(int, input().split()))


def solve(start, end):
    """(전체 합, 앞에서 시작하는 최대, 뒤에서 끝나는 최대, 전체 최대)"""
    if end - start == 1:
        return (moods[start],) * 4
    middle = (start + end) // 2
    s1, front1, back1, best1 = solve(start, middle)
    s2, front2, back2, best2 = solve(middle, end)
    return (s1 + s2, max(front1, s1 + front2), max(back2, s2 + back1),
            max(best1, best2, back1 + front2))


print(solve(0, len(moods))[3])
```

걸치는 경우를 매번 다시 더하지 않도록, 필요한 값을 함께 돌려줍니다. 합치기가 O(1)이 되어 전체가 O(N)이 됩니다.

풀이 1은 O(N log N), 풀이 2, 3, 4는 O(N)입니다.

### 테스트케이스

```text
[입력]
8
-2 3 -1 4 -6 2 2 -3
[출력]
6

[입력]
3
-5 -2 -9
[출력]
-2

[입력]
1
7
[출력]
7

[입력]
4
1 2 3 4
[출력]
10
```

## 스스로 점검하기

- 더 나눌 수 없는 가장 작은 문제의 답을 정했나요?
- 두 절반에 걸친 경우를 빠뜨리지 않았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
