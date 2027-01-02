"""20차시 실습 하: 눈금 그리기

입력: 눈금의 단계 N
출력: 한 줄에 하나씩, 단계 N의 눈금 (막대의 길이만큼 -)
"""


def draw(level):
    """가운데에 길이가 level인 막대를, 양쪽에 한 단계 작은 눈금을 그린다."""
    if level == 0:
        return
    draw(level - 1)
    print("-" * level)
    draw(level - 1)


draw(int(input()))
