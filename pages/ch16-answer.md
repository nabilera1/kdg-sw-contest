먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 정렬되어 있어야 한다 | 그래야 가운데만 보고 절반을 버릴 수 있습니다. |
| 2 | 25 | 처음에 50을 부르고, 더 작으므로 1부터 49까지의 가운데인 25를 부릅니다. |
| 3 | 3 | 4 - 1 = 3이고, 3의 개수와 같습니다. |
| 4 | 2번 | 한 번만 찾는다면 정렬하는 O(N log N)이 차례로 보는 O(N)보다 더 걸립니다. |
| 5 | 있다 | 정원이 어느 값보다 작으면 모두 불가능하고, 그 값부터는 모두 가능해서 경계가 하나뿐입니다. |

## 실습 하 풀이. 기준 점수를 넘은 사람

### 풀이 1. bisect_left

```python
"""16차시 실습 하: 기준 점수를 넘은 사람

입력: 첫째 줄에 학생 수 N과 질문 수 Q / 둘째 줄에 점수 N개 / 셋째 줄에 기준 점수 Q개
출력: 기준마다 점수가 기준 이상인 사람의 수
"""
from bisect import bisect_left

input()
scores = sorted(map(int, input().split()))  # 이분 탐색은 정렬된 자료에서만 된다.

for cut in map(int, input().split()):
    # bisect_left는 cut보다 작은 점수의 개수와 같다.
    # 전체에서 빼면 cut 이상인 사람의 수가 된다.
    print(len(scores) - bisect_left(scores, cut))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch16/easy.py)

### 풀이 2. 이분 탐색을 직접 쓰기

```python
input()
scores = sorted(map(int, input().split()))


def first_at_least(cut):
    low, high = 0, len(scores)
    while low < high:
        middle = (low + high) // 2
        if scores[middle] >= cut:
            high = middle
        else:
            low = middle + 1
    return low


for cut in map(int, input().split()):
    print(len(scores) - first_at_least(cut))
```

`bisect_left`가 안에서 하는 일입니다. 여기서는 high가 범위에 **포함되지 않는** 방식이라 `high = middle`이라고 써도 범위가 항상 줄어듭니다.

### 풀이 3. 점수마다 미리 세어 두기

```python
input()
at_least = [0] * 100_002
for score in map(int, input().split()):
    at_least[score] += 1
for score in range(100_000, -1, -1):
    at_least[score] += at_least[score + 1]
for cut in map(int, input().split()):
    print(at_least[cut])
```

점수의 범위가 좁으므로 모든 기준의 답을 미리 만들어 둡니다. 17차시에서 배울 누적 합입니다.

### 풀이 4. 기준도 정렬하기

```python
input()
scores = sorted(map(int, input().split()))
cuts = list(map(int, input().split()))
answer = {}
smaller = 0
for cut in sorted(cuts):
    while smaller < len(scores) and scores[smaller] < cut:
        smaller += 1
    answer[cut] = len(scores) - smaller
print(*(answer[cut] for cut in cuts), sep="\n")
```

기준이 커질수록 기준보다 작은 사람은 늘기만 합니다. 그래서 앞에서 센 곳부터 이어서 셀 수 있습니다.

풀이 1과 2는 O((N + Q) log N), 풀이 4는 O(N log N + Q log Q)입니다. 풀이 3은 점수의 가짓수를 R이라고 하면 O(N + Q + R)입니다. 기준마다 모든 점수를 보면 O(N × Q)로 1억 번이 되어 위험합니다.

### 테스트케이스

```text
[입력]
5 3
70 85 60 85 92
85 60 93
[출력]
3
5
0

