"""33차시 대표 예제: 음료 자판기

입력: 행동을 차례로 적은 문자열 (5: 500원 넣기, 1: 1,000원 넣기, B: 음료 사기, R: 돌려받기)
출력: 팔린 음료 수, 돌려준 금액의 합, 자판기에 남은 금액
"""

PRICE = 1000
LIMIT = 1500                     # 자판기가 받아 두는 가장 큰 금액
COINS = {"5": 500, "1": 1000}

money = 0                        # 지금의 상태: 넣어 둔 금액 (0, 500, 1000, 1500)
sold = returned = 0

for action in input().strip():
    if action in COINS:
        if money + COINS[action] <= LIMIT:
            money += COINS[action]
        else:                    # 한도를 넘는 돈은 바로 돌려준다.
            returned += COINS[action]
    elif action == "B":
        if money >= PRICE:       # 돈이 모자라면 아무 일도 일어나지 않는다.
            money -= PRICE
            sold += 1
    else:
        returned += money
        money = 0

print(sold, returned, money)
