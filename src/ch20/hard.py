"""20차시 실습 상: 끝없이 커지는 별무늬

입력: 단계 N
출력: 단계 N의 별무늬 (한 변이 3의 N제곱)
"""


def pattern(level):
    """단계 level의 무늬를 문자열의 리스트로 돌려준다."""
    if level == 0:
        return ["*"]

    small = pattern(level - 1)
    full = [line * 3 for line in small]                       # 세 칸이 모두 찬 줄
    hole = [line + " " * len(line) + line for line in small]  # 가운데가 빈 줄
    return full + hole + full


print(*pattern(int(input())), sep="\n")
