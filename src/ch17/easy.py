"""17차시 실습 하: 가장 많이 읽은 K일

입력: 첫째 줄에 날의 수 N과 기간 K / 둘째 줄에 읽은 쪽수 N개
출력: 이어진 K일 동안 읽은 쪽수의 합 중 가장 큰 값
"""

n, k = map(int, input().split())
pages = list(map(int, input().split()))

window = sum(pages[:k])  # 첫 K일의 합
best = window

for day in range(k, n):
    # 기간을 하루 옮기면, 새 날이 들어오고 가장 오래된 날이 나간다.
    window += pages[day] - pages[day - k]
    best = max(best, window)

print(best)
