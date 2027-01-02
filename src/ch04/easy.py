"""4차시 실습 하: 걸음 수 목표

입력: 첫째 줄에 날수 N과 목표 K / 둘째 줄에 날마다 걸은 걸음 수 N개
출력: 목표를 달성한 날의 수
"""

n, goal = map(int, input().split())
steps = list(map(int, input().split()))

count = 0  # 지금까지 목표를 달성한 날의 수

for step in steps:
    # "목표 이상"이므로 목표와 똑같이 걸은 날도 센다.
    if step >= goal:
        count += 1

print(count)
