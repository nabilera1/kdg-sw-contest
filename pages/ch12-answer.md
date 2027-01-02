먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 가장 작은 값 | 꺼내지 않고 볼 수 있습니다. |
| 2 | 4 | 1을 넣으면 1이 가장 작으므로 1이 나가고, 남은 4, 7, 9 중 가장 작은 것은 4입니다. |
| 3 | 2번 | 부모와 자식 사이의 순서만 지켜집니다. |
| 4 | `heappush(h, (-s, name))` | 부호를 바꾸면 가장 높은 점수가 가장 작은 값이 됩니다. |
| 5 | 2번 | 자료가 더 들어오지 않으므로 한 번만 정렬하면 됩니다. |

## 실습 하 풀이. 가장 빠른 기록

### 풀이 1. 힙에서 K번 꺼내기

```python
"""12차시 실습 하: 가장 빠른 기록

입력: 첫째 줄에 기록의 수 N과 뽑을 수 K / 둘째 줄에 기록 N개
출력: 가장 작은 기록 K개를 작은 것부터 출력
"""
import heapq

n, k = map(int, input().split())
records = list(map(int, input().split()))

# heapify는 리스트를 그 자리에서 힙으로 바꾼다. O(N)이면 끝난다.
heapq.heapify(records)

# 가장 작은 것을 K번 꺼내면 작은 순서대로 나온다.
fastest = [heapq.heappop(records) for _ in range(k)]

print(*fastest)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch12/easy.py)

### 풀이 2. 정렬하고 앞에서 K개

```python
n, k = map(int, input().split())
print(*sorted(map(int, input().split()))[:k])
```

자료가 더 들어오지 않는 이 문제에서는 가장 간단한 방법입니다.

### 풀이 3. heapq.nsmallest

```python
from heapq import nsmallest

n, k = map(int, input().split())
print(*nsmallest(k, map(int, input().split())))
```

가장 작은 K개를 작은 순서대로 돌려주는 함수입니다. K가 N보다 많이 작을 때 알맞습니다.

### 풀이 4. 크기가 K인 힙만 유지하기

```python
import heapq

n, k = map(int, input().split())
kept = []
for record in map(int, input().split()):
    heapq.heappush(kept, -record)
    if len(kept) > k:
        heapq.heappop(kept)
print(*sorted(-x for x in kept))
```

부호를 바꾸어 넣었으므로 K개를 넘을 때마다 가장 느린 기록이 나갑니다. 자료가 아주 많아 모두 저장할 수 없을 때도 K개만 기억하면 됩니다.

풀이 1은 O(N + K log N), 풀이 2는 O(N log N), 풀이 4는 O(N log K)입니다. 풀이 3도 안에서 풀이 4와 비슷한 일을 합니다.

### 테스트케이스

```text
[입력]
6 3
52 47 60 45 47 58
[출력]
45 47 47

[입력]
1 1
9
[출력]
9

[입력]
4 4
4 3 2 1
[출력]
1 2 3 4
```

## 실습 중 풀이. 리본 잇기

예시의 `4 2 7 3`은 다음과 같이 잇습니다.

```text
2 + 3 = 5     힘 5     남은 리본  4 5 7
4 + 5 = 9     힘 9     남은 리본  7 9
7 + 9 = 16    힘 16    남은 리본  16
모두 더하면   30
```

먼저 이은 리본의 길이는 뒤에서 이을 때마다 다시 더해집니다. 그러므로 **짧은 것을 먼저** 이어야 합니다. 이은 리본이 다시 후보가 되어 자료가 계속 바뀌므로 힙이 잘 맞습니다.

### 풀이 1. 가장 짧은 두 개를 꺼내 잇기

```python
"""12차시 실습 중: 리본 잇기

입력: 첫째 줄에 리본의 수 N / 둘째 줄에 리본의 길이 N개
출력: 모두 이어 하나로 만드는 데 드는 가장 적은 힘
"""
import heapq

input()
ribbons = list(map(int, input().split()))
heapq.heapify(ribbons)

effort = 0

# 하나로 이어질 때까지, 가장 짧은 두 개를 골라 잇는다.
# 먼저 이은 리본은 뒤에서 여러 번 다시 더해지므로 짧은 것부터 이어야 한다.
while len(ribbons) > 1:
    joined = heapq.heappop(ribbons) + heapq.heappop(ribbons)
    effort += joined
    heapq.heappush(ribbons, joined)  # 이은 리본도 다시 후보가 된다.

print(effort)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch12/medium.py)

### 풀이 2. 매번 다시 정렬하기

```python
input()
ribbons = list(map(int, input().split()))
effort = 0
while len(ribbons) > 1:
    ribbons.sort(reverse=True)
    joined = ribbons.pop() + ribbons.pop()
    effort += joined
    ribbons.append(joined)
print(effort)
```

큰 것부터 정렬하면 맨 뒤가 가장 짧아 `pop`으로 빠르게 꺼낼 수 있습니다. 힙을 몰라도 쓸 수 있지만, 이을 때마다 정렬합니다.

### 풀이 3. 정렬된 자리에 끼워 넣기

```python
from bisect import insort

input()
ribbons = sorted(map(int, input().split()))
effort = 0
while len(ribbons) > 1:
    joined = ribbons[0] + ribbons[1]
    del ribbons[:2]
    effort += joined
    insort(ribbons, joined)
print(effort)
```

