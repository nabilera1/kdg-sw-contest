"""15차시 실습 중: 사람이 읽기 좋은 파일 순서

입력: 첫째 줄에 파일의 수 N / 다음 N개의 줄에 파일 이름 (영어 소문자 뒤에 수)
출력: 글자 부분의 사전 순서, 글자가 같으면 수가 작은 순서
"""


def split_name(name):
    """파일 이름을 (글자, 수)로 나눈다. photo10이면 ("photo", 10)."""
    letters = name.rstrip("0123456789")  # 오른쪽 끝의 숫자를 모두 떼어 낸다.
    return letters, int(name[len(letters):])


files = [input() for _ in range(int(input()))]

# 10은 글자로 비교하면 2보다 앞서지만, 수로 바꾸면 뒤에 온다.
files.sort(key=split_name)
print(*files, sep="\n")
