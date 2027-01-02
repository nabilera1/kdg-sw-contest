"""1차시 실습 중: 바자회 판매 금액

입력: 첫째 줄에 물건 종류의 수 N / 다음 N개의 줄에 가격과 팔린 개수
출력: 전체 판매 금액
"""

# 뒤에 몇 줄이 더 나오는지 먼저 읽는다.
n = int(input())

# 지금까지 번 돈을 기억할 변수. 아직 아무것도 더하지 않았으므로 0이다.
total = 0

# 물건이 N종류이므로 한 줄 읽기를 N번 반복한다.
for _ in range(n):
    price, count = map(int, input().split())
    total += price * count  # 이 물건으로 번 돈을 더한다.

# 반복이 모두 끝난 뒤에 한 번만 출력한다.
print(total)
