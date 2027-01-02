"""28차시 실습 상: 두 편으로 나누기

입력: 첫째 줄에 사람 수 N과 짝의 수 M / 다음 M개의 줄에 서로 다른 편이 되고 싶은 두 사람
출력: 모두의 바람대로 두 편으로 나눌 수 있으면 YES, 없으면 NO
"""
from collections import deque

n, m = map(int, input().split())
rivals = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    rivals[a].append(b)
    rivals[b].append(a)

team = [None] * (n + 1)  # 아직 정하지 않았으면 None, 정했으면 0 또는 1


def assign(start):
    """start와 이어진 사람들의 편을 정한다. 어긋나면 False를 돌려준다."""
    team[start] = 0
    queue = deque([start])
    while queue:
        person = queue.popleft()
        for other in rivals[person]:
            if team[other] is None:
                team[other] = 1 - team[person]  # 반대편으로 보낸다.
                queue.append(other)
            elif team[other] == team[person]:   # 이미 같은 편이면 나눌 수 없다.
                return False
    return True


# 모두 이어져 있지 않을 수 있으므로 사람마다 확인한다.
possible = all(team[person] is not None or assign(person) for person in range(1, n + 1))
print("YES" if possible else "NO")
