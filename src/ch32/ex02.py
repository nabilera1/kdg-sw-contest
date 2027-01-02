"""32차시 대표 예제 (나): 남김없이 쓰기, N은 100 이하이고 K는 10,000 이하

입력: 첫째 줄에 간식의 수 N과 가진 돈 K / 둘째 줄에 간식 값 N개
출력: 간식을 몇 개든 골라 값의 합이 정확히 K가 되는 방법의 수
"""

n, k = map(int, input().split())

# ways[money]는 지금까지 본 간식으로 정확히 money원을 쓰는 방법의 수이다.
ways = [1] + [0] * k
for price in map(int, input().split()):
    # 같은 간식을 두 번 쓰지 않도록 큰 금액부터 고친다.
    for money in range(k, price - 1, -1):
        ways[money] += ways[money - price]

print(ways[k])
