"""27차시 대표 예제: 친구 관계 정리하기

입력: 첫째 줄에 사람 수 N과 친구 관계의 수 M / 다음 M개의 줄에 친구인 두 사람
출력: 1번부터 차례로, 친구의 수와 친구의 번호를 작은 것부터
"""

n, m = map(int, input().split())

# friends[a]는 a번 사람의 친구 목록이다. 0번은 쓰지 않고 비워 둔다.
friends = [[] for _ in range(n + 1)]

for _ in range(m):
    a, b = map(int, input().split())
    # 친구는 서로의 관계이므로 양쪽에 모두 적는다.
    friends[a].append(b)
    friends[b].append(a)

for person in range(1, n + 1):
    print(len(friends[person]), *sorted(friends[person]))
