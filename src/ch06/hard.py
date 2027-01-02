"""6차시 실습 상: 간식 자판기

입력: 첫째 줄에 명령의 수 Q / 다음 Q개의 줄에 명령
      PUT X: X원을 넣는다, BUY P: P원짜리 간식을 산다, RETURN: 잔액을 돌려받는다
출력: BUY마다 남은 잔액 또는 FAIL, RETURN마다 돌려받은 돈
"""


def execute(balance, command):
    """명령 하나를 처리하고 (새 잔액, 출력할 말)을 돌려준다.

    출력할 것이 없으면 두 번째 값은 None이다.
    """
    name, *numbers = command.split()

    if name == "PUT":
        return balance + int(numbers[0]), None

    if name == "BUY":
        price = int(numbers[0])
        # 돈이 모자라면 잔액을 그대로 두고 실패를 알린다.
        if balance < price:
            return balance, "FAIL"
        return balance - price, balance - price

    # 남은 명령은 RETURN뿐이다. 잔액을 모두 돌려주면 0원이 된다.
    return 0, balance


balance = 0
for _ in range(int(input())):
    balance, message = execute(balance, input())
    if message is not None:  # 0원도 출력해야 하므로 None인지 확인한다.
        print(message)
