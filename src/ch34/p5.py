"""34차시 모의 대회 1회, 문제 5: 기온이 비슷한 기간

입력: 첫째 줄에 날의 수 N과 차이 D / 둘째 줄에 날마다의 기온 N개
출력: 최고 기온과 최저 기온의 차이가 D 이하인 가장 긴 연속 기간의 길이
"""
from collections import deque

n, d = map(int, input().split())
temps = list(map(int, input().split()))

highs = deque()  # 구간 안에서 최댓값이 될 수 있는 날, 기온이 큰 것부터
lows = deque()   # 구간 안에서 최솟값이 될 수 있는 날, 기온이 작은 것부터
left = best = 0

for right, temp in enumerate(temps):
    while highs and temps[highs[-1]] <= temp:
        highs.pop()
    while lows and temps[lows[-1]] >= temp:
        lows.pop()
    highs.append(right)
    lows.append(right)

    # 차이가 D를 넘으면 왼쪽 끝을 한 칸씩 당긴다.
    while temps[highs[0]] - temps[lows[0]] > d:
        left += 1
        if highs[0] < left:
            highs.popleft()
        if lows[0] < left:
            lows.popleft()
    best = max(best, right - left + 1)

print(best)
