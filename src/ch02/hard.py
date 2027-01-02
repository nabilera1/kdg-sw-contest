"""2차시 실습 상: 무늬 도장 번호표

입력: 번호 N과 도장의 종류 수 B
출력: 첫째 줄에 N을 B진법으로 나타낸 수, 둘째 줄에 각 자리 수의 합
"""

n, b = map(int, input().split())

digits = []  # 자리 수를 오른쪽(일의 자리)부터 모은다.

# 적어도 한 번은 실행해야 N이 0일 때도 "0"을 얻는다.
while True:
    n, digit = divmod(n, b)  # 나머지가 지금 자리의 수, 몫이 다음에 나눌 수
    digits.append(digit)
    if n == 0:
        break

# 오른쪽부터 모았으므로 뒤집어야 읽는 순서가 된다.
digits.reverse()

print("".join(map(str, digits)))
print(sum(digits))
