"""5차시 실습 중: 줄임말 만들기

입력: 소문자 영어 단어들이 공백으로 구분된 한 줄
출력: 첫째 줄에 첫 글자를 모은 대문자 줄임말, 둘째 줄에 가장 긴 단어
"""

words = input().split()

initials = ""
longest = words[0]  # 첫 단어를 가장 긴 단어로 놓고 시작한다.

for word in words:
    initials += word[0].upper()
    # >= 가 아니라 > 이므로, 길이가 같으면 먼저 나온 단어가 남는다.
    if len(word) > len(longest):
        longest = word

print(initials)
print(longest)
