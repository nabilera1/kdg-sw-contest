"""16차시 대표 예제: 숫자 맞히기

입력: 수의 범위 N과 정답 A
출력: 가운데 수를 부르는 방법으로 맞힐 때까지 부른 수 / 부른 횟수
"""

n, answer = map(int, input().split())

low, high = 1, n  # 정답이 있을 수 있는 범위. 양쪽 끝을 모두 포함한다.
calls = []

while True:
    middle = (low + high) // 2
    calls.append(middle)

    if middle == answer:
        break
    if middle < answer:
        low = middle + 1   # "더 크다": middle까지는 모두 정답이 아니다.
    else:
        high = middle - 1  # "더 작다": middle부터는 모두 정답이 아니다.

print(*calls)
print(len(calls))
