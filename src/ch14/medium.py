"""14차시 실습 중: 버블 정렬 K바퀴

입력: 첫째 줄에 카드의 수 N과 바퀴 수 K / 둘째 줄에 카드 N장
출력: 버블 정렬을 K바퀴 한 뒤의 카드
"""

n, k = map(int, input().split())
cards = list(map(int, input().split()))

for done in range(k):
    # 한 바퀴가 끝날 때마다 맨 뒤의 한 자리가 정해지므로 그 앞까지만 본다.
    for i in range(n - 1 - done):
        if cards[i] > cards[i + 1]:
            cards[i], cards[i + 1] = cards[i + 1], cards[i]

print(*cards)
