먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | 3 | 중복을 없애면 4, 2, 7이 남습니다. |
| 2 | 3번 | 없는 키를 꺼내면 `KeyError`가 납니다. 1번은 새로 넣는 것이고, 2번은 `None`을 돌려줍니다. |
| 3 | 2번 | 사진반에서 방송반인 학생을 뺍니다. |
| 4 | `set()` | `{}`는 빈 딕셔너리입니다. |
| 5 | 집합 | 리스트는 이름마다 최대 100,000번 비교하므로 모두 100억 번에 가깝습니다. 집합은 이름마다 거의 한 번에 찾습니다. |

## 실습 하 풀이. 방명록 정리

`set`만 쓰면 개수는 맞지만 순서를 잃어버립니다.

### 풀이 1. 집합으로 확인하고 리스트에 기록

```python
"""9차시 실습 하: 방명록 정리

입력: 첫째 줄에 방명록의 줄 수 N / 다음 N개의 줄에 이름
출력: 첫째 줄에 서로 다른 이름의 수, 둘째 줄에 처음 나온 순서대로 이름
"""

seen = set()  # 이미 나온 이름. 있는지 빠르게 확인하는 데 쓴다.
order = []    # 처음 나온 순서. 집합은 순서를 기억하지 않으므로 따로 둔다.

for _ in range(int(input())):
    name = input()
    if name not in seen:
        seen.add(name)
        order.append(name)

print(len(order))
print(*order)
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch09/easy.py)

### 풀이 2. dict.fromkeys

```python
names = dict.fromkeys(input() for _ in range(int(input())))
print(len(names))
print(*names)
```

딕셔너리의 키는 중복되지 않으면서 넣은 순서를 지킵니다. 두 성질이 모두 필요할 때 쓰는 파이썬다운 방법입니다.

### 풀이 3. 처음 나온 위치로 정렬

```python
names = [input() for _ in range(int(input()))]
first = {}
for i, name in enumerate(names):
    first.setdefault(name, i)
unique = sorted(set(names), key=first.get)
print(len(unique))
print(*unique)
```

`setdefault`는 키가 없을 때만 값을 넣습니다. 이름마다 처음 나온 번호를 기억해 두었다가 그 번호로 정렬합니다.

### 풀이 4. 앞에 나온 적이 있는지 보기

```python
names = [input() for _ in range(int(input()))]
unique = [name for i, name in enumerate(names) if name not in names[:i]]
print(len(unique))
print(*unique)
```

집합 없이도 풀 수 있습니다. 그러나 이름마다 앞의 이름을 모두 확인하므로 O(N²)입니다. N이 커지면 풀이 1과 큰 차이가 납니다.

풀이 1과 2는 O(N), 풀이 3은 정렬이 있어 O(N log N)입니다.

### 테스트케이스

```text
[입력]
5
하람
지우
하람
도윤
지우
[출력]
3
하람 지우 도윤

[입력]
1
지우
[출력]
1
지우

[입력]
3
지우
지우
지우
[출력]
1
지우
```

## 실습 중 풀이. 양말 짝 맞추기

빨강 4개는 두 짝, 파랑 2개는 한 짝, 검정 1개는 짝이 없습니다.

### 풀이 1. 색마다 세어 몫과 나머지

```python
"""9차시 실습 중: 양말 짝 맞추기

입력: 첫째 줄에 양말의 수 N / 둘째 줄에 양말의 색 N개
출력: 만들 수 있는 짝의 수와 짝이 없는 양말의 수
"""
from collections import Counter

input()
colors = Counter(input().split())  # 색 -> 그 색 양말의 수

# 색마다 두 짝씩 묶으면 몫이 짝의 수, 나머지가 남는 양말이다.
pairs = sum(count // 2 for count in colors.values())
singles = sum(count % 2 for count in colors.values())

print(pairs, singles)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch09/medium.py)

### 풀이 2. 짝을 기다리는 집합

```python
input()
waiting = set()
pairs = 0
for color in input().split():
    if color in waiting:
        waiting.remove(color)
        pairs += 1
    else:
        waiting.add(color)
print(pairs, len(waiting))
```

집합에는 짝을 기다리는 양말만 있습니다. 같은 색이 오면 짝을 지어 내보냅니다. 마지막까지 남은 것이 짝이 없는 양말입니다.

### 풀이 3. 정렬해서 이웃끼리 묶기

```python
n = int(input())
socks = sorted(input().split())
pairs = 0
i = 0
while i < n - 1:
    if socks[i] == socks[i + 1]:
        pairs += 1
        i += 2
    else:
        i += 1
print(pairs, n - pairs * 2)
```

정렬하면 같은 색이 나란히 놓입니다. 묶었으면 두 칸, 못 묶었으면 한 칸 움직입니다.

