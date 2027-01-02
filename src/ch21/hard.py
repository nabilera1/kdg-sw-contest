"""21차시 실습 상: 작은 스도쿠

입력: 6줄의 숫자판 (빈칸은 0)
출력: 가로줄, 세로줄, 2행 3열짜리 상자마다 1부터 6까지 한 번씩 들어가도록 채운 판
"""

board = [list(map(int, input().split())) for _ in range(6)]
blanks = [(r, c) for r in range(6) for c in range(6) if board[r][c] == 0]


def candidates(row, col):
    """(row, col)에 넣을 수 있는 숫자의 집합"""
    used = set(board[row]) | {board[r][col] for r in range(6)}
    top, left = row // 2 * 2, col // 3 * 3
    used |= {board[top + i][left + j] for i in range(2) for j in range(3)}
    return {1, 2, 3, 4, 5, 6} - used


def fill(i):
    """i번째 빈칸부터 채운다. 모두 채웠으면 True를 돌려준다."""
    if i == len(blanks):
        return True

    row, col = blanks[i]
    for number in candidates(row, col):
        board[row][col] = number
        if fill(i + 1):
            return True        # 답을 찾았으므로 더 시험하지 않는다.
        board[row][col] = 0    # 막혔으므로 지우고 다음 숫자를 시험한다.
    return False


fill(0)
for line in board:
    print(*line)
