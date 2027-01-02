"""16차시 실습 하: 기준 점수를 넘은 사람

입력: 첫째 줄에 학생 수 N과 질문 수 Q / 둘째 줄에 점수 N개 / 셋째 줄에 기준 점수 Q개
출력: 기준마다 점수가 기준 이상인 사람의 수
"""
from bisect import bisect_left

input()
scores = sorted(map(int, input().split()))  # 이분 탐색은 정렬된 자료에서만 된다.

for cut in map(int, input().split()):
    # bisect_left는 cut보다 작은 점수의 개수와 같다.
    # 전체에서 빼면 cut 이상인 사람의 수가 된다.
    print(len(scores) - bisect_left(scores, cut))
