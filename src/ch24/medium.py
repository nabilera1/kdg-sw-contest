"""24차시 실습 중: 이웃한 칸은 쉬기

입력: 첫째 줄에 칸의 수 N / 둘째 줄에 칸의 점수 N개
출력: 이웃한 두 칸을 함께 고르지 않을 때 점수 합의 최댓값
"""

input()
skip, take = 0, 0  # 바로 앞 칸을 고르지 않았을 때, 골랐을 때의 가장 큰 합

for points in map(int, input().split()):
    # 이번 칸을 쉬면 앞 칸은 어느 쪽이든 되고, 고르려면 앞 칸은 쉬었어야 한다.
    skip, take = max(skip, take), skip + points

print(max(skip, take))
