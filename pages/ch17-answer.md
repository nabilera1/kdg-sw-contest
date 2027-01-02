먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `[0, 2, 7, 8, 12]` | 앞의 합에 다음 수를 차례로 더합니다. |
| 2 | 7 | total[3] - total[1] = 11 - 4 = 7입니다. |
| 3 | 3번 | 고친 날 뒤의 누적 합이 모두 바뀝니다. 그래서 누적 합은 자료가 바뀌지 않을 때 알맞습니다. |
| 4 | 덧셈 한 번, 뺄셈 한 번 | 들어온 것을 더하고 나간 것을 뺍니다. |
| 5 | 3번 | 음수를 더하면 구간을 늘려도 합이 작아집니다. |

## 실습 하 풀이. 가장 많이 읽은 K일

### 풀이 1. 창문 옮기기

```python
"""17차시 실습 하: 가장 많이 읽은 K일

입력: 첫째 줄에 날의 수 N과 기간 K / 둘째 줄에 읽은 쪽수 N개
출력: 이어진 K일 동안 읽은 쪽수의 합 중 가장 큰 값
"""

n, k = map(int, input().split())
pages = list(map(int, input().split()))

window = sum(pages[:k])  # 첫 K일의 합
best = window

for day in range(k, n):
    # 기간을 하루 옮기면, 새 날이 들어오고 가장 오래된 날이 나간다.
    window += pages[day] - pages[day - k]
    best = max(best, window)

print(best)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch17/easy.py)

### 풀이 2. 누적 합의 차이

```python
from itertools import accumulate

n, k = map(int, input().split())
total = [0, *accumulate(map(int, input().split()))]
print(max(total[i] - total[i - k] for i in range(k, n + 1)))
```

### 풀이 3. 떨어진 두 누적 합을 짝짓기

```python
from itertools import accumulate

_, k = map(int, input().split())
total = [0, *accumulate(map(int, input().split()))]
print(max(end - start for start, end in zip(total, total[k:])))
```

`zip(total, total[k:])`은 K칸 떨어진 두 값을 짝지어 줍니다. 번호를 쓰지 않아 실수가 적습니다.

### 풀이 4. 최근 K일을 큐에 담기

```python
from collections import deque

_, k = map(int, input().split())
recent = deque()
window = best = 0
for pages in map(int, input().split()):
    recent.append(pages)
    window += pages
    if len(recent) > k:
        window -= recent.popleft()
    best = max(best, window)
print(best)
```

자료가 하루씩 끝없이 들어와도 최근 K일만 기억하면 됩니다. 쪽수가 음수가 아니므로 아직 K일이 차지 않았을 때의 합이 답보다 커지는 일은 없습니다.

모두 O(N)입니다. 구간마다 `sum`으로 다시 더하면 O(N × K)입니다.

### 테스트케이스

```text
[입력]
7 3
10 25 5 40 30 20 15
[출력]
90

[입력]
1 1
0
[출력]
0

[입력]
4 4
1 2 3 4
[출력]
10
```

## 실습 중 풀이. 딱 맞는 길이의 구간

### 풀이 1. 투 포인터

```python
"""17차시 실습 중: 딱 맞는 길이의 구간

입력: 첫째 줄에 타일의 수 N과 목표 S / 둘째 줄에 타일의 길이 N개 (모두 1 이상)
출력: 이어진 타일의 길이의 합이 정확히 S인 구간의 수
"""

_, target = map(int, input().split())
tiles = list(map(int, input().split()))

left = 0
length = 0  # left부터 right까지의 합
count = 0

for right, tile in enumerate(tiles):
    length += tile  # 오른쪽 끝을 한 칸 늘린다.

    # 목표를 넘으면 왼쪽 끝을 줄인다. 길이가 모두 양수라서 합은 반드시 줄어든다.
    while length > target:
        length -= tiles[left]
        left += 1

    if length == target:
        count += 1

print(count)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch17/medium.py)

### 풀이 2. 누적 합의 집합

```python
from itertools import accumulate

_, target = map(int, input().split())
totals = {0, *accumulate(map(int, input().split()))}
print(sum(t + target in totals for t in totals))
```

두 누적 합의 차이가 S이면 그 사이의 구간이 답입니다. 길이가 모두 양수라서 누적 합은 서로 다르므로 집합에 담아도 빠지는 것이 없습니다.

### 풀이 3. 지금까지의 누적 합 세기

```python
from collections import Counter

_, target = map(int, input().split())
seen = Counter([0])
total = count = 0
for tile in map(int, input().split()):
    total += tile
    count += seen[total - target]
    seen[total] += 1
print(count)
```

누적 합마다 몇 번 나왔는지 세어 둡니다. 0이나 음수가 섞여 있어도 맞게 동작하는 방법입니다.

### 풀이 4. 누적 합에서 이분 탐색

```python
from bisect import bisect_left
from itertools import accumulate

_, target = map(int, input().split())
totals = [0, *accumulate(map(int, input().split()))]
count = 0
for start, total in enumerate(totals):
    end = bisect_left(totals, total + target, start)
    if end < len(totals) and totals[end] == total + target:
        count += 1
print(count)
```

