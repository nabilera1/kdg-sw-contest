먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 멈추는 조건, 더 작은 부름 | 부를 때마다 멈추는 조건에 가까워져야 합니다. |
| 2 | 12 | 6 + 4 + 2 + 0입니다. |
| 3 | `RecursionError`가 난다 | 5, 3, 1, -1로 내려가 0을 건너뛰므로 멈추지 않습니다. `n <= 0`으로 고치면 안전합니다. |
| 4 | 2번 | 출력이 부른 뒤에 있으므로 가장 안쪽부터 나오면서 출력합니다. |
| 5 | 31번 | 2의 5제곱에서 1을 뺍니다. |

## 실습 하 풀이. 눈금 그리기

### 풀이 1. 말한 그대로 재귀로

```python
"""20차시 실습 하: 눈금 그리기

입력: 눈금의 단계 N
출력: 한 줄에 하나씩, 단계 N의 눈금 (막대의 길이만큼 -)
"""


def draw(level):
    """가운데에 길이가 level인 막대를, 양쪽에 한 단계 작은 눈금을 그린다."""
    if level == 0:
        return
    draw(level - 1)
    print("-" * level)
    draw(level - 1)


draw(int(input()))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch20/easy.py)

### 풀이 2. 리스트를 돌려주는 재귀

```python
def ruler(level):
    if level == 0:
        return []
    side = ruler(level - 1)
    return side + ["-" * level] + side


print(*ruler(int(input())), sep="\n")
```

바로 출력하지 않고 결과를 모아 돌려줍니다. 위와 아래가 같으므로 한 번만 만들어 두 번 씁니다.

### 풀이 3. 작은 눈금부터 키우기

```python
lines = []
for level in range(1, int(input()) + 1):
    lines = lines + ["-" * level] + lines
print(*lines, sep="\n")
```

같은 일을 반복문으로 아래에서부터 쌓아 올렸습니다.

### 풀이 4. 줄 번호에서 바로 구하기

```python
n = int(input())
for i in range(1, 2 ** n):
    length = 1
    while i % 2 == 0:
        i //= 2
        length += 1
    print("-" * length)
```

i번째 막대의 길이는 i를 2로 나누어떨어지게 나눌 수 있는 횟수에 1을 더한 값입니다. 1, 2, 1, 3, 1, 2, 1에서 규칙을 찾아보세요.

막대의 수가 2의 N제곱 - 1개이므로 모두 O(2의 N제곱)번 안팎의 출력을 합니다. N이 10이면 1,023줄입니다.

### 테스트케이스

```text
[입력]
3
[출력]
-
--
-
---
-
--
-

[입력]
1
[출력]
-

[입력]
2
[출력]
-
--
-
```

## 실습 중 풀이. 상자 속의 상자

### 풀이 1. 리스트로 바꾸어 재귀로 들어가기

```python
"""20차시 실습 중: 상자 속의 상자

입력: 수와 대괄호로 이루어진 한 줄 (예: [3,[1,2],[[4]]])
출력: 모든 수의 합 / 가장 깊은 곳의 깊이
"""
import json


def explore(box):
    """상자 안의 (수의 합, 깊이)를 돌려준다."""
    total, deepest = 0, 0
    for item in box:
        if isinstance(item, list):
            # 안에 든 상자도 상자이므로 같은 함수에게 맡긴다.
            inner_total, inner_depth = explore(item)
            total += inner_total
            deepest = max(deepest, inner_depth)
        else:
            total += item
    return total, deepest + 1  # 안쪽에서 가장 깊은 것에 나 자신을 더한다.


# 이 모양은 JSON의 리스트와 같으므로 json으로 읽을 수 있다.
total, depth = explore(json.loads(input()))
print(total)
print(depth)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch20/medium.py)

### 풀이 2. 합과 깊이를 나누어 구하기

```python
import json


def total(item):
    return sum(map(total, item)) if isinstance(item, list) else item


def depth(item):
    return 1 + max(map(depth, item), default=0) if isinstance(item, list) else 0


box = json.loads(input())
print(total(box))
print(depth(box))
```

