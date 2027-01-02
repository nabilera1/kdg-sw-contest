먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 1,000원을 돌려주고 상태는 그대로 1,000원 | 2,000원은 한도 1,500원을 넘습니다. |
| 2 | 7 | 3, 9, 7, 1이 되풀이되고 2,027을 4로 나눈 나머지는 3입니다. |
| 3 | 1,000번 | 나올 수 있는 수가 0부터 999까지 1,000가지이므로, 1,001개를 늘어놓으면 반드시 겹칩니다. |
| 4 | 둘 다 아니다 | 진실파라면 거짓말을 한 것이고, 거짓파라면 진실을 말한 것입니다. 규칙에 맞는 사람은 이런 말을 할 수 없습니다. |
| 5 | 산 음료 수를 3으로 나눈 나머지 | 전체 개수가 아니라 다음 덤까지 몇 개 남았는지만 알면 됩니다. |

## 실습 하 풀이. 지금 신호등은 무슨 색

### 풀이 1. 나머지로 줄이기

```python
"""33차시 실습 하: 지금 신호등은 무슨 색

입력: 첫째 줄에 초록, 노랑, 빨강이 켜져 있는 시간(초) / 둘째 줄에 지난 시간 T(초)
출력: T초 뒤의 색(GREEN, YELLOW, RED)과 그 색이 바뀔 때까지 남은 시간
"""

green, yellow, red = map(int, input().split())
# 세 색이 한 바퀴 돌면 처음과 같으므로, 나머지만 보면 된다.
t = int(input()) % (green + yellow + red)

if t < green:
    print("GREEN", green - t)
elif t < green + yellow:
    print("YELLOW", green + yellow - t)
else:
    print("RED", green + yellow + red - t)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch33/easy.py)

### 풀이 2. 색마다 시간 빼기

```python
times = map(int, input().split())
lights = list(zip(("GREEN", "YELLOW", "RED"), times))
t = int(input()) % sum(seconds for _, seconds in lights)
for color, seconds in lights:
    if t < seconds:
        print(color, seconds - t)
        break
    t -= seconds
```

색이 더 많아져도 코드를 고칠 필요가 없습니다.

### 풀이 3. 한 바퀴를 모두 펼치기

```python
cycle = []
for color, seconds in zip(("GREEN", "YELLOW", "RED"), map(int, input().split())):
    cycle += [(color, left) for left in range(seconds, 0, -1)]
print(*cycle[int(input()) % len(cycle)])
```

한 바퀴가 300초 이하이므로 1초마다의 상태를 모두 적어 둘 수 있습니다.

### 풀이 4. 바뀌는 시각에서 찾기

```python
from bisect import bisect_right
from itertools import accumulate

ends = list(accumulate(map(int, input().split())))   # 색마다 꺼지는 시각
t = int(input()) % ends[-1]
i = bisect_right(ends, t)
print(("GREEN", "YELLOW", "RED")[i], ends[i] - t)
```

풀이 1, 2, 4는 색이 세 가지이므로 O(1)이고, 풀이 3은 한 바퀴의 길이를 L이라고 하면 O(L)입니다.

### 테스트케이스

```text
[입력]
30 5 25
95
[출력]
RED 25

[입력]
30 5 25
0
[출력]
GREEN 30

[입력]
30 5 25
59
[출력]
RED 1

[입력]
1 1 1
1000000000000000000
[출력]
YELLOW 1
```

## 실습 중 풀이. 버튼을 아주 많이 누르기

### 풀이 1. 되풀이되는 마디 찾기

```python
"""33차시 실습 중: 버튼을 아주 많이 누르기

입력: 처음 수 X, 곱하는 수 A, 더하는 수 B, 누르는 횟수 K
출력: 버튼을 K번 누른 뒤 화면의 수 (누를 때마다 A를 곱하고 B를 더한 뒤 끝의 세 자리만 남김)
"""

x, a, b, k = map(int, input().split())

history = []    # 차례로 나온 수
first = {}      # 수마다 처음 나온 차례

while x not in first:
    first[x] = len(history)
    history.append(x)
    x = (x * a + b) % 1000

# x가 다시 나왔다. 처음 나온 곳부터 지금까지가 되풀이되는 마디이다.
start = first[x]
length = len(history) - start
print(history[k] if k < start else history[start + (k - start) % length])
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch33/medium.py)

처음부터 마디가 시작하지 않을 수도 있습니다. 1에서 시작해 10을 곱하면 1, 10, 100, 0, 0, 0, …이므로 마디는 네 번째 수에서 시작합니다.

### 풀이 2. 두 배씩 늘린 표

```python
x, a, b, k = map(int, input().split())
jump = [(v * a + b) % 1000 for v in range(1000)]   # 한 번 눌렀을 때
while k:
    if k & 1:
        x = jump[x]
    jump = [jump[jump[v]] for v in range(1000)]    # 1번, 2번, 4번, 8번, ...
    k >>= 1
print(x)
```

23차시의 빠른 거듭제곱과 같은 생각입니다. 곱하고 더하는 규칙이 아니라 어떤 규칙이어도 쓸 수 있습니다.

### 풀이 3. 버튼 여러 번을 하나의 식으로

```python
x, a, b, k = map(int, input().split())
p, q = 1, 0                # 지금까지 모은 식: x -> p x + q
while k:
    if k & 1:
        p, q = p * a % 1000, (q * a + b) % 1000
    a, b = a * a % 1000, (b * a + b) % 1000   # 같은 식을 두 번 쓴 식
    k >>= 1
print((p * x + q) % 1000)
```

"A를 곱하고 B를 더하기"를 두 번 해도 여전히 "곱하고 더하기"입니다.

