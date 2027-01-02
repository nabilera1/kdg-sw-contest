"""18차시 실습 중: 비슷한 두 팀

입력: 첫째 줄에 사람 수 N (짝수) / 둘째 줄에 실력 점수 N개
출력: 같은 인원의 두 팀으로 나눌 때, 점수 합의 차이의 최솟값
"""
from itertools import combinations

n = int(input())
skills = list(map(int, input().split()))
total = sum(skills)

# 한 팀의 합을 x라고 하면 다른 팀은 total - x이므로 차이는 |total - 2x|이다.
# 한 팀만 고르면 나머지는 저절로 정해진다.
print(min(abs(total - 2 * sum(team)) for team in combinations(skills, n // 2)))
