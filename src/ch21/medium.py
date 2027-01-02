"""21차시 실습 중: 딱 맞는 무게 만들기

입력: 첫째 줄에 추의 수 N과 목표 무게 S / 둘째 줄에 추의 무게 N개
출력: 추를 골라 무게의 합을 정확히 S로 만드는 방법의 수
"""

n, target = map(int, input().split())
weights = sorted(map(int, input().split()), reverse=True)  # 무거운 것부터 정하면 일찍 접힌다.

# rest[i]는 i번째부터 끝까지의 무게를 모두 더한 값이다.
rest = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    rest[i] = rest[i + 1] + weights[i]


def ways(i, need):
    """i번째 추부터 골라 need를 만드는 방법의 수"""
    if need < 0 or need > rest[i]:  # 이미 넘쳤거나, 모두 더해도 모자란다.
        return 0
    if i == n:
        return 1
    return ways(i + 1, need - weights[i]) + ways(i + 1, need)


print(ways(0, target))
