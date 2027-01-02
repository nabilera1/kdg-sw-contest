"""19차시 실습 중: 달팽이 숫자판

입력: 한 변의 길이 N
출력: 왼쪽 위에서 시작해 시계 방향으로 감아 들어가며 1부터 채운 숫자판
"""

n = int(input())
board = [[0] * n for _ in range(n)]
row, col = 0, 0
dr, dc = 0, 1  # 처음에는 오른쪽으로 간다.

for number in range(1, n * n + 1):
    board[row][col] = number

    # 다음 칸이 판 밖이거나 이미 채워졌으면 오른쪽으로 90도 돈다.
    nr, nc = row + dr, col + dc
    if not (0 <= nr < n and 0 <= nc < n) or board[nr][nc]:
        dr, dc = dc, -dr
    row, col = row + dr, col + dc

for line in board:
    print(*line)
