먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `1 4 3 2` | 가장 작은 1과 맨 앞의 4를 맞바꿉니다. |
| 2 | `1 3 2 4` | 4가 이웃과 차례로 바뀌며 맨 뒤로 갑니다. |
| 3 | 2번 | 절반씩 나누면 층이 약 log N개 생깁니다. |
| 4 | 3 | 1, 2, 3의 순서로 옮깁니다. |
| 5 | 2번 | 첫 바퀴에 이웃을 N - 1번 비교하고 멈춥니다. |

## 실습 하 풀이. 두 줄을 한 줄로

### 풀이 1. 맨 앞끼리 비교하기

```python
"""14차시 실습 하: 두 줄을 한 줄로

입력: 첫째 줄에 두 줄의 사람 수 N, M / 둘째 줄에 N명의 키 / 셋째 줄에 M명의 키 (모두 작은 것부터)
출력: 한 줄로 합친 키를 작은 것부터
"""

input()
left = list(map(int, input().split()))
right = list(map(int, input().split()))

merged = []
i = j = 0  # 두 줄에서 아직 옮기지 않은 맨 앞 사람의 위치

while i < len(left) and j < len(right):
    # 두 줄의 맨 앞끼리만 비교하면 남은 사람 중 가장 작은 사람을 알 수 있다.
    if left[i] <= right[j]:
        merged.append(left[i])
        i += 1
    else:
        merged.append(right[j])
        j += 1

# 한 줄이 비면 다른 줄에 남은 사람은 이미 순서대로이므로 그대로 붙인다.
merged += left[i:] + right[j:]
print(*merged)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch14/easy.py)

### 풀이 2. 큐 두 개로 생각하기

```python
from collections import deque

input()
left = deque(map(int, input().split()))
right = deque(map(int, input().split()))
merged = []
while left and right:
    shorter = left if left[0] <= right[0] else right
    merged.append(shorter.popleft())
print(*merged, *left, *right)
```

맨 앞 사람이 줄에서 빠져나오는 모습을 그대로 옮겼습니다. 위치를 따로 기억하지 않아도 됩니다.

### 풀이 3. heapq.merge

```python
from heapq import merge

input()
left = map(int, input().split())
right = map(int, input().split())
print(*merge(left, right))
```

정렬된 자료 여러 개를 합쳐 주는 함수입니다.

### 풀이 4. 붙이고 정렬하기

```python
input()
print(*sorted(list(map(int, input().split())) + list(map(int, input().split()))))
```

가장 짧습니다. 파이썬의 정렬은 이미 정렬된 부분을 찾아 합치는 방식이라 이런 자료에서 특히 빠릅니다.

풀이 1, 2, 3은 O(N + M)입니다. 풀이 4는 일반적으로 O((N + M) log (N + M))이라고 쓰지만, 이 문제의 자료에서는 O(N + M)에 가깝게 동작합니다.

### 테스트케이스

```text
[입력]
4 3
150 158 163 170
155 158 180
[출력]
150 155 158 158 163 170 180

[입력]
1 1
160
150
[출력]
150 160

[입력]
3 1
1 2 3
9
[출력]
1 2 3 9
```

## 실습 중 풀이. 버블 정렬 K바퀴

### 풀이 1. 그대로 따라 하기

```python
"""14차시 실습 중: 버블 정렬 K바퀴

입력: 첫째 줄에 카드의 수 N과 바퀴 수 K / 둘째 줄에 카드 N장
출력: 버블 정렬을 K바퀴 한 뒤의 카드
"""

n, k = map(int, input().split())
cards = list(map(int, input().split()))

for done in range(k):
    # 한 바퀴가 끝날 때마다 맨 뒤의 한 자리가 정해지므로 그 앞까지만 본다.
    for i in range(n - 1 - done):
        if cards[i] > cards[i + 1]:
            cards[i], cards[i + 1] = cards[i + 1], cards[i]

print(*cards)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch14/medium.py)

### 풀이 2. 가장 큰 카드를 들고 가기

```python
n, k = map(int, input().split())
cards = list(map(int, input().split()))
for _ in range(k):
    hand = cards[0]
    after = []
    for card in cards[1:]:
        after.append(min(hand, card))
        hand = max(hand, card)
    cards = after + [hand]
print(*cards)
```

한 바퀴는 카드 한 장을 손에 들고 걷는 것과 같습니다. 새 카드와 비교해 작은 것을 내려놓고 큰 것을 들고 갑니다.

### 풀이 3. 바꾼 일이 없으면 멈추기

```python
n, k = map(int, input().split())
cards = list(map(int, input().split()))
for _ in range(k):
    changed = False
    for i in range(n - 1):
        if cards[i] > cards[i + 1]:
            cards[i], cards[i + 1] = cards[i + 1], cards[i]
            changed = True
    if not changed:
        break
print(*cards)
```

이미 정렬되었다면 남은 바퀴를 돌아도 모습이 같으므로 일찍 멈춥니다.

### 풀이 4. 힙 하나로 한 번에

