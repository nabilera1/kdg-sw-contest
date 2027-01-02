"""1차시 실습 상: 동아리별 모금액

입력: 첫째 줄에 동아리 수 T
      동아리마다 두 줄씩: "이름 모금 횟수 K", "모금액 K개"
      K가 0이면 둘째 줄은 빈 줄이다.
출력: 동아리마다 "이름 합계", 마지막 줄에 전체 합계
"""

t = int(input())
grand_total = 0  # 모든 동아리의 합계

for _ in range(t):
    # 이름은 글자로 두고, 횟수 K만 수로 쓰면 된다.
    # 이 풀이는 둘째 줄을 통째로 읽으므로 K가 필요하지 않다.
    name, _count = input().split()

    # 빈 줄에 split()을 쓰면 빈 리스트가 되고, 그 합은 0이다.
    # 그래서 K가 0인 경우를 따로 처리하지 않아도 된다.
    # K가 0이어도 빈 줄은 꼭 읽어야 다음 동아리의 줄이 밀리지 않는다.
    club_total = sum(map(int, input().split()))

    print(name, club_total)
    grand_total += club_total

print(grand_total)
