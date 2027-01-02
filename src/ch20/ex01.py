"""20차시 대표 예제: 하노이의 탑

입력: 원판의 수 N
출력: 1번 기둥의 원판을 모두 3번으로 옮기는 최소 횟수 / 옮기는 과정 (출발 기둥, 도착 기둥)
"""


def hanoi(count, start, goal, spare):
    """start의 위쪽 원판 count개를 goal로 옮긴다. spare는 잠시 쓰는 기둥이다."""
    if count == 0:  # 옮길 것이 없으면 끝낸다. 이것이 멈추는 조건이다.
        return

    hanoi(count - 1, start, spare, goal)  # 위의 것들을 잠시 옆으로 치우고
    moves.append((start, goal))           # 가장 큰 원판을 옮긴 다음
    hanoi(count - 1, spare, goal, start)  # 치워 둔 것들을 그 위로 옮긴다.


moves = []
hanoi(int(input()), 1, 3, 2)

print(len(moves))
for start, goal in moves:
    print(start, goal)
