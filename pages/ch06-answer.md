먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `None` | 10을 출력하지만 `return`이 없으므로 `None`을 돌려줍니다. |
| 2 | 2번 | `"3 5"`는 정수 하나로 바꿀 수 없는 값입니다. |
| 3 | 3번 | 7이 답인데 2를 돌려줍니다. 2번처럼 두 수가 같으면 우연히 맞습니다. |
| 4 | 마지막 줄 | 오류의 종류와 이유가 적혀 있습니다. |
| 5 | 빈 리스트 | 길이가 0이어서 0으로 나누게 되어 `ZeroDivisionError`가 납니다. |

## 실습 하 풀이. 일교차가 가장 큰 날

예시에서 일교차는 차례로 9, 7, 10입니다. 최저 기온이 음수일 때도 빼기만 하면 됩니다.

### 풀이 1. 일교차 함수와 최댓값

```python
"""6차시 실습 하: 일교차가 가장 큰 날

입력: 첫째 줄에 날수 N / 다음 N개의 줄에 그날의 최저 기온과 최고 기온
출력: 가장 큰 일교차
"""


def gap(low, high):
    """하루의 일교차를 돌려준다."""
    return high - low


n = int(input())
best = 0  # 최고 기온은 최저 기온보다 낮지 않으므로 일교차는 0 이상이다.

for _ in range(n):
    low, high = map(int, input().split())
    best = max(best, gap(low, high))

print(best)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch06/easy.py)

### 풀이 2. 한 줄 읽기까지 함수로

```python
def read_gap():
    low, high = map(int, input().split())
    return high - low


print(max(read_gap() for _ in range(int(input()))))
```

하루를 읽어 일교차로 바꾸는 일을 함수에 맡기면, 마지막 줄은 "N번의 일교차 중 최댓값"이라는 문장이 됩니다.

### 풀이 3. 자료를 모두 모은 뒤 계산

```python
def gap(day):
    low, high = day
    return high - low


days = [tuple(map(int, input().split())) for _ in range(int(input()))]
print(gap(max(days, key=gap)))
```

`key=gap`은 일교차로 비교하라는 뜻입니다. `max`가 일교차가 가장 큰 날 자체를 돌려주므로, 그날의 기온을 묻는 문제로 바뀌어도 쓸 수 있습니다.

### 풀이 4. 정렬하기

```python
gaps = []
for _ in range(int(input())):
    low, high = map(int, input().split())
    gaps.append(high - low)
gaps.sort()
print(gaps[-1])
```

정렬하면 마지막 값이 가장 큽니다. 최댓값 하나만 필요할 때는 정렬이 더 느리지만, 결과를 확인하는 틀림없는 코드로 쓰기 좋습니다.

풀이 1, 2, 3은 O(N)이고, 풀이 4는 O(N log N)입니다.

### 테스트케이스

```text
[입력]
3
-3 6
1 8
-5 5
[출력]
10

[입력]
1
4 4
[출력]
0

[입력]
2
-50 50
0 99
[출력]
100

[입력]
2
-20 -5
-9 -1
[출력]
15
```

## 실습 중 풀이. 있는 날짜일까

확인할 일을 **윤년인가, 그달은 며칠까지인가, 있는 날짜인가**의 세 함수로 나눕니다. 각 함수를 따로 시험할 수 있습니다.

### 풀이 1. 작은 함수 세 개

```python
"""6차시 실습 중: 있는 날짜일까

입력: 연, 월, 일
출력: 달력에 있는 날짜이면 YES, 없으면 NO
"""


def is_leap(year):
    """윤년이면 True를 돌려준다."""
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0


def last_day(year, month):
    """그달의 마지막 날을 돌려준다. month는 1부터 12까지이다."""
    if month == 2:
        return 29 if is_leap(year) else 28
    if month in (4, 6, 9, 11):
        return 30
    return 31


def is_valid(year, month, day):
    """달력에 있는 날짜이면 True를 돌려준다."""
    # 달이 잘못되었으면 마지막 날을 구할 수 없으므로 먼저 걸러 낸다.
    if not 1 <= month <= 12:
        return False
    return 1 <= day <= last_day(year, month)


print("YES" if is_valid(*map(int, input().split())) else "NO")
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch06/medium.py)

### 풀이 2. 달마다의 날수를 리스트로

```python
def days_in_months(year):
    leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
    return [0, 31, 28 + leap, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


year, month, day = map(int, input().split())
valid = 1 <= month <= 12 and 1 <= day <= days_in_months(year)[month]
print("YES" if valid else "NO")
```

맨 앞에 0을 넣어 달의 번호와 리스트의 번호를 맞췄습니다. `and`는 앞이 거짓이면 뒤를 계산하지 않으므로, 13월이어도 `IndexError`가 나지 않습니다.

### 풀이 3. datetime과 예외 처리

```python
from datetime import date


def is_valid(year, month, day):
    try:
        date(year, month, day)
        return True
    except ValueError:
        return False


print("YES" if is_valid(*map(int, input().split())) else "NO")
```

`date`는 없는 날짜를 만들려고 하면 `ValueError`를 냅니다. `try`로 시도하고 `except`로 그 오류를 받아 `False`로 바꾸었습니다.

### 풀이 4. calendar 모듈

