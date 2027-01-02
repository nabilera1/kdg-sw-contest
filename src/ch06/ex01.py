"""6차시 대표 예제: 가장 더웠던 날

입력: 첫째 줄에 날수 N / 둘째 줄에 날마다의 기온 N개
출력: 가장 높은 기온과 그날이 며칠째인지 (여러 날이면 가장 빠른 날)
"""


def hottest(temps):
    """가장 높은 기온과 그날의 순서(1부터)를 돌려준다."""
    # 0이 아니라 첫 번째 기온에서 시작한다.
    # 그래야 모든 기온이 영하여도 실제로 있는 기온이 답이 된다.
    best = temps[0]
    day = 1

    for i, temp in enumerate(temps, start=1):
        # > 이므로 같은 기온이 다시 나와도 빠른 날이 남는다.
        if temp > best:
            best = temp
            day = i

    return best, day


def main():
    """입력을 읽고, 함수를 부르고, 결과를 출력한다."""
    input()  # N은 읽기만 한다. 리스트의 길이로 알 수 있다.
    temps = list(map(int, input().split()))
    print(*hottest(temps))


main()
