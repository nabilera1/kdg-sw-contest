"""32차시 실습 중: 나보다 높은 사람 수

입력: 첫째 줄에 N과 Q / 둘째 줄에 점수 N개 (0 이상 100 이하) / 셋째 줄에 궁금한 점수 Q개
출력: 궁금한 점수마다 그보다 높은 점수를 받은 사람 수
"""

n, q = map(int, input().split())
count = [0] * 101
for score in map(int, input().split()):
    count[score] += 1

# higher[s]는 s점보다 높은 사람 수. 점수가 101가지뿐이므로 미리 모두 구한다.
higher = [0] * 101
for score in range(99, -1, -1):
    higher[score] = higher[score + 1] + count[score + 1]

print(*(higher[int(s)] for s in input().split()))
