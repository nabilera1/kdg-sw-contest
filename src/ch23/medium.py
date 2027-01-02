"""23차시 실습 중: 흑백 그림 나누기

입력: 첫째 줄에 한 변의 길이 N (2의 거듭제곱) / 다음 N개의 줄에 0과 1로 된 그림
출력: 한 색이 될 때까지 네 조각으로 나누었을 때, 0 조각의 수와 1 조각의 수
"""

n = int(input())
picture = [input() for _ in range(n)]
count = {"0": 0, "1": 0}


def split(top, left, size):
    """왼쪽 위가 (top, left)이고 한 변이 size인 조각을 처리한다."""
    rows = [picture[r][left:left + size] for r in range(top, top + size)]
    colors = set("".join(rows))

    if len(colors) == 1:  # 모두 한 색이면 더 나누지 않는다.
        count[colors.pop()] += 1
        return

    half = size // 2
    for r in (top, top + half):
        for c in (left, left + half):
            split(r, c, half)


split(0, 0, n)
print(count["0"], count["1"])
