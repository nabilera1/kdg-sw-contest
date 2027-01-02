먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 4 | 3과 2를 꺼낸 뒤 4를 넣었으므로 가장 위는 4입니다. |
| 2 | 1, 4 | 처음에 넣은 1은 아직 꺼내지 않았습니다. |
| 3 | 3번 | 1번은 하나가 닫히지 않았고, 2번은 닫는 순서가 어긋나며, 4번은 닫는 괄호로 시작합니다. |
| 4 | 2번 | 스택이 비면 앞의 조건이 거짓이므로 뒤를 보지 않습니다. |
| 5 | 2번 | 가장 최근에 한 일부터 취소합니다. 1번은 먼저 온 것이 먼저이므로 11차시에서 배울 큐가 맞습니다. |

## 실습 하 풀이. 뒤로 가기 버튼

### 풀이 1. 지나온 화면을 스택에

```python
"""10차시 실습 하: 뒤로 가기 버튼

입력: 첫째 줄에 기록의 수 Q / 다음 Q개의 줄에 GO 화면 또는 BACK
출력: 마지막에 보고 있는 화면 (처음 화면은 HOME)
"""

screens = ["HOME"]  # 지나온 화면들. 맨 뒤가 지금 보고 있는 화면이다.

for _ in range(int(input())):
    command = input().split()
    if command[0] == "GO":
        screens.append(command[1])
    elif len(screens) > 1:
        # 처음 화면 하나만 남았으면 더 뒤로 갈 수 없다.
        screens.pop()

print(screens[-1])
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch10/easy.py)

### 풀이 2. 거꾸로 보며 취소된 화면 건너뛰기

```python
commands = [input().split() for _ in range(int(input()))]
skip = 0
answer = "HOME"
for command in reversed(commands):
    if command[0] == "BACK":
        skip += 1
    elif skip > 0:
        skip -= 1
    else:
        answer = command[1]
        break
print(answer)
```

뒤에서부터 보면 `BACK` 하나가 그보다 앞의 `GO` 하나를 취소합니다. 취소되지 않은 첫 번째 `GO`가 답입니다. 화면을 저장하지 않고도 풀립니다.

### 풀이 3. 깊이마다 화면 적어 두기

```python
screens = {0: "HOME"}
depth = 0
for _ in range(int(input())):
    command = input().split()
    if command[0] == "GO":
        depth += 1
        screens[depth] = command[1]
    else:
        depth = max(depth - 1, 0)
print(screens[depth])
```

꺼낸 화면을 지우지 않고 깊이만 바꿉니다. 새 화면으로 들어가면 그 깊이의 화면을 덮어씁니다. 스택이 안에서 하는 일과 같습니다.

### 풀이 4. 바로 전 화면을 기억하는 짝

```python
now = ("HOME", None)
for _ in range(int(input())):
    command = input().split()
    if command[0] == "GO":
        now = (command[1], now)
    elif now[1] is not None:
        now = now[1]
print(now[0])
```

화면마다 "바로 전 상태"를 함께 묶어 둡니다. 뒤로 가기는 묶어 둔 상태로 돌아가는 것입니다. 이렇게 이어진 구조를 연결 리스트라고 합니다.

네 풀이 모두 O(Q)입니다.

### 테스트케이스

```text
[입력]
6
GO 공지
GO 급식
BACK
GO 시간표
GO 과제
BACK
[출력]
시간표

[입력]
3
BACK
BACK
GO 급식
[출력]
급식

[입력]
2
GO 공지
BACK
[출력]
HOME

[입력]
1
BACK
[출력]
HOME
```

## 실습 중 풀이. 같은 구슬 없애기

`rbbrgy`에서 `bb`가 없어지면 떨어져 있던 `r` 두 개가 붙어 다시 없어집니다. 새로 이웃이 되는 것은 항상 **가장 최근에 남은 구슬**입니다.

### 풀이 1. 남은 구슬을 스택에

```python
"""10차시 실습 중: 같은 구슬 없애기

입력: 구슬의 색을 나타내는 소문자 문자열
출력: 이웃한 같은 구슬 두 개를 없애는 일을 끝까지 한 뒤 남은 구슬, 없으면 EMPTY
"""

stack = []  # 지금까지 남아 있는 구슬

for marble in input():
    if stack and stack[-1] == marble:
        # 바로 앞에 남은 구슬과 같으면 둘 다 없어진다.
        stack.pop()
    else:
        stack.append(marble)

# 빈 문자열은 거짓이므로 or 뒤의 EMPTY가 쓰인다.
print("".join(stack) or "EMPTY")
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch10/medium.py)

### 풀이 2. 없앨 것이 없을 때까지 되풀이

```python
marbles = input()
while True:
    for a, b in zip(marbles, marbles[1:]):
        if a == b:
            marbles = marbles.replace(a + b, "")
            break
    else:
        break
print(marbles or "EMPTY")
```

문제의 말을 그대로 옮긴 풀이입니다. 이웃한 같은 구슬을 찾을 때마다 처음부터 다시 봅니다.

### 풀이 3. 정규표현식으로 지우기

```python
import re

marbles = input()
changed = 1
while changed:
    marbles, changed = re.subn(r"(.)\1", "", marbles)
print(marbles or "EMPTY")
```

`(.)\1`은 같은 글자가 두 번 이어진 모양입니다. `subn`은 바꾼 결과와 바꾼 횟수를 함께 돌려주므로, 횟수가 0이 되면 끝냅니다.

