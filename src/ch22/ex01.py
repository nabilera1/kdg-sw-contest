"""22차시 대표 예제: 충전기 한 대 나눠 쓰기

입력: 첫째 줄에 학생 수 N / 둘째 줄에 학생마다 필요한 충전 시간 N개
출력: 모든 학생의 '충전이 끝나는 시각'을 더한 값의 최솟값
"""

input()
times = sorted(map(int, input().split()))  # 금방 끝나는 학생부터 충전한다.

clock = 0  # 지금 시각
total = 0

for minutes in times:
    clock += minutes  # 이 학생의 충전이 끝나는 시각
    total += clock

print(total)
