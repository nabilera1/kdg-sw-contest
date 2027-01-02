먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 큐, 스택(또는 재귀) | 재귀는 함수를 부른 순서가 스택처럼 쌓입니다. |
| 2 | 4 | 1, 2, 3, 4, 5, 6의 순서입니다. |
| 3 | 돌고 도는 길에서 끝나지 않는다 | 같은 점을 계속 다시 넣게 됩니다. |
| 4 | 3번 | 점 하나하나가 따로 떨어진 덩어리입니다. |
| 5 | 최대 250,000번까지 깊이 들어가 `RecursionError`가 날 수 있다 | 큐나 스택을 쓰는 반복문으로 바꿉니다. |

## 실습 하 풀이. 소식이 닿는 사람

### 풀이 1. 스택으로 탐색하기

```python
"""28차시 실습 하: 소식이 닿는 사람

입력: 첫째 줄에 사람 수 N과 관계의 수 M / 다음 M개의 줄에 A B (A가 B에게 소식을 전함)
출력: 1번이 소식을 알았을 때 소식을 듣게 되는 사람의 수 (1번은 빼고 셈)
"""

n, m = map(int, input().split())
tells = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    tells[a].append(b)  # 한쪽으로만 전하므로 한 번만 적는다.

heard = {1}
stack = [1]  # 소식을 들었지만 아직 전하지 않은 사람

while stack:
    person = stack.pop()
    for other in tells[person]:
        if other not in heard:
            heard.add(other)
            stack.append(other)

print(len(heard) - 1)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch28/easy.py)

### 풀이 2. 재귀로 탐색하기

```python
n, m = map(int, input().split())
tells = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    tells[a].append(b)
heard = set()


def tell(person):
    heard.add(person)
    for other in tells[person]:
        if other not in heard:
            tell(other)


tell(1)
print(len(heard) - 1)
```

N이 300이라 깊이가 300을 넘지 않으므로 안전합니다.

### 풀이 3. 한 차례씩 넓히기

```python
n, m = map(int, input().split())
tells = [set() for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    tells[a].add(b)
heard = {1}
new = {1}
while new:
    new = set().union(*(tells[person] for person in new)) - heard
    heard |= new
print(len(heard) - 1)
```

이번 차례에 새로 들은 사람만 모아 다음 차례에 전합니다. 너비 우선 탐색을 집합으로 쓴 것이며, 몇 차례 만에 퍼지는지도 셀 수 있습니다.

### 풀이 4. 더 늘지 않을 때까지 되풀이하기

```python
n, m = map(int, input().split())
relations = [tuple(map(int, input().split())) for _ in range(m)]
heard = {1}
before = 0
while len(heard) > before:
    before = len(heard)
    heard |= {b for a, b in relations if a in heard}
print(len(heard) - 1)
```

그래프를 만들지 않고 관계 목록을 여러 번 훑습니다.

풀이 1, 2, 3은 O(N + M)입니다. 풀이 4는 가장 나쁠 때 O(N × M)이지만 코드가 짧고 N이 작으면 충분합니다.

### 테스트케이스

```text
[입력]
6 6
1 2
2 3
3 1
4 3
2 5
6 5
[출력]
3

[입력]
3 1
2 1
[출력]
0

[입력]
2 0
[출력]
0
```

## 실습 중 풀이. 물감 채우기

### 풀이 1. 너비 우선 탐색

```python
"""28차시 실습 중: 물감 채우기

입력: 첫째 줄에 N, M / 다음 N개의 줄에 그림 / 마지막 줄에 행 R, 열 C, 새 색
출력: (R, C)와 같은 색으로 이어진 칸을 모두 새 색으로 바꾼 그림
"""
from collections import deque

n, m = map(int, input().split())
picture = [list(input()) for _ in range(n)]
row, col, color = input().split()
row, col = int(row) - 1, int(col) - 1

old = picture[row][col]
if old != color:  # 같은 색이면 바꿀 것이 없다. 확인하지 않으면 끝나지 않는다.
    picture[row][col] = color
    queue = deque([(row, col)])
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            # 새 색으로 바꾼 칸은 old가 아니므로 방문 표시를 따로 할 필요가 없다.
            if 0 <= nr < n and 0 <= nc < m and picture[nr][nc] == old:
                picture[nr][nc] = color
                queue.append((nr, nc))

for line in picture:
    print("".join(line))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch28/medium.py)

