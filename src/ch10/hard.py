"""10차시 실습 상: 전망을 가리는 건물

입력: 첫째 줄에 건물의 수 N / 둘째 줄에 왼쪽부터 건물의 높이 N개
출력: 건물마다 오른쪽에서 처음 만나는 더 높은 건물의 번호, 없으면 0
"""

n = int(input())
heights = list(map(int, input().split()))

answer = [0] * n  # 찾지 못하면 0으로 남는다.
waiting = []      # 아직 더 높은 건물을 만나지 못한 건물의 인덱스

for i, height in enumerate(heights):
    # 새 건물보다 낮은 건물들은 드디어 답을 찾았다.
    # 기다리는 건물은 뒤로 갈수록 낮거나 같으므로, 맨 뒤부터 확인하면 된다.
    while waiting and heights[waiting[-1]] < height:
        answer[waiting.pop()] = i + 1  # 건물 번호는 1부터 센다.

    waiting.append(i)

print(*answer)