### 풀이 4. 충분히 누른 뒤 마디 재기

```python
x, a, b, k = map(int, input().split())
seq = [x]
for _ in range(2000):
    seq.append((seq[-1] * a + b) % 1000)
if k >= 1000:
    # 1,000번을 누르면 반드시 마디 안에 들어와 있다.
    length = seq.index(seq[1000], 1001) - 1000
    k = 1000 + (k - 1000) % length
print(seq[k])
```

수의 종류를 S = 1,000이라고 하면 풀이 1과 4는 O(S), 풀이 2는 O(S log K), 풀이 3은 O(log K)입니다.

### 테스트케이스

```text
[입력]
7 3 4 5
[출력]
185

[입력]
500 1 0 1000000000000000000
[출력]
500

[입력]
1 10 0 1000000000000000000
[출력]
0

[입력]
999 7 13 0
[출력]
999
```

## 실습 상 풀이. 진실파와 거짓파

### 풀이 1. 모든 경우 확인하기

```python
"""33차시 실습 상: 진실만 말하는 사람과 거짓만 말하는 사람

입력: 첫째 줄에 사람 수 N과 말의 수 M / 다음 M개의 줄에 A B T (A가 "B는 진실파(1) 또는 거짓파(0)"라고 말함)
출력: 말과 어긋나지 않는 경우의 수와, 그중 진실파가 가장 많을 때의 수 (없으면 0 0)
"""

n, m = map(int, input().split())
words = [tuple(map(int, input().split())) for _ in range(m)]

count = most = 0
for mask in range(1 << n):  # 켜진 비트가 진실파이다.
    honest = [mask >> i & 1 for i in range(n)]
    # 진실파의 말은 사실이고, 거짓파의 말은 사실이 아니어야 한다.
    if all((honest[b - 1] == t) == honest[a - 1] for a, b, t in words):
        count += 1
        most = max(most, sum(honest))

print(count, most)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch33/hard.py)

### 풀이 2. 한 사람씩 정하며 되돌아가기

```python
n, m = map(int, input().split())
words = [[] for _ in range(n)]     # 번호가 큰 쪽이 정해질 때 확인할 말
for _ in range(m):
    a, b, t = map(int, input().split())
    words[max(a, b) - 1].append((a - 1, b - 1, t))

honest = []
results = []


def decide(person):
    if person == n:
        results.append(sum(honest))
        return
    for choice in (0, 1):
        honest.append(choice)
        if all((honest[b] == t) == honest[a] for a, b, t in words[person]):
            decide(person + 1)
        honest.pop()


decide(0)
print(len(results), max(results, default=0))
```

모순이 생기면 나머지 사람은 정해 볼 필요가 없습니다.

### 풀이 3. 같은 파와 다른 파로 칠하기

```python
n, m = map(int, input().split())
links = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b, t = map(int, input().split())
    links[a].append((b, t))
    links[b].append((a, t))

side = {}
count, most = 1, 0
for start in range(1, n + 1):
    if start in side:
        continue
    side[start] = 1
    group = [start]
    for now in group:
        for other, t in links[now]:
            want = side[now] if t else 1 - side[now]
            if other not in side:
                side[other] = want
                group.append(other)
            elif side[other] != want:
                count = 0
    ones = sum(side[p] for p in group)
    count *= 2
    most += max(ones, len(group) - ones)
print(count, most if count else 0)
```

A가 "B는 진실파"라고 말했다면 두 사람은 **같은 파**이고, "B는 거짓파"라고 말했다면 **다른 파**입니다. A가 진실파일 때와 거짓파일 때를 모두 따져 보면 확인할 수 있습니다. 그래서 28차시의 "두 편으로 나누기"와 같은 문제가 됩니다.

이어진 묶음마다 두 가지씩이므로 경우의 수는 2를 묶음의 수만큼 곱한 것입니다. N이 아주 커도 풀 수 있습니다.

### 풀이 4. 묶음을 합치기

```python
n, m = map(int, input().split())
groups = {p: [{p}, set()] for p in range(1, n + 1)}   # [p와 같은 파, p와 다른 파]
possible = True
for _ in range(m):
    a, b, t = map(int, input().split())
    same, other = groups[a]
    near, away = groups[b] if t else groups[b][::-1]
    if near is other or (a == b and not t):
        possible = False
    elif near is not same:
        same |= near
        other |= away
        for p in near | away:
            groups[p] = [same, other] if p in same else [other, same]
if possible:
    unique = {min(s | o): max(len(s), len(o)) for s, o in groups.values()}
    print(2 ** len(unique), sum(unique.values()))
else:
    print(0, 0)
```

사람마다 "나와 같은 파"와 "나와 다른 파"의 모음을 들고 있다가, 말을 들을 때마다 두 묶음을 합칩니다.

풀이 1은 O(2ᴺ × (N + M))입니다. 풀이 2는 가장 나쁠 때 풀이 1과 비슷하지만 대개 훨씬 빠릅니다. 풀이 3은 O(N + M), 풀이 4는 합칠 때마다 묶음을 옮기므로 O(N² + M)입니다.

### 테스트케이스

```text
[입력]
3 2
1 2 0
2 3 0
[출력]
2 2

[입력]
1 1
1 1 0
[출력]
0 0

[입력]
2 0
[출력]
4 2

[입력]
3 3
1 2 0
2 3 0
3 1 0
[출력]
0 0

[입력]
2 1
1 2 1
[출력]
2 2
```

## 스스로 점검하기

- 상태와 행동의 표에 빈칸이 없나요?
- 마디가 처음부터 시작하지 않는 경우를 시험했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
