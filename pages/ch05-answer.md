먼저 스스로 풀어 본 다음에 읽으세요. **풀이 1**이 모범 답안이고, 나머지는 생각을 넓히는 다른 방법입니다.

## 형성평가 정답과 해설

| 문제 | 정답 | 해설 |
|---|---|---|
| 1 | `"GOR"` | 2번 G부터 5번 앞까지입니다. A가 0번입니다. |
| 2 | `python` | `upper()`의 결과를 저장하지 않았으므로 `word`는 그대로입니다. |
| 3 | 2번 | 사이에 넣을 글자가 앞에 오고, 이을 리스트를 괄호 안에 넣습니다. |
| 4 | `s[-1]`, `s[len(s) - 1]` | 마지막 번호는 길이보다 1 작습니다. |
| 5 | 3번 | 번호는 0, 1, 2뿐입니다. 슬라이싱은 범위를 넘어도 오류가 나지 않습니다. |

## 실습 하 풀이. 이름 가리기

가운데 글자의 수는 `길이 - 2`입니다. 두 글자일 때는 가운데가 없어 **따로 처리**해야 합니다.

### 풀이 1. 첫 글자, 별, 마지막 글자

```python
"""5차시 실습 하: 이름 가리기

입력: 두 글자 이상의 이름
출력: 가운데 글자를 *로 가린 이름 (두 글자이면 마지막 글자를 가린다)
"""

name = input()

if len(name) == 2:
    # 두 글자이면 가운데가 없으므로 따로 처리한다.
    print(name[0] + "*")
else:
    # 첫 글자와 마지막 글자를 뺀 수만큼 *을 이어 붙인다.
    print(name[0] + "*" * (len(name) - 2) + name[-1])
```

[소스코드 보기: easy.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch05/easy.py)

### 풀이 2. 남길 꼬리를 먼저 정하기

```python
name = input()
tail = name[-1] if len(name) > 2 else ""
print(name[0] + "*" * (len(name) - 1 - len(tail)) + tail)
```

두 이름의 차이는 마지막 글자를 남기느냐뿐입니다. 그 부분만 조건으로 나누고 나머지는 같은 식을 썼습니다.

### 풀이 3. 리스트로 바꾸어 고치기

```python
letters = list(input())
last = max(2, len(letters) - 1)
for i in range(1, last):
    letters[i] = "*"
print("".join(letters))
```

문자열은 고칠 수 없지만 리스트는 고칠 수 있습니다. 가릴 범위는 1번부터이고, 두 글자일 때도 1번은 꼭 가립니다.

### 풀이 4. 위치마다 글자 고르기

```python
name = input()
n = len(name)
print("".join("*" if 0 < i < n - 1 or (n == 2 and i == 1) else ch for i, ch in enumerate(name)))
```

위치마다 "가릴까, 그대로 둘까"를 정하는 방법입니다. 규칙이 복잡해져도 조건만 바꾸면 됩니다.

이름의 길이를 L이라고 하면 모두 O(L)입니다.

### 테스트케이스

```text
[입력]
김파이
[출력]
김*이

[입력]
이룬
[출력]
이*

[입력]
남궁파이썬
[출력]
남***썬

[입력]
가나다라마바사아자차
[출력]
가********차
```

## 실습 중 풀이. 줄임말 만들기

### 풀이 1. 한 번 돌면서 둘 다 구하기

```python
"""5차시 실습 중: 줄임말 만들기

입력: 소문자 영어 단어들이 공백으로 구분된 한 줄
출력: 첫째 줄에 첫 글자를 모은 대문자 줄임말, 둘째 줄에 가장 긴 단어
"""

words = input().split()

initials = ""
longest = words[0]  # 첫 단어를 가장 긴 단어로 놓고 시작한다.

for word in words:
    initials += word[0].upper()
    # >= 가 아니라 > 이므로, 길이가 같으면 먼저 나온 단어가 남는다.
    if len(word) > len(longest):
        longest = word

print(initials)
print(longest)
```

[소스코드 보기: medium.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch05/medium.py)

### 풀이 2. join과 max

```python
words = input().split()
print("".join(word[0] for word in words).upper())
print(max(words, key=len))
```

`key=len`은 단어의 길이로 비교하라는 뜻입니다. `max`는 크기가 같으면 먼저 나온 것을 돌려주므로 문제의 조건과 맞습니다.

### 풀이 3. 길이로 정렬하기

```python
words = input().split()
initials = [word[:1].upper() for word in words]
print(*initials, sep="")
print(sorted(words, key=len, reverse=True)[0])
```

파이썬의 정렬은 값이 같으면 원래 순서를 지킵니다. `reverse=True`일 때도 마찬가지라서 먼저 나온 단어가 앞에 옵니다.

