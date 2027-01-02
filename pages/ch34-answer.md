먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 한눈에 보는 해설

| 문제 | 핵심 생각 | 다시 볼 차시 |
|---|---|---|
| 1. 단체 티셔츠 | 몫으로 묶기 | 2 |
| 2. 닉네임 검사 | 조건을 함수로 나누기 | 5, 6 |
| 3. 분실물 보관함 | 이름마다 큐 하나 | 9, 11 |
| 4. 며칠이면 모일까 | 누적 합과 이분 탐색 | 16, 17 |
| 5. 기온이 비슷한 기간 | 투 포인터와 덱 | 11, 17 |

## 문제 1 풀이. 단체 티셔츠

### 풀이 1. 공짜 티셔츠 세기

```python
"""34차시 모의 대회 1회, 문제 1: 단체 티셔츠

입력: 필요한 티셔츠 수 N과 한 장의 값 P
출력: 열 장을 살 때마다 한 장을 덤으로 받을 때, N장 이상을 얻는 데 드는 가장 적은 돈
"""

n, p = map(int, input().split())

# 열 장 값으로 열한 장을 얻으므로, 열한 장마다 한 장은 공짜이다.
free = n // 11
print((n - free) * p)
```

[소스코드 보기: p1.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch34/p1.py)

N이 10일 때 공짜는 0장입니다. 아홉 장만 사면 덤이 없으므로 열 장 값을 모두 내야 합니다. N을 10으로 나누어 틀리는 일이 많습니다.

### 풀이 2. 한 장씩 늘려 보기

```python
n, p = map(int, input().split())
buy = 0
while buy + buy // 10 < n:
    buy += 1
print(buy * p)
```

규칙을 그대로 옮긴 코드입니다. N이 10,000 이하이므로 충분합니다.

### 풀이 3. 몫과 나머지로 나누기

```python
n, p = map(int, input().split())
sets, rest = divmod(n, 11)
print((sets * 10 + rest) * p)
```

열한 장짜리 묶음은 열 장 값, 나머지는 제값입니다.

### 풀이 4. 이분 탐색

```python
from bisect import bisect_left

n, p = map(int, input().split())
print(bisect_left(range(n + 1), n, key=lambda buy: buy + buy // 10) * p)
```

사는 수가 늘면 얻는 수도 줄지 않으므로 이분 탐색을 쓸 수 있습니다.

풀이 1과 3은 O(1), 풀이 2는 O(N), 풀이 4는 O(log N)입니다.

### 테스트케이스

```text
[입력]
25 8000
[출력]
184000

[입력]
10 5000
[출력]
50000

[입력]
1 50000
[출력]
50000

[입력]
11 1000
[출력]
10000
```

## 문제 2 풀이. 닉네임 검사

### 풀이 1. 규칙마다 확인하기

```python
"""34차시 모의 대회 1회, 문제 2: 닉네임 검사

입력: 첫째 줄에 닉네임의 수 N / 다음 N개의 줄에 닉네임
출력: 네 가지 규칙을 모두 지킨 닉네임의 수
"""
from string import ascii_lowercase, digits


def usable(name):
    """규칙에 어긋나는 것이 있으면 바로 False를 돌려준다."""
    if not 3 <= len(name) <= 12:
        return False
    if any(ch not in ascii_lowercase + digits for ch in name):
        return False
    if name[0] in digits:
        return False
    # 이웃한 세 글자가 모두 같은 곳이 없어야 한다.
    return all(not a == b == c for a, b, c in zip(name, name[1:], name[2:]))


print(sum(usable(input().strip()) for _ in range(int(input()))))
```

[소스코드 보기: p2.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch34/p2.py)

### 풀이 2. 정규 표현식

```python
import re

rule = re.compile(r"(?!.*(.)\1\1)[a-z][a-z0-9]{2,11}")
print(sum(bool(rule.fullmatch(input().strip())) for _ in range(int(input()))))
```

`(?!.*(.)\1\1)`는 "같은 글자가 세 번 이어지는 곳이 없어야 한다"는 뜻입니다. 정규 표현식은 글자의 모양을 짧게 적는 도구이며, 이 책에서는 따로 다루지 않았습니다.

### 풀이 3. 같은 글자끼리 묶기

