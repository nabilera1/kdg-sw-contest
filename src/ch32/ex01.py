"""32차시 대표 예제 (가): 남김없이 쓰기, N이 20 이하

입력: 첫째 줄에 간식의 수 N과 가진 돈 K / 둘째 줄에 간식 값 N개
출력: 간식을 몇 개든 골라 값의 합이 정확히 K가 되는 방법의 수
"""

n, k = map(int, input().split())
prices = list(map(int, input().split()))

# 간식마다 고르거나 고르지 않거나 두 가지이므로, 합은 모두 2의 N제곱 개이다.
sums = [0]
for price in prices:
    sums += [total + price for total in sums]

print(sums.count(k))
