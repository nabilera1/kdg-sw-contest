"""18차시 실습 하: 비밀번호 후보

입력: 숫자의 합 S와 나누는 수 K
출력: 0000부터 9999 중 네 숫자의 합이 S이고 K의 배수인 번호의 수
"""

digit_sum, k = map(int, input().split())
count = 0

for number in range(10_000):
    # 앞의 0은 합에 영향을 주지 않으므로 수를 그대로 글자로 바꾸어도 된다.
    if number % k == 0 and sum(map(int, str(number))) == digit_sum:
        count += 1

print(count)
