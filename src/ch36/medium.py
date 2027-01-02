"""36차시 실습 중: 가장 비슷한 두 기록

입력: 첫째 줄에 N / 둘째 줄에 기록 N개
출력: 서로 다른 두 사람의 기록 차이 중 가장 작은 값
"""

n = int(input())
records = sorted(map(int, input().split()))

# 정렬하면 차이가 가장 작은 두 기록은 반드시 이웃한다.
print(min(b - a for a, b in zip(records, records[1:])))
