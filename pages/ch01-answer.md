먼저 스스로 풀어 본 다음에 읽으세요. 실습 문제마다 네 가지 풀이가 있습니다. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 3번 | `split()`으로 나눈 조각을 `map(int, ...)`가 하나씩 정수로 바꿉니다. 1번은 다섯 글자를 변수 세 개에 나누려다 오류가 나고, 2번은 `3 5 7` 전체를 정수 하나로 바꾸려다 오류가 납니다. 4번은 쉼표가 없어서 나누어지지 않습니다. |
| 2 | 문자열(str) | `input()`은 항상 문자열을 돌려줍니다. |
| 3 | 3번 | 문제에 없는 `답:`이 함께 출력됩니다. 나머지는 모두 `3 2`를 출력합니다. |
| 4 | `07:05` | `02d`는 두 자리로 맞추고 빈자리를 0으로 채웁니다. |
| 5 | 1번 | 조건 안에서 가장 작은 값을 시험합니다. 나머지는 조건에 어긋나므로 입력으로 주어지지 않습니다. |

## 실습 하 풀이. 학번 이름표

반과 번호를 **두 자리로 맞추는 것**이 핵심입니다. 반이 3이면 `3`이 아니라 `03`이어야 학번이 항상 다섯 자리가 됩니다.

### 풀이 1. f-string으로 자릿수 맞추기

```python
"""1차시 실습 하: 학번 이름표

입력: 첫째 줄에 학년, 반, 번호 / 둘째 줄에 이름
출력: 다섯 자리 학번과 이름을 공백 하나로 구분해 출력
"""

# 첫째 줄의 세 수를 한꺼번에 정수로 읽는다.
grade, room, number = map(int, input().split())

# 이름은 글자이므로 int로 바꾸지 않고 그대로 읽는다.
name = input()

# :02d는 "두 자리로 맞추고, 빈자리는 0으로 채우라"는 뜻이다.
# 예를 들어 3은 03이 되고, 15는 그대로 15가 된다.
print(f"{grade}{room:02d}{number:02d} {name}")
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch01/easy.py)

### 풀이 2. zfill로 0 채우기

```python
grade, room, number = input().split()
name = input()
print(grade + room.zfill(2) + number.zfill(2), name)
```

학번은 계산할 값이 아니라 이어 붙일 글자라고 보고, 문자열 그대로 다룹니다. `zfill(2)`는 길이가 2가 될 때까지 앞에 0을 채웁니다.

### 풀이 3. 자릿값으로 계산하기

```python
grade, room, number = map(int, input().split())
name = input()
print(grade * 10000 + room * 100 + number, name)
```

학년은 만의 자리, 반은 백의 자리부터 시작한다는 점을 이용합니다. 학년이 1 이상이라 맨 앞이 0이 되는 일이 없어서 쓸 수 있는 방법입니다.

### 풀이 4. 조건문으로 직접 0 붙이기

```python
def two_digits(text):
    return "0" + text if len(text) == 1 else text


grade, room, number = input().split()
name = input()
print(grade + two_digits(room) + two_digits(number), name)
```

형식 지정 방법이 기억나지 않아도 풀 수 있습니다. 같은 일을 두 번 하므로 함수로 만들었습니다.

네 풀이 모두 정해진 횟수만 계산하므로 시간복잡도는 O(1)입니다.

### 테스트케이스

```text
[입력]
2 3 15
김파이
[출력]
20315 김파이

[입력]
1 12 7
이코딩
[출력]
11207 이코딩

[입력]
3 20 40
박나무
[출력]
32040 박나무

[입력]
1 1 1
최별
[출력]
10101 최별
```

## 실습 중 풀이. 바자회 판매 금액

한 줄을 읽을 때마다 `가격 × 개수`를 더해 갑니다. 예시에서는 합계가 5000, 10000, 15000으로 커집니다.

### 풀이 1. 읽으면서 더하기

```python
"""1차시 실습 중: 바자회 판매 금액

입력: 첫째 줄에 물건 종류의 수 N / 다음 N개의 줄에 가격과 팔린 개수
출력: 전체 판매 금액
"""

# 뒤에 몇 줄이 더 나오는지 먼저 읽는다.
n = int(input())

# 지금까지 번 돈을 기억할 변수. 아직 아무것도 더하지 않았으므로 0이다.
total = 0

# 물건이 N종류이므로 한 줄 읽기를 N번 반복한다.
for _ in range(n):
    price, count = map(int, input().split())
    total += price * count  # 이 물건으로 번 돈을 더한다.

# 반복이 모두 끝난 뒤에 한 번만 출력한다.
print(total)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch01/medium.py)

### 풀이 2. 금액 목록을 만들고 sum

```python
n = int(input())
sales = []
for _ in range(n):
    price, count = map(int, input().split())
    sales.append(price * count)
print(sum(sales))
```

물건별 금액이 리스트에 남으므로, 가장 많이 번 물건을 찾는 문제로 바뀌어도 쉽게 고칠 수 있습니다.

### 풀이 3. math.prod와 제너레이터

```python
from math import prod

n = int(input())
print(sum(prod(map(int, input().split())) for _ in range(n)))
```

`prod`는 모든 수를 곱합니다. 한 줄을 읽어 곱하고 더하는 일을 한 문장으로 표현한 파이썬다운 풀이입니다.