```python
from itertools import groupby

allowed = set("abcdefghijklmnopqrstuvwxyz0123456789")
count = 0
for _ in range(int(input())):
    name = input().strip()
    longest = max(len(list(same)) for _, same in groupby(name))
    if 3 <= len(name) <= 12 and set(name) <= allowed and not name[0].isdigit() and longest < 3:
        count += 1
print(count)
```

### 풀이 4. 한 글자씩 읽기

```python
def usable(name):
    run = 0
    previous = ""
    for i, ch in enumerate(name):
        letter, digit = "a" <= ch <= "z", "0" <= ch <= "9"
        if not (letter or digit) or (i == 0 and digit):
            return False
        run = run + 1 if ch == previous else 1
        if run == 3:
            return False
        previous = ch
    return 3 <= len(name) <= 12


count = 0
for _ in range(int(input())):
    count += usable(input().strip())
print(count)
```

`True`는 1로 더해집니다.

닉네임 길이의 합을 L이라고 하면 네 풀이 모두 O(L)로 볼 수 있습니다.

### 테스트케이스

```text
[입력]
5
sea12
1star
happyyy
book
Up2you
[출력]
2

[입력]
4
ab
abc
abcdefghijkl
abcdefghijklm
[출력]
2

[입력]
1
aaa
[출력]
0

[입력]
3
aa1aa
a_b_c
aabbaabb
[출력]
2
```

## 문제 3 풀이. 분실물 보관함

### 풀이 1. 이름마다 큐 하나

```python
"""34차시 모의 대회 1회, 문제 3: 분실물 보관함

입력: 첫째 줄에 기록의 수 N / 다음 N개의 줄에 IN 물건 또는 OUT 물건 (i번째 기록은 i분에 일어남)
출력: OUT마다 찾아간 물건이 보관된 시간(분), 그 물건이 없으면 NONE
"""
from collections import defaultdict, deque

box = defaultdict(deque)  # 물건 이름마다 맡긴 시각을 먼저 맡긴 순서로

for minute in range(int(input())):
    action, item = input().split()
    if action == "IN":
        box[item].append(minute)
    elif box[item]:
        print(minute - box[item].popleft())  # 같은 물건 중 가장 먼저 맡긴 것
    else:
        print("NONE")
```

[소스코드 보기: p3.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch34/p3.py)

### 풀이 2. 목록에서 앞에서부터 찾기

```python
box = []   # (이름, 맡긴 시각)을 맡긴 순서로
for minute in range(int(input())):
    action, item = input().split()
    if action == "IN":
        box.append((item, minute))
        continue
    for i, (name, start) in enumerate(box):
        if name == item:
            print(minute - start)
            del box[i]
            break
    else:
        print("NONE")
```

N이 1,000 이하이므로 이 방법도 통과합니다.

### 풀이 3. 몇 번째를 내줄지 기억하기

```python
stored, taken = {}, {}   # 이름마다 맡긴 시각 목록, 내준 개수
for minute in range(int(input())):
    action, item = input().split()
    times = stored.setdefault(item, [])
    used = taken.get(item, 0)
    if action == "IN":
        times.append(minute)
    elif used < len(times):
        print(minute - times[used])
        taken[item] = used + 1
    else:
        print("NONE")
```

리스트에서 꺼내지 않고 위치만 옮깁니다.

### 풀이 4. 이름별로 모아서 풀기

```python
from collections import defaultdict

logs = defaultdict(list)
for minute in range(int(input())):
    action, item = input().split()
    logs[item].append((minute, action))

answers = {}
for log in logs.values():
    waiting = iter([minute for minute, action in log if action == "IN"])
    inside = 0
    for minute, action in log:
        if action == "IN":
            inside += 1
        elif inside:
            inside -= 1
            answers[minute] = minute - next(waiting)
        else:
            answers[minute] = "NONE"
for minute in sorted(answers):
    print(answers[minute])
```

물건마다 따로 푼 다음 시간 순서로 다시 모읍니다.

풀이 1과 3은 평균 O(N), 풀이 2는 O(N²), 풀이 4는 정렬이 있어 O(N log N)입니다.

### 테스트케이스

```text
[입력]
7
IN umbrella
IN cap
IN umbrella
OUT umbrella
OUT cap
OUT cap
OUT umbrella
[출력]
3
3
NONE
4

[입력]
3
IN pen
IN book
OUT book
[출력]
1

[입력]
1
OUT cap
[출력]
NONE

[입력]
4
IN cap
OUT cap
IN cap
OUT cap
[출력]
1
1
```