함수마다 하는 일이 하나라서 읽기 쉽습니다. `default=0`은 빈 상자를 위한 값입니다.

### 풀이 3. 글자를 세며 지나가기

```python
import re

text = input()
depth = deepest = 0
for ch in text:
    if ch == "[":
        depth += 1
        deepest = max(deepest, depth)
    elif ch == "]":
        depth -= 1
print(sum(map(int, re.findall(r"\d+", text))))
print(deepest)
```

여는 괄호와 닫는 괄호의 수만 알면 지금 깊이를 알 수 있습니다. 재귀가 아예 필요 없습니다.

### 풀이 4. 스택에 넣어 하나씩 열기

```python
import json

waiting = [(json.loads(input()), 1)]
total = deepest = 0
while waiting:
    box, depth = waiting.pop()
    deepest = max(deepest, depth)
    for item in box:
        if isinstance(item, list):
            waiting.append((item, depth + 1))
        else:
            total += item
print(total)
print(deepest)
```

재귀가 안에서 쓰는 스택을 직접 만들었습니다.

글자의 수를 L이라고 하면 모두 O(L)입니다.

### 테스트케이스

```text
[입력]
[3,[1,2],[[4]]]
[출력]
10
3

[입력]
[]
[출력]
0
1

[입력]
[[],[[]],7]
[출력]
7
3

[입력]
[10,20]
[출력]
30
1
```

## 실습 상 풀이. 끝없이 커지는 별무늬

### 풀이 1. 작은 무늬를 이어 붙이기

```python
"""20차시 실습 상: 끝없이 커지는 별무늬

입력: 단계 N
출력: 단계 N의 별무늬 (한 변이 3의 N제곱)
"""


def pattern(level):
    """단계 level의 무늬를 문자열의 리스트로 돌려준다."""
    if level == 0:
        return ["*"]

    small = pattern(level - 1)
    full = [line * 3 for line in small]                       # 세 칸이 모두 찬 줄
    hole = [line + " " * len(line) + line for line in small]  # 가운데가 빈 줄
    return full + hole + full


print(*pattern(int(input())), sep="\n")
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch20/hard.py)

### 풀이 2. 반복문으로 키우기

```python
lines = ["*"]
for _ in range(int(input())):
    full = [line * 3 for line in lines]
    hole = [line + " " * len(line) + line for line in lines]
    lines = full + hole + full
print(*lines, sep="\n")
```

### 풀이 3. 칸마다 별인지 묻기

```python
def is_star(row, col):
    while row or col:
        if row % 3 == 1 and col % 3 == 1:
            return False
        row //= 3
        col //= 3
    return True


size = 3 ** int(input())
for row in range(size):
    print("".join("*" if is_star(row, col) else " " for col in range(size)))
```

어느 크기에서든 가운데 자리에 들면 빈칸입니다. 행과 열을 3으로 나누어 가며 크기마다 확인합니다. 무늬의 일부만 필요할 때 전체를 만들지 않아도 됩니다.

### 풀이 4. 판에 그려 넣기

```python
n = int(input())
size = 3 ** n
board = [[" "] * size for _ in range(size)]


def draw(row, col, length):
    if length == 1:
        board[row][col] = "*"
        return
    step = length // 3
    for i in range(3):
        for j in range(3):
            if (i, j) != (1, 1):
                draw(row + i * step, col + j * step, step)


draw(0, 0, size)
for line in board:
    print("".join(line))
```

빈 판을 준비하고, 여덟 자리에 더 작은 무늬를 그리라고 맡깁니다.

한 변의 길이를 S = 3의 N제곱이라고 하면 출력할 글자가 S²개이므로 풀이 1, 2, 4는 O(S²), 풀이 3은 O(S² × N)입니다.

### 테스트케이스

```text
[입력]
1
[출력]
***
* *
***

[입력]
0
[출력]
*
```

## 스스로 점검하기

- 가장 작은 문제에서 바로 답을 돌려주나요?
- 부를 때마다 문제가 반드시 작아지나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
