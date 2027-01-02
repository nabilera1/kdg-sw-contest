먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 9까지 (소수만 보면 7까지) | 10 × 10 = 100이 97보다 큽니다. |
| 2 | (84, 30) → (30, 24) → (24, 6) → 나머지 0, 답은 6 | 나머지가 0이 될 때의 나누는 수가 답입니다. |
| 3 | 3번 | 제곱근이 자기 자신과 짝이 됩니다. |
| 4 | 6 | 3과 8은 두 번씩 나와 사라집니다. |
| 5 | 없다 | 바로 선 컵의 수는 항상 홀수라서 0이 될 수 없습니다. |

## 실습 하 풀이. 가장 큰 정사각형 타일

타일의 한 변은 W와 H를 모두 나누어떨어지게 해야 하므로, 가장 큰 것은 최대공약수입니다.

### 풀이 1. 유클리드 호제법

```python
"""26차시 실습 하: 가장 큰 정사각형 타일

입력: 바닥의 가로 W와 세로 H
출력: 남거나 겹치지 않게 깔 수 있는 가장 큰 정사각형 타일의 한 변 / 필요한 타일의 수
"""


def gcd(a, b):
    """유클리드 호제법: (a, b)의 최대공약수는 (b, a를 b로 나눈 나머지)의 것과 같다."""
    while b:
        a, b = b, a % b
    return a


width, height = map(int, input().split())
side = gcd(width, height)  # 가로와 세로를 모두 나누어떨어지게 하는 가장 큰 수

print(side)
print((width // side) * (height // side))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch26/easy.py)

### 풀이 2. math.gcd

```python
from math import gcd