## 문제 4 풀이. 며칠이면 모일까

질문마다 하루씩 더하면 N × Q = 100억 번입니다. 누적 합은 줄어들지 않으므로 이분 탐색을 쓸 수 있습니다.

### 풀이 1. 누적 합과 bisect

```python
"""34차시 모의 대회 1회, 문제 4: 며칠이면 모일까

입력: 첫째 줄에 N과 Q / 둘째 줄에 날마다 모은 쿠폰 수 N개 / 다음 Q개의 줄에 시작하는 날 S와 목표 G
출력: S일부터 모을 때 G장 이상이 되는 데 걸리는 가장 적은 날의 수 (N일까지 안 되면 -1)
"""
from bisect import bisect_left
from itertools import accumulate

n, q = map(int, input().split())
total = [0, *accumulate(map(int, input().split()))]  # total[d]는 d일까지 모은 수

for _ in range(q):
    start, goal = map(int, input().split())
    # total[d] - total[start - 1]이 goal 이상인 첫 날 d를 찾는다.
    day = bisect_left(total, total[start - 1] + goal)
    print(day - start + 1 if day <= n else -1)
```

[소스코드 보기: p4.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch34/p4.py)

### 풀이 2. 이분 탐색을 직접 쓰기

```python
n, q = map(int, input().split())
total = [0]
for coupons in map(int, input().split()):
    total.append(total[-1] + coupons)

for _ in range(q):
    start, goal = map(int, input().split())
    need = total[start - 1] + goal
    if total[n] < need:
        print(-1)
        continue
    low, high = start, n          # 답인 날은 low와 high 사이에 있다.
    while low < high:
        middle = (low + high) // 2
        if total[middle] >= need:
            high = middle
        else:
            low = middle + 1
    print(low - start + 1)
```

### 풀이 3. 질문을 모아서 한 번에 훑기

```python
n, q = map(int, input().split())
total = [0]
for coupons in map(int, input().split()):
    total.append(total[-1] + coupons)

asks = []
for i in range(q):
    start, goal = map(int, input().split())
    asks.append((total[start - 1] + goal, start, i))

answers = [-1] * q
day = 0
for need, start, i in sorted(asks):
    while day <= n and total[day] < need:
        day += 1
    if day <= n:
        answers[i] = day - start + 1
print(*answers, sep="\n")
```

필요한 누적 합이 작은 질문부터 답하면 `day`가 뒤로 돌아가지 않습니다.

### 풀이 4. 두 배씩 건너뛰기

```python
n, q = map(int, input().split())
total = [0]
for coupons in map(int, input().split()):
    total.append(total[-1] + coupons)

top = 1 << n.bit_length()
for _ in range(q):
    start, goal = map(int, input().split())
    need = total[start - 1] + goal
    day, step = 0, top
    while step:                   # 모자란 날들 중 가장 늦은 날까지 건너뛴다.
        if day + step <= n and total[day + step] < need:
            day += step
        step //= 2
    print(day + 1 - start + 1 if day < n else -1)
```

풀이 1, 2, 4는 O(N + Q log N), 풀이 3은 O(N + Q log Q)입니다.

### 테스트케이스

```text
[입력]
6 3
2 0 3 1 4 2
1 5
2 3
5 7
[출력]
3
2
-1

[입력]
3 2
5 5 5
1 15
2 11
[출력]
3
-1

[입력]
1 2
1
1 1
1 2
[출력]
1
-1

[입력]
4 2
0 0 0 1
1 1
4 1
[출력]
4
1
```

## 문제 5 풀이. 기온이 비슷한 기간

기간의 오른쪽 끝을 하루 늘리면 차이는 그대로이거나 커집니다. 그러므로 차이가 D를 넘을 때만 왼쪽 끝을 당기면 됩니다. 남은 일은 **구간의 최댓값과 최솟값을 빠르게 아는 것**입니다.

### 풀이 1. 덱 두 개

