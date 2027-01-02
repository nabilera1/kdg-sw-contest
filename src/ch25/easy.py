"""25차시 실습 하: 점수 줍는 길

입력: 첫째 줄에 N과 M / 다음 N개의 줄에 칸의 점수 M개
출력: 왼쪽 위에서 오른쪽 아래까지 오른쪽이나 아래로만 갈 때 점수 합의 최댓값
"""

n, _ = map(int, input().split())
board = [list(map(int, input().split())) for _ in range(n)]

for r, row in enumerate(board):
    for c in range(len(row)):
        # 이 칸에는 위나 왼쪽에서만 올 수 있다. 더 큰 쪽에 이 칸의 점수를 더한다.
        above = board[r - 1][c] if r > 0 else 0
        left = row[c - 1] if c > 0 else 0
        row[c] += max(above, left)

print(board[-1][-1])
