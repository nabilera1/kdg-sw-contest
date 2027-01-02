"""28차시 실습 중: 물감 채우기

입력: 첫째 줄에 N, M / 다음 N개의 줄에 그림 / 마지막 줄에 행 R, 열 C, 새 색
출력: (R, C)와 같은 색으로 이어진 칸을 모두 새 색으로 바꾼 그림
"""
from collections import deque

n, m = map(int, input().split())
picture = [list(input()) for _ in range(n)]
row, col, color = input().split()
row, col = int(row) - 1, int(col) - 1

old = picture[row][col]
if old != color:  # 같은 색이면 바꿀 것이 없다. 확인하지 않으면 끝나지 않는다.
    picture[row][col] = color
    queue = deque([(row, col)])
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            # 새 색으로 바꾼 칸은 old가 아니므로 방문 표시를 따로 할 필요가 없다.
            if 0 <= nr < n and 0 <= nc < m and picture[nr][nc] == old:
                picture[nr][nc] = color
                queue.append((nr, nc))

for line in picture:
    print("".join(line))
