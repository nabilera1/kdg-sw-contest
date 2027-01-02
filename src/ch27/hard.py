"""27차시 실습 상: 삼총사 세기

입력: 첫째 줄에 사람 수 N과 친구 관계의 수 M / 다음 M개의 줄에 친구인 두 사람
출력: 셋이 모두 서로 친구인 모임의 수
"""

n, m = map(int, input().split())
friends = [set() for _ in range(n + 1)]
pairs = []
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].add(b)
    friends[b].add(a)
    pairs.append((a, b))

# 친구인 두 사람마다 함께 아는 친구를 세면, 그 셋이 삼총사이다.
found = sum(len(friends[a] & friends[b]) for a, b in pairs)

# 삼총사 하나에는 친구인 짝이 셋 있어서 세 번씩 세었다.
print(found // 3)
