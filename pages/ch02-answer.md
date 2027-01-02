먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `5 3` | 23 = 4 × 5 + 3입니다. |
| 2 | 3번 | `4728 // 100`은 47이고, 47을 10으로 나눈 나머지가 7입니다. 1번은 47, 2번은 28, 4번은 십의 자리인 2입니다. |
| 3 | 21 | 파이썬에서는 양수로 나눈 나머지가 항상 0 이상입니다. -3 = 24 × (-1) + 21입니다. |
| 4 | 3번 | 32명은 8대에 꼭 맞게 타지만 식의 값은 9입니다. 4의 배수일 때마다 한 대가 많아집니다. |
| 5 | 110 | 나머지가 0, 1, 1 순서로 나오고, 거꾸로 읽으면 110입니다. |

## 실습 하 풀이. 연필 묶음 사기

30자루가 필요하면 두 묶음(24자루)으로는 모자라므로 세 묶음을 삽니다. 몫을 **올림**해야 하는 문제입니다.

### 풀이 1. 올림 나눗셈

```python
"""2차시 실습 하: 연필 묶음 사기

입력: 필요한 연필 수 N (연필은 12자루씩 묶음으로만 판다)
출력: 사야 하는 묶음 수와 남는 연필 수
"""

n = int(input())

# 11을 더한 뒤 나누면, 12로 나누어떨어지지 않을 때만 몫이 1 커진다.
# 예: 30 -> 41 // 12 = 3,  24 -> 35 // 12 = 2
packs = (n + 11) // 12

# 산 연필에서 필요한 연필을 빼면 남는 연필이 된다.
left = packs * 12 - n

print(packs, left)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch02/easy.py)

### 풀이 2. 나머지가 있으면 한 묶음 더

```python
n = int(input())
packs, rest = divmod(n, 12)
if rest > 0:
    packs += 1
print(packs, packs * 12 - n)
```

생각한 과정을 그대로 옮긴 풀이입니다. 올림 공식이 기억나지 않을 때 쓰기 좋습니다.

### 풀이 3. 음수의 나머지 이용하기

```python
n = int(input())
left = -n % 12
print((n + left) // 12, left)
```

`-n % 12`는 N에 얼마를 더해야 12의 배수가 되는지 알려 줍니다. 그 값이 바로 남는 연필 수입니다.

### 풀이 4. 한 묶음씩 사 보기

```python
n = int(input())
packs = 0
while packs * 12 < n:
    packs += 1
print(packs, packs * 12 - n)
```

모자라면 한 묶음을 더 사는 과정을 흉내 냅니다. 반복 횟수가 묶음 수만큼 늘어납니다.

풀이 1, 2, 3의 시간복잡도는 O(1)이고, 풀이 4는 O(N)입니다.

### 테스트케이스

```text
[입력]
30
[출력]
3 6

[입력]
24
[출력]
2 0

[입력]
0
[출력]
0 0

[입력]
1
[출력]
1 11

[입력]
10000
[출력]
834 8
```

N이 24일 때 `3 12`가 나온다면 `n // 12 + 1`로 계산한 것입니다.

## 실습 중 풀이. 알람 맞추기

0시 30분에서 45분을 빼면 분으로는 -15입니다. 1440으로 나눈 나머지는 1425이고, 이것은 23시 45분입니다.

### 풀이 1. 분으로 바꾸고 나머지 구하기

```python
"""2차시 실습 중: 알람 맞추기

입력: 첫째 줄에 도착할 시각 H와 M / 둘째 줄에 준비와 이동에 걸리는 시간 T분
출력: 일어나야 하는 시각을 HH:MM으로 출력
"""

h, m = map(int, input().split())
t = int(input())

# 시와 분을 따로 빼면 받아내림이 복잡하므로, 모두 분으로 바꾼다.
wake = h * 60 + m - t

# 하루는 24 * 60 = 1440분이다.
# 파이썬에서는 음수를 1440으로 나눈 나머지도 0~1439가 되므로,
# 자정을 지나 전날이 되어도 이 한 줄로 해결된다.
wake %= 1440

# 분을 다시 시와 분으로 나눈다.
hour, minute = divmod(wake, 60)
print(f"{hour:02d}:{minute:02d}")
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch02/medium.py)

### 풀이 2. 음수이면 하루씩 더하기

```python
h, m = map(int, input().split())
t = int(input())
wake = h * 60 + m - t
while wake < 0:
    wake += 24 * 60
print(f"{wake // 60:02d}:{wake % 60:02d}")
```

전날로 넘어가면 하루를 더한다는 생각을 그대로 썼습니다. T가 하루보다 길 수 있으므로 `if`가 아니라 `while`이어야 합니다.

### 풀이 3. 시와 분을 따로 빼기

```python
h, m = map(int, input().split())
t = int(input())
borrow, minute = divmod(m - t, 60)
hour = (h + borrow) % 24
print(f"{hour:02d}:{minute:02d}")
```

`divmod(-15, 60)`은 `(-1, 45)`입니다. 몫 -1은 "한 시간을 빌려 온다"는 뜻이 됩니다. 손으로 하는 받아내림을 `divmod`가 대신합니다.

### 풀이 4. datetime 모듈

```python
from datetime import datetime, timedelta

h, m = map(int, input().split())
t = int(input())
wake = datetime(2000, 1, 20, h, m) - timedelta(minutes=t)
print(wake.strftime("%H:%M"))
```

날짜와 시각을 다루는 표준 라이브러리입니다. 날짜는 아무 날이나 정해도 됩니다. 실제 프로그램에서는 이 방법이 가장 안전합니다.

풀이 1, 3, 4의 시간복잡도는 O(1)입니다. 풀이 2는 T가 지나가는 날의 수만큼 반복합니다. T가 최대 10,000분이므로 많아야 7번입니다.

### 테스트케이스

```text
[입력]
8 20
75
[출력]
07:05

[입력]
0 30
45
[출력]
23:45

[입력]
0 0
0
[출력]
00:00

[입력]
7 0
1440
[출력]
07:00

[입력]
23 59
10000
[출력]
01:19

[입력]
6 10
370
[출력]
00:00
```

## 실습 상 풀이. 무늬 도장 번호표

B로 나눈 나머지가 오른쪽 자리부터 하나씩 나옵니다. 함정은 두 가지입니다. **순서를 뒤집어야 하고**, **N이 0일 때도 0을 출력해야** 합니다.

### 풀이 1. 나머지를 모아 뒤집기

```python
"""2차시 실습 상: 무늬 도장 번호표

입력: 번호 N과 도장의 종류 수 B
출력: 첫째 줄에 N을 B진법으로 나타낸 수, 둘째 줄에 각 자리 수의 합
"""

n, b = map(int, input().split())

digits = []  # 자리 수를 오른쪽(일의 자리)부터 모은다.

# 적어도 한 번은 실행해야 N이 0일 때도 "0"을 얻는다.
while True:
    n, digit = divmod(n, b)  # 나머지가 지금 자리의 수, 몫이 다음에 나눌 수
    digits.append(digit)
    if n == 0:
        break

# 오른쪽부터 모았으므로 뒤집어야 읽는 순서가 된다.
digits.reverse()

print("".join(map(str, digits)))
print(sum(digits))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch02/hard.py)

