"""36차시 대표 예제: 두 번째로 높은 점수 (다시 설계한 코드)

입력: 첫째 줄에 사람 수 N / 둘째 줄에 점수 N개
출력: 가장 높은 점수를 뺀 나머지 점수 중 가장 높은 점수 (모두 같은 점수이면 -1)
"""

n = int(input())
# 같은 점수는 하나로 친다. 그래야 1등이 여러 명이어도 두 번째 점수를 찾는다.
kinds = sorted(set(map(int, input().split())))

print(kinds[-2] if len(kinds) >= 2 else -1)
