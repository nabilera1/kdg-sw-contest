먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | O(N²) | 가장 빨리 커지는 N²만 남기고 앞의 2는 지웁니다. |
| 2 | 10 | 0 + 1 + 2 + 3 + 4 = 10입니다. |
| 3 | 4번 | 리스트에서 `in`은 O(N)이고, 그것을 N번 합니다. `b`를 집합으로 바꾸면 평균 O(N)입니다. |
| 4 | 약 9초 | N이 3배이면 N²은 9배입니다. |
| 5 | 2번 | 짝이 약 200억 개입니다. |

## 실습 하 풀이. 모두 한 번씩 인사하기

짝을 하나씩 세면 N = 1,000,000일 때 약 5천억 번입니다. 세지 않고 **구해야** 합니다.

### 풀이 1. 식으로 한 번에

```python
"""13차시 실습 하: 모두 한 번씩 인사하기

입력: 사람의 수 N
출력: 모든 두 사람이 한 번씩 인사할 때의 인사 횟수
"""

n = int(input())

# 한 사람은 자신을 뺀 N - 1명과 인사한다. 모두 더하면 N * (N - 1)번이다.
# 그런데 가와 나의 인사를 가에서 한 번, 나에서 한 번 세었으므로 2로 나눈다.
print(n * (n - 1) // 2)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch13/easy.py)

### 풀이 2. 늦게 온 사람이 인사하기

```python
n = int(input())
total = 0
for already_here in range(n):
    total += already_here
print(total)
```

한 명씩 도착하며 이미 와 있는 사람 모두와 인사한다고 생각합니다. 0 + 1 + ... + (N - 1)입니다.

### 풀이 3. 범위의 합

```python
print(sum(range(int(input()))))
```

풀이 2와 같은 계산을 내장 함수에 맡겼습니다.

### 풀이 4. 두 명을 고르는 경우의 수

```python
from math import comb

print(comb(int(input()), 2))
```

인사 한 번은 N명 중 두 명을 고르는 일과 같습니다.

풀이 1과 4는 O(1), 풀이 2와 3은 O(N)입니다. N이 100만이면 O(N)도 충분히 빠릅니다.

### 테스트케이스

```text
[입력]
4
[출력]
6

[입력]
1
[출력]
0

[입력]
2
[출력]
1

[입력]
1000000
[출력]
499999500000
```

## 실습 중 풀이. 가장 크게 오른 기온

"뒤의 날"을 하나 정하면, 짝이 될 "앞의 날"은 그때까지 **가장 낮았던 날**입니다. 앞의 날을 모두 다시 볼 필요가 없습니다.

```text
기온          15   9  11   6   8  12  10
가장 낮은 값  15   9   9   6   6   6   6
오른 정도      0   0   2   0   2   6   4    가장 큰 값은 6
```

### 풀이 1. 가장 낮은 기온을 기억하기

```python
"""13차시 실습 중: 가장 크게 오른 기온

입력: 첫째 줄에 날의 수 N / 둘째 줄에 날마다의 기온 N개
출력: 앞선 날보다 뒤의 날이 가장 크게 오른 정도 (오른 적이 없으면 0)
"""

input()
temps = list(map(int, input().split()))

lowest = temps[0]  # 지금까지 가장 낮았던 기온
best = 0

for temp in temps:
    # 오늘을 '뒤의 날'로 정하면, 짝이 될 앞선 날은 가장 낮았던 날이다.
    best = max(best, temp - lowest)
    lowest = min(lowest, temp)

print(best)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch13/medium.py)

### 풀이 2. 모든 짝 비교하기

```python
n = int(input())
temps = list(map(int, input().split()))
best = 0
for i in range(n):
    for j in range(i + 1, n):
        best = max(best, temps[j] - temps[i])
print(best)
```

문제의 말을 그대로 옮겼습니다. N이 1,000이면 약 50만 번이므로 이 문제에서는 통과할 수 있습니다.

### 풀이 3. 누적된 최솟값 만들기

```python
from itertools import accumulate

input()
temps = list(map(int, input().split()))
lowest = accumulate(temps, min)
print(max(t - low for t, low in zip(temps, lowest)))
```

