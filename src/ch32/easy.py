"""32차시 실습 하: 출석 도장 점수

입력: 날의 수 N
출력: 1일부터 N일까지, 3의 배수이거나 5의 배수인 날짜 수를 모두 더한 값
"""


def multiples(step, n):
    """n 이하인 step의 배수의 합: step x (1 + 2 + ... + count)"""
    count = n // step
    return step * count * (count + 1) // 2


n = int(input())
# 15의 배수는 3의 배수와 5의 배수에서 두 번 더했으므로 한 번 뺀다.
print(multiples(3, n) + multiples(5, n) - multiples(15, n))
