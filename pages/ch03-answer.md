먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 2번 | 13은 포함하고 19는 포함하지 않습니다. 4번은 모든 나이에서 참입니다. |
| 2 | 가 | 15는 3의 배수이기도 하고 5의 배수이기도 하지만, 처음 맞는 조건 하나만 실행합니다. |
| 3 | 참 | `(x == 1) or 2`로 읽습니다. `x == 1`은 거짓이지만 2를 참으로 봅니다. |
| 4 | 3번 | "둘 다 10보다 작다"의 반대는 "적어도 하나는 10 이상"입니다. |
| 5 | 60 | `>=` 대신 `>`를 쓰면 60점에서만 결과가 달라집니다. |

## 실습 하 풀이. 2월의 마지막 날

"4의 배수이지만 100의 배수는 아닌 해"와 "400의 배수인 해"를 `or`로 잇습니다. 1900년은 윤년이 아니고 2000년은 윤년입니다.

### 풀이 1. 조건을 그대로 식으로

```python
"""3차시 실습 하: 2월의 마지막 날

입력: 연도 Y
출력: 그해 2월의 날수 (28 또는 29)
"""

y = int(input())

# 윤년은 다음 둘 중 하나이다.
# 1) 4로 나누어떨어지고, 100으로는 나누어떨어지지 않는다.
# 2) 400으로 나누어떨어진다.
# and가 or보다 먼저 계산되지만, 괄호를 쓰면 뜻이 분명해진다.
is_leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0

print(29 if is_leap else 28)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch03/easy.py)

### 풀이 2. 가장 좁은 조건부터 차례로

```python
y = int(input())
if y % 400 == 0:
    print(29)
elif y % 100 == 0:
    print(28)
elif y % 4 == 0:
    print(29)
else:
    print(28)
```

400의 배수는 100의 배수이고, 100의 배수는 4의 배수입니다. 그래서 400, 100, 4의 순서로 확인해야 합니다.

### 풀이 3. calendar 모듈

```python
from calendar import isleap

print(28 + isleap(int(input())))
```

표준 라이브러리에 윤년을 알려 주는 함수가 있습니다. 파이썬에서 `True`는 1, `False`는 0으로 계산되므로 28에 바로 더할 수 있습니다.

### 풀이 4. 100의 배수일 때만 기준 바꾸기

```python
y = int(input())
divisor = 400 if y % 100 == 0 else 4
print(29 if y % divisor == 0 else 28)
```

100의 배수인 해는 400으로, 나머지 해는 4로 나누어 본다는 생각입니다. 조건을 두 번 나누지 않고 나눌 수만 골랐습니다.

네 풀이 모두 O(1)입니다.

### 테스트케이스

```text
[입력]
2024
[출력]
29

[입력]
2026
[출력]
28

[입력]
1900
[출력]
28

[입력]
2000
[출력]
29

[입력]
1
[출력]
28

[입력]
9999
[출력]
28

[입력]
400
[출력]
29

[입력]
25
[출력]
28
```

## 실습 중 풀이. 택배 요금 정하기

크기는 작지만 무거운 상자가 있으므로 크기와 무게를 **한꺼번에** 확인해야 합니다.

### 풀이 1. 작은 등급부터 and로 확인

```python
"""3차시 실습 중: 택배 요금 정하기

입력: 가로, 세로, 높이(cm)와 무게(kg)
출력: 택배 요금, 보낼 수 없으면 -1
"""

a, b, c, weight = map(int, input().split())
size = a + b + c

# 작은 등급부터 확인한다. 크기와 무게가 "모두" 맞아야 하므로 and를 쓴다.
# 앞 조건에서 걸리지 않았다면 그 등급에는 맞지 않는 상자이다.
if size <= 80 and weight <= 5:
    print(4000)
elif size <= 120 and weight <= 15:
    print(6000)
elif size <= 160 and weight <= 25:
    print(9000)
else:
    print(-1)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch03/medium.py)

### 풀이 2. 등급표와 반복문

```python
GRADES = [(80, 5, 4000), (120, 15, 6000), (160, 25, 9000)]

*sides, weight = map(int, input().split())
for max_size, max_weight, price in GRADES:
    if sum(sides) <= max_size and weight <= max_weight:
        print(price)
        break
else:
    print(-1)
```

규칙을 표로 떼어 내면 등급이 늘어나도 조건문을 고칠 필요가 없습니다. `for`에 붙은 `else`는 `break` 없이 끝났을 때만 실행됩니다.

### 풀이 3. 두 등급 중 큰 것 고르기

```python
def grade(value, limits):
    return sum(value > limit for limit in limits)


a, b, c, weight = map(int, input().split())
level = max(grade(a + b + c, [80, 120, 160]), grade(weight, [5, 15, 25]))
print([4000, 6000, 9000, -1][level])
```