[입력]
1 2
0
0 1
[출력]
1
0
```

## 실습 중 풀이. 같은 길이로 리본 자르기

길이를 정하면 조각의 수는 나눗셈으로 바로 구할 수 있습니다. 길이를 늘리면 조각의 수는 줄거나 같으므로, 가능과 불가능의 경계는 하나뿐입니다.

### 풀이 1. 답을 정하고 확인하기

```python
"""16차시 실습 중: 같은 길이로 리본 자르기

입력: 첫째 줄에 리본의 수 N과 필요한 조각 수 K / 둘째 줄에 리본의 길이 N개
출력: 조각을 K개 이상 만들 수 있는 가장 긴 길이 (만들 수 없으면 0)
"""

_, k = map(int, input().split())
ribbons = list(map(int, input().split()))


def enough(length):
    """조각의 길이가 length일 때 K개 이상 만들 수 있는가?"""
    return sum(ribbon // length for ribbon in ribbons) >= k


low, high = 1, max(ribbons)
best = 0

while low <= high:
    middle = (low + high) // 2
    if enough(middle):
        best = middle      # 된다. 기억해 두고 더 긴 쪽을 찾아본다.
        low = middle + 1
    else:
        high = middle - 1  # 안 된다. 더 짧아야 한다.

print(best)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch16/medium.py)

### 풀이 2. bisect에 맡기기

```python
from bisect import bisect_left

_, k = map(int, input().split())
ribbons = list(map(int, input().split()))
lengths = range(1, max(ribbons) + 1)
impossible = bisect_left(lengths, True, key=lambda x: sum(r // x for r in ribbons) < k)
print(impossible)
```

`range`는 이미 정렬된 수의 줄이므로 `bisect`를 쓸 수 있습니다. 처음으로 불가능해지는 자리의 번호가 곧 가능한 길이의 개수, 즉 가장 긴 길이입니다. `key`는 파이썬 3.10부터 쓸 수 있습니다.

### 풀이 3. 큰 걸음에서 작은 걸음으로

```python
_, k = map(int, input().split())
ribbons = list(map(int, input().split()))
length = 0
step = 2 ** 20
while step:
    if sum(r // (length + step) for r in ribbons) >= k:
        length += step
    step //= 2
print(length)
```

2의 20제곱은 100만보다 큽니다. 걸음을 절반씩 줄이면서, 가능하면 앞으로 나아갑니다. 범위의 양 끝을 다루지 않아 실수가 적습니다.

### 풀이 4. 가장 긴 조각부터 하나씩 얻기

```python
import heapq

_, k = map(int, input().split())
ribbons = list(map(int, input().split()))
pieces = [(-ribbon, ribbon, 1) for ribbon in ribbons]
heapq.heapify(pieces)
length = 0
for _ in range(k):
    shortest, ribbon, count = heapq.heappop(pieces)
    length = -shortest
    heapq.heappush(pieces, (-(ribbon // (count + 1)), ribbon, count + 1))
print(length)
```

리본 하나에서 조각을 j개 얻으려면 길이는 `리본 // j` 이하여야 합니다. 이 한계가 큰 것부터 K개를 고르면, K번째 한계가 답입니다. 12차시의 힙을 쓴 방법입니다.

가장 긴 리본의 길이를 L이라고 하면 풀이 1, 2, 3은 O(N log L), 풀이 4는 O(N + K log N)입니다.

### 테스트케이스

```text
[입력]
3 5
8 11 15
[출력]
5

[입력]
2 5
2 2
[출력]
0

[입력]
1 1
1000000
[출력]
1000000

[입력]
2 4
2 2
[출력]
1
```

## 실습 상 풀이. 넓게 떨어져 앉기

"간격이 D 이상이 되도록 M명이 앉을 수 있는가?"로 질문을 바꿉니다. 맨 왼쪽부터 앉고, D 이상 떨어진 **첫 의자**에 다음 사람이 앉으면 가장 많이 앉을 수 있습니다. 왼쪽에 앉을수록 남은 자리가 넓어지기 때문입니다.

```text
의자    1  2     4           8  9
간격 3  ●        ●           ●        3명, 가능
간격 4  ●                    ●        2명, 불가능
```