### 풀이 4. 홀수인 색만 세기

```python
n = int(input())
socks = input().split()
singles = sum(socks.count(color) % 2 for color in set(socks))
print((n - singles) // 2, singles)
```

짝이 없는 양말의 수를 알면 나머지를 2로 나누어 짝의 수를 구할 수 있습니다. 다만 `count`는 부를 때마다 전체를 보므로, 색이 K가지이면 O(N × K)입니다.

풀이 1과 2는 O(N), 풀이 3은 O(N log N)입니다.

### 테스트케이스

```text
[입력]
7
빨강 파랑 빨강 검정 빨강 파랑 빨강
[출력]
3 1

[입력]
1
하양
[출력]
0 1

[입력]
3
하양 하양 하양
[출력]
1 1

[입력]
4
가 나 다 라
[출력]
0 4
```

## 실습 상 풀이. 서로 고른 친구

"내가 고른 친구가 고른 사람"이 나이면 서로 고른 것입니다. 딕셔너리를 두 번 따라가면 됩니다.

### 풀이 1. 친구의 선택을 따라가기

```python
"""9차시 실습 상: 서로 고른 친구

입력: 첫째 줄에 학생 수 N / 다음 N개의 줄에 학생 이름과 그 학생이 고른 친구
출력: 첫째 줄에 서로 고른 쌍의 수, 다음 줄부터 먼저 입력된 학생을 앞에 두어 쌍을 출력
"""

choice = {}  # 학생 -> 그 학생이 고른 친구
for _ in range(int(input())):
    student, friend = input().split()
    choice[student] = friend

pairs = []
done = set()  # 이미 쌍에 들어간 학생

# 딕셔너리는 넣은 순서를 지키므로 입력된 순서대로 살펴본다.
for student, friend in choice.items():
    # 친구가 고른 사람이 나라면 서로 고른 것이다.
    # done을 확인하지 않으면 (가, 나)와 (나, 가)를 두 번 세게 된다.
    if choice[friend] == student and student not in done:
        pairs.append((student, friend))
        done.add(friend)

print(len(pairs))
for student, friend in pairs:
    print(student, friend)
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch09/hard.py)

### 풀이 2. 뒤집은 짝이 있는지 보기

```python
pairs = [tuple(input().split()) for _ in range(int(input()))]
chosen = set()
result = []
for a, b in pairs:
    if (b, a) in chosen:
        result.append((b, a))
    chosen.add((a, b))

order = {a: i for i, (a, _) in enumerate(pairs)}
result.sort(key=lambda pair: order[pair[0]])
print(len(result))
for a, b in result:
    print(a, b)
```

`(나, 가)`가 이미 나왔다면 쌍이 완성됩니다. 완성되는 순서와 출력할 순서가 다르므로 앞사람의 입력 순서로 다시 정렬했습니다.

### 풀이 3. 순서 없는 묶음 세기

```python
from collections import Counter

pairs = [tuple(input().split()) for _ in range(int(input()))]
count = Counter(frozenset(pair) for pair in pairs)
result = []
for a, b in pairs:
    if count[frozenset((a, b))] == 2:
        result.append((a, b))
        count[frozenset((a, b))] = 0
print(len(result))
for a, b in result:
    print(a, b)
```

`frozenset`은 고칠 수 없는 집합이라 딕셔너리의 키로 쓸 수 있습니다. (가, 나)와 (나, 가)가 같은 묶음이 되어 두 번 세어집니다.

### 풀이 4. 입력 번호로 한 번만 세기

```python
n = int(input())
students, friends = zip(*(input().split() for _ in range(n)))
number = {name: i for i, name in enumerate(students)}
target = [number[name] for name in friends]
result = [i for i in range(n) if target[target[i]] == i and i < target[i]]
print(len(result))
for i in result:
    print(students[i], friends[i])
```

이름을 번호로 바꾸면 나머지는 리스트만으로 풀립니다. `i < target[i]`인 경우만 세므로 쌍마다 먼저 입력된 학생 쪽에서 한 번만 나옵니다.

풀이 1, 3, 4는 O(N)이고, 풀이 2는 정렬이 있어 O(N log N)입니다.

### 테스트케이스

```text
[입력]
5
지우 하람
도윤 지우
하람 지우
서연 유나
유나 서연
[출력]
2
지우 하람
서연 유나

[입력]
3
가 나
나 다
다 가
[출력]
0

[입력]
2
가 나
나 가
[출력]
1
가 나
```

## 스스로 점검하기

- 없는 키를 꺼낼 가능성이 있는 곳에서 `get`이나 `in`을 썼나요?
- 같은 쌍을 두 번 세지는 않았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
