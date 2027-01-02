"""22차시 실습 상: 마감이 있는 도전 과제

입력: 첫째 줄에 과제의 수 N / 다음 N개의 줄에 마감일 D와 점수 P
출력: 하루에 하나씩 할 때 얻을 수 있는 점수의 최댓값
"""
import heapq

tasks = [tuple(map(int, input().split())) for _ in range(int(input()))]
tasks.sort()  # 마감이 이른 것부터 본다.

chosen = []  # 하기로 한 과제의 점수. 가장 낮은 점수가 맨 앞에 있는 힙이다.

for deadline, points in tasks:
    heapq.heappush(chosen, points)

    # 마감일까지 할 수 있는 과제는 마감일의 수만큼이다.
    # 넘치면 지금까지 고른 것 중 점수가 가장 낮은 것을 포기한다.
    if len(chosen) > deadline:
        heapq.heappop(chosen)

print(sum(chosen))
