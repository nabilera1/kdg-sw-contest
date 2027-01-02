먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 20 | 2, 4, 6의 순서로 2 + 6 + 12 = 20입니다. |
| 2 | 4개, 2개 | 큰 것부터는 50 + 10 + 10 + 10, 가장 적은 방법은 40 + 40입니다. |
| 3 | 3번 | 가장 좋은 답이 되는지는 문제마다 확인해야 합니다. |
| 4 | 반례 하나 | 더 좋은 답이 있는 예를 하나 보이면 됩니다. |
| 5 | 아니다 | 6을 담으면 9이고 더 담을 수 없습니다. 5와 5를 담으면 14입니다. |

## 실습 하 풀이. 동전을 가장 적게

500은 100의 배수이고, 100은 50의 배수, 50은 10의 배수입니다. 그래서 작은 동전이 큰 동전 하나의 값만큼 모이면 언제나 바꾸는 편이 이득입니다.

### 풀이 1. 큰 동전부터 몫만큼

```python
"""22차시 실습 하: 동전을 가장 적게

입력: 거스름돈 N원 (10의 배수)
출력: 500원, 100원, 50원, 10원 동전으로 거슬러 줄 때 가장 적은 동전의 수
"""

money = int(input())
count = 0

# 큰 동전부터 줄 수 있는 만큼 준다.
# 큰 동전이 작은 동전의 배수라서 이 방법이 언제나 가장 적다.
for coin in (500, 100, 50, 10):
    count += money // coin
    money %= coin

print(count)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch22/easy.py)

### 풀이 2. divmod로 이어 가기

```python
money = int(input())
count = 0
for coin in (500, 100, 50, 10):
    used, money = divmod(money, coin)
    count += used
print(count)
```

### 풀이 3. 하나씩 내며 세기

```python
money = int(input())
coins = [10, 50, 100, 500]
count = 0
while money:
    if coins[-1] <= money:
        money -= coins[-1]
        count += 1
    else:
        coins.pop()
print(count)
```

실제로 동전을 하나씩 건네는 모습입니다.

### 풀이 4. 모든 금액의 답을 차례로 구하기

```python
money = int(input()) // 10
fewest = [0] * (money + 1)
for amount in range(1, money + 1):
    fewest[amount] = 1 + min(fewest[amount - coin] for coin in (50, 10, 5, 1) if coin <= amount)
print(fewest[money])
```

24차시에서 배울 동적 계획법입니다. 느리지만 **어떤 동전이든** 맞는 답을 주므로, 그리디가 맞는지 확인할 때 좋습니다.

풀이 1과 2는 O(1), 풀이 3은 낸 동전의 수만큼, 풀이 4는 O(N)입니다.

### 테스트케이스

```text
[입력]
1270
[출력]
7

[입력]
10
[출력]
1

[입력]
990
[출력]
10
```

## 실습 중 풀이. 둘이 타는 보트

가장 무거운 사람을 생각해 봅시다. 가장 가벼운 사람과 함께 탈 수 없다면 누구와도 탈 수 없으니 혼자 타야 합니다. 함께 탈 수 있다면, 가장 가벼운 사람과 태워도 손해가 없습니다. 나머지 사람은 모두 가장 무거운 사람보다 가벼워서, 짝을 서로 바꾸어도 한도를 넘지 않기 때문입니다.

### 풀이 1. 양 끝에서 짝짓기

```python
"""22차시 실습 중: 둘이 타는 보트

입력: 첫째 줄에 사람 수 N과 보트의 한계 무게 L / 둘째 줄에 몸무게 N개
출력: 모두 타는 데 필요한 보트의 최소 수 (한 대에 두 명까지)
"""

_, limit = map(int, input().split())
people = sorted(map(int, input().split()))

light, heavy = 0, len(people) - 1
boats = 0

while light <= heavy:
    # 가장 무거운 사람은 어차피 타야 한다.
    # 가장 가벼운 사람과도 함께 못 타면 누구와도 함께 탈 수 없다.
    if people[light] + people[heavy] <= limit:
        light += 1
    heavy -= 1
    boats += 1

print(boats)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch22/medium.py)

### 풀이 2. 덱에서 꺼내기

```python
from collections import deque

_, limit = map(int, input().split())
people = deque(sorted(map(int, input().split())))
boats = 0
while people:
    heavy = people.pop()
    if people and people[0] + heavy <= limit:
        people.popleft()
    boats += 1
print(boats)
```

### 풀이 3. 함께 탈 수 있는 가장 무거운 짝 찾기

```python
from bisect import bisect_right

_, limit = map(int, input().split())
people = sorted(map(int, input().split()))
boats = 0
while people:
    heavy = people.pop()
    partner = bisect_right(people, limit - heavy) - 1
    if partner >= 0:
        people.pop(partner)
    boats += 1
print(boats)
```

가장 가벼운 사람 대신, 함께 탈 수 있는 사람 중 **가장 무거운** 사람을 고릅니다. 보트의 수는 같습니다. 가장 좋은 답이 하나뿐인 것은 아닙니다.

