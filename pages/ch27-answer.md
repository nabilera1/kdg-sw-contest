먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 점은 역, 선은 바로 이어진 두 역 사이의 구간 | 무엇을 물어보는지에 따라 다르게 정할 수도 있습니다. |
| 2 | 14 | 선 하나가 두 번 세어집니다. |
| 3 | 인접 리스트 | 행렬은 칸이 1억 개나 필요합니다. |
| 4 | 1번 | 방향이 있으므로 한쪽에만 적습니다. |
| 5 | 없다 | 차수의 합이 짝수이므로 홀수인 점은 짝수 개여야 합니다. |

## 실습 하 풀이. 아직 모르는 사이

### 풀이 1. 전체에서 빼기

```python
"""27차시 실습 하: 아직 모르는 사이

입력: 첫째 줄에 사람 수 N과 아는 사이의 수 M / 다음 M개의 줄에 아는 두 사람
출력: 아직 서로 모르는 두 사람의 짝의 수
"""

n, m = map(int, input().split())

# 모든 짝의 수에서 이미 아는 짝의 수를 뺀다. 누가 누구를 아는지는 볼 필요가 없다.
print(n * (n - 1) // 2 - m)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch27/easy.py)

### 풀이 2. 인접 행렬에서 0 세기

```python
n, m = map(int, input().split())
know = [[False] * n for _ in range(n)]
for _ in range(m):
    a, b = map(int, input().split())
    know[a - 1][b - 1] = know[b - 1][a - 1] = True
print(sum(not know[i][j] for i in range(n) for j in range(i)))
```

대각선 아래쪽만 보면 짝을 한 번씩만 셉니다.

### 풀이 3. 모든 짝의 집합에서 빼기

```python
from itertools import combinations

n, m = map(int, input().split())
unknown = set(combinations(range(1, n + 1), 2))
for _ in range(m):
    unknown.discard(tuple(sorted(map(int, input().split()))))
print(len(unknown))
```

모르는 짝이 **누구인지**까지 알 수 있습니다.

### 풀이 4. 사람마다 모르는 사람 세기

```python
n, m = map(int, input().split())
strangers = [n - 1] * (n + 1)
for _ in range(m):
    for person in map(int, input().split()):
        strangers[person] -= 1
print(sum(strangers[1:]) // 2)
```

차수를 이용했습니다. 한 짝이 두 번 세어지므로 2로 나눕니다.

풀이 1은 O(1), 풀이 4는 O(N + M), 풀이 2와 3은 O(N² + M)입니다.

### 테스트케이스

```text
[입력]
4 3
1 2
2 3
1 4
[출력]
3

[입력]
2 1
1 2
[출력]
0

[입력]
3 0
[출력]
3
```

## 실습 중 풀이. 친구 추천하기

### 풀이 1. 친구의 친구를 세기

```python
"""27차시 실습 중: 친구 추천하기

입력: 첫째 줄에 N, M, K / 다음 M개의 줄에 친구인 두 사람
출력: K번의 친구가 아니지만 함께 아는 친구가 있는 사람을, 함께 아는 친구가 많은 순서로 (없으면 -1)
"""
from collections import Counter

n, m, me = map(int, input().split())
friends = [set() for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].add(b)
    friends[b].add(a)

# 친구의 친구를 만날 때마다 1씩 센다. 그 횟수가 함께 아는 친구의 수이다.
common = Counter(person for friend in friends[me] for person in friends[friend])

# 나 자신과 이미 친구인 사람은 추천하지 않는다.
candidates = [person for person in common if person != me and person not in friends[me]]
candidates.sort(key=lambda person: (-common[person], person))

print(*(candidates or [-1]))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch27/medium.py)

### 풀이 2. 사람마다 교집합 구하기

```python
n, m, me = map(int, input().split())
friends = [set() for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].add(b)
    friends[b].add(a)

result = []
for person in range(1, n + 1):
    shared = len(friends[me] & friends[person])
    if shared and person != me and person not in friends[me]:
        result.append((-shared, person))
print(*([person for _, person in sorted(result)] or [-1]))
```

### 풀이 3. 인접 행렬의 두 줄 비교하기

```python
n, m, me = map(int, input().split())
link = [[0] * (n + 1) for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    link[a][b] = link[b][a] = 1

shared = [sum(x * y for x, y in zip(link[me], row)) for row in link]
people = [p for p in range(1, n + 1) if shared[p] and p != me and not link[me][p]]
print(*(sorted(people, key=lambda p: -shared[p]) or [-1]))
```

