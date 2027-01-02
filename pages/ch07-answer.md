먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `[1, 4]` | 0부터 5까지에서 3의 배수는 0과 3이고, 각각 1을 더합니다. |
| 2 | `enumerate` | `start`로 시작하는 번호를 정할 수 있습니다. |
| 3 | `[9, 2]` | `a`와 `b`는 같은 리스트입니다. |
| 4 | 2 | 짧은 쪽이 끝나면 멈춥니다. |
| 5 | 4번 | 맨 앞을 꺼내면 나머지를 모두 한 칸씩 당겨야 합니다. |

## 실습 하 풀이. 평균보다 높은 점수

### 풀이 1. 평균을 구하고 컴프리헨션으로 고르기

```python
"""7차시 실습 하: 평균보다 높은 점수

입력: 첫째 줄에 점수의 수 N / 둘째 줄에 점수 N개
출력: 평균보다 높은 점수를 입력 순서대로, 없으면 NONE
"""

n = int(input())
scores = list(map(int, input().split()))

average = sum(scores) / n

# "평균보다 높은"이므로 평균과 같은 점수는 넣지 않는다.
high = [score for score in scores if score > average]

# 빈 리스트는 거짓이므로, 하나라도 있을 때만 점수를 출력한다.
if high:
    print(*high)
else:
    print("NONE")
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch07/easy.py)

### 풀이 2. 나눗셈 없이 비교하기

```python
n = int(input())
scores = list(map(int, input().split()))
total = sum(scores)
print(*[s for s in scores if s * n > total] or ["NONE"])
```

`점수 > 합 / N`의 양쪽에 N을 곱하면 `점수 × N > 합`입니다. 실수를 쓰지 않으므로 반올림 오차를 걱정할 필요가 없습니다. `or` 뒤의 값은 앞의 리스트가 비었을 때 쓰입니다.

### 풀이 3. 반복문과 append

```python
n = int(input())
scores = list(map(int, input().split()))
average = sum(scores) / n
high = []
for score in scores:
    if score > average:
        high.append(score)
print(*high) if high else print("NONE")
```

컴프리헨션을 풀어 쓴 모습입니다. 고르는 일 말고 다른 일도 함께 해야 할 때는 이쪽이 낫습니다.

### 풀이 4. filter와 statistics

```python
from statistics import mean

input()
scores = list(map(int, input().split()))
average = mean(scores)
high = [str(s) for s in filter(lambda s: s > average, scores)]
print(" ".join(high) or "NONE")
```

`filter`는 조건이 참인 것만 남깁니다. 마지막 줄은 이은 문자열이 비었으면 `NONE`을 씁니다.

네 풀이 모두 O(N)입니다. 평균을 반복문 안에서 매번 구하면 O(N²)이 되니 조심하세요.

### 테스트케이스

```text
[입력]
5
70 80 90 60 100
[출력]
90 100

[입력]
3
50 50 50
[출력]
NONE

[입력]
1
100
[출력]
NONE

[입력]
4
0 0 0 1
[출력]
1
```

## 실습 중 풀이. 퀴즈 대결

### 풀이 1. zip으로 짝지어 세기

```python
"""7차시 실습 중: 퀴즈 대결

입력: 첫째 줄에 문제 수 N / 둘째 줄에 청팀 점수 N개 / 셋째 줄에 백팀 점수 N개
출력: 청팀이 이긴 문제 수, 백팀이 이긴 문제 수, 비긴 문제 수
"""

n = int(input())
blue = list(map(int, input().split()))
white = list(map(int, input().split()))

blue_win = white_win = draw = 0

# zip은 같은 위치에 있는 두 값을 짝지어 준다.
for b, w in zip(blue, white):
    if b > w:
        blue_win += 1
    elif b < w:
        white_win += 1
    else:
        draw += 1

print(blue_win, white_win, draw)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch07/medium.py)

### 풀이 2. True의 개수 더하기

```python
n = int(input())
blue = list(map(int, input().split()))
white = list(map(int, input().split()))
b = sum(x > y for x, y in zip(blue, white))
w = sum(x < y for x, y in zip(blue, white))
print(b, w, n - b - w)
```

비긴 문제는 전체에서 이긴 문제를 빼면 됩니다. 하나를 세지 않아도 되는 경우를 찾으면 코드가 짧아집니다.

### 풀이 3. 번호로 꺼내기

```python
n = int(input())
blue = list(map(int, input().split()))
white = list(map(int, input().split()))
result = [0, 0, 0]
for i in range(n):
    if blue[i] == white[i]:
        result[2] += 1
    else:
        result[blue[i] < white[i]] += 1
print(*result)
```

