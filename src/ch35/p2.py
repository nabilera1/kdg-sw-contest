"""35차시 모의 대회 2회, 문제 2: 퍼지는 소식

입력: 첫째 줄에 N과 M / 다음 N개의 줄에 교실 배치 (O: 소식을 아는 사람, X: 모르는 사람, .: 빈자리)
출력: 모두가 소식을 알게 되는 데 걸리는 시간(분), 끝내 모르는 사람이 있으면 -1
"""
from collections import deque

n, m = map(int, input().split())
room = [input() for _ in range(n)]

# 처음에 아는 사람을 모두 큐에 넣고 한꺼번에 출발한다.
minute = {(r, c): 0 for r in range(n) for c in range(m) if room[r][c] == "O"}
queue = deque(minute)

while queue:
    r, c = queue.popleft()
    for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        if 0 <= cell[0] < n and 0 <= cell[1] < m and room[cell[0]][cell[1]] == "X" and cell not in minute:
            minute[cell] = minute[r, c] + 1
            queue.append(cell)

people = sum(seat != "." for row in room for seat in row)
print(max(minute.values()) if len(minute) == people else -1)
