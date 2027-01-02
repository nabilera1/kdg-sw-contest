먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 먼저 끝내야 하는 일이 3개 있다 | 세 가지를 모두 마쳐야 할 수 있습니다. |
| 2 | 1 2 3 4와 1 3 2 4 | 2와 3은 서로 순서가 없습니다. |
| 3 | 3번 | 1, 2, 3이 서로를 기다립니다. 1번은 화살표가 고리를 이루지 않습니다. |
| 4 | 마친 일의 수가 전체보다 적은지 본다 | 순환에 든 일은 기다리는 수가 0이 되지 않습니다. |
| 5 | 이름이 앞선 것부터 한다는 기준을 지키지 못한다 | 규칙은 지키지만 답으로 정한 순서와 다를 수 있습니다. |

## 실습 하 풀이. 이 순서대로 해도 될까

### 풀이 1. 몇 번째인지 적어 두기

```python
"""30차시 실습 하: 이 순서대로 해도 될까

입력: 첫째 줄에 일의 수 N과 규칙의 수 M / 다음 M개의 줄에 A B (A를 B보다 먼저) / 마지막 줄에 계획한 순서
출력: 모든 규칙을 지키면 YES, 아니면 처음으로 어긋난 규칙의 번호
"""

n, m = map(int, input().split())
rules = [tuple(map(int, input().split())) for _ in range(m)]
plan = list(map(int, input().split()))

# 일마다 몇 번째에 하는지 적어 두면 규칙 하나를 O(1)에 확인할 수 있다.
position = {job: i for i, job in enumerate(plan)}

broken = (i for i, (a, b) in enumerate(rules, start=1) if position[a] > position[b])
print(next(broken, "YES"))
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch30/easy.py)

### 풀이 2. 직접 해 보기

```python
n, m = map(int, input().split())
before = [[] for _ in range(n + 1)]   # before[b] = (규칙 번호, 먼저 할 일)
for number in range(1, m + 1):
    a, b = map(int, input().split())
    before[b].append((number, a))

done = set()
broken = []
for job in map(int, input().split()):
    broken += [number for number, a in before[job] if a not in done]
    done.add(job)
print(min(broken, default="YES"))
```

계획대로 일을 하면서, 먼저 했어야 하는 일이 빠졌는지 봅니다.

### 풀이 3. 규칙마다 위치 찾기

```python
n, m = map(int, input().split())
rules = [input().split() for _ in range(m)]
plan = input().split()
answer = "YES"
for number, (a, b) in enumerate(rules, start=1):
    if plan.index(a) > plan.index(b):
        answer = number
        break
print(answer)
```

`index`는 앞에서부터 찾으므로 규칙마다 O(N)이 듭니다. 수가 작아 통과하지만 풀이 1이 더 낫습니다.

### 풀이 4. 앞뒤 짝을 모두 만들기

```python
from itertools import combinations

n, m = map(int, input().split())
rules = [tuple(map(int, input().split())) for _ in range(m)]
kept = set(combinations(map(int, input().split()), 2))
print(next((i for i, rule in enumerate(rules, start=1) if rule not in kept), "YES"))
```

`combinations`는 원래 순서를 지키므로, 계획에서 앞선 일과 뒤의 일이 모두 짝으로 나옵니다.

풀이 1과 2는 O(N + M), 풀이 3은 O(N × M), 풀이 4는 O(N² + M)입니다.

### 테스트케이스

```text
[입력]
4 3
1 2
3 4
2 4
1 3 2 4
[출력]
YES

[입력]
4 3
1 2
3 4
2 3
1 3 4 2
[출력]
3

[입력]
1 0
1
[출력]
YES
```

## 실습 중 풀이. 몇 학기 만에 졸업할까

### 풀이 1. 위상 정렬을 하며 학기 적기

```python
"""30차시 실습 중: 몇 학기 만에 졸업할까

입력: 첫째 줄에 과목 수 N과 규칙의 수 M / 다음 M개의 줄에 A B (A를 들어야 B를 들음)
출력: 한 학기에 몇 과목이든 들을 수 있을 때, 모두 듣는 데 필요한 최소 학기 수
"""
from collections import deque

n, m = map(int, input().split())
after = [[] for _ in range(n + 1)]
waiting = [0] * (n + 1)
for _ in range(m):
    a, b = map(int, input().split())
    after[a].append(b)
    waiting[b] += 1

semester = [1] * (n + 1)  # 과목을 들을 수 있는 가장 이른 학기
queue = deque(c for c in range(1, n + 1) if waiting[c] == 0)

while queue:
    course = queue.popleft()
    for later in after[course]:
        # 먼저 들어야 하는 과목이 여럿이면, 가장 늦게 끝나는 것을 기다려야 한다.
        semester[later] = max(semester[later], semester[course] + 1)
        waiting[later] -= 1
        if waiting[later] == 0:
            queue.append(later)

print(max(semester))
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch30/medium.py)

### 풀이 2. 한 학기씩 지워 나가기

```python
n, m = map(int, input().split())
rules = [tuple(map(int, input().split())) for _ in range(m)]
left = set(range(1, n + 1))
semesters = 0
while left:
    blocked = {b for a, b in rules if a in left}   # 아직 기다려야 하는 과목
    left &= blocked                                # 나머지는 이번 학기에 모두 듣는다.
    semesters += 1
print(semesters)
```