두 줄에서 같은 자리가 모두 1이면 함께 아는 친구입니다. 번호 순서로 만든 리스트를 안정 정렬하므로 같은 수이면 번호가 작은 사람이 앞에 남습니다.

### 풀이 4. 많은 수부터 묶음으로 나누기

```python
n, m, me = map(int, input().split())
friends = {p: [] for p in range(1, n + 1)}
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].append(b)
    friends[b].append(a)

count = [0] * (n + 1)
for friend in friends[me]:
    for person in friends[friend]:
        count[person] += 1
for person in [me, *friends[me]]:
    count[person] = 0

groups = [[] for _ in range(n + 1)]
for person, shared in enumerate(count):
    groups[shared].append(person)
answer = [person for shared in range(n, 0, -1) for person in groups[shared]]
print(*(answer or [-1]))
```

추천하지 않을 사람의 수를 0으로 지우고, 함께 아는 친구의 수가 같은 사람끼리 모았습니다. 정렬을 쓰지 않습니다.

풀이 1과 4는 친구의 친구만 보므로 O(N + M)이고, 풀이 1은 정렬이 더 듭니다. 풀이 2와 3은 O(N²)입니다.

### 테스트케이스

```text
[입력]
6 6 1
1 2
1 3
2 4
3 4
3 5
5 6
[출력]
4 5

[입력]
3 1 1
1 2
[출력]
-1

[입력]
3 3 1
1 2
2 3
1 3
[출력]
-1
```

## 실습 상 풀이. 삼총사 세기

### 풀이 1. 친구인 짝마다 함께 아는 친구 세기

```python
"""27차시 실습 상: 삼총사 세기

입력: 첫째 줄에 사람 수 N과 친구 관계의 수 M / 다음 M개의 줄에 친구인 두 사람
출력: 셋이 모두 서로 친구인 모임의 수
"""

n, m = map(int, input().split())
friends = [set() for _ in range(n + 1)]
pairs = []
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].add(b)
    friends[b].add(a)
    pairs.append((a, b))

# 친구인 두 사람마다 함께 아는 친구를 세면, 그 셋이 삼총사이다.
found = sum(len(friends[a] & friends[b]) for a, b in pairs)

# 삼총사 하나에는 친구인 짝이 셋 있어서 세 번씩 세었다.
print(found // 3)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch27/hard.py)

### 풀이 2. 세 사람을 모두 골라 보기

```python
from itertools import combinations

n, m = map(int, input().split())
link = [[False] * (n + 1) for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    link[a][b] = link[b][a] = True
print(sum(link[a][b] and link[b][c] and link[a][c] for a, b, c in combinations(range(1, n + 1), 3)))
```

N이 100이면 161,700가지이므로 완전 탐색도 충분합니다.

### 풀이 3. 번호가 커지는 쪽으로만 가기

```python
n, m = map(int, input().split())
bigger = [set() for _ in range(n + 1)]
for _ in range(m):
    a, b = sorted(map(int, input().split()))
    bigger[a].add(b)
print(sum(len(bigger[a] & bigger[b]) for a in range(1, n + 1) for b in bigger[a]))
```

a < b < c인 경우만 세므로 나누지 않아도 됩니다.

### 풀이 4. 비트로 친구 목록 나타내기

```python
n, m = map(int, input().split())
friends = [0] * (n + 1)
total = 0
for _ in range(m):
    a, b = map(int, input().split())
    total += (friends[a] & friends[b]).bit_count()
    friends[a] |= 1 << b
    friends[b] |= 1 << a
print(total)
```

새 짝이 생길 때마다, 이미 함께 아는 친구의 수만큼 삼총사가 새로 생깁니다. 마지막 짝이 이어지는 순간에만 세므로 한 번씩만 셉니다.

풀이 2는 O(N³)이고, 나머지는 짝마다 두 목록을 비교하므로 O(N × M)입니다. 풀이 4의 비교는 수 하나의 계산이라 아주 빠릅니다.

### 테스트케이스

```text
[입력]
5 6
1 2
2 3
1 3
3 4
4 5
3 5
[출력]
2

[입력]
4 6
1 2
1 3
1 4
2 3
2 4
3 4
[출력]
4

[입력]
3 2
1 2
2 3
[출력]
0
```

## 스스로 점검하기

- 무엇이 점이고 무엇이 선인지 말할 수 있나요?
- 이웃이 하나도 없는 점도 바르게 처리하나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
