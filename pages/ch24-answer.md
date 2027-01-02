먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 8가지 | 1, 1, 2, 3, 5, 8로 늘어납니다. |
| 2 | 칸의 뜻 | 칸의 뜻이 정해져야 관계를 쓸 수 있습니다. |
| 3 | 2번 | 바로 전에 1칸 아래나 3칸 아래에 있었습니다. |
| 4 | 같은 인수로 다시 부르면 적어 둔 답을 바로 돌려주기 때문에 | 함수의 내용을 한 번씩만 실행합니다. |
| 5 | 0 | 시작값이 0이면 더해도 계속 0입니다. |

## 실습 하 풀이. 가장 싸게 음료 사기

칸의 뜻은 "`cost[i]`는 i병을 사는 가장 적은 값"입니다. 마지막에 산 묶음이 1병, 2병, 3병인 세 경우 중 가장 싼 것을 고릅니다.

### 풀이 1. 표 채우기

```python
"""24차시 실습 하: 가장 싸게 음료 사기

입력: 첫째 줄에 필요한 병의 수 N / 둘째 줄에 1병, 2병 묶음, 3병 묶음의 값
출력: 정확히 N병을 사는 가장 적은 값
"""

n = int(input())
prices = list(map(int, input().split()))

cost = [0] * (n + 1)  # cost[i]는 i병을 사는 가장 적은 값

for i in range(1, n + 1):
    # 마지막에 산 묶음을 정하면, 나머지는 더 적은 병을 사는 같은 문제이다.
    cost[i] = min(cost[i - size] + price
                  for size, price in enumerate(prices, start=1) if size <= i)

print(cost[n])
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch24/easy.py)

### 풀이 2. 메모하는 재귀

```python
from functools import cache

n = int(input())
prices = list(map(int, input().split()))


@cache
def cost(bottles):
    if bottles == 0:
        return 0
    return min(cost(bottles - size) + prices[size - 1] for size in (1, 2, 3) if size <= bottles)


print(cost(n))
```

관계식을 그대로 옮겼습니다. 병 하나마다 `cost`와 괄호 안의 반복이 함께 쌓여 깊이가 두 배로 늘어납니다. N이 500쯤이면 `RecursionError`가 날 수 있으니, 그때는 표를 채우세요.

### 풀이 3. 앞으로 전해 주기

```python
n = int(input())
prices = list(map(int, input().split()))
cost = [0] + [10 ** 9] * (n + 3)
for i in range(n):
    for size, price in enumerate(prices, start=1):
        cost[i + size] = min(cost[i + size], cost[i] + price)