들을 수 있는 과목을 이번 학기에 모두 듣는 것이 가장 빠릅니다. 일찍 들어서 손해 볼 일이 없기 때문입니다.

### 풀이 3. 재귀와 기억하기

```python
from functools import cache

n, m = map(int, input().split())
before = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    before[b].append(a)


@cache
def semester(course):
    return 1 + max((semester(c) for c in before[course]), default=0)


print(max(semester(c) for c in range(1, n + 1)))
```

"내 학기는 먼저 들을 과목 중 가장 늦은 학기의 다음"이라는 문장을 그대로 옮겼습니다.

### 풀이 4. 바뀌지 않을 때까지 미루기

```python
n, m = map(int, input().split())
rules = [tuple(map(int, input().split())) for _ in range(m)]
semester = [1] * (n + 1)
changed = True
while changed:
    changed = False
    for a, b in rules:
        if semester[b] <= semester[a]:
            semester[b] = semester[a] + 1
            changed = True
print(max(semester))
```

모두 1학기에 둔 다음, 규칙에 어긋나는 과목을 뒤로 미룹니다.

풀이 1과 3은 O(N + M)이고, 풀이 2와 4는 규칙 전체를 최대 N번 안팎으로 훑으므로 O(N × M)입니다.

### 테스트케이스

```text
[입력]
6 6
1 3
2 3
3 4
2 5
5 4
4 6
[출력]
4

[입력]
3 0
[출력]
1

[입력]
4 3
1 2
2 3
3 4
[출력]
4
```

## 실습 상 풀이. 순서는 몇 가지일까

일의 순서를 모두 기억할 필요는 없습니다. 앞으로 할 수 있는 일은 **지금까지 무엇을 했는가**로만 정해지고, 어떤 순서로 했는지와는 상관없습니다. 그래서 상태는 2¹² = 4,096가지뿐입니다.

### 풀이 1. 끝낸 일의 모음을 표로

```python
"""30차시 실습 상: 순서는 몇 가지일까

입력: 첫째 줄에 일의 수 N과 규칙의 수 M / 다음 M개의 줄에 A B (A를 B보다 먼저)
출력: 모든 규칙을 지키는 순서의 수
"""

n, m = map(int, input().split())

# need[j]는 j번 일보다 먼저 해야 하는 일의 모음을 비트로 나타낸 것이다.
need = [0] * n
for _ in range(m):
    a, b = map(int, input().split())
    need[b - 1] |= 1 << (a - 1)

# ways[done]은 done에 든 일들만 끝낸 상태가 되는 순서의 수이다.
ways = [0] * (1 << n)
ways[0] = 1

for done in range(1 << n):
    if ways[done] == 0:
        continue
    for job in range(n):
        # 아직 하지 않았고, 먼저 할 일이 모두 끝났으면 다음에 할 수 있다.
        if not done >> job & 1 and need[job] & done == need[job]:
            ways[done | 1 << job] += ways[done]

print(ways[-1])
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch30/hard.py)

### 풀이 2. 재귀와 기억하기

```python
from functools import cache

n, m = map(int, input().split())
need = [0] * n
for _ in range(m):
    a, b = map(int, input().split())
    need[b - 1] |= 1 << (a - 1)


@cache
def count(done):
    """done까지 마쳤을 때 남은 일을 하는 순서의 수"""
    if done == (1 << n) - 1:
        return 1
    return sum(count(done | 1 << job) for job in range(n)
               if not done >> job & 1 and need[job] & done == need[job])


print(count(0))
```

### 풀이 3. 마지막에 한 일로 나누기

```python
n, m = map(int, input().split())
need = [0] * n
for _ in range(m):
    a, b = map(int, input().split())
    need[b - 1] |= 1 << (a - 1)

ways = [1] + [0] * ((1 << n) - 1)
for done in range(1, 1 << n):
    for job in range(n):
        rest = done & ~(1 << job)   # job을 하기 바로 전의 상태
        if rest != done and need[job] & rest == need[job]:
            ways[done] += ways[rest]
print(ways[-1])
```

풀이 1은 지금 값을 다음 상태로 **나누어 주고**, 풀이 3은 이전 상태에서 **모아 옵니다**.

### 풀이 4. 하나씩 하며 집합별로 세기

```python
from collections import Counter

n, m = map(int, input().split())
need = {job: set() for job in range(1, n + 1)}
for _ in range(m):
    a, b = map(int, input().split())
    need[b].add(a)

ways = Counter({frozenset(): 1})
for _ in range(n):
    following = Counter()
    for done, count in ways.items():
        for job in need.keys() - done:
            if need[job] <= done:
                following[done | {job}] += count
    ways = following
print(sum(ways.values()))
```

비트 대신 `frozenset`을 사전의 열쇠로 썼습니다. 느리지만 뜻이 잘 보입니다.

네 풀이 모두 상태가 2ᴺ개이고 상태마다 일을 N개 살펴보므로 O(2ᴺ × N)입니다. 풀이 4는 집합을 새로 만드는 시간이 더 듭니다.

### 테스트케이스

```text
[입력]
4 3
1 2
1 3
3 4
[출력]
3

[입력]
3 0
[출력]
6

[입력]
2 1
2 1
[출력]
1
```

## 스스로 점검하기

- 화살표의 방향을 거꾸로 저장하지 않았나요?
- 순환이 있는 입력과 규칙이 없는 입력을 시험했나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
