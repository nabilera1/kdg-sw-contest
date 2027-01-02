"""25차시 실습 중: 정확히 맞추어 내는 방법

입력: 첫째 줄에 동전 종류의 수 K와 금액 M / 둘째 줄에 동전의 값 K개
출력: 동전을 얼마든지 써서 M원을 만드는 방법의 수 (순서는 생각하지 않음)
"""

_, money = map(int, input().split())
coins = list(map(int, input().split()))

# ways[m]은 지금까지 본 동전들로 m원을 만드는 방법의 수이다.
ways = [1] + [0] * money

for coin in coins:
    # 작은 금액부터 채우면 같은 동전을 여러 번 쓰는 경우까지 세어진다.
    # 동전을 바깥 반복에 두어야 순서만 다른 것을 따로 세지 않는다.
    for m in range(coin, money + 1):
        ways[m] += ways[m - coin]

print(ways[money])
