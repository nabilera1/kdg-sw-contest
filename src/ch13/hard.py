"""13차시 실습 상: 이어지는 번호표

입력: 첫째 줄에 번호표의 수 N / 둘째 줄에 번호 N개 (섞여 있고 겹칠 수 있음)
출력: 1씩 커지며 이어지는 번호의 가장 긴 길이
"""

input()
tickets = set(map(int, input().split()))
longest = 0

for start in tickets:
    # 앞 번호가 있으면 이어지는 번호의 시작이 아니므로 건너뛴다.
    # 이 한 줄 덕분에 번호마다 많아야 두 번 정도만 살펴본다.
    if start - 1 in tickets:
        continue

    end = start
    while end + 1 in tickets:
        end += 1
    longest = max(longest, end - start + 1)

print(longest)
