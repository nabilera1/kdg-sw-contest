"""3차시 실습 상: 동아리실 예약 확인

입력: 첫째 줄에 내가 쓰려는 시간 S와 E / 둘째 줄에 예약 수 N
      다음 N개의 줄에 예약의 시작 A와 끝 B
출력: 겹치는 예약이 없으면 "가능", 있으면 "불가"와 겹치는 예약의 수
"""

s, e = map(int, input().split())
n = int(input())

conflicts = 0
for _ in range(n):
    a, b = map(int, input().split())

    # 두 시간이 겹치려면, 서로 상대가 끝나기 전에 시작해야 한다.
    # 끝나는 시각과 시작하는 시각이 같으면 겹치지 않으므로 <= 가 아니라 < 이다.
    if a < e and s < b:
        conflicts += 1

if conflicts == 0:
    print("가능")
else:
    print("불가", conflicts)
