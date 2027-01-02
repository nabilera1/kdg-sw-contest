"""27차시 실습 중: 친구 추천하기

입력: 첫째 줄에 N, M, K / 다음 M개의 줄에 친구인 두 사람
출력: K번의 친구가 아니지만 함께 아는 친구가 있는 사람을, 함께 아는 친구가 많은 순서로 (없으면 -1)
"""
from collections import Counter

n, m, me = map(int, input().split())
friends = [set() for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].add(b)
    friends[b].add(a)

# 친구의 친구를 만날 때마다 1씩 센다. 그 횟수가 함께 아는 친구의 수이다.
common = Counter(person for friend in friends[me] for person in friends[friend])

# 나 자신과 이미 친구인 사람은 추천하지 않는다.
candidates = [person for person in common if person != me and person not in friends[me]]
candidates.sort(key=lambda person: (-common[person], person))

print(*(candidates or [-1]))