### 풀이 2. 재귀로 칠하기

```python
n, m = map(int, input().split())
picture = [list(input()) for _ in range(n)]
row, col, color = input().split()
row, col = int(row) - 1, int(col) - 1
old = picture[row][col]


def paint(r, c):
    if 0 <= r < n and 0 <= c < m and picture[r][c] == old:
        picture[r][c] = color
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            paint(r + dr, c + dc)


if old != color:
    paint(row, col)
for line in picture:
    print("".join(line))
```

들어간 다음에 칠할 수 있는지 확인하므로 코드가 짧습니다. 격자가 20 × 20이라 깊이가 400 안팎을 넘지 않습니다.

### 풀이 3. 바뀐 칸을 집합으로 모으기

```python
n, m = map(int, input().split())
picture = [input() for _ in range(n)]
row, col, color = input().split()
start = (int(row) - 1, int(col) - 1)
same = {(r, c) for r in range(n) for c in range(m) if picture[r][c] == picture[start[0]][start[1]]}
area = {start}
stack = [start]
while stack:
    r, c = stack.pop()
    near = {(r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)} & same - area
    area |= near
    stack.extend(near)
for r in range(n):
    print("".join(color if (r, c) in area else picture[r][c] for c in range(m)))
```

같은 색인 칸의 집합을 먼저 만들면 판의 밖인지 따로 확인하지 않아도 됩니다.

### 풀이 4. 바뀌지 않을 때까지 훑기

```python
n, m = map(int, input().split())
picture = [list(input()) for _ in range(n)]
row, col, color = input().split()
row, col = int(row) - 1, int(col) - 1
old = picture[row][col]
area = [[False] * (m + 2) for _ in range(n + 2)]
area[row + 1][col + 1] = True
changed = True
while changed:
    changed = False
    for r in range(1, n + 1):
        for c in range(1, m + 1):
            touching = area[r - 1][c] or area[r + 1][c] or area[r][c - 1] or area[r][c + 1]
            if not area[r][c] and picture[r - 1][c - 1] == old and touching:
                area[r][c] = changed = True
for r in range(n):
    print("".join(color if area[r + 1][c + 1] else picture[r][c] for c in range(m)))
```

판의 바깥에 한 줄을 더 둘러, 가장자리를 따로 확인하지 않게 했습니다. 느리지만 그릇이 필요 없습니다.

풀이 1, 2, 3은 O(N × M)이고, 풀이 4는 가장 나쁠 때 O((N × M)²)입니다.

### 테스트케이스

```text
[입력]
4 5
AABBB
ABBAA
AAABA
BBAAA
1 1 C
[출력]
CCBBB
CBBCC
CCCBC
BBCCC

[입력]
1 1
A
1 1 A
[출력]
A

[입력]
2 2
AB
BA
1 1 B
[출력]
BB
BA
```

## 실습 상 풀이. 두 편으로 나누기

한 사람의 편을 정하면, 그 사람과 이어진 사람들의 편은 모두 저절로 정해집니다. 정하다가 어긋나면 나눌 수 없습니다.

```text
1(가) --- 2(나) --- 3(가)        1(가) --- 2(나)
                                    \      /
      나눌 수 있음                    3(?)      나눌 수 없음
```

### 풀이 1. 너비 우선 탐색으로 편 정하기

