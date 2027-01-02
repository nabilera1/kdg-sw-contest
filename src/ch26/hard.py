"""26차시 실습 상: 짝이 없는 두 장

입력: 첫째 줄에 카드의 수 N / 둘째 줄에 카드의 수 N개 (두 수만 한 번, 나머지는 두 번씩)
출력: 한 번만 나온 두 수를 작은 것부터
"""
from functools import reduce
from operator import xor

input()
cards = list(map(int, input().split()))

# 같은 수끼리 XOR하면 0이 되므로, 모두 XOR하면 짝 없는 두 수 a ^ b만 남는다.
mixed = reduce(xor, cards)

# a와 b가 서로 다른 비트 하나를 고른다. 가장 오른쪽의 1만 남기는 식이다.
bit = mixed & -mixed

# 그 비트가 1인 카드끼리만 XOR하면 a와 b 중 하나만 남는다.
# 짝이 있는 카드는 두 장이 같은 쪽으로 가므로 사라진다.
a = reduce(xor, (card for card in cards if card & bit))
b = mixed ^ a

print(min(a, b), max(a, b))