### 풀이 4. 모든 수를 한꺼번에 읽기

```python
import sys

n, *numbers = map(int, sys.stdin.read().split())
prices = numbers[0::2]
counts = numbers[1::2]
print(sum(p * c for p, c in zip(prices, counts)))
```

입력 전체를 한 번에 읽고, 번갈아 나오는 가격과 개수를 슬라이싱으로 나눕니다. 입력이 아주 많을 때 빠르게 읽는 방법입니다.

네 풀이 모두 물건마다 한 번씩 계산하므로 시간복잡도는 O(N)입니다. N이 1,000이면 반복도 1,000번입니다.

### 테스트케이스

```text
[입력]
3
1000 5
2500 2
500 10
[출력]
15000

[입력]
1
0 30
[출력]
0

[입력]
2
100000 1000
700 0
[출력]
100000000
```

큰 입력은 [tests 폴더](https://github.com/nabilera1/kdg-sw-contest/tree/main/src/ch01/tests)에 있습니다. 첫 번째 경우에 여러 줄이 나온다면 `print`가 반복문 안에 있는 것이고, `5000`만 나온다면 `+=` 대신 `=`를 쓴 것입니다.

## 실습 상 풀이. 동아리별 모금액

이 문제의 함정은 **K가 0일 때의 빈 줄**입니다. 모금액이 없다고 그 줄을 읽지 않으면, 다음 동아리의 이름을 읽어야 할 때 빈 줄을 읽게 되어 오류가 납니다.

```text
밴드부 0        <- 이름과 횟수를 읽음
                <- 빈 줄도 꼭 읽어야 함
사진반 2        <- 그래야 다음 동아리를 바르게 읽음
```

### 풀이 1. 빈 줄까지 읽고 sum

```python
"""1차시 실습 상: 동아리별 모금액

입력: 첫째 줄에 동아리 수 T
      동아리마다 두 줄씩: "이름 모금 횟수 K", "모금액 K개"
      K가 0이면 둘째 줄은 빈 줄이다.
출력: 동아리마다 "이름 합계", 마지막 줄에 전체 합계
"""

t = int(input())
grand_total = 0  # 모든 동아리의 합계

for _ in range(t):
    # 이름은 글자로 두고, 횟수 K만 수로 쓰면 된다.
    # 이 풀이는 둘째 줄을 통째로 읽으므로 K가 필요하지 않다.
    name, _count = input().split()

    # 빈 줄에 split()을 쓰면 빈 리스트가 되고, 그 합은 0이다.
    # 그래서 K가 0인 경우를 따로 처리하지 않아도 된다.
    # K가 0이어도 빈 줄은 꼭 읽어야 다음 동아리의 줄이 밀리지 않는다.
    club_total = sum(map(int, input().split()))

    print(name, club_total)
    grand_total += club_total

print(grand_total)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch01/hard.py)

### 풀이 2. 함수로 동아리 하나씩 처리하기

```python
def read_club():
    name, _count = input().split()
    return name, sum(map(int, input().split()))


clubs = [read_club() for _ in range(int(input()))]
for name, total in clubs:
    print(name, total)
print(sum(total for _, total in clubs))
```

"동아리 하나를 읽는 일"을 함수로 떼어 냈습니다. 읽기와 출력이 나뉘어 코드가 하는 일이 잘 보입니다.

### 풀이 3. 조각을 하나씩 꺼내기

```python
import sys

tokens = iter(sys.stdin.read().split())
grand_total = 0
for _ in range(int(next(tokens))):
    name = next(tokens)
    count = int(next(tokens))
    total = sum(int(next(tokens)) for _ in range(count))
    print(name, total)
    grand_total += total
print(grand_total)
```

줄의 구분을 없애고 K를 이용해 필요한 만큼만 꺼냅니다. `split()`이 빈 줄을 없애므로 K가 0이어도 문제가 없습니다.

### 풀이 4. 홀수 줄과 짝수 줄 나누기

```python
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
heads = lines[1:2 * t + 1:2]
bodies = lines[2:2 * t + 1:2]

totals = [sum(map(int, body.split())) for body in bodies]
for head, total in zip(heads, totals):
    print(head.split()[0], total)
print(sum(totals))
```

이름이 있는 줄과 모금액이 있는 줄이 번갈아 나온다는 규칙을 이용합니다. 줄 전체를 리스트로 놓고 보면 입력의 구조가 한눈에 들어옵니다.

모금액을 한 번씩 더하므로 시간복잡도는 O(T + M)입니다. M은 모든 동아리의 모금 횟수를 더한 값입니다. M은 최대 100 × 1,000 = 100,000이므로 충분히 빠릅니다.

### 테스트케이스

첫 번째는 본문의 예시입니다. 다음은 모든 동아리의 K가 0인 경우입니다.

입력

```text
2
독서반 0

과학반 0

```

출력

```text
독서반 0
과학반 0
0
```

모든 입력과 출력은 [tests 폴더](https://github.com/nabilera1/kdg-sw-contest/tree/main/src/ch01/tests)에 있습니다.

## 스스로 점검하기

- 입력, 출력, 조건을 코드보다 먼저 적었나요?
- 예시 말고 직접 만든 입력으로도 시험해 봤나요?
- 내 풀이와 가장 다른 풀이는 몇 번인가요? 그 풀이의 좋은 점을 한 문장으로 적어 보세요.