`accumulate(temps, min)`은 위 그림의 둘째 줄을 만들어 줍니다.

### 풀이 4. 뒤에서부터 가장 높은 기온 기억하기

```python
input()
temps = list(map(int, input().split()))
highest = temps[-1]
best = 0
for temp in reversed(temps):
    highest = max(highest, temp)
    best = max(best, highest - temp)
print(best)
```

이번에는 "앞의 날"을 정하고, 그 뒤에서 가장 높은 날을 짝지었습니다.

풀이 1, 3, 4는 O(N), 풀이 2는 O(N²)입니다. N이 100,000이라면 풀이 2는 쓸 수 없습니다.

### 테스트케이스

```text
[입력]
7
15 9 11 6 8 12 10
[출력]
6

[입력]
3
9 5 2
[출력]
0

[입력]
1
-3
[출력]
0

[입력]
4
-5 -8 0 3
[출력]
11
```

## 실습 상 풀이. 이어지는 번호표

### 풀이 1. 시작하는 번호에서만 세기

```python
"""13차시 실습 상: 이어지는 번호표

입력: 첫째 줄에 번호표의 수 N / 둘째 줄에 번호 N개 (섞여 있고 겹칠 수 있음)
출력: 1씩 커지며 이어지는 번호의 가장 긴 길이
"""

input()
tickets = set(map(int, input().split()))
longest = 0

for start in tickets:
    # 앞 번호가 있으면 이어지는 번호의 시작이 아니므로 건너뛴다.
    # 이 한 줄 덕분에 번호마다 많아야 두 번 정도만 살펴본다.
    if start - 1 in tickets:
        continue

    end = start
    while end + 1 in tickets:
        end += 1
    longest = max(longest, end - start + 1)

print(longest)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch13/hard.py)

`while`이 `for` 안에 있지만 O(N²)이 아닙니다. 시작하는 번호에서만 세므로, 각 번호는 `while`에서 많아야 한 번 지나갑니다. **반복문의 겹친 수가 아니라 실제로 실행되는 횟수**를 세어야 합니다.

### 풀이 2. 정렬하고 이웃 비교하기

```python
input()
tickets = sorted(set(map(int, input().split())))
longest = length = 1
for before, now in zip(tickets, tickets[1:]):
    length = length + 1 if now == before + 1 else 1
    longest = max(longest, length)
print(longest)
```

### 풀이 3. 번호에서 순서를 빼기

```python
from collections import Counter

input()
tickets = sorted(set(map(int, input().split())))
groups = Counter(ticket - i for i, ticket in enumerate(tickets))
print(max(groups.values()))
```

정렬한 번호에서 순서를 빼면, 이어지는 번호끼리는 같은 값이 됩니다.

```text
번호        1  2  3  4  10  11  200
순서        0  1  2  3   4   5    6
번호 - 순서  1  1  1  1   6   6  194
```

### 풀이 4. 양쪽 묶음 잇기

```python
input()
length = {}
longest = 0
for ticket in map(int, input().split()):
    if ticket in length:
        continue
    left = length.get(ticket - 1, 0)
    right = length.get(ticket + 1, 0)
    total = left + right + 1
    length[ticket] = total
    length[ticket - left] = total
    length[ticket + right] = total
    longest = max(longest, total)
print(longest)
```

새 번호가 왼쪽 묶음과 오른쪽 묶음을 이어 줍니다. 묶음의 길이는 양쪽 끝 번호에만 정확하게 적어 두면 됩니다. 번호표가 하나씩 들어올 때마다 답을 알아야 한다면 이 방법이 알맞습니다.

풀이 1과 4는 평균 O(N), 풀이 2와 3은 정렬 때문에 O(N log N)입니다. N이 100,000이면 모두 충분히 빠릅니다.

### 테스트케이스

```text
[입력]
8
10 4 200 1 3 2 11 4
[출력]
4

[입력]
1
5
[출력]
1

[입력]
3
7 7 7
[출력]
1

[입력]
5
5 4 3 2 1
[출력]
5
```

## 스스로 점검하기

- N의 가장 큰 값을 보고 방법을 골랐나요?
- `in`, `count`, `sum`이 반복문 안에 들어 있지 않은지 살펴보았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
