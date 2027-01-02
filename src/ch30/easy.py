"""30차시 실습 하: 이 순서대로 해도 될까

입력: 첫째 줄에 일의 수 N과 규칙의 수 M / 다음 M개의 줄에 A B (A를 B보다 먼저) / 마지막 줄에 계획한 순서
출력: 모든 규칙을 지키면 YES, 아니면 처음으로 어긋난 규칙의 번호
"""

n, m = map(int, input().split())
rules = [tuple(map(int, input().split())) for _ in range(m)]
plan = list(map(int, input().split()))

# 일마다 몇 번째에 하는지 적어 두면 규칙 하나를 O(1)에 확인할 수 있다.
position = {job: i for i, job in enumerate(plan)}

broken = (i for i, (a, b) in enumerate(rules, start=1) if position[a] > position[b])
print(next(broken, "YES"))
