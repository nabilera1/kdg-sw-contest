"""24차시 실습 상: 점점 높아지는 사진 줄

입력: 첫째 줄에 사람 수 N / 둘째 줄에 서 있는 순서대로 키 N개
출력: 순서를 바꾸지 않고 몇 명을 빼서 키가 점점 커지게 할 때 남는 사람의 최대 수
"""

n = int(input())
heights = list(map(int, input().split()))

# longest[i]는 i번째 사람을 맨 끝에 세울 때 남길 수 있는 가장 많은 사람 수이다.
longest = [1] * n

for i in range(n):
    for j in range(i):
        # j번째 사람이 더 작으면 그 줄의 뒤에 i번째 사람을 세울 수 있다.
        if heights[j] < heights[i]:
            longest[i] = max(longest[i], longest[j] + 1)

print(max(longest))
