먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `[1, 2, -3]` | 절댓값 3, 1, 2로 비교하지만 원소는 그대로입니다. |
| 2 | `key=lambda p: (-p[0], p[1])` | 큰 것부터인 키만 부호를 바꿉니다. |
| 3 | 3번 | `sort()`는 리스트를 바꾸고 `None`을 돌려줍니다. |
| 4 | 비교한 값이 같으면 원래 순서를 지키는 정렬 | 파이썬의 `sort`와 `sorted`는 모두 안정 정렬입니다. |
| 5 | `"10"`, `"2"`, `"9"` | 글자는 첫 글자부터 비교하므로 `"1"`로 시작하는 것이 가장 앞입니다. |

## 실습 하 풀이. 정답에 가까운 순서

### 풀이 1. 튜플로 두 기준 정하기

```python
"""15차시 실습 하: 정답에 가까운 순서

입력: 첫째 줄에 사람 수 N과 정답 A / 둘째 줄에 사람들이 쓴 수 N개
출력: 정답에 가까운 것부터, 차이가 같으면 작은 수부터
"""

_, answer = map(int, input().split())
guesses = list(map(int, input().split()))

# 첫째 기준은 정답과의 차이, 둘째 기준은 수 자체이다.
guesses.sort(key=lambda x: (abs(x - answer), x))

print(*guesses)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch15/easy.py)

### 풀이 2. 정렬 두 번

```python
_, answer = map(int, input().split())
guesses = sorted(map(int, input().split()))
guesses.sort(key=lambda x: abs(x - answer))
print(*guesses)
```

덜 중요한 기준인 수의 크기로 먼저 정렬하고, 중요한 기준인 차이로 다시 정렬합니다. 안정 정렬이므로 차이가 같으면 작은 수가 앞에 남습니다.

### 풀이 3. 짝으로 만들어 정렬하기

```python
_, answer = map(int, input().split())
pairs = [(abs(x - answer), x) for x in map(int, input().split())]
print(*(x for _, x in sorted(pairs)))
```

`key`를 쓰지 않고, 비교할 값을 원소에 직접 붙였습니다.

### 풀이 4. 정답에서 양쪽으로 넓히기

```python
_, answer = map(int, input().split())
guesses = sorted(map(int, input().split()))
small = [x for x in guesses if x <= answer]
large = [x for x in guesses if x > answer][::-1]
result = []
while small and large:
    nearer = small if answer - small[-1] <= large[-1] - answer else large
    result.append(nearer.pop())
print(*result, *reversed(small), *reversed(large))
```

정답보다 작은 쪽과 큰 쪽은 각각 정답에 가까운 순서가 정해져 있습니다. 두 리스트 모두 맨 뒤가 정답에 가장 가까우므로 `pop`으로 꺼냅니다. 14차시의 두 줄 합치기와 같은 생각입니다.

모두 정렬이 들어 있어 O(N log N)입니다.

### 테스트케이스

```text
[입력]
6 50
47 60 53 50 30 47
[출력]
50 47 47 53 60 30

[입력]
1 9
3
[출력]
3

[입력]
4 5
1 2 3 4
[출력]
4 3 2 1
```

## 실습 중 풀이. 사람이 읽기 좋은 파일 순서

### 풀이 1. 글자와 수로 나누는 함수

```python
"""15차시 실습 중: 사람이 읽기 좋은 파일 순서

입력: 첫째 줄에 파일의 수 N / 다음 N개의 줄에 파일 이름 (영어 소문자 뒤에 수)
출력: 글자 부분의 사전 순서, 글자가 같으면 수가 작은 순서
"""


def split_name(name):
    """파일 이름을 (글자, 수)로 나눈다. photo10이면 ("photo", 10)."""
    letters = name.rstrip("0123456789")  # 오른쪽 끝의 숫자를 모두 떼어 낸다.
    return letters, int(name[len(letters):])


files = [input() for _ in range(int(input()))]

# 10은 글자로 비교하면 2보다 앞서지만, 수로 바꾸면 뒤에 온다.
files.sort(key=split_name)
print(*files, sep="\n")
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch15/medium.py)

### 풀이 2. 정규식으로 나누기

```python
import re

files = [input() for _ in range(int(input()))]


def split_name(name):
    letters, number = re.fullmatch(r"([a-z]+)(\d+)", name).groups()
    return letters, int(number)


print(*sorted(files, key=split_name), sep="\n")
```

정규식 `([a-z]+)(\d+)`는 "글자 한 개 이상, 그 뒤에 숫자 한 개 이상"이라는 모양을 나타냅니다.

### 풀이 3. 숫자의 길이를 기준에 넣기

```python
files = [input() for _ in range(int(input()))]


def rule(name):
    letters = name.rstrip("0123456789")
    return letters, len(name), name


print(*sorted(files, key=rule), sep="\n")
```

