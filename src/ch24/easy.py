"""24차시 실습 하: 가장 싸게 음료 사기

입력: 첫째 줄에 필요한 병의 수 N / 둘째 줄에 1병, 2병 묶음, 3병 묶음의 값
출력: 정확히 N병을 사는 가장 적은 값
"""

n = int(input())
prices = list(map(int, input().split()))

cost = [0] * (n + 1)  # cost[i]는 i병을 사는 가장 적은 값

for i in range(1, n + 1):
    # 마지막에 산 묶음을 정하면, 나머지는 더 적은 병을 사는 같은 문제이다.
    cost[i] = min(cost[i - size] + price
                  for size, price in enumerate(prices, start=1) if size <= i)

print(cost[n])
