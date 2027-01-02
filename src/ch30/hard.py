"""30차시 실습 상: 순서는 몇 가지일까

입력: 첫째 줄에 일의 수 N과 규칙의 수 M / 다음 M개의 줄에 A B (A를 B보다 먼저)
출력: 모든 규칙을 지키는 순서의 수
"""

n, m = map(int, input().split())

# need[j]는 j번 일보다 먼저 해야 하는 일의 모음을 비트로 나타낸 것이다.
need = [0] * n
for _ in range(m):
    a, b = map(int, input().split())
    need[b - 1] |= 1 << (a - 1)

# ways[done]은 done에 든 일들만 끝낸 상태가 되는 순서의 수이다.
ways = [0] * (1 << n)
ways[0] = 1

for done in range(1 << n):
    if ways[done] == 0:
        continue
    for job in range(n):
        # 아직 하지 않았고, 먼저 할 일이 모두 끝났으면 다음에 할 수 있다.
        if not done >> job & 1 and need[job] & done == need[job]:
            ways[done | 1 << job] += ways[done]

print(ways[-1])
