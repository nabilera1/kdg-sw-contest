"""17차시 실습 중: 딱 맞는 길이의 구간

입력: 첫째 줄에 타일의 수 N과 목표 S / 둘째 줄에 타일의 길이 N개 (모두 1 이상)
출력: 이어진 타일의 길이의 합이 정확히 S인 구간의 수
"""

_, target = map(int, input().split())
tiles = list(map(int, input().split()))

left = 0
length = 0  # left부터 right까지의 합
count = 0

for right, tile in enumerate(tiles):
    length += tile  # 오른쪽 끝을 한 칸 늘린다.

    # 목표를 넘으면 왼쪽 끝을 줄인다. 길이가 모두 양수라서 합은 반드시 줄어든다.
    while length > target:
        length -= tiles[left]
        left += 1

    if length == target:
        count += 1

print(count)