width, height = map(int, input().split())
side = gcd(width, height)
print(side, width * height // side ** 2, sep="\n")
```

### 풀이 3. 큰 수부터 나누어 보기

```python
width, height = map(int, input().split())
side = min(width, height)
while width % side or height % side:
    side -= 1
print(side)
print(width // side * (height // side))
```

큰 것부터 보므로 처음 찾은 공약수가 곧 가장 큰 공약수입니다.

### 풀이 4. 정사각형을 잘라 내기

```python
width, height = map(int, input().split())
a, b = width, height
while a != b:
    if a > b:
        a -= b
    else:
        b -= a
print(a)
print(width // a * (height // a))
```

긴 쪽에서 짧은 쪽만큼 계속 잘라 냅니다. 남은 모양이 정사각형이 되면 그 한 변이 답입니다. 유클리드 호제법은 이 뺄셈을 나머지로 한 번에 하는 것입니다.

풀이 1과 2는 O(log min(W, H)), 풀이 3은 O(min(W, H))입니다. 풀이 4는 (10,000, 1) 같은 때 O(max(W, H))입니다.

### 테스트케이스

```text
[입력]
60 36
[출력]
12
15

[입력]
7 7
[출력]
7
1

[입력]
8 9
[출력]
1
72
```

## 실습 중 풀이. 열린 사물함

k번 사물함은 **k의 약수**인 학생이 바꿉니다. 처음에 닫혀 있었으므로, 약수가 홀수 개이면 열려 있습니다.

| 번호 | 바꾼 학생 | 횟수 | 마지막 |
|---|---|---|---|
| 4 | 1, 2, 4 | 3 | 열림 |
| 6 | 1, 2, 3, 6 | 4 | 닫힘 |
| 9 | 1, 3, 9 | 3 | 열림 |

### 풀이 1. 제곱수의 개수

```python
"""26차시 실습 중: 열린 사물함

입력: 사물함의 수이자 학생의 수 N
출력: 모든 학생이 지나간 뒤 열려 있는 사물함의 수
"""
from math import isqrt

n = int(input())

# k번 사물함은 k의 약수인 학생들이 여닫는다. 약수가 홀수 개이면 열려 있다.
# 약수는 (d, k // d)로 짝을 이루므로, 둘이 같은 제곱수만 홀수 개이다.
# 그러므로 N 이하의 제곱수를 세면 된다.
print(isqrt(n))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch26/medium.py)

### 풀이 2. 말한 그대로 해 보기

```python
n = int(input())
opened = [False] * (n + 1)
for student in range(1, n + 1):
    for locker in range(student, n + 1, student):
        opened[locker] = not opened[locker]
print(sum(opened))
```

N을 1부터 30까지 바꾸어 가며 열린 번호를 출력해 보면 1, 4, 9, 16, 25가 보입니다. 규칙은 이렇게 찾습니다.

### 풀이 3. 제곱수를 하나씩 세기

```python
n = int(input())
k = 1
while k * k <= n:
    k += 1
print(k - 1)
```

### 풀이 4. 홀수를 차례로 빼기

```python
n = int(input())
odd = 1
count = 0
while n >= odd:
    n -= odd
    odd += 2
    count += 1
print(count)
```

1, 1 + 3, 1 + 3 + 5는 1, 4, 9입니다. 홀수를 차례로 더하면 제곱수가 되므로, 뺄 수 있는 횟수가 답입니다.

풀이 1은 O(1)로 보아도 되고, 풀이 3과 4는 O(√N)입니다. 풀이 2는 N + N/2 + N/3 + ...번이라 O(N log N)입니다.

### 테스트케이스

```text
[입력]
10
[출력]
3

[입력]
1
[출력]
1

[입력]
100
[출력]
10

[입력]
99
[출력]
9
```

## 실습 상 풀이. 짝이 없는 두 장

예시에서 한 장뿐인 수는 4와 7입니다. 모두 XOR하면 짝이 있는 수는 사라지고 4 ^ 7만 남습니다.

```text
4 = 100
7 = 111
^ = 011     오른쪽 첫째 비트가 서로 다르다

그 비트가 1인 카드    5 9 5 7 9     →  모두 XOR하면 7
그 비트가 0인 카드    2 2 4         →  모두 XOR하면 4
```

### 풀이 1. XOR로 두 모둠 나누기

```python
"""26차시 실습 상: 짝이 없는 두 장

입력: 첫째 줄에 카드의 수 N / 둘째 줄에 카드의 수 N개 (두 수만 한 번, 나머지는 두 번씩)
출력: 한 번만 나온 두 수를 작은 것부터
"""
from functools import reduce
from operator import xor

input()
cards = list(map(int, input().split()))

# 같은 수끼리 XOR하면 0이 되므로, 모두 XOR하면 짝 없는 두 수 a ^ b만 남는다.
mixed = reduce(xor, cards)

# a와 b가 서로 다른 비트 하나를 고른다. 가장 오른쪽의 1만 남기는 식이다.
bit = mixed & -mixed

# 그 비트가 1인 카드끼리만 XOR하면 a와 b 중 하나만 남는다.
# 짝이 있는 카드는 두 장이 같은 쪽으로 가므로 사라진다.
a = reduce(xor, (card for card in cards if card & bit))
b = mixed ^ a

print(min(a, b), max(a, b))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch26/hard.py)

### 풀이 2. 개수 세기

```python
from collections import Counter

input()
count = Counter(map(int, input().split()))
print(*sorted(card for card, times in count.items() if times == 1))
```

가장 먼저 떠올리기 좋은, 읽기 쉬운 풀이입니다.

### 풀이 3. 만나면 빼기

```python
input()
alone = set()
for card in map(int, input().split()):
    alone ^= {card}
print(*sorted(alone))
```

집합에 없으면 넣고, 있으면 뺍니다. 끝까지 남은 것이 짝이 없는 카드입니다.

### 풀이 4. 정렬하고 이웃 보기

```python
input()
cards = sorted(map(int, input().split()))
answer = []
i = 0
while i < len(cards):
    if i + 1 < len(cards) and cards[i] == cards[i + 1]:
        i += 2
    else:
        answer.append(cards[i])
        i += 1
print(*answer)
```

풀이 1, 2, 3은 O(N), 풀이 4는 O(N log N)입니다. 풀이 1은 카드를 두 번 훑지만, 카드 자체 말고는 변수 몇 개만 더 쓰면 됩니다.

### 테스트케이스

```text
[입력]
8
5 9 2 5 7 2 4 9
[출력]
4 7

[입력]
2
8 3
[출력]
3 8
```

## 스스로 점검하기

- 1, 제곱수, N 자신처럼 경계에 있는 수를 확인했나요?
- 작은 수의 답을 늘어놓아 규칙을 찾아보았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
