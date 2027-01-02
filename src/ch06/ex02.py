"""6차시 예제: 틀린 코드의 반례를 자동으로 찾기

입력: 없음
출력: 두 함수의 결과가 처음으로 달라지는 자료와 각각의 결과
"""
from itertools import product


def wrong(temps):
    """틀린 코드: 가장 높은 기온을 0으로 시작한다."""
    best = 0
    for temp in temps:
        if temp > best:
            best = temp
    return best


def simple(temps):
    """느려도 되니 틀림없이 맞는 코드."""
    return sorted(temps)[-1]


def find_counterexample():
    """짧은 자료부터 모두 만들어 두 결과를 비교한다."""
    for length in range(1, 4):
        # -2부터 2까지의 수를 length개 늘어놓는 모든 방법
        for temps in product(range(-2, 3), repeat=length):
            if wrong(temps) != simple(temps):
                return temps
    return None


case = find_counterexample()
print("반례:", list(case))
print("틀린 코드:", wrong(case))
print("맞는 코드:", simple(case))
