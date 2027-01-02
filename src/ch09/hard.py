"""9차시 실습 상: 서로 고른 친구

입력: 첫째 줄에 학생 수 N / 다음 N개의 줄에 학생 이름과 그 학생이 고른 친구
출력: 첫째 줄에 서로 고른 쌍의 수, 다음 줄부터 먼저 입력된 학생을 앞에 두어 쌍을 출력
"""

choice = {}  # 학생 -> 그 학생이 고른 친구
for _ in range(int(input())):
    student, friend = input().split()
    choice[student] = friend

pairs = []
done = set()  # 이미 쌍에 들어간 학생

# 딕셔너리는 넣은 순서를 지키므로 입력된 순서대로 살펴본다.
for student, friend in choice.items():
    # 친구가 고른 사람이 나라면 서로 고른 것이다.
    # done을 확인하지 않으면 (가, 나)와 (나, 가)를 두 번 세게 된다.
    if choice[friend] == student and student not in done:
        pairs.append((student, friend))
        done.add(friend)

print(len(pairs))
for student, friend in pairs:
    print(student, friend)