print(cost[n])
```

뒤의 칸이 앞의 칸을 보는 대신, 앞의 칸이 뒤의 칸에 알려 줍니다.

### 풀이 4. 묶음의 수를 모두 시험하기

```python
n = int(input())
one, two, three = map(int, input().split())
best = 10 ** 9
for c in range(n // 3 + 1):
    for b in range((n - 3 * c) // 2 + 1):
        a = n - 3 * c - 2 * b
        best = min(best, a * one + b * two + c * three)
print(best)
```

묶음의 종류가 셋뿐이라 완전 탐색도 가능합니다. 종류가 늘어나면 쓰기 어렵습니다.

풀이 1, 2, 3은 O(N), 풀이 4는 O(N²)입니다.

### 테스트케이스

```text
[입력]
7
1000 1700 2400
[출력]
5800

[입력]
1
900 100 100
[출력]
900

[입력]
4
1000 1000 2900
[출력]
2000
```

## 실습 중 풀이. 이웃한 칸은 쉬기

점수가 높은 것부터 고르는 그리디는 틀립니다. `4 5 4`에서 5를 고르면 4를 둘 다 잃습니다.

### 풀이 1. 쉰 경우와 고른 경우

```python
"""24차시 실습 중: 이웃한 칸은 쉬기

입력: 첫째 줄에 칸의 수 N / 둘째 줄에 칸의 점수 N개
출력: 이웃한 두 칸을 함께 고르지 않을 때 점수 합의 최댓값
"""

input()
skip, take = 0, 0  # 바로 앞 칸을 고르지 않았을 때, 골랐을 때의 가장 큰 합

for points in map(int, input().split()):
    # 이번 칸을 쉬면 앞 칸은 어느 쪽이든 되고, 고르려면 앞 칸은 쉬었어야 한다.
    skip, take = max(skip, take), skip + points

print(max(skip, take))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch24/medium.py)

### 풀이 2. 칸까지의 가장 큰 합

```python
input()
points = list(map(int, input().split()))
best = [0, 0]
for p in points:
    best.append(max(best[-1], best[-2] + p))
print(best[-1])
```

이번 칸을 쉬면 바로 앞까지의 답, 고르면 두 칸 앞까지의 답에 이번 점수를 더합니다. 맨 앞에 0을 두 개 두어 첫 칸도 같은 식으로 계산합니다.

### 풀이 3. 메모하는 재귀

```python
from functools import cache

n = int(input())
points = list(map(int, input().split()))


@cache
def best(i):
    """i번째 칸부터 끝까지에서 얻는 가장 큰 합"""
    if i >= n:
        return 0
    return max(best(i + 1), points[i] + best(i + 2))


print(best(0))
```

### 풀이 4. 그 칸을 꼭 고를 때의 합

```python
input()
take = [0, 0, 0]
for p in map(int, input().split()):
    take.append(p + max(take[-2], take[-3]))
print(max(take))
```

칸의 뜻을 "이 칸을 **꼭 고를 때**의 가장 큰 합"으로 바꾸었습니다. 바로 전에 고른 칸은 두 칸 앞이거나 세 칸 앞입니다. 네 칸 이상 떨어졌다면 사이에 하나를 더 고를 수 있으니까요. 칸의 뜻이 바뀌면 관계와 답을 읽는 곳도 바뀝니다.

모두 O(N)입니다. 풀이 1은 변수 두 개만 쓰므로 공간이 O(1)입니다.

### 테스트케이스

```text
[입력]
6
5 9 4 3 8 2
[출력]
17

[입력]
1
7
[출력]
7

[입력]
3
4 5 4
[출력]
8
```

## 실습 상 풀이. 점점 높아지는 사진 줄

### 풀이 1. 이 사람을 맨 끝에 세울 때

```python
"""24차시 실습 상: 점점 높아지는 사진 줄

입력: 첫째 줄에 사람 수 N / 둘째 줄에 서 있는 순서대로 키 N개
출력: 순서를 바꾸지 않고 몇 명을 빼서 키가 점점 커지게 할 때 남는 사람의 최대 수
"""

n = int(input())
heights = list(map(int, input().split()))

# longest[i]는 i번째 사람을 맨 끝에 세울 때 남길 수 있는 가장 많은 사람 수이다.
longest = [1] * n

for i in range(n):
    for j in range(i):
        # j번째 사람이 더 작으면 그 줄의 뒤에 i번째 사람을 세울 수 있다.
        if heights[j] < heights[i]:
            longest[i] = max(longest[i], longest[j] + 1)

print(max(longest))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch24/hard.py)

```text
키        160 150 155 170 165 158 168 172
longest     1   1   2   3   3   3   4   5
```

답은 마지막 칸이 아니라 **가장 큰 칸**입니다. 줄의 맨 끝에 누가 설지 모르기 때문입니다.

### 풀이 2. 길이마다 가장 작은 끝 기억하기

```python
from bisect import bisect_left

input()
ends = []
for height in map(int, input().split()):
    position = bisect_left(ends, height)
    ends[position:position + 1] = [height]
print(len(ends))
```

`ends[k]`는 길이가 k + 1인 줄의 맨 끝에 설 수 있는 가장 작은 키입니다. 끝이 작을수록 뒤에 세우기 쉽습니다. `ends`는 항상 정렬되어 있어 16차시의 이분 탐색을 쓸 수 있습니다.

### 풀이 3. 정렬한 줄과 공통된 부분 찾기

```python
input()
heights = list(map(int, input().split()))
ordered = sorted(set(heights))
previous = [0] * (len(ordered) + 1)
for height in heights:
    current = [0]
    for k, target in enumerate(ordered):
        if height == target:
            current.append(previous[k] + 1)
        else:
            current.append(max(previous[k + 1], current[k]))
    previous = current
print(previous[-1])
```

점점 커지는 줄은 원래 줄에서도, 키 순서로 정렬한 줄에서도 순서대로 나타납니다. 두 줄에 공통으로 들어 있는 가장 긴 순서를 찾습니다. 25차시에서 배울 2차원 표를 한 줄씩 채운 것입니다.

### 풀이 4. 키마다 가장 긴 줄 기억하기

```python
input()
best = {}
for height in map(int, input().split()):
    best[height] = 1 + max((length for h, length in best.items() if h < height), default=0)
print(max(best.values()))
```

사람이 아니라 **키**를 칸으로 삼았습니다. 같은 키가 다시 나오면 답이 같거나 더 길어지므로 덮어써도 됩니다.

풀이 1과 4는 O(N²), 풀이 2는 O(N log N)입니다. 풀이 3은 키의 가짓수를 K라고 하면 O(N × K)입니다.

### 테스트케이스

```text
[입력]
8
160 150 155 170 165 158 168 172
[출력]
5

[입력]
1
150
[출력]
1

[입력]
3
170 170 170
[출력]
1

[입력]
4
4 3 2 1
[출력]
1
```

## 스스로 점검하기

- 칸의 뜻을 한 문장으로 쓸 수 있나요?
- 답은 마지막 칸인가요, 가장 큰 칸인가요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
