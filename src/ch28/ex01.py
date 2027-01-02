"""28차시 대표 예제: 연결된 모둠 세기

입력: 첫째 줄에 사람 수 N과 연락처를 아는 짝의 수 M / 다음 M개의 줄에 두 사람
출력: 연락이 이어지는 모둠의 수 / 가장 큰 모둠의 사람 수
"""
from collections import deque

n, m = map(int, input().split())
links = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    links[a].append(b)
    links[b].append(a)

visited = [False] * (n + 1)


def explore(start):
    """start와 이어진 사람을 모두 방문하고, 그 수를 돌려준다."""
    visited[start] = True  # 큐에 넣을 때 바로 표시해야 두 번 들어가지 않는다.
    queue = deque([start])
    size = 0
    while queue:
        person = queue.popleft()
        size += 1
        for other in links[person]:
            if not visited[other]:
                visited[other] = True
                queue.append(other)
    return size


# 아직 방문하지 않은 사람을 만날 때마다 새로운 모둠이 하나 시작된다.
sizes = [explore(person) for person in range(1, n + 1) if not visited[person]]

print(len(sizes))
print(max(sizes))
