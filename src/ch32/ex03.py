"""32차시 대표 예제 (다): 남김없이 쓰기, 꼭 두 개만 고르고 N은 200,000 이하

입력: 첫째 줄에 간식의 수 N과 가진 돈 K / 둘째 줄에 간식 값 N개
출력: 서로 다른 간식 두 개를 골라 값의 합이 정확히 K가 되는 방법의 수
"""
from collections import Counter

n, k = map(int, input().split())

seen = Counter()  # 앞에서 본 값마다의 개수
pairs = 0
for price in map(int, input().split()):
    pairs += seen[k - price]  # 이 간식과 짝이 되는 앞의 간식 수
    seen[price] += 1

print(pairs)