크기와 무게의 등급을 따로 구하고 더 높은 쪽을 따릅니다. `value > limit`이 참인 개수를 세면 넘은 기준의 수, 곧 등급이 됩니다.

### 풀이 4. next와 기본값

```python
a, b, c, weight = map(int, input().split())
size = a + b + c
prices = {4000: (80, 5), 6000: (120, 15), 9000: (160, 25)}
print(next((p for p, (s, w) in prices.items() if size <= s and weight <= w), -1))
```

"조건에 맞는 첫 번째 요금, 없으면 -1"이라는 말을 한 줄로 옮겼습니다.

등급이 세 개로 정해져 있으므로 모두 O(1)입니다.

### 테스트케이스

```text
[입력]
30 20 15 7
[출력]
6000

[입력]
30 30 20 5
[출력]
4000

[입력]
30 30 21 5
[출력]
6000

[입력]
10 10 10 16
[출력]
9000

[입력]
60 60 40 25
[출력]
9000

[입력]
60 60 41 1
[출력]
-1

[입력]
1 1 1 26
[출력]
-1

[입력]
40 40 40 15
[출력]
6000
```

## 실습 상 풀이. 동아리실 예약 확인

두 시간이 겹치는 모양은 여러 가지입니다. 그러나 **겹치지 않는 모양은 두 가지뿐**입니다.

```text
내 시간              |--------|
앞에서 끝남   |------|                 b <= s
뒤에서 시작                   |-----|  a >= e
```

둘 다 아니면 겹칩니다. 뒤집으면 `b > s and a < e`입니다.

### 풀이 1. 겹치는 조건 하나로

```python
"""3차시 실습 상: 동아리실 예약 확인

입력: 첫째 줄에 내가 쓰려는 시간 S와 E / 둘째 줄에 예약 수 N
      다음 N개의 줄에 예약의 시작 A와 끝 B
출력: 겹치는 예약이 없으면 "가능", 있으면 "불가"와 겹치는 예약의 수
"""

s, e = map(int, input().split())
n = int(input())

conflicts = 0
for _ in range(n):
    a, b = map(int, input().split())

    # 두 시간이 겹치려면, 서로 상대가 끝나기 전에 시작해야 한다.
    # 끝나는 시각과 시작하는 시각이 같으면 겹치지 않으므로 <= 가 아니라 < 이다.
    if a < e and s < b:
        conflicts += 1

if conflicts == 0:
    print("가능")
else:
    print("불가", conflicts)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch03/hard.py)

### 풀이 2. 겹치지 않는 경우를 쓰고 뒤집기

```python
def overlaps(a, b, s, e):
    apart = b <= s or e <= a
    return not apart


s, e = map(int, input().split())
count = 0
for _ in range(int(input())):
    a, b = map(int, input().split())
    if overlaps(a, b, s, e):
        count += 1
print(f"불가 {count}" if count else "가능")
```

생각하기 쉬운 쪽을 먼저 쓰고 `not`으로 뒤집었습니다. 함수에 이름을 붙이니 조건의 뜻도 분명합니다.

### 풀이 3. 겹친 길이 구하기

```python
s, e = map(int, input().split())
bookings = [map(int, input().split()) for _ in range(int(input()))]
count = sum(min(b, e) - max(a, s) > 0 for a, b in bookings)
print(f"불가 {count}" if count else "가능")
```

겹친 부분은 "늦게 시작한 시각"부터 "먼저 끝난 시각"까지입니다. 그 길이가 0보다 크면 겹칩니다. 몇 분이 겹치는지도 알 수 있는 방법입니다.

### 풀이 4. 1분 단위의 집합

```python
s, e = map(int, input().split())
mine = set(range(s, e))
count = 0
for _ in range(int(input())):
    a, b = map(int, input().split())
    if not mine.isdisjoint(range(a, b)):
        count += 1
print(f"불가 {count}" if count else "가능")
```

사용하는 1분 하나하나를 집합에 넣고 공통된 원소가 있는지 봅니다. `range`는 끝을 포함하지 않으므로 끝나는 시각도 저절로 맞습니다.

풀이 1, 2, 3은 예약마다 한 번씩 비교하므로 O(N)입니다. 풀이 4는 예약마다 최대 L분을 확인하므로 O(N × L)입니다. 여기서는 L이 1,440이라 괜찮지만, 시각의 범위가 커지면 느려집니다.

### 테스트케이스

```text
[입력]
600 660
3
540 600
630 700
650 655
[출력]
불가 2

[입력]
600 660
2
540 600
660 720
[출력]
가능

[입력]
0 1440
1
700 701
[출력]
불가 1

[입력]
100 200
0
[출력]
가능

[입력]
600 660
3
600 660
500 800
610 620
[출력]
불가 3
```

## 스스로 점검하기

- 경계의 값과 그 양옆을 시험해 봤나요?
- `elif`의 순서를 바꾸면 답이 달라지나요? 달라진다면 왜 그런가요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
