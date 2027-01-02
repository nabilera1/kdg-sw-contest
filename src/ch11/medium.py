"""11차시 실습 중: 마지막에 남는 카드

입력: 카드의 수 N
출력: 맨 위 카드를 버리고 다음 카드를 맨 아래로 옮기는 일을 되풀이할 때 마지막에 남는 카드
"""
from collections import deque

# 왼쪽이 맨 위이다.
cards = deque(range(1, int(input()) + 1))

while len(cards) > 1:
    cards.popleft()                # 맨 위 카드를 버린다.
    cards.append(cards.popleft())  # 그다음 카드를 맨 아래로 옮긴다.

print(cards[0])
