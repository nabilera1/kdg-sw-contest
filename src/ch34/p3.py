"""34차시 모의 대회 1회, 문제 3: 분실물 보관함

입력: 첫째 줄에 기록의 수 N / 다음 N개의 줄에 IN 물건 또는 OUT 물건 (i번째 기록은 i분에 일어남)
출력: OUT마다 찾아간 물건이 보관된 시간(분), 그 물건이 없으면 NONE
"""
from collections import defaultdict, deque

box = defaultdict(deque)  # 물건 이름마다 맡긴 시각을 먼저 맡긴 순서로

for minute in range(int(input())):
    action, item = input().split()
    if action == "IN":
        box[item].append(minute)
    elif box[item]:
        print(minute - box[item].popleft())  # 같은 물건 중 가장 먼저 맡긴 것
    else:
        print("NONE")
