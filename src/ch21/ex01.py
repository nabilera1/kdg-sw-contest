"""21차시 대표 예제: 서로 공격하지 않는 퀸

입력: 체스판 한 변의 길이 N
출력: 퀸 N개를 서로 공격하지 않게 놓는 방법의 수 / 사전 순서로 가장 앞선 방법 (없으면 -1)
"""

n = int(input())

queens = []                     # queens[r]은 r행에 놓은 퀸의 열
used_cols = set()               # 이미 퀸이 있는 열
used_down, used_up = set(), set()  # 이미 퀸이 있는 두 방향의 대각선
count = 0
first = None


def place(row):
    """row행부터 아래에 퀸을 하나씩 놓는다."""
    global count, first
    if row == n:  # 모든 행에 놓았으면 방법 하나를 찾은 것이다.
        count += 1
        if first is None:
            first = [col + 1 for col in queens]
        return

    for col in range(n):
        # 같은 열이나 대각선에 퀸이 있으면 이 칸은 더 볼 필요가 없다.
        if col in used_cols or row - col in used_down or row + col in used_up:
            continue

        # 놓아 보고
        queens.append(col)
        used_cols.add(col)
        used_down.add(row - col)
        used_up.add(row + col)

        place(row + 1)

        # 돌아와서 치운다. 그래야 다음 칸을 시험할 수 있다.
        queens.pop()
        used_cols.remove(col)
        used_down.remove(row - col)
        used_up.remove(row + col)


place(0)
print(count)
print(*(first or [-1]))
