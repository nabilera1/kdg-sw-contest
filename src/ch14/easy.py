"""14차시 실습 하: 두 줄을 한 줄로

입력: 첫째 줄에 두 줄의 사람 수 N, M / 둘째 줄에 N명의 키 / 셋째 줄에 M명의 키 (모두 작은 것부터)
출력: 한 줄로 합친 키를 작은 것부터
"""

input()
left = list(map(int, input().split()))
right = list(map(int, input().split()))

merged = []
i = j = 0  # 두 줄에서 아직 옮기지 않은 맨 앞 사람의 위치

while i < len(left) and j < len(right):
    # 두 줄의 맨 앞끼리만 비교하면 남은 사람 중 가장 작은 사람을 알 수 있다.
    if left[i] <= right[j]:
        merged.append(left[i])
        i += 1
    else:
        merged.append(right[j])
        j += 1

# 한 줄이 비면 다른 줄에 남은 사람은 이미 순서대로이므로 그대로 붙인다.
merged += left[i:] + right[j:]
print(*merged)
