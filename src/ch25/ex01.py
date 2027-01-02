"""25차시 대표 예제: 제한 시간 안에 점수 모으기

입력: 첫째 줄에 문제의 수 N과 제한 시간 T / 다음 N개의 줄에 걸리는 시간과 점수
출력: T분 안에 풀어 얻을 수 있는 점수의 최댓값
"""

n, limit = map(int, input().split())

# best[t]는 지금까지 본 문제들로 t분 안에 얻을 수 있는 가장 큰 점수이다.
best = [0] * (limit + 1)

for _ in range(n):
    minutes, points = map(int, input().split())

    # 큰 시간부터 거꾸로 채운다. 그래야 best[t - minutes]가
    # 이 문제를 아직 풀지 않은 값이라서, 같은 문제를 두 번 풀지 않는다.
    for t in range(limit, minutes - 1, -1):
        best[t] = max(best[t], best[t - minutes] + points)

print(best[limit])