`blue[i] < white[i]`가 거짓이면 0, 참이면 1이므로 그대로 리스트의 번호가 됩니다.

### 풀이 4. Counter로 결과 모으기

```python
from collections import Counter


def judge(b, w):
    return "청" if b > w else "백" if b < w else "무"


input()
blue = map(int, input().split())
white = map(int, input().split())
count = Counter(map(judge, blue, white))
print(count["청"], count["백"], count["무"])
```

`map`에 함수와 두 자료를 주면 `zip`처럼 나란히 꺼내 함수에 넣습니다. `Counter`는 없는 것을 물으면 0을 돌려줍니다.

네 풀이 모두 O(N)입니다.

### 테스트케이스

```text
[입력]
5
3 5 2 4 1
1 5 4 2 0
[출력]
3 1 1

[입력]
1
0
0
[출력]
0 0 1

[입력]
3
1 2 3
2 3 4
[출력]
0 3 0
```

## 실습 상 풀이. 카드 구간 뒤집기

예시의 카드는 다음과 같이 바뀝니다.

```text
처음           1 2 3 4 5 6 7
2 ~ 5 뒤집기   1 5 4 3 2 6 7
4 ~ 7 뒤집기   1 5 4 7 6 2 3
```

### 풀이 1. 조각을 뒤집어 제자리에 넣기

```python
"""7차시 실습 상: 카드 구간 뒤집기

입력: 첫째 줄에 카드 수 N과 명령 수 Q / 다음 Q개의 줄에 A와 B
출력: A번째부터 B번째까지 뒤집는 일을 Q번 한 뒤의 카드
"""

n, q = map(int, input().split())
cards = list(range(1, n + 1))

for _ in range(q):
    a, b = map(int, input().split())

    # A번째 카드의 번호(인덱스)는 a - 1이다.
    # 슬라이싱은 끝을 포함하지 않으므로 B번째까지는 [a - 1:b]이다.
    # 오른쪽에서 뒤집은 조각을 만든 다음, 원래 자리에 통째로 넣는다.
    cards[a - 1:b] = cards[a - 1:b][::-1]

print(*cards)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch07/hard.py)

### 풀이 2. 양 끝을 맞바꾸며 좁히기

```python
n, q = map(int, input().split())
cards = list(range(1, n + 1))
for _ in range(q):
    left, right = (int(x) - 1 for x in input().split())
    while left < right:
        cards[left], cards[right] = cards[right], cards[left]
        left += 1
        right -= 1
print(*cards)
```

양 끝의 카드를 맞바꾸고 한 칸씩 안으로 들어옵니다. 새 리스트를 만들지 않는 방법입니다. 번호 두 개를 움직이는 이 생각은 17차시에서 다시 만납니다.

### 풀이 3. 세 조각을 이어 붙이기

```python
n, q = map(int, input().split())
cards = list(range(1, n + 1))
for _ in range(q):
    a, b = map(int, input().split())
    front, middle, back = cards[:a - 1], cards[a - 1:b], cards[b:]
    cards = front + middle[::-1] + back
print(*cards)
```

앞, 가운데, 뒤로 나누고 가운데만 뒤집습니다. 세 조각의 이름이 있어 경계를 확인하기 쉽습니다.

### 풀이 4. 자리마다 거꾸로 추적하기

```python
n, q = map(int, input().split())
commands = [tuple(map(int, input().split())) for _ in range(q)]


def card_at(position):
    for a, b in reversed(commands):
        if a <= position <= b:
            position = a + b - position
    return position


print(*(card_at(p) for p in range(1, n + 1)))
```

"마지막에 p번째에 있는 카드는 처음에 어디에 있었을까?"를 거꾸로 따라갑니다. A부터 B까지 뒤집으면 p번째는 `A + B - p`번째와 바뀝니다. 몇 자리만 궁금할 때는 이 방법이 훨씬 빠릅니다.

네 풀이 모두 가장 오래 걸릴 때 O(N × Q)입니다. 1,000 × 1,000 = 1,000,000이므로 충분합니다.

### 테스트케이스

```text
[입력]
7 2
2 5
4 7
[출력]
1 5 4 7 6 2 3

[입력]
3 1
1 3
[출력]
3 2 1

[입력]
4 2
2 2
1 1
[출력]
1 2 3 4

[입력]
5 2
1 5
1 5
[출력]
1 2 3 4 5
```

## 스스로 점검하기

- 번호가 0부터인지 1부터인지 확인했나요?
- 답이 하나도 없는 경우를 처리했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
