"""33차시 실습 하: 지금 신호등은 무슨 색

입력: 첫째 줄에 초록, 노랑, 빨강이 켜져 있는 시간(초) / 둘째 줄에 지난 시간 T(초)
출력: T초 뒤의 색(GREEN, YELLOW, RED)과 그 색이 바뀔 때까지 남은 시간
"""

green, yellow, red = map(int, input().split())
# 세 색이 한 바퀴 돌면 처음과 같으므로, 나머지만 보면 된다.
t = int(input()) % (green + yellow + red)

if t < green:
    print("GREEN", green - t)
elif t < green + yellow:
    print("YELLOW", green + yellow - t)
else:
    print("RED", green + yellow + red - t)
