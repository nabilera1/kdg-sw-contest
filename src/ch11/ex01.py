"""11차시 대표 예제: 한 가지씩 받는 배식 줄

입력: 첫째 줄에 학생 수 N / 둘째 줄에 1번 학생부터 받을 음식의 수 N개
출력: 음식을 모두 받아 줄을 떠나는 순서대로 학생 번호
"""
from collections import deque

n = int(input())
needs = list(map(int, input().split()))

# 줄에는 (학생 번호, 아직 받을 음식의 수)를 세운다. 왼쪽이 맨 앞이다.
line = deque(enumerate(needs, start=1))
finished = []

while line:  # 줄에 사람이 남아 있는 동안
    student, need = line.popleft()  # 맨 앞의 학생이 나와서
    need -= 1                       # 음식을 하나 받는다.

    if need == 0:
        finished.append(student)      # 다 받았으면 줄을 떠난다.
    else:
        line.append((student, need))  # 남았으면 맨 뒤에 다시 선다.

print(*finished)
