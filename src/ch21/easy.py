"""21차시 실습 하: 나란히 앉지 않기

입력: 첫째 줄에 의자의 수 N
출력: 이웃한 두 의자에 함께 앉지 않는 모든 모습 (앉음 1, 빔 0)을 작은 것부터
"""


def choose(seats):
    """지금까지 정한 모습 seats의 뒤를 이어서 정한다."""
    if len(seats) == n:
        print(seats)
        return

    choose(seats + "0")
    # 바로 앞 의자에 앉았다면 이번에는 앉을 수 없으므로 그 길은 가지 않는다.
    if not seats.endswith("1"):
        choose(seats + "1")


n = int(input())
choose("")
