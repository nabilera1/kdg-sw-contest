"""32차시 실습 상: 남김없이 쓰기, N이 32 이하

입력: 첫째 줄에 간식의 수 N과 가진 돈 K / 둘째 줄에 간식 값 N개
출력: 간식을 몇 개든 골라 값의 합이 정확히 K가 되는 방법의 수
"""
from collections import Counter

n, k = map(int, input().split())
prices = list(map(int, input().split()))


def all_sums(items):
    """items에서 고를 수 있는 모든 합"""
    sums = [0]
    for price in items:
        sums += [total + price for total in sums]
    return sums


# 절반씩 나누면 합이 2의 16제곱 개씩, 65,536개뿐이다.
left = Counter(all_sums(prices[:n // 2]))
print(sum(left[k - total] for total in all_sums(prices[n // 2:])))
