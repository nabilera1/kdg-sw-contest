"""34차시 모의 대회 1회, 문제 2: 닉네임 검사

입력: 첫째 줄에 닉네임의 수 N / 다음 N개의 줄에 닉네임
출력: 네 가지 규칙을 모두 지킨 닉네임의 수
"""
from string import ascii_lowercase, digits


def usable(name):
    """규칙에 어긋나는 것이 있으면 바로 False를 돌려준다."""
    if not 3 <= len(name) <= 12:
        return False
    if any(ch not in ascii_lowercase + digits for ch in name):
        return False
    if name[0] in digits:
        return False
    # 이웃한 세 글자가 모두 같은 곳이 없어야 한다.
    return all(not a == b == c for a, b, c in zip(name, name[1:], name[2:]))


print(sum(usable(input().strip()) for _ in range(int(input()))))
