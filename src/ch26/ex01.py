"""26차시 대표 예제: 에라토스테네스의 체

입력: 정수 N
출력: N 이하의 소수의 개수 / 소수를 작은 것부터 모두
"""

n = int(input())

is_prime = [True] * (n + 1)
is_prime[0] = is_prime[1] = False  # 0과 1은 소수가 아니다.

number = 2
while number * number <= n:
    if is_prime[number]:
        # number의 배수를 지운다. number * number보다 작은 배수는
        # 더 작은 소수의 배수로 이미 지워졌으므로 건너뛴다.
        for multiple in range(number * number, n + 1, number):
            is_prime[multiple] = False
    number += 1

primes = [i for i, prime in enumerate(is_prime) if prime]
print(len(primes))
print(*primes)
