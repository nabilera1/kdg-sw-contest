"""6차시 실습 중: 있는 날짜일까

입력: 연, 월, 일
출력: 달력에 있는 날짜이면 YES, 없으면 NO
"""


def is_leap(year):
    """윤년이면 True를 돌려준다."""
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0


def last_day(year, month):
    """그달의 마지막 날을 돌려준다. month는 1부터 12까지이다."""
    if month == 2:
        return 29 if is_leap(year) else 28
    if month in (4, 6, 9, 11):
        return 30
    return 31


def is_valid(year, month, day):
    """달력에 있는 날짜이면 True를 돌려준다."""
    # 달이 잘못되었으면 마지막 날을 구할 수 없으므로 먼저 걸러 낸다.
    if not 1 <= month <= 12:
        return False
    return 1 <= day <= last_day(year, month)


print("YES" if is_valid(*map(int, input().split())) else "NO")