```python
from calendar import monthrange

year, month, day = map(int, input().split())
valid = month in range(1, 13) and day in range(1, monthrange(year, month)[1] + 1)
print("YES" if valid else "NO")
```

`monthrange(연, 월)`은 그달 1일의 요일과 마지막 날을 돌려줍니다. 여기서는 두 번째 값만 씁니다.

네 풀이 모두 O(1)입니다.

### 테스트케이스

```text
[입력]
2024 2 29
[출력]
YES

[입력]
2026 2 29
[출력]
NO

[입력]
2026 13 1
[출력]
NO

[입력]
2026 4 31
[출력]
NO

[입력]
2026 12 31
[출력]
YES

[입력]
2026 0 10
[출력]
NO

[입력]
2026 5 0
[출력]
NO

[입력]
1900 2 29
[출력]
NO

[입력]
2000 2 29
[출력]
YES

[입력]
1 1 1
[출력]
YES

[입력]
9999 12 32
[출력]
NO
```

## 실습 상 풀이. 간식 자판기

잔액이라는 **상태**가 명령마다 바뀝니다. 명령 하나를 처리하는 일을 함수로 떼어 내면 나머지는 단순한 반복입니다.

### 풀이 1. 명령 하나를 처리하는 함수

```python
"""6차시 실습 상: 간식 자판기

입력: 첫째 줄에 명령의 수 Q / 다음 Q개의 줄에 명령
      PUT X: X원을 넣는다, BUY P: P원짜리 간식을 산다, RETURN: 잔액을 돌려받는다
출력: BUY마다 남은 잔액 또는 FAIL, RETURN마다 돌려받은 돈
"""


def execute(balance, command):
    """명령 하나를 처리하고 (새 잔액, 출력할 말)을 돌려준다.

    출력할 것이 없으면 두 번째 값은 None이다.
    """
    name, *numbers = command.split()

    if name == "PUT":
        return balance + int(numbers[0]), None

    if name == "BUY":
        price = int(numbers[0])
        # 돈이 모자라면 잔액을 그대로 두고 실패를 알린다.
        if balance < price:
            return balance, "FAIL"
        return balance - price, balance - price

    # 남은 명령은 RETURN뿐이다. 잔액을 모두 돌려주면 0원이 된다.
    return 0, balance


balance = 0
for _ in range(int(input())):
    balance, message = execute(balance, input())
    if message is not None:  # 0원도 출력해야 하므로 None인지 확인한다.
        print(message)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch06/hard.py)

### 풀이 2. 반복문 안에서 조건으로

```python
balance = 0
for _ in range(int(input())):
    command = input().split()
    if command[0] == "PUT":
        balance += int(command[1])
    elif command[0] == "BUY":
        if int(command[1]) <= balance:
            balance -= int(command[1])
            print(balance)
        else:
            print("FAIL")
    else:
        print(balance)
        balance = 0
```

짧은 문제에서는 함수 없이 써도 괜찮습니다. 다만 명령이 늘어날수록 반복문이 길어져 읽기 어려워집니다.

### 풀이 3. 클래스로 잔액과 동작 묶기

```python
class Machine:
    def __init__(self):
        self.balance = 0

    def put(self, amount):
        self.balance += int(amount)

    def buy(self, price):
        if self.balance < int(price):
            return "FAIL"
        self.balance -= int(price)
        return self.balance

    def give_back(self):
        money, self.balance = self.balance, 0
        return money


machine = Machine()
actions = {"PUT": machine.put, "BUY": machine.buy, "RETURN": machine.give_back}
for _ in range(int(input())):
    name, *args = input().split()
    result = actions[name](*args)
    if result is not None:
        print(result)
```

잔액과 잔액을 바꾸는 동작을 한곳에 모았습니다. 명령의 이름과 동작을 딕셔너리로 이어 주면 `if`를 길게 늘어놓지 않아도 됩니다.

### 풀이 4. match 문

```python
balance = 0
output = []
for _ in range(int(input())):
    match input().split():
        case ["PUT", amount]:
            balance += int(amount)
        case ["BUY", price] if int(price) > balance:
            output.append("FAIL")
        case ["BUY", price]:
            balance -= int(price)
            output.append(balance)
        case ["RETURN"]:
            output.append(balance)
            balance = 0
print(*output, sep="\n")
```

`match`는 명령의 모양을 그대로 적어 고르는 문법입니다. 파이썬 3.10부터 쓸 수 있으므로 대회에서 쓰는 버전을 먼저 확인하세요.

명령마다 정해진 만큼만 계산하므로 네 풀이 모두 O(Q)입니다.

### 테스트케이스

```text
[입력]
6
PUT 1000
BUY 700
BUY 500
PUT 200
BUY 500
RETURN
[출력]
300
FAIL
0
0

[입력]
2
RETURN
BUY 1
[출력]
0
FAIL

[입력]
3
PUT 500
RETURN
RETURN
[출력]
500
0

[입력]
3
PUT 100
PUT 400
BUY 500
[출력]
0
```

`BUY`에서 잔액이 꼭 맞아 0원이 되었을 때 아무것도 나오지 않는다면, `if message:`처럼 써서 0을 거짓으로 본 것입니다.

## 스스로 점검하기

- 함수의 이름만 보고 무슨 일을 하는지 알 수 있나요?
- 내 코드가 틀릴 만한 입력을 두 개 이상 만들어 봤나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
