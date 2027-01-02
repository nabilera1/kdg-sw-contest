"""7차시 실습 하: 평균보다 높은 점수

입력: 첫째 줄에 점수의 수 N / 둘째 줄에 점수 N개
출력: 평균보다 높은 점수를 입력 순서대로, 없으면 NONE
"""

n = int(input())
scores = list(map(int, input().split()))

average = sum(scores) / n

# "평균보다 높은"이므로 평균과 같은 점수는 넣지 않는다.
high = [score for score in scores if score > average]

# 빈 리스트는 거짓이므로, 하나라도 있을 때만 점수를 출력한다.
if high:
    print(*high)
else:
    print("NONE")
