먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 2, 5, 8 | 2부터 3씩 커지고, 10은 포함하지 않습니다. 다음 수 11은 범위를 벗어납니다. |
| 2 | `while` | 몇 번 만에 맞힐지 미리 알 수 없습니다. |
| 3 | 3 | 7, 10, 7을 셉니다. `>=`이므로 7도 포함합니다. |
| 4 | 2번 | 모두 0보다 작으므로 답이 0으로 남습니다. 0도는 기록에 없는 기온입니다. |
| 5 | `n`이 바뀌지 않아서 | `n > 0`이 계속 참입니다. 반복문 안에 `n -= 1`이 필요합니다. |

## 실습 하 풀이. 걸음 수 목표

### 풀이 1. 조건에 맞으면 1 늘리기

```python
"""4차시 실습 하: 걸음 수 목표

입력: 첫째 줄에 날수 N과 목표 K / 둘째 줄에 날마다 걸은 걸음 수 N개
출력: 목표를 달성한 날의 수
"""

n, goal = map(int, input().split())
steps = list(map(int, input().split()))

count = 0  # 지금까지 목표를 달성한 날의 수

for step in steps:
    # "목표 이상"이므로 목표와 똑같이 걸은 날도 센다.
    if step >= goal:
        count += 1

print(count)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch04/easy.py)

### 풀이 2. True를 더하기

```python
n, goal = map(int, input().split())
print(sum(step >= goal for step in map(int, input().split())))
```

`step >= goal`의 결과인 `True`는 1, `False`는 0으로 더해집니다. 개수를 셀 때 자주 쓰는 파이썬다운 방법입니다.

### 풀이 3. 조건에 맞는 것만 모아 길이 재기

```python
n, goal = map(int, input().split())
steps = map(int, input().split())
success = [step for step in steps if step >= goal]
print(len(success))
```

달성한 날의 걸음 수가 리스트에 남으므로 평균을 구하는 문제로도 쉽게 넓힐 수 있습니다.

### 풀이 4. 정렬한 뒤 위치 찾기

```python
from bisect import bisect_left

n, goal = map(int, input().split())
steps = sorted(map(int, input().split()))
print(n - bisect_left(steps, goal))
```

정렬하면 목표보다 작은 날이 모두 앞에 모입니다. 목표 K를 바꾸어 가며 여러 번 물을 때 유리합니다. 이분 탐색은 16차시에서 배웁니다.

풀이 1, 2, 3은 O(N), 풀이 4는 정렬 때문에 O(N log N)입니다.

### 테스트케이스

```text
[입력]
5 8000
7500 8000 12000 3000 9100
[출력]
3

[입력]
1 1
0
[출력]
0

[입력]
3 0
0 0 0
[출력]
3
```

## 실습 중 풀이. 가장 긴 연속 기록

기억할 값은 **지금 이어진 길이**와 **가장 긴 길이**의 두 가지입니다.

### 풀이 1. 이어지면 늘리고 끊기면 0으로

```python
"""4차시 실습 중: 가장 긴 연속 기록

입력: 날마다의 결과를 O와 X로 나타낸 문자열
출력: O가 가장 길게 이어진 날수
"""

record = input()

now = 0   # 지금 이어지고 있는 O의 수
best = 0  # 지금까지 본 가장 긴 기록

for mark in record:
    if mark == "O":
        now += 1
        # 기록이 길어질 때마다 최고 기록과 비교한다.
        # 끝난 뒤에 비교하면 마지막까지 O가 이어진 경우를 놓칠 수 있다.
        best = max(best, now)
    else:
        now = 0  # X를 만나면 처음부터 다시 센다.

print(best)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch04/medium.py)

### 풀이 2. X로 나누어 가장 긴 조각 찾기

```python
print(max(len(part) for part in input().split("X")))
```

`"OOXOOOXO"`를 `X`로 나누면 `"OO"`, `"OOO"`, `"O"`가 됩니다. 모두 `X`이면 빈 문자열만 남으므로 0이 나옵니다.

### 풀이 3. 마지막 X의 위치 기억하기

