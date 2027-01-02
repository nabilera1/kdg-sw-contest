"""23차시 실습 상: 가장 기분 좋았던 기간

입력: 첫째 줄에 날의 수 N / 둘째 줄에 날마다의 기분 점수 N개 (음수 가능)
출력: 이어진 하루 이상의 기간에서 점수 합의 최댓값
"""
from itertools import accumulate

input()
moods = list(map(int, input().split()))


def best(start, end):
    """start부터 end 바로 앞까지에서 가장 큰 구간 합"""
    if end - start == 1:
        return moods[start]

    middle = (start + end) // 2
    # 가운데를 걸치는 구간은 왼쪽으로 가장 좋은 것과 오른쪽으로 가장 좋은 것을 잇는다.
    to_left = max(accumulate(reversed(moods[start:middle])))
    to_right = max(accumulate(moods[middle:end]))

    # 답은 왼쪽에만 있거나, 오른쪽에만 있거나, 가운데를 걸친다.
    return max(best(start, middle), best(middle, end), to_left + to_right)


print(best(0, len(moods)))
