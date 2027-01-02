"""6차시 실습 하: 일교차가 가장 큰 날

입력: 첫째 줄에 날수 N / 다음 N개의 줄에 그날의 최저 기온과 최고 기온
출력: 가장 큰 일교차
"""


def gap(low, high):
    """하루의 일교차를 돌려준다."""
    return high - low


n = int(input())
best = 0  # 최고 기온은 최저 기온보다 낮지 않으므로 일교차는 0 이상이다.

for _ in range(n):
    low, high = map(int, input().split())
    best = max(best, gap(low, high))

print(best)
