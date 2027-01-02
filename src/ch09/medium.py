"""9차시 실습 중: 양말 짝 맞추기

입력: 첫째 줄에 양말의 수 N / 둘째 줄에 양말의 색 N개
출력: 만들 수 있는 짝의 수와 짝이 없는 양말의 수
"""
from collections import Counter

input()
colors = Counter(input().split())  # 색 -> 그 색 양말의 수

# 색마다 두 짝씩 묶으면 몫이 짝의 수, 나머지가 남는 양말이다.
pairs = sum(count // 2 for count in colors.values())
singles = sum(count % 2 for count in colors.values())

print(pairs, singles)