```python
import heapq

n, k = map(int, input().split())
cards = list(map(int, input().split()))
hands = cards[:k]
heapq.heapify(hands)
result = [heapq.heappushpop(hands, card) for card in cards[k:]]
print(*result, *sorted(hands))
```

풀이 2에서 K바퀴를 도는 대신, K장을 한꺼번에 들고 **한 번만** 걷는다고 생각합니다. 새 카드를 만날 때마다 가장 작은 것을 내려놓으면 됩니다. `heappushpop`은 넣은 다음 가장 작은 것을 꺼내는 일을 한 번에 합니다.

풀이 1, 2, 3은 O(N × K)이고, 풀이 4는 O(N log N) 안에 끝납니다.

### 테스트케이스

```text
[입력]
5 2
5 2 4 1 3
[출력]
2 1 3 4 5

[입력]
4 0
4 3 2 1
[출력]
4 3 2 1

[입력]
3 2
3 2 1
[출력]
1 2 3

[입력]
1 0
7
[출력]
7
```

## 실습 상 풀이. 가장 적게 맞바꾸기

책마다 가야 할 자리를 따라가면 고리가 생깁니다. 예시 `50 20 40 10 30`에서 왼쪽부터 0번 자리라고 하면 다음과 같습니다.

```text
0번 자리의 50은 4번 자리로
4번 자리의 30은 2번 자리로
2번 자리의 40은 3번 자리로
3번 자리의 10은 0번 자리로      돌아왔다: 4권인 고리, 3번

1번 자리의 20은 1번 자리로      1권인 고리, 0번
```

한 번 맞바꾸면 고리의 수는 많아야 하나 늘어납니다. 다 정렬된 모습은 1권인 고리가 N개이므로, 답은 **N에서 고리의 수를 뺀 값**입니다.

### 풀이 1. 고리 따라가기

```python
"""14차시 실습 상: 가장 적게 맞바꾸기

입력: 첫째 줄에 책의 수 N / 둘째 줄에 서로 다른 책 번호 N개
출력: 아무 두 권이나 맞바꿀 수 있을 때, 작은 번호부터 꽂기 위한 최소 횟수
"""

input()
books = list(map(int, input().split()))

# 책 번호마다 정렬한 뒤에 있어야 할 자리를 적어 둔다.
place = {book: i for i, book in enumerate(sorted(books))}

visited = set()
swaps = 0

for start in range(len(books)):
    # start 자리의 책이 가야 할 자리, 그 자리의 책이 가야 할 자리를 따라간다.
    # 언젠가 처음 자리로 돌아오며 고리 하나가 만들어진다.
    length = 0
    now = start
    while now not in visited:
        visited.add(now)
        now = place[books[now]]
        length += 1

    # 책이 L권인 고리는 L - 1번 맞바꾸면 모두 제자리를 찾는다.
    if length:
        swaps += length - 1

print(swaps)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch14/hard.py)

### 풀이 2. 선택 정렬하며 세기

```python
n = int(input())
books = list(map(int, input().split()))
swaps = 0
for i in range(n):
    smallest = books.index(min(books[i:]))
    if smallest != i:
        books[i], books[smallest] = books[smallest], books[i]
        swaps += 1
print(swaps)
```

맞바꿀 때마다 적어도 한 권이 제자리로 가서 1권짜리 고리가 됩니다. 그래서 선택 정렬은 맞바꾸는 횟수가 가장 적은 정렬입니다.

### 풀이 3. 제자리로 보내기

```python
input()
books = list(map(int, input().split()))
place = {book: i for i, book in enumerate(sorted(books))}
swaps = 0
for i in range(len(books)):
    while (target := place[books[i]]) != i:
        books[i], books[target] = books[target], books[i]
        swaps += 1
print(swaps)
```

i번째 자리에 알맞은 책이 올 때까지, 지금 있는 책을 제자리로 보냅니다. `:=`는 값을 저장하면서 바로 비교에 쓰는 표현입니다.

### 풀이 4. 정렬한 모습과 비교하기

```python
input()
books = list(map(int, input().split()))
where = {book: i for i, book in enumerate(books)}
swaps = 0
for i, right in enumerate(sorted(books)):
    wrong = books[i]
    if wrong != right:
        j = where[right]
        books[i], books[j] = right, wrong
        where[wrong] = j
        swaps += 1
print(swaps)
```

풀이 2와 같은 생각이지만, 책의 위치를 딕셔너리에 적어 두어 다시 찾지 않습니다.

풀이 1, 3, 4는 처음의 정렬 때문에 O(N log N)이고, 풀이 2는 O(N²)입니다.

### 테스트케이스

```text
[입력]
5
50 20 40 10 30
[출력]
3

[입력]
1
7
[출력]
0

[입력]
4
1 2 3 4
[출력]
0

[입력]
4
4 3 2 1
[출력]
2

[입력]
3
2 3 1
[출력]
2
```

## 스스로 점검하기

- 값을 찾아야 하는지, 위치를 찾아야 하는지 구별했나요?
- 같은 값이 있을 때도 맞게 동작하나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