### 풀이 2. 문자열의 앞에 붙이기

```python
n, b = map(int, input().split())
result = str(n % b)
n //= b
while n > 0:
    result = str(n % b) + result
    n //= b
print(result)
print(sum(map(int, result)))
```

새로 구한 자리를 앞에 붙이므로 뒤집을 필요가 없습니다. 첫 자리를 반복문 앞에서 구해 N이 0인 경우도 해결했습니다.

### 풀이 3. 재귀 함수

```python
def convert(n, b):
    if n < b:
        return str(n)
    return convert(n // b, b) + str(n % b)


n, b = map(int, input().split())
result = convert(n, b)
print(result)
print(sum(map(int, result)))
```

"마지막 자리를 뺀 나머지 부분을 먼저 바꾸고, 마지막 자리를 붙인다"라는 뜻입니다. 재귀 함수는 20차시에서 자세히 배웁니다.

### 풀이 4. 가장 큰 자리부터 채우기

```python
n, b = map(int, input().split())
place = 1
while place * b <= n:
    place *= b

digits = []
while place > 0:
    digit, n = divmod(n, place)
    digits.append(digit)
    place //= b
print(*digits, sep="")
print(sum(digits))
```

13을 이진수로 바꿀 때 8, 4, 2, 1이 각각 몇 번 들어가는지 세는 방법입니다. 왼쪽 자리부터 나오므로 순서가 바로 맞습니다.

나누기를 한 번 할 때마다 N이 B분의 1로 줄어듭니다. 그래서 반복 횟수는 O(log N)입니다. N이 10억이고 B가 2여도 30번이면 끝납니다.

### 테스트케이스

```text
[입력]
13 2
[출력]
1101
3

[입력]
0 7
[출력]
0
0

[입력]
8 9
[출력]
8
8

[입력]
81 3
[출력]
10000
1

[입력]
1000000000 2
[출력]
111011100110101100101000000000
13

[입력]
1000000000 9
[출력]
2520607101
24
```

## 스스로 점검하기

- 단위를 바꾸는 문제에서 처음 값이 아니라 **남은 값**을 나누었나요?
- 나누어떨어지는 경우와 0을 시험해 봤나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
