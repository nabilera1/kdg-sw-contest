"""19차시 대표 예제: 격자 위의 로봇

입력: 첫째 줄에 N, M / 다음 N개의 줄에 지도 (S 출발, . 빈칸, # 벽) / 마지막 줄에 명령 (U D L R)
출력: 마지막 위치의 행과 열 / 한 번이라도 지나간 칸의 수
"""

# 명령마다 행과 열이 얼마나 바뀌는지를 표로 만든다. if를 네 번 쓰지 않아도 된다.
MOVES = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}

n, m = map(int, input().split())
grid = [input() for _ in range(n)]
commands = input()

# S가 있는 칸을 찾는다.
row, col = next((r, c) for r in range(n) for c in range(m) if grid[r][c] == "S")
visited = {(row, col)}

for command in commands:
    dr, dc = MOVES[command]
    nr, nc = row + dr, col + dc

    # 먼저 갈 곳을 계산하고, 갈 수 있을 때만 실제로 옮긴다.
    if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] != "#":
        row, col = nr, nc
        visited.add((row, col))

print(row + 1, col + 1)
print(len(visited))
