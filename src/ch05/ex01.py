"""5차시 대표 예제: 거꾸로 읽어도 같은 말

입력: 글자, 공백, 문장 부호가 섞인 한 줄
출력: 글자와 숫자만 보았을 때 거꾸로 읽어도 같으면 YES, 아니면 NO
"""

sentence = input()

# 1단계. 비교할 글자만 남긴다.
# isalnum()은 글자나 숫자이면 참, 공백이나 문장 부호이면 거짓이다.
# lower()로 소문자로 통일해야 N과 n을 같은 글자로 볼 수 있다.
letters = [ch.lower() for ch in sentence if ch.isalnum()]

# 2단계. 뒤집은 것과 비교한다. [::-1]은 처음부터 끝까지 거꾸로 읽는다.
if letters == letters[::-1]:
    print("YES")
else:
    print("NO")
