"""17차시 대표 예제: 걸음 수 기록

입력: 첫째 줄에 날의 수 N과 질문 수 Q / 둘째 줄에 걸음 수 N개 / 다음 Q개의 줄에 L R
출력: 질문마다 L일째부터 R일째까지의 걸음 수의 합
"""
import sys
from itertools import accumulate

input = sys.stdin.readline  # 질문이 많을 때 입력을 빠르게 읽는다.

_, q = map(int, input().split())
steps = map(int, input().split())

# total[i]는 첫날부터 i일째까지의 합이다. 맨 앞에 0을 두면 계산이 쉬워진다.
total = [0, *accumulate(steps)]

for _ in range(q):
    left, right = map(int, input().split())
    # R일째까지의 합에서 L일째 바로 앞까지의 합을 뺀다.
    print(total[right] - total[left - 1])
