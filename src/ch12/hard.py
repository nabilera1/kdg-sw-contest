"""12차시 실습 상: 실시간 가운데 점수

입력: 첫째 줄에 점수의 수 N / 둘째 줄에 점수 N개
출력: 점수를 하나 받을 때마다 지금까지의 가운데 점수 (짝수 개이면 둘 중 작은 것)
"""
import heapq

input()
low = []   # 작은 쪽 절반. 가장 큰 것을 꺼내야 하므로 부호를 바꾸어 넣는다.
high = []  # 큰 쪽 절반. 가장 작은 것이 맨 앞에 있다.
middles = []

for score in map(int, input().split()):
    # 새 점수를 low에 넣었다가, low에서 가장 큰 것을 high로 보낸다.
    # 이렇게 하면 low의 모든 점수가 high의 점수보다 크지 않게 된다.
    heapq.heappush(low, -score)
    heapq.heappush(high, -heapq.heappop(low))

    # low의 개수가 high와 같거나 하나 더 많도록 맞춘다.
    if len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high))

    # 그러면 low에서 가장 큰 것이 언제나 가운데 점수이다.
    middles.append(-low[0])

print(*middles)
