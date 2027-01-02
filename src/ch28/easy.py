"""28차시 실습 하: 소식이 닿는 사람

입력: 첫째 줄에 사람 수 N과 관계의 수 M / 다음 M개의 줄에 A B (A가 B에게 소식을 전함)
출력: 1번이 소식을 알았을 때 소식을 듣게 되는 사람의 수 (1번은 빼고 셈)
"""

n, m = map(int, input().split())
tells = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = map(int, input().split())
    tells[a].append(b)  # 한쪽으로만 전하므로 한 번만 적는다.

heard = {1}
stack = [1]  # 소식을 들었지만 아직 전하지 않은 사람

while stack:
    person = stack.pop()
    for other in tells[person]:
        if other not in heard:
            heard.add(other)
            stack.append(other)

print(len(heard) - 1)
