"""8차시 대표 예제: 짝이 있는 자리

입력: 첫째 줄에 줄 수 R과 칸 수 C / 다음 R개의 줄에 좌석표 (#은 학생, .은 빈자리)
출력: 앞, 뒤, 왼쪽, 오른쪽 중 한 곳이라도 학생이 있는 학생의 수
"""

r, c = map(int, input().split())
seats = [input() for _ in range(r)]

# 위, 아래, 왼쪽, 오른쪽으로 한 칸 갈 때 (행, 열)이 바뀌는 양
DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def has_neighbor(row, col):
    """(row, col)의 이웃한 네 칸 중 학생이 있으면 True를 돌려준다."""
    for dr, dc in DIRECTIONS:
        nr, nc = row + dr, col + dc
        # 좌석표 안에 있는지 먼저 확인한 다음에 그 칸을 본다.
        # 순서를 바꾸면 없는 칸을 보다가 오류가 나거나, 번호 -1이 반대쪽 끝을 가리킨다.
        if 0 <= nr < r and 0 <= nc < c and seats[nr][nc] == "#":
            return True
    return False


count = 0
for row in range(r):
    for col in range(c):
        if seats[row][col] == "#" and has_neighbor(row, col):
            count += 1

print(count)
