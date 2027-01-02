"""4차시 대표 예제: 목표 금액까지 저금하기

입력: 목표 금액 G, 첫 주에 저금하는 돈 A, 매주 늘리는 돈 B
출력: 목표를 처음 달성하는 주와 그때까지 모은 돈
"""

goal, deposit, increase = map(int, input().split())

week = 0   # 지금까지 지난 주의 수
saved = 0  # 지금까지 모은 돈

# 몇 주가 걸릴지 모르므로 while을 쓴다.
# "목표를 달성할 때까지"를 "아직 모자라는 동안"으로 바꾸어 쓴다.
while saved < goal:
    week += 1            # 새로운 주가 시작된다.
    saved += deposit     # 이번 주의 돈을 저금한다.
    deposit += increase  # 다음 주에 저금할 돈을 미리 늘려 둔다.

print(week, saved)