### 풀이 1. 답을 정하고 확인하기

```python
"""16차시 실습 상: 넓게 떨어져 앉기

입력: 첫째 줄에 의자 수 N과 사람 수 M / 둘째 줄에 의자의 위치 N개
출력: 가장 가까운 두 사람 사이의 거리를 가장 크게 할 때의 거리
"""

_, people = map(int, input().split())
chairs = sorted(map(int, input().split()))


def can_sit(gap):
    """서로 gap 이상 떨어져 모두 앉을 수 있는가?"""
    seated = 1
    last = chairs[0]  # 맨 왼쪽 의자부터 앉는 것이 언제나 손해가 아니다.
    for chair in chairs:
        if chair - last >= gap:
            seated += 1
            last = chair
    return seated >= people


low, high = 1, chairs[-1] - chairs[0]
best = 0

while low <= high:
    middle = (low + high) // 2
    if can_sit(middle):
        best = middle      # 앉을 수 있으니 더 넓은 간격을 시도한다.
        low = middle + 1
    else:
        high = middle - 1

print(best)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch16/hard.py)

### 풀이 2. 다음 의자도 이분 탐색으로

```python
from bisect import bisect_left

_, people = map(int, input().split())
chairs = sorted(map(int, input().split()))


def can_sit(gap):
    position = 0
    for _ in range(people - 1):
        position = bisect_left(chairs, chairs[position] + gap)
        if position == len(chairs):
            return False
    return True


low, high = 1, chairs[-1] - chairs[0]
while low < high:
    middle = (low + high + 1) // 2
    if can_sit(middle):
        low = middle
    else:
        high = middle - 1
print(low)
```

의자를 모두 보지 않고 다음에 앉을 의자로 바로 건너뜁니다. 사람이 적고 의자가 많을 때 빠릅니다.

여기서는 `low = middle`이라고 쓰므로 가운데를 **올림**해서 구합니다. 내림하면 두 칸이 남았을 때 범위가 줄지 않아 영원히 돕니다.

### 풀이 3. bisect에 맡기기

```python
from bisect import bisect_left

_, people = map(int, input().split())
chairs = sorted(map(int, input().split()))


def cannot_sit(gap):
    seated, last = 1, chairs[0]
    for chair in chairs:
        if chair - last >= gap:
            seated, last = seated + 1, chair
    return seated < people


print(bisect_left(range(1, chairs[-1] - chairs[0] + 1), True, key=cannot_sit))
```

### 풀이 4. 실제로 있는 거리만 시험하기

```python
_, people = map(int, input().split())
chairs = sorted(map(int, input().split()))
gaps = sorted({b - a for i, a in enumerate(chairs) for b in chairs[i + 1:]})
low, high = 0, len(gaps) - 1
while low <= high:
    middle = (low + high) // 2
    seated, last = 1, chairs[0]
    for chair in chairs:
        if chair - last >= gaps[middle]:
            seated, last = seated + 1, chair
    if seated >= people:
        low = middle + 1
    else:
        high = middle - 1
print(gaps[high])
```

답은 반드시 어떤 두 의자 사이의 거리입니다. 그래서 그 거리들만 모아 이분 탐색을 합니다. 위치가 정수가 아닐 때도 쓸 수 있습니다.

의자들이 놓인 전체 길이를 L이라고 하면 풀이 1과 3은 O(N log N + N log L)입니다. 풀이 2는 O(N log N + M log N log L)이고, 풀이 4는 거리를 모두 모으고 정렬하므로 O(N² log N)입니다.

### 테스트케이스

```text
[입력]
5 3
1 2 8 4 9
[출력]
3

[입력]
2 2
10 3
[출력]
7

[입력]
4 4
1 3 6 10
[출력]
2
```

## 스스로 점검하기

- 이분 탐색을 하기 전에 정렬했나요?
- 범위가 한 칸이나 두 칸 남았을 때도 끝나는지 손으로 확인했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
