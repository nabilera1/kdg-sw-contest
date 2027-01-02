"""16차시 실습 상: 넓게 떨어져 앉기

입력: 첫째 줄에 의자 수 N과 사람 수 M / 둘째 줄에 의자의 위치 N개
출력: 가장 가까운 두 사람 사이의 거리를 가장 크게 할 때의 거리
"""

_, people = map(int, input().split())
chairs = sorted(map(int, input().split()))


def can_sit(gap):
    """서로 gap 이상 떨어져 모두 앉을 수 있는가?"""
    seated = 1
    last = chairs[0]  # 맨 왼쪽 의자부터 앉는 것이 언제나 손해가 아니다.
    for chair in chairs:
        if chair - last >= gap:
            seated += 1
            last = chair
    return seated >= people


low, high = 1, chairs[-1] - chairs[0]
best = 0

while low <= high:
    middle = (low + high) // 2
    if can_sit(middle):
        best = middle      # 앉을 수 있으니 더 넓은 간격을 시도한다.
        low = middle + 1
    else:
        high = middle - 1

print(best)
