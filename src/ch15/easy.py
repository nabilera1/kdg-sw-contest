"""15차시 실습 하: 정답에 가까운 순서

입력: 첫째 줄에 사람 수 N과 정답 A / 둘째 줄에 사람들이 쓴 수 N개
출력: 정답에 가까운 것부터, 차이가 같으면 작은 수부터
"""

_, answer = map(int, input().split())
guesses = list(map(int, input().split()))

# 첫째 기준은 정답과의 차이, 둘째 기준은 수 자체이다.
guesses.sort(key=lambda x: (abs(x - answer), x))

print(*guesses)
