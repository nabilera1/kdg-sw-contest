"""26차시 실습 하: 가장 큰 정사각형 타일

입력: 바닥의 가로 W와 세로 H
출력: 남거나 겹치지 않게 깔 수 있는 가장 큰 정사각형 타일의 한 변 / 필요한 타일의 수
"""


def gcd(a, b):
    """유클리드 호제법: (a, b)의 최대공약수는 (b, a를 b로 나눈 나머지)의 것과 같다."""
    while b:
        a, b = b, a % b
    return a


width, height = map(int, input().split())
side = gcd(width, height)  # 가로와 세로를 모두 나누어떨어지게 하는 가장 큰 수

print(side)
print((width // side) * (height // side))