누적 합은 작은 것부터 늘어서 있으므로 16차시의 이분 탐색을 쓸 수 있습니다.

풀이 1은 O(N), 풀이 2와 3은 평균 O(N), 풀이 4는 O(N log N)입니다.

### 테스트케이스

```text
[입력]
7 6
1 2 3 3 6 1 5
[출력]
4

[입력]
1 5
4
[출력]
0

[입력]
5 1
1 1 1 1 1
[출력]
5

[입력]
3 10
1 2 3
[출력]
0
```

## 실습 상 풀이. 모든 맛을 담은 가장 짧은 구간

구간을 늘리면 담긴 맛은 늘거나 같고, 줄이면 줄거나 같습니다. 그래서 합이 아니어도 투 포인터를 쓸 수 있습니다.

```text
1  2  1  1  3  2  2  3
[-----------]               오른쪽을 늘려 세 맛을 모두 담음, 5개
   [--------]               왼쪽을 줄여도 모두 있음, 4개
         [-----]            다시 늘리고 줄이면 3개
```

### 풀이 1. 투 포인터와 개수 세기

```python
"""17차시 실습 상: 모든 맛을 담은 가장 짧은 구간

입력: 첫째 줄에 사탕의 수 N / 둘째 줄에 사탕의 맛 번호 N개
출력: 모든 맛이 하나 이상 들어 있는 이어진 구간의 가장 짧은 길이
"""
from collections import Counter

n = int(input())
candies = list(map(int, input().split()))

kinds = len(set(candies))  # 담아야 할 맛의 가짓수
inside = Counter()         # 지금 구간에 든 맛별 개수
left = 0
best = n

for right, flavor in enumerate(candies):
    inside[flavor] += 1

    # 모든 맛이 들어 있는 동안 왼쪽을 줄이며 길이를 잰다.
    while len(inside) == kinds:
        best = min(best, right - left + 1)
        out = candies[left]
        inside[out] -= 1
        if inside[out] == 0:
            del inside[out]  # 0개인 맛을 지워야 가짓수가 맞다.
        left += 1

print(best)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch17/hard.py)

### 풀이 2. 맛마다 마지막 위치 기억하기

```python
n = int(input())
candies = list(map(int, input().split()))
kinds = len(set(candies))
last = {}
best = n
for i, flavor in enumerate(candies):
    last.pop(flavor, None)
    last[flavor] = i
    if len(last) == kinds:
        oldest = next(iter(last.values()))
        best = min(best, i - oldest + 1)
print(best)
```

딕셔너리는 넣은 순서를 기억합니다. 만난 맛을 지웠다가 다시 넣으면 맨 뒤로 가므로, 맨 앞에는 가장 오래전에 만난 맛이 남습니다. 거기부터 지금까지가 모든 맛을 담은 가장 짧은 구간입니다.

### 풀이 3. 길이를 정하고 확인하기

```python
from collections import Counter

n = int(input())
candies = list(map(int, input().split()))
kinds = len(set(candies))


def possible(size):
    inside = Counter(candies[:size])
    if len(inside) == kinds:
        return True
    for i in range(size, n):
        inside[candies[i]] += 1
        out = candies[i - size]
        inside[out] -= 1
        if inside[out] == 0:
            del inside[out]
        if len(inside) == kinds:
            return True
    return False


low, high = kinds, n
while low < high:
    middle = (low + high) // 2
    if possible(middle):
        high = middle
    else:
        low = middle + 1
print(low)
```

길이 D로 가능하면 더 긴 길이로도 가능합니다. 경계가 하나뿐이므로 16차시의 이분 탐색과 이번 차시의 슬라이딩 윈도를 함께 쓸 수 있습니다.

### 풀이 4. 맛마다 후보 하나씩 들고 있기

```python
import heapq
from collections import defaultdict

input()
places = defaultdict(list)
for i, flavor in enumerate(input().split()):
    places[flavor].append(i)

nearest = [(spots[0], flavor, 0) for flavor, spots in places.items()]
heapq.heapify(nearest)
far = max(spot for spot, _, _ in nearest)
best = far - nearest[0][0] + 1

while True:
    _, flavor, k = heapq.heappop(nearest)
    if k + 1 == len(places[flavor]):
        break
    spot = places[flavor][k + 1]
    far = max(far, spot)
    heapq.heappush(nearest, (spot, flavor, k + 1))
    best = min(best, far - nearest[0][0] + 1)
print(best)
```

맛마다 사탕을 하나씩 골라 들고, 가장 왼쪽에 있는 것을 같은 맛의 다음 사탕으로 바꿉니다. 12차시의 힙이 가장 왼쪽 사탕을 빨리 찾아 줍니다.

풀이 1과 2는 평균 O(N), 풀이 3과 4는 O(N log N)입니다.

### 테스트케이스

```text
[입력]
8
1 2 1 1 3 2 2 3
[출력]
3

[입력]
1
5
[출력]
1

[입력]
4
7 7 7 7
[출력]
1

[입력]
4
1 2 3 4
[출력]
4
```

## 스스로 점검하기

- 누적 합의 맨 앞에 0을 두었나요?
- 구간의 양 끝이 포함되는지 확인했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
