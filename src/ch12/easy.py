"""12차시 실습 하: 가장 빠른 기록

입력: 첫째 줄에 기록의 수 N과 뽑을 수 K / 둘째 줄에 기록 N개
출력: 가장 작은 기록 K개를 작은 것부터 출력
"""
import heapq

n, k = map(int, input().split())
records = list(map(int, input().split()))

# heapify는 리스트를 그 자리에서 힙으로 바꾼다. O(N)이면 끝난다.
heapq.heapify(records)

# 가장 작은 것을 K번 꺼내면 작은 순서대로 나온다.
fastest = [heapq.heappop(records) for _ in range(k)]

print(*fastest)
