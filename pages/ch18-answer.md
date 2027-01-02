먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `permutations` | 누가 회장이고 누가 부회장인지에 따라 다른 경우입니다. 모두 20가지입니다. |
| 2 | 1,024가지 | 2의 10제곱입니다. |
| 3 | 6줄 | 네 개 중 두 개를 고르는 경우의 수와 같습니다. |
| 4 | 3번 | 15!은 약 1조 3천억입니다. |
| 5 | 0 | 오른쪽으로 한 칸 옮기면 이진수 10이 되고, 마지막 비트는 0입니다. |

## 실습 하 풀이. 비밀번호 후보

### 풀이 1. 만 개를 모두 확인하기

```python
"""18차시 실습 하: 비밀번호 후보

입력: 숫자의 합 S와 나누는 수 K
출력: 0000부터 9999 중 네 숫자의 합이 S이고 K의 배수인 번호의 수
"""

digit_sum, k = map(int, input().split())
count = 0

for number in range(10_000):
    # 앞의 0은 합에 영향을 주지 않으므로 수를 그대로 글자로 바꾸어도 된다.
    if number % k == 0 and sum(map(int, str(number))) == digit_sum:
        count += 1

print(count)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch18/easy.py)

### 풀이 2. 자리마다 숫자 정하기

```python
from itertools import product

digit_sum, k = map(int, input().split())
count = 0
for a, b, c, d in product(range(10), repeat=4):
    if a + b + c + d == digit_sum and (a * 1000 + b * 100 + c * 10 + d) % k == 0:
        count += 1
print(count)
```

### 풀이 3. K의 배수만 보기

```python
digit_sum, k = map(int, input().split())


def add_digits(number):
    total = 0
    while number:
        number, digit = divmod(number, 10)
        total += digit
    return total


print(sum(add_digits(number) == digit_sum for number in range(0, 10_000, k)))
```

`range`의 간격을 K로 하면 배수가 아닌 수는 처음부터 만들지 않습니다.

### 풀이 4. 마지막 자리는 계산으로

```python
digit_sum, k = map(int, input().split())
count = 0
for front in range(1000):
    last = digit_sum - sum(map(int, str(front)))
    if 0 <= last <= 9 and (front * 10 + last) % k == 0:
        count += 1
print(count)
```

앞의 세 자리를 정하면 마지막 자리는 하나로 정해집니다. 확인할 경우가 만 개에서 천 개로 줄어듭니다.

번호의 가짓수를 P라고 하면 풀이 1과 2는 O(P), 풀이 3은 O(P ÷ K), 풀이 4는 O(P ÷ 10)입니다. 여기서는 모두 순식간에 끝나므로 읽기 쉬운 것이 가장 좋습니다.

### 테스트케이스

```text
[입력]
3 100
[출력]
4

[입력]
0 7
[출력]
1

[입력]
36 9
[출력]
1

[입력]
36 2
[출력]
0
```

## 실습 중 풀이. 비슷한 두 팀

### 풀이 1. 한 팀을 고르는 모든 경우

```python
"""18차시 실습 중: 비슷한 두 팀

입력: 첫째 줄에 사람 수 N (짝수) / 둘째 줄에 실력 점수 N개
출력: 같은 인원의 두 팀으로 나눌 때, 점수 합의 차이의 최솟값
"""
from itertools import combinations

n = int(input())
skills = list(map(int, input().split()))
total = sum(skills)

