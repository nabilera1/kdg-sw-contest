먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 약 400억 번 | 200,000 × 200,000입니다. 절반만 보아도 200억 번이므로 쓸 수 없습니다. |
| 2 | (1)-(ㄴ), (2)-(ㄷ), (3)-(ㄱ) | 2¹⁸은 약 26만이고, 1조 번의 반복은 할 수 없습니다. |
| 3 | 너비 우선 탐색 | 상태를 점으로 보고 행동 한 번을 선으로 봅니다. |
| 4 | 표가 너무 커서 메모리가 모자란다 | K가 200억이면 칸이 200억 개 필요합니다. |
| 5 | 새 문제를 2~3분 읽고 쉬운지 본다 | 정해진 답은 없습니다. 쉬운 문제를 읽지도 않고 지나치는 것이 가장 아깝습니다. 어렵다면 돌아와서 작은 입력으로 틀린 곳을 찾으세요. |

## 실습 하 풀이. 출석 도장 점수

### 풀이 1. 더하고 겹친 것 빼기

```python
"""32차시 실습 하: 출석 도장 점수

입력: 날의 수 N
출력: 1일부터 N일까지, 3의 배수이거나 5의 배수인 날짜 수를 모두 더한 값
"""


def multiples(step, n):
    """n 이하인 step의 배수의 합: step x (1 + 2 + ... + count)"""
    count = n // step
    return step * count * (count + 1) // 2


n = int(input())
# 15의 배수는 3의 배수와 5의 배수에서 두 번 더했으므로 한 번 뺀다.
print(multiples(3, n) + multiples(5, n) - multiples(15, n))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch32/easy.py)

### 풀이 2. 15일씩 묶기

```python
n = int(input())
days = [d for d in range(1, 16) if d % 3 == 0 or d % 5 == 0]   # 15일 안에 점수를 받는 7일
blocks, rest = divmod(n, 15)
# b번째 묶음(0부터)에서는 날마다 15 x b점씩 더 받는다.
full = blocks * sum(days) + 15 * len(days) * (blocks * (blocks - 1) // 2)
last = sum(15 * blocks + d for d in days if d <= rest)
print(full + last)
```

3과 5의 배수는 15일마다 같은 모양으로 되풀이됩니다.

### 풀이 3. 처음과 마지막을 짝짓기

```python
def total(step, n):
    days = range(step, n + 1, step)
    if not days:
        return 0
    return (days[0] + days[-1]) * len(days) // 2


n = int(input())
print(total(3, n) + total(5, n) - total(15, n))
```

`range`는 수를 모두 만들지 않으므로 아무리 길어도 첫 수, 마지막 수, 개수를 바로 알 수 있습니다.

### 풀이 4. 나머지가 같은 날끼리 모으기

```python
n = int(input())
answer = 0
for first in range(1, 16):
    if first <= n and (first % 3 == 0 or first % 5 == 0):
        count = (n - first) // 15 + 1                  # first, first + 15, first + 30, ...
        answer += count * first + 15 * (count * (count - 1) // 2)
print(answer)
```

네 풀이 모두 N의 크기와 상관없이 정해진 횟수만 계산하므로 O(1)입니다. 1부터 N까지 반복하면 O(N)이고, 1초에 1천만 번이라고 어림하면 10¹⁵번에는 약 3년이 걸립니다.

### 테스트케이스

```text
[입력]
10
[출력]
33

[입력]
15
[출력]
60

[입력]
1
[출력]
0

[입력]
3
[출력]
3
```

## 실습 중 풀이. 나보다 높은 사람 수

사람마다 세면 N × Q = 400억 번입니다. 점수가 **101가지뿐**이라는 것이 힌트입니다.

### 풀이 1. 점수마다 답을 미리 구하기

```python
"""32차시 실습 중: 나보다 높은 사람 수

입력: 첫째 줄에 N과 Q / 둘째 줄에 점수 N개 (0 이상 100 이하) / 셋째 줄에 궁금한 점수 Q개
출력: 궁금한 점수마다 그보다 높은 점수를 받은 사람 수
"""

n, q = map(int, input().split())
count = [0] * 101
for score in map(int, input().split()):
    count[score] += 1

# higher[s]는 s점보다 높은 사람 수. 점수가 101가지뿐이므로 미리 모두 구한다.
higher = [0] * 101
for score in range(99, -1, -1):
    higher[score] = higher[score + 1] + count[score + 1]

print(*(higher[int(s)] for s in input().split()))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch32/medium.py)

### 풀이 2. 정렬하고 이분 탐색

```python
from bisect import bisect_right

n, q = map(int, input().split())
scores = sorted(map(int, input().split()))
print(*(n - bisect_right(scores, int(s)) for s in input().split()))
```

점수의 범위가 커도 쓸 수 있는 방법입니다.

### 풀이 3. 한 번 구한 답 기억하기

```python
from functools import cache

n, q = map(int, input().split())
scores = list(map(int, input().split()))


@cache
def higher(score):
    return sum(s > score for s in scores)


print(*map(higher, map(int, input().split())))
```

같은 점수를 여러 번 물어도 한 번만 셉니다. 많아야 101번 셉니다.

### 풀이 4. 누적 합 도구 쓰기

```python
from collections import Counter
from itertools import accumulate

n, q = map(int, input().split())
count = Counter(map(int, input().split()))
up_to = list(accumulate(count[s] for s in range(101)))   # s점 이하인 사람 수
print(*(n - up_to[int(s)] for s in input().split()))
```

풀이 1과 4는 O(N + Q), 풀이 2는 O((N + Q) log N), 풀이 3은 점수의 종류를 S라고 하면 O(N × S + Q)입니다.

### 테스트케이스

```text
[입력]
5 3
70 85 85 100 60
85 100 0
[출력]
1 0 5

[입력]
1 1
100
100
[출력]
0

[입력]
2 2
0 0
0 1
[출력]
0 0
```

## 실습 상 풀이. 남김없이 쓰기, 중간 크기

간식을 절반으로 나누면 한쪽에서 만들 수 있는 합은 65,536개 이하입니다. 왼쪽에서 고른 합과 오른쪽에서 고른 합을 **더해서 K가 되는 짝**을 세면, 문제가 (다)와 같아집니다.

### 풀이 1. 반으로 나누고 개수 세기

```python
"""32차시 실습 상: 남김없이 쓰기, N이 32 이하

입력: 첫째 줄에 간식의 수 N과 가진 돈 K / 둘째 줄에 간식 값 N개
출력: 간식을 몇 개든 골라 값의 합이 정확히 K가 되는 방법의 수
"""
from collections import Counter

n, k = map(int, input().split())
prices = list(map(int, input().split()))


def all_sums(items):
    """items에서 고를 수 있는 모든 합"""
    sums = [0]
    for price in items:
        sums += [total + price for total in sums]
    return sums


# 절반씩 나누면 합이 2의 16제곱 개씩, 65,536개뿐이다.
left = Counter(all_sums(prices[:n // 2]))
print(sum(left[k - total] for total in all_sums(prices[n // 2:])))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch32/hard.py)

### 풀이 2. 정렬하고 이분 탐색

```python
from bisect import bisect_left, bisect_right

n, k = map(int, input().split())
prices = list(map(int, input().split()))


def all_sums(items):
    sums = [0]
    for price in items:
        sums += [total + price for total in sums]
    return sums


left = sorted(all_sums(prices[::2]))
answer = 0
for total in all_sums(prices[1::2]):
    answer += bisect_right(left, k - total) - bisect_left(left, k - total)
print(answer)
```

`bisect_right - bisect_left`는 같은 값의 개수입니다.

### 풀이 3. 합마다 방법의 수를 모아 가기

```python
from collections import Counter

n, k = map(int, input().split())
prices = list(map(int, input().split()))


def ways(items):
    """만들 수 있는 합마다 방법의 수"""
    table = Counter({0: 1})
    for price in items:
        for total, count in list(table.items()):
            table[total + price] += count
    return table


left, right = ways(prices[:n // 2]), ways(prices[n // 2:])
print(sum(count * right[k - total] for total, count in left.items()))
```

같은 합을 하나로 묶습니다. 값이 작아 겹치는 합이 많으면 훨씬 빨라집니다.

`list(table.items())`로 복사해 두었으므로, 도는 동안 표를 고쳐도 이번 간식을 두 번 쓰지 않습니다.

### 풀이 4. 정렬하고 두 위치 움직이기

```python
from itertools import groupby

n, k = map(int, input().split())
prices = list(map(int, input().split()))


def grouped_sums(items):
    """(합, 방법의 수)를 작은 합부터 늘어놓은 목록"""
    sums = [0]
    for price in items:
        sums += [total + price for total in sums]
    return [(total, len(list(same))) for total, same in groupby(sorted(sums))]


left, right = grouped_sums(prices[:n // 2]), grouped_sums(prices[n // 2:])
i, j, answer = 0, len(right) - 1, 0
while i < len(left) and j >= 0:
    total = left[i][0] + right[j][0]
    if total == k:
        answer += left[i][1] * right[j][1]
    if total <= k:
        i += 1
    else:
        j -= 1
print(answer)
```

17차시의 투 포인터입니다.

절반의 합이 M = 2^(N/2)개라고 하면, 풀이 1과 3은 평균 O(M), 풀이 2와 4는 정렬 때문에 O(M log M)입니다. 이 방법을 **중간에서 만나기**라고 부릅니다.

### 테스트케이스

```text
[입력]
5 900
300 600 400 500 200
[출력]
3

[입력]
4 2
1 1 1 1
[출력]
6

[입력]
1 5
3
[출력]
0
```

## 스스로 점검하기

- 코드를 쓰기 전에 계산 횟수를 어림했나요?
- N 말고 다른 수의 범위도 확인했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
