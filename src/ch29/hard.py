"""29차시 실습 상: 벽을 한 번만 뚫기

입력: 첫째 줄에 N, M / 다음 N개의 줄에 미로 (. 길, # 벽)
출력: 왼쪽 위에서 오른쪽 아래까지의 최소 걸음 수, 벽은 한 칸까지 지나갈 수 있음 (갈 수 없으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
maze = [input() for _ in range(n)]

# 같은 칸이라도 벽을 뚫은 적이 있는지에 따라 앞으로 할 수 있는 일이 다르다.
# 그래서 (행, 열, 뚫은 횟수)를 점 하나로 본다.
start = (0, 0, 0)
steps = {start: 0}
queue = deque([start])
answer = -1

while queue:
    r, c, broken = queue.popleft()
    if (r, c) == (n - 1, m - 1):
        answer = steps[r, c, broken]
        break

    for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        if not (0 <= nr < n and 0 <= nc < m):
            continue
        state = (nr, nc, broken + (maze[nr][nc] == "#"))  # 벽이면 횟수가 1 늘어난다.
        if state[2] <= 1 and state not in steps:
            steps[state] = steps[r, c, broken] + 1
            queue.append(state)

print(answer)
