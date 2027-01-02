"""36차시 실습 하: 할인 영수증

입력: 첫째 줄에 물건의 수 N과 할인율 D(%) / 둘째 줄에 물건 값 N개
출력: 물건마다 D%를 할인하고 1원 미만을 버린 값의 합
"""

n, d = map(int, input().split())
# 소수를 쓰지 않고, 먼저 곱한 뒤에 나누면 오차가 생기지 않는다.
print(sum(price * (100 - d) // 100 for price in map(int, input().split())))
