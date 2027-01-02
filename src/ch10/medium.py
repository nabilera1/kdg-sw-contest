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