### 풀이 4. 짝의 수를 이분 탐색하기

```python
n, limit = map(int, input().split())
people = sorted(map(int, input().split()))


def can_pair(pairs):
    return all(people[i] + people[2 * pairs - 1 - i] <= limit for i in range(pairs))


low, high = 0, n // 2
while low < high:
    middle = (low + high + 1) // 2
    if can_pair(middle):
        low = middle
    else:
        high = middle - 1
print(n - low)
```

짝이 K쌍이라면 가장 가벼운 2K명으로 만드는 것이 가장 쉽습니다. 짝이 많을수록 보트가 줄어드므로, 답은 N에서 짝의 수를 뺀 값입니다.

풀이 1, 2, 4는 정렬 때문에 O(N log N)이고, 풀이 3은 리스트 가운데에서 빼므로 O(N²)입니다.

### 테스트케이스

```text
[입력]
5 100
70 50 80 50 30
[출력]
3

[입력]
1 50
50
[출력]
1

[입력]
4 100
90 90 90 90
[출력]
4
```

## 실습 상 풀이. 마감이 있는 도전 과제

"점수가 높은 것부터 1일째, 2일째에 한다"는 방법은 틀립니다. 예시에서 60점을 1일째에, 50점을 2일째에 하면 괜찮지만, 마감이 1일인 과제의 점수가 더 높았다면 순서를 바꾸어야 합니다. **언제 하느냐**보다 **무엇을 고르느냐**를 먼저 정해야 합니다.

### 풀이 1. 넘치면 가장 낮은 것을 포기하기

```python
"""22차시 실습 상: 마감이 있는 도전 과제

입력: 첫째 줄에 과제의 수 N / 다음 N개의 줄에 마감일 D와 점수 P
출력: 하루에 하나씩 할 때 얻을 수 있는 점수의 최댓값
"""
import heapq

tasks = [tuple(map(int, input().split())) for _ in range(int(input()))]
tasks.sort()  # 마감이 이른 것부터 본다.

chosen = []  # 하기로 한 과제의 점수. 가장 낮은 점수가 맨 앞에 있는 힙이다.

for deadline, points in tasks:
    heapq.heappush(chosen, points)

    # 마감일까지 할 수 있는 과제는 마감일의 수만큼이다.
    # 넘치면 지금까지 고른 것 중 점수가 가장 낮은 것을 포기한다.
    if len(chosen) > deadline:
        heapq.heappop(chosen)

print(sum(chosen))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch22/hard.py)

### 풀이 2. 점수가 높은 것부터, 되도록 늦은 날에

```python
tasks = [tuple(map(int, input().split())) for _ in range(int(input()))]
tasks.sort(key=lambda t: -t[1])
busy = set()
total = 0
for deadline, points in tasks:
    day = deadline
    while day in busy:
        day -= 1
    if day > 0:
        busy.add(day)
        total += points
print(total)
```

마감일에 가까운 빈 날을 고르면, 이른 날을 다른 과제를 위해 남겨 둘 수 있습니다.

### 풀이 3. 마지막 날부터 거꾸로

```python
import heapq

tasks = sorted(tuple(map(int, input().split())) for _ in range(int(input())))
possible = []
total = 0
for day in range(tasks[-1][0], 0, -1):
    while tasks and tasks[-1][0] >= day:
        heapq.heappush(possible, -tasks.pop()[1])
    if possible:
        total -= heapq.heappop(possible)
print(total)
```

뒤에서부터 보면, 그날 할 수 있는 과제가 점점 늘어나기만 합니다. 날마다 할 수 있는 것 중 점수가 가장 높은 것을 고르면 됩니다.

### 풀이 4. 빈 날을 빠르게 찾기

```python
tasks = [tuple(map(int, input().split())) for _ in range(int(input()))]
tasks.sort(key=lambda t: -t[1])
free = list(range(1001))


def find(day):
    while free[day] != day:
        free[day] = free[free[day]]
        day = free[day]
    return day


total = 0
for deadline, points in tasks:
    day = find(deadline)
    if day:
        free[day] = day - 1
        total += points
print(total)
```

풀이 2에서 빈 날을 하나씩 거슬러 찾는 일을 줄였습니다. `free[day]`는 그날이 찼을 때 대신 볼 날을 가리킵니다.

마감일의 가장 큰 값을 D라고 하면 풀이 1은 O(N log N), 풀이 2는 가장 나쁠 때 O(N × D), 풀이 3은 O(N log N + D log N)입니다. 풀이 4는 빈 날을 찾는 일이 아주 빨라서 정렬하는 O(N log N)이 대부분입니다.

### 테스트케이스

```text
[입력]
5
2 50
1 40
2 60
1 20
3 10
[출력]
120

[입력]
1
1 5
[출력]
5

[입력]
3
1 5
1 9
1 7
[출력]
9
```

## 스스로 점검하기

- 내 기준이 왜 맞는지 한 문장으로 말할 수 있나요?
- 숫자 세 개짜리 작은 예에서 모든 경우와 비교해 보았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
