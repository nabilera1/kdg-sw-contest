"""29차시 대표 예제: 미로에서 가장 짧은 길

입력: 첫째 줄에 N, M / 다음 N개의 줄에 미로 (S 출발, E 도착, . 길, # 벽)
출력: S에서 E까지 가는 최소 걸음 수 (갈 수 없으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
maze = [input() for _ in range(n)]
start = next((r, c) for r in range(n) for c in range(m) if maze[r][c] == "S")

# distance에 있으면 이미 방문한 칸이다. 방문 표시와 걸음 수를 함께 적는다.
distance = {start: 0}
queue = deque([start])
answer = -1

while queue:
    r, c = queue.popleft()
    if maze[r][c] == "E":  # 가까운 칸부터 꺼내므로 처음 도착했을 때가 가장 짧다.
        answer = distance[r, c]
        break

    for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        inside = 0 <= nr < n and 0 <= nc < m
        if inside and maze[nr][nc] != "#" and (nr, nc) not in distance:
            distance[nr, nc] = distance[r, c] + 1
            queue.append((nr, nc))

print(answer)
