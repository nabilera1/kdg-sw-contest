"""11차시 실습 하: 상담 대기 줄

입력: 첫째 줄에 명령의 수 Q / 다음 Q개의 줄에 IN 이름 또는 CALL
출력: CALL마다 부른 사람의 이름, 기다리는 사람이 없으면 EMPTY
"""
from collections import deque

waiting = deque()

for _ in range(int(input())):
    command = input().split()
    if command[0] == "IN":
        waiting.append(command[1])  # 온 사람은 맨 뒤에 선다.
    elif waiting:
        print(waiting.popleft())    # 가장 먼저 온 사람을 부른다.
    else:
        print("EMPTY")