### 풀이 4. 리스트 하나를 제자리에서 쓰기

```python
marbles = list(input())
top = 0
for marble in marbles:
    if top > 0 and marbles[top - 1] == marble:
        top -= 1
    else:
        marbles[top] = marble
        top += 1
print("".join(marbles[:top]) or "EMPTY")
```

앞부분을 스택으로 쓰고 `top`으로 높이를 기억합니다. `top`은 지금 읽는 위치를 앞지르지 않으므로 아직 읽지 않은 구슬을 덮어쓰지 않습니다.

구슬의 수를 L이라고 하면 풀이 1과 4는 O(L)입니다. 풀이 2와 3은 한 번에 조금씩만 없어지는 경우 최대 O(L²)이 걸립니다.

### 테스트케이스

```text
[입력]
rbbrgy
[출력]
gy

[입력]
abba
[출력]
EMPTY

[입력]
aaa
[출력]
a

[입력]
abc
[출력]
abc

[입력]
z
[출력]
z
```

## 실습 상 풀이. 전망을 가리는 건물

### 풀이 1. 답을 기다리는 건물을 스택에

```python
"""10차시 실습 상: 전망을 가리는 건물

입력: 첫째 줄에 건물의 수 N / 둘째 줄에 왼쪽부터 건물의 높이 N개
출력: 건물마다 오른쪽에서 처음 만나는 더 높은 건물의 번호, 없으면 0
"""

n = int(input())
heights = list(map(int, input().split()))

answer = [0] * n  # 찾지 못하면 0으로 남는다.
waiting = []      # 아직 더 높은 건물을 만나지 못한 건물의 인덱스

for i, height in enumerate(heights):
    # 새 건물보다 낮은 건물들은 드디어 답을 찾았다.
    # 기다리는 건물은 뒤로 갈수록 낮거나 같으므로, 맨 뒤부터 확인하면 된다.
    while waiting and heights[waiting[-1]] < height:
        answer[waiting.pop()] = i + 1  # 건물 번호는 1부터 센다.

    waiting.append(i)

print(*answer)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch10/hard.py)

높이가 `3 1 2 5 4 5`일 때의 과정입니다.

| 새 건물 | 답을 찾은 건물 | 기다리는 건물 |
|---|---|---|
| 1번 (3) | 없음 | 1 |
| 2번 (1) | 없음 | 1, 2 |
| 3번 (2) | 2번의 답은 3 | 1, 3 |
| 4번 (5) | 3번과 1번의 답은 4 | 4 |
| 5번 (4) | 없음 | 4, 5 |
| 6번 (5) | 5번의 답은 6 | 4, 6 |

### 풀이 2. 오른쪽을 하나씩 보기

```python
n = int(input())
heights = list(map(int, input().split()))
answer = []
for i in range(n):
    answer.append(next((j + 1 for j in range(i + 1, n) if heights[j] > heights[i]), 0))
print(*answer)
```

가장 먼저 떠오르는 방법입니다. 높이가 점점 낮아지는 경우에는 건물마다 끝까지 보아야 합니다.

### 풀이 3. 오른쪽부터 보며 가려진 건물 버리기

```python
n = int(input())
heights = list(map(int, input().split()))
answer = [0] * n
visible = []
for i in range(n - 1, -1, -1):
    while visible and heights[visible[-1]] <= heights[i]:
        visible.pop()
    if visible:
        answer[i] = visible[-1] + 1
    visible.append(i)
print(*answer)
```

오른쪽 끝에서부터 옵니다. 지금 건물보다 낮거나 같은 건물은, 더 왼쪽에 있는 건물에게 답이 될 수 없으므로 버립니다. 남은 것 중 맨 위가 답입니다.

### 풀이 4. 이미 구한 답으로 건너뛰기

```python
n = int(input())
heights = list(map(int, input().split())) + [float("inf")]
jump = [n] * (n + 1)
for i in range(n - 1, -1, -1):
    j = i + 1
    while heights[j] <= heights[i]:
        j = jump[j]
    jump[i] = j
print(*(0 if j == n else j + 1 for j in jump[:n]))
```

옆 건물이 나보다 낮거나 같으면, 그 건물의 답으로 바로 건너뜁니다. 그 사이의 건물은 옆 건물보다도 높지 않기 때문입니다. 맨 끝에 무한히 높은 건물을 세워 범위 확인을 없앴습니다.

풀이 2는 O(N²)이고, 나머지는 O(N)입니다. 풀이 1과 3은 `while`이 `for` 안에 있지만, 건물마다 한 번 들어가고 최대 한 번 나오므로 모두 합쳐 2N번을 넘지 않습니다. 풀이 4도 건너뛴 건물은 다시 지나가지 않으므로 전체가 O(N)입니다. N이 2,000이면 모두 통과하지만, 100,000이라면 풀이 2로는 어렵습니다.

### 테스트케이스

```text
[입력]
6
3 1 2 5 4 5
[출력]
4 3 4 0 6 0

[입력]
1
7
[출력]
0

[입력]
4
4 3 2 1
[출력]
0 0 0 0

[입력]
4
1 2 3 4
[출력]
2 3 4 0

[입력]
3
5 5 5
[출력]
0 0 0
```

## 스스로 점검하기

- 빈 스택에서 꺼내는 경우를 막았나요?
- 끝났을 때 스택에 남은 것을 확인했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
