"""23차시 대표 예제: 빠른 거듭제곱

입력: 정수 A, B, M
출력: A를 B번 곱한 수를 M으로 나눈 나머지
"""


def power(base, exponent, mod):
    """base의 exponent제곱을 mod로 나눈 나머지"""
    if exponent == 0:
        return 1 % mod  # mod가 1이면 나머지는 0이다.

    # 절반만 한 번 구해 두 번 쓴다. 여기서 두 번 부르면 빨라지지 않는다.
    half = power(base, exponent // 2, mod)
    result = half * half % mod

    if exponent % 2 == 1:  # 홀수이면 하나가 남으므로 한 번 더 곱한다.
        result = result * base % mod
    return result


a, b, m = map(int, input().split())
print(power(a, b, m))
