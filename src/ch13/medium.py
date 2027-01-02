"""13차시 실습 중: 가장 크게 오른 기온

입력: 첫째 줄에 날의 수 N / 둘째 줄에 날마다의 기온 N개
출력: 앞선 날보다 뒤의 날이 가장 크게 오른 정도 (오른 적이 없으면 0)
"""

input()
temps = list(map(int, input().split()))

lowest = temps[0]  # 지금까지 가장 낮았던 기온
best = 0

for temp in temps:
    # 오늘을 '뒤의 날'로 정하면, 짝이 될 앞선 날은 가장 낮았던 날이다.
    best = max(best, temp - lowest)
    lowest = min(lowest, temp)

print(best)
