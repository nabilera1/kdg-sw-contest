"""14차시 대표 예제: 카드 정렬 과정 보여 주기

입력: 첫째 줄에 카드의 수 N / 둘째 줄에 카드의 수 N개
출력: 선택 정렬에서 자리를 하나 정할 때마다 카드 전체 (N - 1줄)
"""

n = int(input())
cards = list(map(int, input().split()))

for i in range(n - 1):
    # i번째 자리에 올 카드, 곧 남은 카드 중 가장 작은 것의 위치를 찾는다.
    smallest = i
    for j in range(i + 1, n):
        if cards[j] < cards[smallest]:
            smallest = j

    # 찾은 카드와 i번째 카드를 맞바꾼다. 이제 i번째까지는 정해졌다.
    cards[i], cards[smallest] = cards[smallest], cards[i]
    print(*cards)