```python
best = 0
last_x = -1
for i, mark in enumerate(input()):
    if mark == "X":
        last_x = i
    best = max(best, i - last_x)
print(best)
```

지금 위치에서 마지막 `X`의 위치를 빼면 이어진 길이가 됩니다. 시작 전에 가상의 `X`가 -1에 있다고 생각합니다.

### 풀이 4. groupby로 묶기

```python
from itertools import groupby

print(max((len(list(group)) for mark, group in groupby(input()) if mark == "O"), default=0))
```

`groupby`는 이웃한 같은 글자를 한 묶음으로 만듭니다. `O`가 없으면 비교할 것이 없으므로 `default=0`이 필요합니다.

네 풀이 모두 글자를 한 번씩 보므로 O(L)입니다. L은 문자열의 길이입니다.

### 테스트케이스

```text
[입력]
OOXOOOXO
[출력]
3

[입력]
XXX
[출력]
0

[입력]
OOOO
[출력]
4

[입력]
XOXOO
[출력]
2

[입력]
O
[출력]
1
```

## 실습 상 풀이. 숫자 변신 놀이

6은 6, 3, 10, 5, 16, 8, 4, 2, 1로 바뀝니다. 규칙을 8번 썼고 가장 큰 수는 16입니다.

### 풀이 1. 횟수와 최댓값을 함께 기억하기

```python
"""4차시 실습 상: 숫자 변신 놀이

입력: 시작하는 수 X
출력: 1이 될 때까지 규칙을 쓴 횟수와, 그동안 나온 가장 큰 수
"""

x = int(input())

steps = 0
biggest = x  # 시작하는 수도 "나온 수"이므로 처음부터 넣어 둔다.

while x != 1:
    if x % 2 == 0:
        x //= 2
    else:
        x = x * 3 + 1
    steps += 1
    biggest = max(biggest, x)

print(steps, biggest)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch04/hard.py)

### 풀이 2. 나온 수를 모두 적기

```python
numbers = [int(input())]
while numbers[-1] != 1:
    x = numbers[-1]
    numbers.append(x // 2 if x % 2 == 0 else x * 3 + 1)
print(len(numbers) - 1, max(numbers))
```

과정이 모두 남아 있어 확인하기 쉽습니다. 시작하는 수까지 들어 있으므로 횟수는 길이보다 1 작습니다.

### 풀이 3. 제너레이터로 규칙만 떼어 내기

```python
def transform(x):
    yield x
    while x != 1:
        x = x // 2 if x % 2 == 0 else x * 3 + 1
        yield x


steps = -1
biggest = 0
for number in transform(int(input())):
    steps += 1
    biggest = max(biggest, number)
print(steps, biggest)
```

수를 만드는 일과 세는 일을 나누었습니다. `yield`는 값을 하나 내보내고 그 자리에서 기다립니다. 모든 수를 저장하지 않아도 됩니다.

### 풀이 4. 재귀 함수

```python
def play(x):
    if x == 1:
        return 0, 1
    steps, biggest = play(x // 2 if x % 2 == 0 else x * 3 + 1)
    return steps + 1, max(biggest, x)


print(*play(int(input())))
```

"다음 수에서 시작한 결과에 한 번을 더한다"라고 생각합니다. 이 문제의 범위에서는 횟수가 수백 번을 넘지 않아 재귀 깊이 제한에 걸리지 않습니다.

규칙을 쓴 횟수를 S라고 하면 시간복잡도는 O(S)입니다. S와 X 사이의 간단한 식은 알려져 있지 않습니다. 모든 수가 1에 도착하는지도 아직 증명되지 않은 유명한 문제입니다.

### 테스트케이스

```text
[입력]
6
[출력]
8 16

[입력]
1
[출력]
0 1

[입력]
2
[출력]
1 2

[입력]
27
[출력]
111 9232

[입력]
97
[출력]
118 9232
```

## 스스로 점검하기

- 반복하기 전에 변수를 알맞은 값으로 시작했나요?
- 마지막 자료까지 처리했는지, 한 번 더 하지는 않았는지 확인했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
