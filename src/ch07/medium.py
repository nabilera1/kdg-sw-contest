"""7차시 실습 중: 퀴즈 대결

입력: 첫째 줄에 문제 수 N / 둘째 줄에 청팀 점수 N개 / 셋째 줄에 백팀 점수 N개
출력: 청팀이 이긴 문제 수, 백팀이 이긴 문제 수, 비긴 문제 수
"""

n = int(input())
blue = list(map(int, input().split()))
white = list(map(int, input().split()))

blue_win = white_win = draw = 0

# zip은 같은 위치에 있는 두 값을 짝지어 준다.
for b, w in zip(blue, white):
    if b > w:
        blue_win += 1
    elif b < w:
        white_win += 1
    else:
        draw += 1

print(blue_win, white_win, draw)
