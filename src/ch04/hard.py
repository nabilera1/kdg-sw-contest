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
