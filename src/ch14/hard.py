"""14차시 실습 상: 가장 적게 맞바꾸기

입력: 첫째 줄에 책의 수 N / 둘째 줄에 서로 다른 책 번호 N개
출력: 아무 두 권이나 맞바꿀 수 있을 때, 작은 번호부터 꽂기 위한 최소 횟수
"""

input()
books = list(map(int, input().split()))

# 책 번호마다 정렬한 뒤에 있어야 할 자리를 적어 둔다.
place = {book: i for i, book in enumerate(sorted(books))}

visited = set()
swaps = 0

for start in range(len(books)):
    # start 자리의 책이 가야 할 자리, 그 자리의 책이 가야 할 자리를 따라간다.
    # 언젠가 처음 자리로 돌아오며 고리 하나가 만들어진다.
    length = 0
    now = start
    while now not in visited:
        visited.add(now)
        now = place[books[now]]
        length += 1

    # 책이 L권인 고리는 L - 1번 맞바꾸면 모두 제자리를 찾는다.
    if length:
        swaps += length - 1

print(swaps)