```python
"""34차시 모의 대회 1회, 문제 5: 기온이 비슷한 기간

입력: 첫째 줄에 날의 수 N과 차이 D / 둘째 줄에 날마다의 기온 N개
출력: 최고 기온과 최저 기온의 차이가 D 이하인 가장 긴 연속 기간의 길이
"""
from collections import deque

n, d = map(int, input().split())
temps = list(map(int, input().split()))

highs = deque()  # 구간 안에서 최댓값이 될 수 있는 날, 기온이 큰 것부터
lows = deque()   # 구간 안에서 최솟값이 될 수 있는 날, 기온이 작은 것부터
left = best = 0

for right, temp in enumerate(temps):
    while highs and temps[highs[-1]] <= temp:
        highs.pop()
    while lows and temps[lows[-1]] >= temp:
        lows.pop()
    highs.append(right)
    lows.append(right)

    # 차이가 D를 넘으면 왼쪽 끝을 한 칸씩 당긴다.
    while temps[highs[0]] - temps[lows[0]] > d:
        left += 1
        if highs[0] < left:
            highs.popleft()
        if lows[0] < left:
            lows.popleft()
    best = max(best, right - left + 1)

print(best)
```

[소스코드 보기: p5.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch34/p5.py)

새로 온 날이 더 덥다면, 그보다 앞에 있는 덜 더운 날은 앞으로 최댓값이 될 수 없습니다. 먼저 빠질 날이고 더 낮기 때문입니다. 그래서 지워도 됩니다.

### 풀이 2. 힙 두 개

```python
import heapq

n, d = map(int, input().split())
highs, lows = [], []
left = best = 0
for right, temp in enumerate(map(int, input().split())):
    heapq.heappush(highs, (-temp, right))
    heapq.heappush(lows, (temp, right))
    while -highs[0][0] - lows[0][0] > d:
        left = min(highs[0][1], lows[0][1]) + 1   # 둘 중 먼저 온 날까지 버린다.
        while highs[0][1] < left:
            heapq.heappop(highs)
        while lows[0][1] < left:
            heapq.heappop(lows)
    best = max(best, right - left + 1)
print(best)
```

힙에는 지난 날이 남아 있을 수 있으므로, 맨 위에 올라왔을 때 버립니다.

### 풀이 3. 늘 정렬된 목록 두기

```python
from bisect import bisect_left, insort

n, d = map(int, input().split())
temps = list(map(int, input().split()))
window = []
left = best = 0
for right, temp in enumerate(temps):
    insort(window, temp)
    while window[-1] - window[0] > d:
        del window[bisect_left(window, temps[left])]
        left += 1
    best = max(best, right - left + 1)
print(best)
```

짧고 이해하기 쉽습니다. 넣고 뺄 때 뒤의 값을 모두 옮기므로 구간이 길면 느려집니다.

### 풀이 4. 기온마다 개수 세기

```python
n, d = map(int, input().split())
temps = [t + 1000 for t in map(int, input().split())]   # 0 이상 2000 이하
count = [0] * 2001
left = best = 0
low = high = temps[0]
for right, temp in enumerate(temps):
    count[temp] += 1
    low, high = min(low, temp), max(high, temp)
    while high - low > d:
        count[temps[left]] -= 1
        left += 1
        while not count[low]:
            low += 1
        while not count[high]:
            high -= 1
    best = max(best, right - left + 1)
print(best)
```

기온의 종류가 2,001가지뿐이라는 제한을 이용했습니다.

풀이 1은 O(N), 풀이 2는 O(N log N)입니다. 풀이 3은 가장 긴 구간의 길이를 W라고 하면 O(N × W)이지만 목록을 옮기는 일이 매우 빨라 실제로는 통과합니다. 풀이 4는 기온의 종류를 S라고 하면 O(N × S)이지만, `low`와 `high`가 조금씩만 움직이면 훨씬 빠릅니다.

### 테스트케이스

```text
[입력]
8 3
12 14 13 17 16 15 18 11
[출력]
4

[입력]
5 0
7 7 8 8 8
[출력]
3

[입력]
1 0
-5
[출력]
1

[입력]
4 1000
-500 500 0 1
[출력]
4
```

## 스스로 점검하기

- 틀린 문제마다 까닭을 한 단어로 적었나요? (몰라서, 실수로, 시간이 모자라서)
- 큰 입력에서만 틀린 문제가 있다면, 계산 횟수를 어림해 보았나요?
- 다시 볼 차시를 두 개 골라 적어 보세요.
