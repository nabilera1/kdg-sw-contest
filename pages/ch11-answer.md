먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 2 | 가장 먼저 넣은 1이 나가고 2가 맨 앞이 됩니다. |
| 2 | 나머지를 한 칸씩 당겨야 해서 | 원소가 N개이면 O(N)이 걸립니다. |
| 3 | 4 | 오른쪽으로 한 칸 돌리면 맨 뒤의 4가 맨 앞으로 옵니다. |
| 4 | 2번 | 먼저 보낸 문서가 먼저 나옵니다. 1번과 3번은 스택입니다. |
| 5 | 3번 | 꺼내기 전에 비었는지 확인해야 합니다. |

## 실습 하 풀이. 상담 대기 줄

### 풀이 1. deque

```python
"""11차시 실습 하: 상담 대기 줄

입력: 첫째 줄에 명령의 수 Q / 다음 Q개의 줄에 IN 이름 또는 CALL
출력: CALL마다 부른 사람의 이름, 기다리는 사람이 없으면 EMPTY
"""
from collections import deque

waiting = deque()

for _ in range(int(input())):
    command = input().split()
    if command[0] == "IN":
        waiting.append(command[1])  # 온 사람은 맨 뒤에 선다.
    elif waiting:
        print(waiting.popleft())    # 가장 먼저 온 사람을 부른다.
    else:
        print("EMPTY")
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch11/easy.py)

### 풀이 2. 리스트와 맨 앞의 번호

```python
people = []
front = 0
for _ in range(int(input())):
    command = input().split()
    if command[0] == "IN":
        people.append(command[1])
    elif front < len(people):
        print(people[front])
        front += 1
    else:
        print("EMPTY")
```

꺼내는 대신 "다음에 부를 사람의 번호"만 늘립니다. 리스트로도 O(1)에 큐를 만들 수 있습니다. 대신 이미 부른 사람이 리스트에 남아 있습니다.

### 풀이 3. 스택 두 개

```python
inbox, outbox = [], []
for _ in range(int(input())):
    command = input().split()
    if command[0] == "IN":
        inbox.append(command[1])
        continue
    if not outbox:
        while inbox:
            outbox.append(inbox.pop())
    print(outbox.pop() if outbox else "EMPTY")
```

스택에 쌓은 것을 다른 스택으로 옮기면 순서가 뒤집혀 큐가 됩니다. 사람마다 많아야 한 번만 옮겨지므로 평균하면 O(1)입니다.

### 풀이 4. 들어온 사람과 부른 횟수를 나누어 보기

```python
commands = [input().split() for _ in range(int(input()))]
names = iter([c[1] for c in commands if c[0] == "IN"])
waiting = 0
for command in commands:
    if command[0] == "IN":
        waiting += 1
    elif waiting > 0:
        waiting -= 1
        print(next(names))
    else:
        print("EMPTY")
```

부르는 순서는 들어온 순서와 같습니다. 그러므로 이름은 차례로 꺼내고, 기다리는 사람의 수만 세면 됩니다.

네 풀이 모두 O(Q)입니다.

### 테스트케이스

```text
[입력]
6
IN 지우
IN 하람
CALL
CALL
CALL
IN 도윤
[출력]
지우
하람
EMPTY

[입력]
1
CALL
[출력]
EMPTY

[입력]
4
IN 가
CALL
IN 나
CALL
[출력]
가
나
```

## 실습 중 풀이. 마지막에 남는 카드

카드가 여섯 장이면 1, 3, 5를 버리고 2, 4, 6이 남습니다. 이어서 2를 버리고, 6을 버려 4가 남습니다.

### 풀이 1. 큐로 그대로 흉내 내기

```python
"""11차시 실습 중: 마지막에 남는 카드

입력: 카드의 수 N
출력: 맨 위 카드를 버리고 다음 카드를 맨 아래로 옮기는 일을 되풀이할 때 마지막에 남는 카드
"""
from collections import deque

# 왼쪽이 맨 위이다.
cards = deque(range(1, int(input()) + 1))

while len(cards) > 1:
    cards.popleft()                # 맨 위 카드를 버린다.
    cards.append(cards.popleft())  # 그다음 카드를 맨 아래로 옮긴다.

print(cards[0])
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch11/medium.py)

### 풀이 2. 번호로 이어 쓰기

```python
n = int(input())
cards = list(range(1, n + 1))
top = 0
while top < len(cards) - 1:
    cards.append(cards[top + 1])
    top += 2
print(cards[top])
```

맨 아래로 옮기는 카드를 리스트 뒤에 이어 쓰고, 맨 위의 번호를 두 칸씩 옮깁니다. 지우는 일이 없어 빠릅니다.

### 풀이 3. 한 바퀴씩 줄이기

```python
cards = list(range(1, int(input()) + 1))
while len(cards) > 1:
    left = cards[1::2]
    if len(cards) % 2 == 1:
        left = left[1:] + left[:1]
    cards = left
print(cards[0])
```

