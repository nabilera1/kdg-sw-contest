"""5차시 실습 상: 줄여 쓴 글자 풀기

입력: 소문자와 숫자로 줄여 쓴 문자열 (예: a3bc12)
출력: 첫째 줄에 원래 문자열, 둘째 줄에 그 길이
"""

code = input()

parts = []  # 풀어낸 조각을 모은다.
i = 0       # 지금 보고 있는 위치

while i < len(code):
    letter = code[i]
    i += 1

    # 글자 뒤에 숫자가 이어지는 동안 모두 모은다.
    # 12처럼 두 자리일 수 있으므로 한 글자만 읽으면 안 된다.
    # i < len(code)를 먼저 확인해야 문자열 끝에서 오류가 나지 않는다.
    digits = ""
    while i < len(code) and code[i].isdigit():
        digits += code[i]
        i += 1

    # 숫자가 없으면 한 번 나온 글자이다.
    count = int(digits) if digits else 1
    parts.append(letter * count)

result = "".join(parts)
print(result)
print(len(result))
