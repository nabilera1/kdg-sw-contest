"""24차시 대표 예제: 계단 오르기

입력: 계단의 수 N
출력: 한 번에 1칸, 2칸, 3칸씩 오를 수 있을 때 N칸을 오르는 방법의 수
"""

n = int(input())

# ways[i]는 i칸을 오르는 방법의 수이다.
ways = [0] * (n + 1)
ways[0] = 1  # 아무것도 하지 않는 방법 하나

for i in range(1, n + 1):
    # 마지막 걸음이 1칸, 2칸, 3칸인 경우로 나눈다. 세 경우는 겹치지 않는다.
    for step in (1, 2, 3):
        if step <= i:
            ways[i] += ways[i - step]

print(ways[n])
