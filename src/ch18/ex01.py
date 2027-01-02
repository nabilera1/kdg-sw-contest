"""18차시 대표 예제: 예산에 맞는 간식 세 개

입력: 첫째 줄에 간식의 수 N과 예산 M / 둘째 줄에 간식의 값 N개
출력: 서로 다른 간식 세 개의 값의 합 중 M 이하인 가장 큰 값 (없으면 0)
"""
from itertools import combinations

_, budget = map(int, input().split())
prices = list(map(int, input().split()))

best = 0

# combinations는 순서를 생각하지 않고 세 개를 고르는 모든 경우를 만든다.
for chosen in combinations(prices, 3):
    total = sum(chosen)
    if total <= budget:  # 예산 안에 들 때만 후보가 된다.
        best = max(best, total)

print(best)