# 한 팀의 합을 x라고 하면 다른 팀은 total - x이므로 차이는 |total - 2x|이다.
# 한 팀만 고르면 나머지는 저절로 정해진다.
print(min(abs(total - 2 * sum(team)) for team in combinations(skills, n // 2)))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch18/medium.py)

### 풀이 2. 첫 사람은 가 팀으로 고정하기

```python
from itertools import combinations

n = int(input())
first, *others = map(int, input().split())
total = first + sum(others)
best = total
for team in combinations(others, n // 2 - 1):
    best = min(best, abs(total - 2 * (first + sum(team))))
print(best)
```

가 팀과 나 팀의 이름을 바꾸어도 같은 나누기입니다. 첫 사람의 팀을 고정하면 같은 것을 두 번 보지 않아 절반만 확인합니다.

### 풀이 3. 비트로 팀 나타내기

```python
n = int(input())
skills = list(map(int, input().split()))
total = sum(skills)
best = total
for choice in range(1 << n):
    if choice.bit_count() == n // 2:
        team = sum(skills[i] for i in range(n) if choice >> i & 1)
        best = min(best, abs(total - 2 * team))
print(best)
```

`bit_count()`는 1인 비트의 수를 세며, 파이썬 3.10부터 쓸 수 있습니다.

### 풀이 4. 가능한 합을 모으기

```python
n = int(input())
skills = list(map(int, input().split()))
sums = [{0}] + [set() for _ in range(n // 2)]
for skill in skills:
    for size in range(n // 2, 0, -1):
        sums[size] |= {s + skill for s in sums[size - 1]}
total = sum(skills)
print(min(abs(total - 2 * s) for s in sums[n // 2]))
```

`sums[3]`은 세 명으로 만들 수 있는 합의 모음입니다. 같은 합이 여러 번 나와도 한 번만 기억합니다. 24차시에서 배울 동적 계획법의 생각입니다.

풀이 1과 2의 경우의 수는 N명 중 절반을 고르는 수이고 N = 14이면 3,432가지입니다. 풀이 3은 O(2의 N제곱 × N)으로 16,384가지를 봅니다. 풀이 4는 가능한 합의 가짓수를 S라고 하면 O(N² × S)입니다.

### 테스트케이스

```text
[입력]
4
3 9 4 6
[출력]
2

[입력]
2
10 3
[출력]
7

[입력]
6
1 2 3 4 5 100
[출력]
91
```

## 실습 상 풀이. 모든 전등 켜기

스위치를 누르는 순서는 결과에 영향을 주지 않고, 두 번 누르면 원래대로 돌아옵니다. 그래서 스위치마다 **누른다, 안 누른다** 두 가지만 정하면 됩니다. 12개이면 4,096가지입니다.

```text
전등      4 3 2 1
스위치 1  0 0 1 1
스위치 2  1 1 0 0
둘 다     1 1 1 1     서로 다르면 1, 같으면 0 (XOR, ^)
```

### 풀이 1. 모든 부분집합을 비트로

```python
"""18차시 실습 상: 모든 전등 켜기

입력: 첫째 줄에 전등의 수 N과 스위치의 수 M / 다음 M개의 줄에 스위치가 바꾸는 전등의 수와 번호들
출력: 모두 꺼진 전등을 모두 켜기 위해 누를 스위치의 최소 개수 (불가능하면 -1)
"""

n, m = map(int, input().split())

# 전등 i를 i번째 자리의 비트로 나타낸다. 스위치 하나가 수 하나가 된다.
switches = []
for _ in range(m):
    _, *lamps = map(int, input().split())
    switches.append(sum(1 << (lamp - 1) for lamp in lamps))

all_on = (1 << n) - 1  # 모든 비트가 1인 수
best = -1

# 스위치를 두 번 누르면 누르지 않은 것과 같다. 누른다, 안 누른다만 정하면 된다.
for choice in range(1 << m):
    lights = 0
    for i, switch in enumerate(switches):
        if choice >> i & 1:
            lights ^= switch  # 켜진 것은 꺼지고, 꺼진 것은 켜진다.

    pressed = choice.bit_count()
    if lights == all_on and (best == -1 or pressed < best):
        best = pressed

print(best)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch18/hard.py)

### 풀이 2. 적게 누르는 경우부터 보기

```python
from functools import reduce
from itertools import combinations
from operator import xor

n, m = map(int, input().split())
switches = []
for _ in range(m):
    _, *lamps = map(int, input().split())
    switches.append(sum(1 << (lamp - 1) for lamp in lamps))


def solve():
    for size in range(1, m + 1):
        for chosen in combinations(switches, size):
            if reduce(xor, chosen) == (1 << n) - 1:
                return size
    return -1


print(solve())
```

한 개, 두 개의 순서로 보므로 처음 찾은 답이 곧 최소입니다.

### 풀이 3. 집합으로 전등 나타내기

```python
n, m = map(int, input().split())
switches = [set(input().split()[1:]) for _ in range(m)]
best = m + 1


def press(i, lights, count):
    global best
    if i == m:
        if len(lights) == n:
            best = min(best, count)
        return
    press(i + 1, lights, count)
    press(i + 1, lights ^ switches[i], count + 1)


press(0, set(), 0)
print(best if best <= m else -1)
```

켜진 전등의 집합을 들고 다닙니다. 집합끼리의 `^`는 한쪽에만 있는 것을 모으므로 전등이 바뀌는 규칙과 같습니다. 함수가 자기 자신을 부르는 방법은 20차시에서 배웁니다.

### 풀이 4. 만들 수 있는 모습마다 최소 개수 적기

```python
n, m = map(int, input().split())
fewest = {0: 0}
for _ in range(m):
    _, *lamps = map(int, input().split())
    switch = sum(1 << (lamp - 1) for lamp in lamps)
    for lights, count in list(fewest.items()):
        changed = lights ^ switch
        fewest[changed] = min(fewest.get(changed, m + 1), count + 1)
print(fewest.get((1 << n) - 1, -1))
```

전등의 모습은 많아야 2의 N제곱 = 1,024가지입니다. 모습마다 가장 적게 누른 횟수만 기억하면 스위치가 많아져도 빠릅니다.

풀이 1은 O(2의 M제곱 × M), 풀이 2와 3도 가장 나쁠 때 2의 M제곱가지를 봅니다. 풀이 4는 O(M × 2의 N제곱)입니다.

### 테스트케이스

```text
[입력]
4 4
2 1 2
2 3 4
3 1 2 3
1 4
[출력]
2

[입력]
2 1
1 1
[출력]
-1

[입력]
3 3
2 1 2
2 2 3
2 1 3
[출력]
-1

[입력]
1 1
1 1
[출력]
1
```

## 스스로 점검하기

- 코드를 쓰기 전에 경우의 수를 계산했나요?
- 같은 경우를 두 번 세거나 빠뜨리지 않았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
