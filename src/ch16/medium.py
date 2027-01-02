"""16차시 실습 중: 같은 길이로 리본 자르기

입력: 첫째 줄에 리본의 수 N과 필요한 조각 수 K / 둘째 줄에 리본의 길이 N개
출력: 조각을 K개 이상 만들 수 있는 가장 긴 길이 (만들 수 없으면 0)
"""

_, k = map(int, input().split())
ribbons = list(map(int, input().split()))


def enough(length):
    """조각의 길이가 length일 때 K개 이상 만들 수 있는가?"""
    return sum(ribbon // length for ribbon in ribbons) >= k


low, high = 1, max(ribbons)
best = 0

while low <= high:
    middle = (low + high) // 2
    if enough(middle):
        best = middle      # 된다. 기억해 두고 더 긴 쪽을 찾아본다.
        low = middle + 1
    else:
        high = middle - 1  # 안 된다. 더 짧아야 한다.

print(best)