```python
"""28차시 실습 상: 두 편으로 나누기

입력: 첫째 줄에 사람 수 N과 짝의 수 M / 다음 M개의 줄에 서로 다른 편이 되고 싶은 두 사람
출력: 모두의 바람대로 두 편으로 나눌 수 있으면 YES, 없으면 NO
"""
from collections import deque

n, m = map(int, input().split())
rivals = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    rivals[a].append(b)
    rivals[b].append(a)

team = [None] * (n + 1)  # 아직 정하지 않았으면 None, 정했으면 0 또는 1


def assign(start):
    """start와 이어진 사람들의 편을 정한다. 어긋나면 False를 돌려준다."""
    team[start] = 0
    queue = deque([start])
    while queue:
        person = queue.popleft()
        for other in rivals[person]:
            if team[other] is None:
                team[other] = 1 - team[person]  # 반대편으로 보낸다.
                queue.append(other)
            elif team[other] == team[person]:   # 이미 같은 편이면 나눌 수 없다.
                return False
    return True


# 모두 이어져 있지 않을 수 있으므로 사람마다 확인한다.
possible = all(team[person] is not None or assign(person) for person in range(1, n + 1))
print("YES" if possible else "NO")
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch28/hard.py)

### 풀이 2. 재귀로 편 정하기

```python
n, m = map(int, input().split())
rivals = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    rivals[a].append(b)
    rivals[b].append(a)
team = {}


def assign(person, side):
    if person in team:
        return team[person] == side
    team[person] = side
    return all(assign(other, 1 - side) for other in rivals[person])


print("YES" if all(p in team or assign(p, 0) for p in range(1, n + 1)) else "NO")
```

이미 정해진 사람이면 지금 바라는 편과 같은지만 확인합니다.

### 풀이 3. 적의 적은 같은 편

```python
n, m = map(int, input().split())
group = list(range(2 * n + 1))


def find(x):
    while group[x] != x:
        group[x] = group[group[x]]
        x = group[x]
    return x


possible = True
for _ in range(m):
    a, b = map(int, input().split())
    group[find(a)] = find(b + n)
    group[find(b)] = find(a + n)
    if find(a) == find(b):
        possible = False
print("YES" if possible else "NO")
```

사람마다 "a의 편"을 a번으로, "a의 반대편"을 a + N번으로 둡니다. a와 b가 다른 편이면 a의 편은 b의 반대편과 같은 묶음입니다. 이렇게 묶음을 합쳐 가는 방법을 **유니온 파인드**라고 합니다. 짝이 하나씩 들어올 때마다 답을 바로 알 수 있습니다.

### 풀이 4. 거리의 홀짝 보기

```python
n, m = map(int, input().split())
pairs = [tuple(map(int, input().split())) for _ in range(m)]
links = {p: [] for p in range(1, n + 1)}
for a, b in pairs:
    links[a].append(b)
    links[b].append(a)
distance = {}
for start in links:
    if start in distance:
        continue
    distance[start] = 0
    layer = [start]
    while layer:
        following = []
        for person in layer:
            for other in links[person]:
                if other not in distance:
                    distance[other] = distance[person] + 1
                    following.append(other)
        layer = following
print("YES" if all((distance[a] + distance[b]) % 2 for a, b in pairs) else "NO")
```

먼저 모든 사람까지의 거리를 구한 다음, 짝마다 두 거리의 홀짝이 다른지 확인합니다. 거리가 짝수인 사람과 홀수인 사람이 두 편이 됩니다.

풀이 1, 2, 4는 O(N + M)이고, 풀이 3도 묶음을 찾는 일이 아주 빨라 거의 그만큼 걸립니다.

### 테스트케이스

```text
[입력]
5 4
1 2
2 3
3 4
5 1
[출력]
YES

[입력]
3 3
1 2
2 3
3 1
[출력]
NO

[입력]
4 1
3 4
[출력]
YES

[입력]
6 4
1 2
4 5
5 6
6 4
[출력]
NO
```

## 스스로 점검하기

- 방문 표시를 그릇에 넣을 때 했나요?
- 그래프가 여러 덩어리로 나뉘어 있어도 맞게 동작하나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
