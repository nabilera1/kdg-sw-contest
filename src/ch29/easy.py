"""29차시 실습 하: 몇 다리 건너면 아는 사이

입력: 첫째 줄에 사람 수 N과 친구 관계의 수 M / 다음 M개의 줄에 친구인 두 사람
출력: 1번부터 N번까지, 1번에서 몇 다리를 건너야 하는지 (이어지지 않으면 -1)
"""
from collections import deque

n, m = map(int, input().split())
friends = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    friends[a].append(b)
    friends[b].append(a)

steps = [-1] * (n + 1)  # -1은 아직 방문하지 않았다는 뜻이다.
steps[1] = 0
queue = deque([1])

while queue:
    person = queue.popleft()
    for other in friends[person]:
        if steps[other] == -1:
            steps[other] = steps[person] + 1  # 한 다리 더 건넌다.
            queue.append(other)

print(*steps[1:])
