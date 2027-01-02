"""36차시 실습 상: 열쇠가 있어야 여는 문

입력: 첫째 줄에 N과 M / 다음 N개의 줄에 지도 (S 출발, E 도착, K 열쇠, D 문, # 벽, . 길)
출력: S에서 E까지 가는 최소 걸음 수 (갈 수 없으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
maze = [input() for _ in range(n)]
start = next((r, c) for r in range(n) for c in range(m) if maze[r][c] == "S")

# 상태는 (행, 열, 열쇠를 가졌는지). 같은 칸도 열쇠가 있으면 다른 점으로 본다.
distance = {(*start, False): 0}
queue = deque(distance)
answer = -1

while queue:
    r, c, key = now = queue.popleft()
    if maze[r][c] == "E":
        answer = distance[now]
        break
    for y, x in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
        if not (0 <= y < n and 0 <= x < m) or maze[y][x] == "#":
            continue
        if maze[y][x] == "D" and not key:
            continue
        state = (y, x, key or maze[y][x] == "K")
        if state not in distance:
            distance[state] = distance[now] + 1
            queue.append(state)

print(answer)