`insort`는 정렬된 리스트에서 알맞은 자리를 찾아 끼워 넣습니다. 자리는 빨리 찾지만 뒤의 원소를 밀어야 하므로 한 번에 O(N)입니다.

### 풀이 4. 큐 두 개

```python
from collections import deque

input()
original = deque(sorted(map(int, input().split())))
made = deque()


def take():
    if not made or (original and original[0] <= made[0]):
        return original.popleft()
    return made.popleft()


effort = 0
while len(original) + len(made) > 1:
    joined = take() + take()
    effort += joined
    made.append(joined)
print(effort)
```

이어서 만든 리본은 만들 때마다 길이가 같거나 길어집니다. 그래서 처음 리본과 만든 리본을 따로 두면 두 큐가 모두 저절로 정렬되어 있고, 맨 앞끼리만 비교하면 됩니다.

풀이 1은 O(N log N), 풀이 4는 처음의 정렬을 빼면 O(N)입니다. 풀이 3은 O(N²)입니다. 풀이 2도 이을 때마다 리스트 전체를 확인하므로 적어도 O(N²)입니다.

### 테스트케이스

```text
[입력]
4
4 2 7 3
[출력]
30

[입력]
1
5
[출력]
0

[입력]
2
5 6
[출력]
11

[입력]
3
1 1 1
[출력]
5

[입력]
4
1 1 1 1
[출력]
8
```

## 실습 상 풀이. 실시간 가운데 점수

점수를 **작은 쪽 절반**과 **큰 쪽 절반**으로 나눕니다. 작은 쪽에서는 가장 큰 것을, 큰 쪽에서는 가장 작은 것을 바로 볼 수 있으면 됩니다.

```text
작은 쪽 절반 (큰 것이 맨 위)     큰 쪽 절반 (작은 것이 맨 위)
      1  2  5                         8  9
            ^
          가운데 점수
```

### 풀이 1. 힙 두 개

```python
"""12차시 실습 상: 실시간 가운데 점수

입력: 첫째 줄에 점수의 수 N / 둘째 줄에 점수 N개
출력: 점수를 하나 받을 때마다 지금까지의 가운데 점수 (짝수 개이면 둘 중 작은 것)
"""
import heapq

input()
low = []   # 작은 쪽 절반. 가장 큰 것을 꺼내야 하므로 부호를 바꾸어 넣는다.
high = []  # 큰 쪽 절반. 가장 작은 것이 맨 앞에 있다.
middles = []

for score in map(int, input().split()):
    # 새 점수를 low에 넣었다가, low에서 가장 큰 것을 high로 보낸다.
    # 이렇게 하면 low의 모든 점수가 high의 점수보다 크지 않게 된다.
    heapq.heappush(low, -score)
    heapq.heappush(high, -heapq.heappop(low))

    # low의 개수가 high와 같거나 하나 더 많도록 맞춘다.
    if len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high))

    # 그러면 low에서 가장 큰 것이 언제나 가운데 점수이다.
    middles.append(-low[0])

print(*middles)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch12/hard.py)

### 풀이 2. 정렬된 자리에 끼워 넣기

```python
from bisect import insort

input()
scores = []
middles = []
for score in map(int, input().split()):
    insort(scores, score)
    middles.append(scores[(len(scores) - 1) // 2])
print(*middles)
```

항상 정렬해 두면 가운데는 번호로 바로 꺼낼 수 있습니다. 코드가 짧아서 N이 수만 정도일 때까지는 이 방법도 좋습니다.

### 풀이 3. 그때마다 정렬하기

```python
n = int(input())
scores = list(map(int, input().split()))
print(*(sorted(scores[:i])[(i - 1) // 2] for i in range(1, n + 1)))
```

문제의 말을 그대로 옮긴 가장 짧은 풀이입니다. 앞에서 정렬한 결과를 버리고 매번 처음부터 다시 합니다.

### 풀이 4. 점수마다 개수 세기

```python
input()
count = [0] * 1001
middles = []
for total, score in enumerate(map(int, input().split()), start=1):
    count[score] += 1
    target = (total + 1) // 2
    value = -1
    while target > 0:
        value += 1
        target -= count[value]
    middles.append(value)
print(*middles)
```

점수의 범위가 0부터 1,000까지로 좁다는 것을 이용합니다. 낮은 점수부터 개수를 세어 가운데 번째가 되는 점수를 찾습니다.

점수의 가짓수를 R이라고 하면 풀이 1은 O(N log N), 풀이 2는 O(N²), 풀이 3은 O(N² log N), 풀이 4는 O(N × R)입니다. 풀이 2는 원소를 미는 일이 아주 빨라서 실제로는 생각보다 느리지 않습니다.

### 테스트케이스

```text
[입력]
5
5 2 8 9 1
[출력]
5 2 5 5 5

[입력]
1
70
[출력]
70

[입력]
4
1 2 3 4
[출력]
1 1 2 2

[입력]
3
7 7 7
[출력]
7 7 7
```

## 스스로 점검하기

- 같은 우선순위일 때의 순서를 정했나요?
- 부호를 바꾸어 넣었다면, 꺼낸 뒤에 다시 바꾸었나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
