"""8차시 실습 중: 보물 주변의 숫자

입력: 첫째 줄에 R과 C / 다음 R개의 줄에 지도 (*은 보물, .은 빈칸)
출력: 빈칸을 이웃한 여덟 칸의 보물 수로 바꾼 지도
"""

r, c = map(int, input().split())
board = [input() for _ in range(r)]


def count_treasure(row, col):
    """(row, col)을 둘러싼 여덟 칸에 있는 보물의 수를 센다."""
    total = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            nr, nc = row + dr, col + dc
            # 가운데 칸은 빈칸일 때만 부르므로, 함께 보아도 0이 더해질 뿐이다.
            if 0 <= nr < r and 0 <= nc < c and board[nr][nc] == "*":
                total += 1
    return total


for row in range(r):
    line = ""
    for col in range(c):
        if board[row][col] == "*":
            line += "*"
        else:
            line += str(count_treasure(row, col))
    print(line)
