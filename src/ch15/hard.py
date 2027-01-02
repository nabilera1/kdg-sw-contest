"""15차시 실습 상: 이어 붙여 가장 큰 수

입력: 첫째 줄에 카드의 수 N / 둘째 줄에 카드의 수 N개
출력: 카드를 모두 이어 붙여 만들 수 있는 가장 큰 수
"""
from functools import cmp_to_key


def compare(a, b):
    """a를 앞에 둘 때 더 크면 음수를 돌려준다. 음수이면 a가 앞에 온다."""
    return int(b + a) - int(a + b)


input()
cards = input().split()  # 이어 붙여야 하므로 문자열 그대로 둔다.

cards.sort(key=cmp_to_key(compare))

# 카드가 모두 0이면 "000"이 되므로 수로 바꾸어 0으로 만든다.
print(int("".join(cards)))
