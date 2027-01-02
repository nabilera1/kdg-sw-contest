"""8차시 실습 상: 가장 긴 한 줄

입력: 첫째 줄에 N / 다음 N개의 줄에 N x N 그림 (#은 칠한 칸, .은 빈칸)
출력: 가로, 세로, 대각선으로 곧게 이어진 칠한 칸의 가장 긴 길이
"""

n = int(input())
grid = [input() for _ in range(n)]

# 반대 방향은 같은 줄이므로 네 방향이면 충분하다.
# 오른쪽, 아래, 오른쪽 아래, 왼쪽 아래
DIRECTIONS = [(0, 1), (1, 0), (1, 1), (1, -1)]


def filled(row, col):
    """그림 안의 칠한 칸이면 True를 돌려준다."""
    return 0 <= row < n and 0 <= col < n and grid[row][col] == "#"


best = 0
for row in range(n):
    for col in range(n):
        for dr, dc in DIRECTIONS:
            # (row, col)에서 시작해 한 방향으로 끝까지 걸어간다.
            length = 0
            y, x = row, col
            while filled(y, x):
                length += 1
                y += dr
                x += dc
            best = max(best, length)

print(best)
