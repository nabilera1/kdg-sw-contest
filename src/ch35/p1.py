"""35차시 모의 대회 2회, 문제 1: 빙고 카드

입력: 다섯 줄에 카드의 수 다섯 개씩 / 다음 줄에 불린 수의 개수 K / 마지막 줄에 불린 수 K개
출력: 다섯 칸이 모두 불린 줄의 수 (가로 5줄, 세로 5줄, 대각선 2줄)
"""

card = [input().split() for _ in range(5)]
input()
called = set(input().split())

marked = [[number in called for number in row] for row in card]

lines = marked + [list(column) for column in zip(*marked)]
lines.append([marked[i][i] for i in range(5)])
lines.append([marked[i][4 - i] for i in range(5)])

print(sum(all(line) for line in lines))
