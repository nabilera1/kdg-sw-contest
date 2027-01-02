"""15차시 대표 예제: 대회 순위표

입력: 첫째 줄에 학생 수 N / 다음 N개의 줄에 이름, 맞힌 문제 수, 걸린 시간
출력: 순위 순서대로 순위와 이름 (문제 수와 시간이 모두 같으면 같은 순위)
"""

students = []
for _ in range(int(input())):
    name, solved, minutes = input().split()
    students.append((name, int(solved), int(minutes)))

# 문제 수는 많은 것부터이므로 부호를 바꾸고, 시간과 이름은 작은 것부터 그대로 둔다.
students.sort(key=lambda s: (-s[1], s[2], s[0]))

rank = 0
before = None  # 바로 앞 학생의 (문제 수, 시간)

for position, (name, solved, minutes) in enumerate(students, start=1):
    # 앞 학생과 기록이 다를 때만 순위를 지금 위치로 바꾼다.
    if (solved, minutes) != before:
        rank = position
        before = (solved, minutes)
    print(rank, name)
