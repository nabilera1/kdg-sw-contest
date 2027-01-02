"""4차시 실습 중: 가장 긴 연속 기록

입력: 날마다의 결과를 O와 X로 나타낸 문자열
출력: O가 가장 길게 이어진 날수
"""

record = input()

now = 0   # 지금 이어지고 있는 O의 수
best = 0  # 지금까지 본 가장 긴 기록

for mark in record:
    if mark == "O":
        now += 1
        # 기록이 길어질 때마다 최고 기록과 비교한다.
        # 끝난 뒤에 비교하면 마지막까지 O가 이어진 경우를 놓칠 수 있다.
        best = max(best, now)
    else:
        now = 0  # X를 만나면 처음부터 다시 센다.

print(best)