0으로 시작하지 않는 수는 자릿수가 많을수록 크고, 자릿수가 같으면 글자로 비교해도 크기 순서와 같습니다. 그래서 수로 바꾸지 않아도 됩니다.

### 풀이 4. 글자별로 모으기

```python
from collections import defaultdict

groups = defaultdict(list)
for _ in range(int(input())):
    name = input()
    cut = next(i for i, ch in enumerate(name) if ch.isdigit())
    groups[name[:cut]].append(int(name[cut:]))

for letters in sorted(groups):
    for number in sorted(groups[letters]):
        print(f"{letters}{number}")
```

글자가 같은 파일끼리 모은 뒤, 묶음과 묶음 안을 따로 정렬합니다. 묶음별로 무언가를 더 해야 할 때 편합니다.

모두 O(N log N)입니다. 이름의 길이는 짧다고 보고 계산에서 뺐습니다.

### 테스트케이스

```text
[입력]
5
photo10
photo2
map7
photo1
map12
[출력]
map7
map12
photo1
photo2
photo10

[입력]
1
a0
[출력]
a0

[입력]
3
ab1
a20
ab0
[출력]
a20
ab0
ab1
```

## 실습 상 풀이. 이어 붙여 가장 큰 수

두 카드의 순서만 생각해 봅시다. 3과 30이 있으면 `330`과 `303` 중 큰 쪽은 3을 앞에 둔 것입니다. 이렇게 **두 장을 이어 붙인 결과**로 누가 앞에 올지 정합니다.

이웃한 두 장의 순서가 이 기준과 반대라면, 둘을 바꾸었을 때 전체 수가 더 커집니다. 그러므로 가장 큰 수에서는 모든 이웃이 이 기준을 지킵니다.

### 풀이 1. 비교하는 함수로 정렬하기

```python
"""15차시 실습 상: 이어 붙여 가장 큰 수

입력: 첫째 줄에 카드의 수 N / 둘째 줄에 카드의 수 N개
출력: 카드를 모두 이어 붙여 만들 수 있는 가장 큰 수
"""
from functools import cmp_to_key


def compare(a, b):
    """a를 앞에 둘 때 더 크면 음수를 돌려준다. 음수이면 a가 앞에 온다."""
    return int(b + a) - int(a + b)


input()
cards = input().split()  # 이어 붙여야 하므로 문자열 그대로 둔다.

cards.sort(key=cmp_to_key(compare))

# 카드가 모두 0이면 "000"이 되므로 수로 바꾸어 0으로 만든다.
print(int("".join(cards)))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch15/hard.py)

`cmp_to_key`는 두 원소를 비교하는 함수를 `key`로 바꾸어 줍니다. 원소 하나만 보고 기준을 정하기 어려울 때 씁니다.

### 풀이 2. 길이를 맞추어 비교하기

```python
input()
cards = sorted(input().split(), key=lambda c: (c * 6)[:6], reverse=True)
print(int("".join(cards)))
```

카드를 되풀이해 이어 붙인 것끼리 비교합니다. 3은 `333333`, 30은 `303030`, 34는 `343434`가 됩니다. 카드는 세 자리까지이므로 1, 2, 3으로 모두 나누어떨어지는 여섯 자리면 충분합니다.

### 풀이 3. 분수로 비교하기

```python
from fractions import Fraction

input()
cards = input().split()
cards.sort(key=lambda c: Fraction(int(c), 10 ** len(c) - 1), reverse=True)
print(int("".join(cards)))
```

풀이 2에서 끝없이 되풀이한다고 생각하면 순환소수가 됩니다. 34는 0.343434...이고, 이것은 분수 34/99입니다. 카드의 길이가 얼마든 쓸 수 있습니다.

### 풀이 4. 맨 앞에 올 카드를 하나씩 고르기

```python
input()
cards = input().split()
result = ""
while cards:
    best = cards[0]
    for card in cards:
        if card + best > best + card:
            best = card
    cards.remove(best)
    result += best
print(int(result))
```

14차시의 선택 정렬과 같습니다. `card + best`와 `best + card`는 길이가 같으므로 문자열 그대로 비교해도 크기 비교와 결과가 같습니다.

풀이 1, 2, 3은 비교를 O(N log N)번, 풀이 4는 O(N²)번 합니다. 모든 순서를 만들어 보는 방법은 N이 10만 되어도 약 363만 가지라서 쓸 수 없습니다.

### 테스트케이스

```text
[입력]
4
3 30 34 9
[출력]
934330

[입력]
3
0 0 0
[출력]
0

[입력]
1
10
[출력]
10

[입력]
3
12 121 1
[출력]
121211
```

## 스스로 점검하기

- 모든 기준이 같을 때의 순서를 문제에서 확인했나요?
- 수를 글자인 채로 비교하고 있지는 않나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
