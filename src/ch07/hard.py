"""7차시 실습 상: 카드 구간 뒤집기

입력: 첫째 줄에 카드 수 N과 명령 수 Q / 다음 Q개의 줄에 A와 B
출력: A번째부터 B번째까지 뒤집는 일을 Q번 한 뒤의 카드
"""

n, q = map(int, input().split())
cards = list(range(1, n + 1))

for _ in range(q):
    a, b = map(int, input().split())

    # A번째 카드의 번호(인덱스)는 a - 1이다.
    # 슬라이싱은 끝을 포함하지 않으므로 B번째까지는 [a - 1:b]이다.
    # 오른쪽에서 뒤집은 조각을 만든 다음, 원래 자리에 통째로 넣는다.
    cards[a - 1:b] = cards[a - 1:b][::-1]

print(*cards)
