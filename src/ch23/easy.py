"""23차시 실습 하: 결승에서 진 사람

입력: 첫째 줄에 사람 수 N (2의 거듭제곱) / 둘째 줄에 대진표 순서대로 서로 다른 실력 N개
출력: 결승전에서 진 사람의 실력
"""

n = int(input())
skills = list(map(int, input().split()))

# 결승은 대진표 왼쪽 절반의 우승자와 오른쪽 절반의 우승자가 만난다.
left_winner = max(skills[:n // 2])
right_winner = max(skills[n // 2:])

print(min(left_winner, right_winner))
