"""7차시 대표 예제: 최고 기록과 모든 위치

입력: 첫째 줄에 학생 수 N / 둘째 줄에 1번부터 차례로 기록 N개
출력: 첫째 줄에 최고 기록, 둘째 줄에 그 기록을 낸 학생의 번호를 모두 출력
"""

n = int(input())
records = list(map(int, input().split()))

# 먼저 최고 기록을 확정한다.
best = max(records)

# enumerate는 번호와 값을 짝지어 준다. 학생 번호는 1부터이므로 start=1이다.
# 최고 기록과 같은 기록을 낸 학생의 번호만 모은다.
winners = [number for number, record in enumerate(records, start=1) if record == best]

print(best)
print(*winners)  # *는 리스트를 풀어서 공백으로 구분해 출력한다.
