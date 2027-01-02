"""30차시 실습 중: 몇 학기 만에 졸업할까

입력: 첫째 줄에 과목 수 N과 규칙의 수 M / 다음 M개의 줄에 A B (A를 들어야 B를 들음)
출력: 한 학기에 몇 과목이든 들을 수 있을 때, 모두 듣는 데 필요한 최소 학기 수
"""
from collections import deque

n, m = map(int, input().split())
after = [[] for _ in range(n + 1)]
waiting = [0] * (n + 1)
for _ in range(m):
    a, b = map(int, input().split())
    after[a].append(b)
    waiting[b] += 1

semester = [1] * (n + 1)  # 과목을 들을 수 있는 가장 이른 학기
queue = deque(c for c in range(1, n + 1) if waiting[c] == 0)

while queue:
    course = queue.popleft()
    for later in after[course]:
        # 먼저 들어야 하는 과목이 여럿이면, 가장 늦게 끝나는 것을 기다려야 한다.
        semester[later] = max(semester[later], semester[course] + 1)
        waiting[later] -= 1
        if waiting[later] == 0:
            queue.append(later)

print(max(semester))
