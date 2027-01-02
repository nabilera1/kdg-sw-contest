"""12차시 대표 예제: 급한 일부터 처리하기

입력: 첫째 줄에 명령의 수 Q / 다음 Q개의 줄에 ADD 일 마감일 또는 DO
출력: DO마다 마감일이 가장 이른 일, 같으면 먼저 들어온 일, 없으면 EMPTY
"""
import heapq

tasks = []  # 힙으로 쓸 리스트. 처음에는 비어 있다.

for order in range(int(input())):
    command = input().split()

    if command[0] == "ADD":
        name, due = command[1], int(command[2])
        # 튜플은 앞의 값부터 비교한다.
        # 마감일이 같으면 order가 작은 것, 곧 먼저 들어온 일이 앞선다.
        heapq.heappush(tasks, (due, order, name))
    elif tasks:
        # 가장 작은 튜플, 곧 가장 급한 일이 나온다. 이름만 꺼내 쓴다.
        _due, _order, name = heapq.heappop(tasks)
        print(name)
    else:
        print("EMPTY")