카드가 짝수 장이면 한 바퀴 동안 번갈아 버려져 절반이 남습니다. 홀수 장이면 마지막 카드까지 버린 다음 첫 번째 남은 카드가 맨 아래로 가므로, 한 칸 돌려 줍니다.

### 풀이 4. 규칙을 식으로

```python
n = int(input())
power = 1
while power * 2 < n:
    power *= 2
print(1 if n == 1 else 2 * (n - power))
```

작은 수부터 답을 적어 보면 N이 2, 4, 8, 16일 때 답이 N이고, 그 다음부터는 2, 4, 6처럼 2씩 커집니다. N보다 작은 가장 큰 2의 거듭제곱을 P라고 하면 답은 2 × (N - P)입니다.

풀이 1, 2, 3은 O(N)이고, 풀이 4는 O(log N)입니다. 풀이 3도 남은 카드가 절반씩 줄어 모두 더하면 N의 두 배를 넘지 않습니다.

### 테스트케이스

```text
[입력]
6
[출력]
4

[입력]
1
[출력]
1

[입력]
2
[출력]
2

[입력]
4
[출력]
4

[입력]
7
[출력]
6

[입력]
100000
[출력]
68928
```

## 실습 상 풀이. 도서관이 가장 붐빈 때

사람 수가 늘어나는 것은 누군가 들어올 때뿐입니다. 그러므로 **들어온 순간만** 확인하면 됩니다.

### 풀이 1. 나간 사람을 큐에서 꺼내기

```python
"""11차시 실습 상: 도서관이 가장 붐빈 때

입력: 첫째 줄에 들어온 사람 수 N과 머무는 시간 K / 둘째 줄에 들어온 시각 N개 (작은 것부터)
출력: 도서관에 함께 있던 가장 많은 사람 수와, 처음 그 수가 된 시각
"""
from collections import deque

n, k = map(int, input().split())
times = list(map(int, input().split()))

inside = deque()  # 지금 도서관에 있는 사람들이 들어온 시각
best = 0
best_time = 0

for now in times:
    # 먼저 들어온 사람이 먼저 나간다.
    # 들어온 지 K분이 된 사람은 이미 나간 것이므로 <= 를 쓴다.
    while inside and inside[0] + k <= now:
        inside.popleft()

    inside.append(now)

    # 더 많아졌을 때만 바꾸므로, 처음 그 수가 된 시각이 남는다.
    if len(inside) > best:
        best = len(inside)
        best_time = now

print(best, best_time)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch11/hard.py)

### 풀이 2. 가장 먼저 온 사람의 번호 옮기기

```python
n, k = map(int, input().split())
times = list(map(int, input().split()))
first = 0
best = (0, 0)
for i, now in enumerate(times):
    while times[first] + k <= now:
        first += 1
    if i - first + 1 > best[0]:
        best = (i - first + 1, now)
print(*best)
```

큐 대신 번호 두 개로 "지금 있는 사람들"의 구간을 나타냅니다. 17차시에서 배울 투 포인터입니다.

### 풀이 3. 이분 탐색

```python
from bisect import bisect_right

n, k = map(int, input().split())
times = list(map(int, input().split()))
counts = [i + 1 - bisect_right(times, now - k) for i, now in enumerate(times)]
best = max(counts)
print(best, times[counts.index(best)])
```

`now - k` 이전에 들어온 사람은 모두 나갔습니다. 들어온 시각이 정렬되어 있으므로 그 수를 이분 탐색으로 바로 구합니다.

### 풀이 4. 시각마다 사람 수 적기

```python
n, k = map(int, input().split())
people = [0] * (1440 + k + 1)
for t in map(int, input().split()):
    for minute in range(t, t + k):
        people[minute] += 1
best = max(people)
print(best, people.index(best))
```

1분마다 칸을 만들고, 머무는 시간 동안 1씩 더합니다. `index`는 처음 나오는 위치를 돌려주므로 처음 가장 붐빈 시각이 됩니다.

풀이 1과 2는 O(N), 풀이 3은 O(N log N)입니다. 풀이 4는 O(N × K)라서 이 문제의 범위에서도 가장 느립니다.

### 테스트케이스

```text
[입력]
6 10
0 3 9 10 12 30
[출력]
4 12

[입력]
1 5
100
[출력]
1 100

[입력]
3 5
0 5 10
[출력]
1 0

[입력]
4 1
7 7 7 8
[출력]
3 7
```

세 번째 경우에서 2가 나온다면, 나가는 시각과 들어오는 시각이 같을 때를 잘못 처리한 것입니다.

## 스스로 점검하기

- 꺼내기 전에 큐가 비었는지 확인했나요?
- 나가는 조건에 `<`와 `<=` 중 무엇을 써야 하는지 설명할 수 있나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