### 풀이 4. 공백 다음 글자 찾기

```python
line = input()
initials = ""
word = longest = ""
for before, ch in zip(" " + line, line + " "):
    if ch == " ":
        if len(word) > len(longest):
            longest = word
        word = ""
    else:
        if before == " ":
            initials += ch.upper()
        word += ch
print(initials)
print(longest)
```

`split` 없이 한 글자씩 봅니다. 바로 앞 글자가 공백이면 단어의 첫 글자입니다. 메서드가 안에서 하는 일을 직접 만들어 본 풀이입니다.

글 전체의 길이를 L이라고 하면 풀이 1, 2, 4는 O(L)입니다. 풀이 3은 단어 W개를 정렬하는 O(W log W)가 더해집니다.

### 테스트케이스

```text
[입력]
python problem solving class
[출력]
PPSC
problem

[입력]
code
[출력]
C
code

[입력]
we love math and code
[출력]
WLMAC
love

[입력]
a bb ccc dddd
[출력]
ABCD
dddd
```

## 실습 상 풀이. 줄여 쓴 글자 풀기

함정은 **두 자리 횟수**와 **횟수가 없는 글자**입니다. `c12`를 `c`가 1번, 그다음 2로 읽으면 안 됩니다.

### 풀이 1. 숫자가 끝날 때까지 읽기

```python
"""5차시 실습 상: 줄여 쓴 글자 풀기

입력: 소문자와 숫자로 줄여 쓴 문자열 (예: a3bc12)
출력: 첫째 줄에 원래 문자열, 둘째 줄에 그 길이
"""

code = input()

parts = []  # 풀어낸 조각을 모은다.
i = 0       # 지금 보고 있는 위치

while i < len(code):
    letter = code[i]
    i += 1

    # 글자 뒤에 숫자가 이어지는 동안 모두 모은다.
    # 12처럼 두 자리일 수 있으므로 한 글자만 읽으면 안 된다.
    # i < len(code)를 먼저 확인해야 문자열 끝에서 오류가 나지 않는다.
    digits = ""
    while i < len(code) and code[i].isdigit():
        digits += code[i]
        i += 1

    # 숫자가 없으면 한 번 나온 글자이다.
    count = int(digits) if digits else 1
    parts.append(letter * count)

result = "".join(parts)
print(result)
print(len(result))
```

[소스코드 보기: hard.py](https://github.com/nabilera1/kdg-sw-contest/blob/main/src/ch05/hard.py)

### 풀이 2. 뒤에서부터 읽기

```python
result = []
digits = ""
for ch in reversed(input()):
    if ch.isdigit():
        digits = ch + digits
    else:
        result.append(ch * int(digits or 1))
        digits = ""
text = "".join(reversed(result))
print(text)
print(len(text))
```

뒤에서부터 읽으면 글자를 만났을 때 횟수를 이미 알고 있습니다. `digits or 1`은 `digits`가 빈 문자열이면 1을 쓴다는 뜻입니다.

### 풀이 3. 정규표현식

```python
import re

pairs = re.findall(r"([a-z])(\d*)", input())
text = "".join(letter * int(count or 1) for letter, count in pairs)
print(text)
print(len(text))
```

`[a-z]`는 소문자 하나, `\d*`는 0개 이상의 숫자입니다. "글자 하나와 뒤따르는 숫자들"이라는 모양을 그대로 적어 찾습니다.

### 풀이 4. 글자의 위치로 자르기

```python
code = input()
starts = [i for i, ch in enumerate(code) if ch.isalpha()]
ends = starts[1:] + [len(code)]
chunks = [code[a:b] for a, b in zip(starts, ends)]
text = "".join(chunk[0] * int(chunk[1:] or 1) for chunk in chunks)
print(text)
print(len(text))
```

글자가 있는 위치를 모두 찾아 `a3`, `b`, `c12`처럼 자른 뒤 하나씩 풉니다. 자르기와 풀기가 나뉘어 확인하기 쉽습니다.

원래 문자열의 길이를 M이라고 하면 네 풀이 모두 O(L + M)입니다. 만들어야 할 글자가 M개이므로 이보다 빠를 수는 없습니다.

### 테스트케이스

```text
[입력]
a3bc12
[출력]
aaabcccccccccccc
16

[입력]
abc
[출력]
abc
3

[입력]
z10
[출력]
zzzzzzzzzz
10

[입력]
a1b1
[출력]
ab
2

[입력]
x
[출력]
x
1
```

## 스스로 점검하기

- 글자가 하나이거나 가장 짧은 경우를 시험해 봤나요?
- 문자열의 끝에서 한 칸 더 읽지는 않았나요?
- 내 풀이와 가장 다른 풀이의 좋은 점을 한 문장으로 적어 보세요.
