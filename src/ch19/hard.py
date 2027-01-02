"""19차시 실습 상: 같은 색 타일 터뜨리기

입력: 첫째 줄에 N, M / 다음 N개의 줄에 타일의 색 (영어 대문자)
출력: 터진 횟수 / 마지막 모습 (빈칸은 .)
"""

n, m = map(int, input().split())
board = [list(input()) for _ in range(n)]
rounds = 0


def find_burst():
    """가로나 세로로 같은 색이 3개 이어진 칸을 모두 모은다."""
    burst = set()
    for r in range(n):
        for c in range(m):
            for dr, dc in ((0, 1), (1, 0)):
                cells = [(r + dr * k, c + dc * k) for k in range(3)]
                if cells[2][0] >= n or cells[2][1] >= m:
                    continue
                colors = {board[y][x] for y, x in cells}
                if len(colors) == 1 and "." not in colors:
                    burst.update(cells)
    return burst


while burst := find_burst():
    # 찾는 일이 모두 끝난 뒤에 한꺼번에 지운다.
    rounds += 1
    for r, c in burst:
        board[r][c] = "."

    # 열마다 남은 타일을 아래로 모으고, 위는 빈칸으로 채운다.
    for c in range(m):
        left = [board[r][c] for r in range(n) if board[r][c] != "."]
        column = ["."] * (n - len(left)) + left
        for r in range(n):
            board[r][c] = column[r]

print(rounds)
for line in board:
    print("".join(line))
