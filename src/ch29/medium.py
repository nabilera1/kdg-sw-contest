"""29차시 실습 중: 나이트의 여행

입력: 첫째 줄에 판의 크기 N / 둘째 줄에 출발 칸과 도착 칸의 행과 열
출력: 체스의 나이트가 도착하는 데 필요한 최소 이동 횟수 (갈 수 없으면 -1)
"""
from collections import deque

n = int(input())
r1, c1, r2, c2 = map(int, input().split())

# 나이트는 한쪽으로 두 칸, 다른 쪽으로 한 칸 움직인다. 모두 여덟 가지이다.
JUMPS = [(dr, dc) for dr in (-2, -1, 1, 2) for dc in (-2, -1, 1, 2) if abs(dr) != abs(dc)]

moves = {(r1, c1): 0}
queue = deque([(r1, c1)])
while queue:
    r, c = queue.popleft()
    for dr, dc in JUMPS:
        cell = (r + dr, c + dc)
        if 1 <= cell[0] <= n and 1 <= cell[1] <= n and cell not in moves:
            moves[cell] = moves[r, c] + 1
            queue.append(cell)

print(moves.get((r2, c2), -1))
