"""12차시 실습 중: 리본 잇기

입력: 첫째 줄에 리본의 수 N / 둘째 줄에 리본의 길이 N개
출력: 모두 이어 하나로 만드는 데 드는 가장 적은 힘
"""
import heapq

input()
ribbons = list(map(int, input().split()))
heapq.heapify(ribbons)

effort = 0

# 하나로 이어질 때까지, 가장 짧은 두 개를 골라 잇는다.
# 먼저 이은 리본은 뒤에서 여러 번 다시 더해지므로 짧은 것부터 이어야 한다.
while len(ribbons) > 1:
    joined = heapq.heappop(ribbons) + heapq.heappop(ribbons)
    effort += joined
    heapq.heappush(ribbons, joined)  # 이은 리본도 다시 후보가 된다.

print(effort)
