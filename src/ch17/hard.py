"""17차시 실습 상: 모든 맛을 담은 가장 짧은 구간

입력: 첫째 줄에 사탕의 수 N / 둘째 줄에 사탕의 맛 번호 N개
출력: 모든 맛이 하나 이상 들어 있는 이어진 구간의 가장 짧은 길이
"""
from collections import Counter

n = int(input())
candies = list(map(int, input().split()))

kinds = len(set(candies))  # 담아야 할 맛의 가짓수
inside = Counter()         # 지금 구간에 든 맛별 개수
left = 0
best = n

for right, flavor in enumerate(candies):
    inside[flavor] += 1

    # 모든 맛이 들어 있는 동안 왼쪽을 줄이며 길이를 잰다.
    while len(inside) == kinds:
        best = min(best, right - left + 1)
        out = candies[left]
        inside[out] -= 1
        if inside[out] == 0:
            del inside[out]  # 0개인 맛을 지워야 가짓수가 맞다.
        left += 1

print(best)
