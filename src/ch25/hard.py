"""25차시 실습 상: 단어 고쳐 쓰기

입력: 첫째 줄에 지금 단어 / 둘째 줄에 바꿀 단어
출력: 글자 하나를 넣기, 빼기, 바꾸기로 둘째 단어를 만드는 최소 횟수
"""

before = input()
after = input()

# 표의 한 줄: cost[j]는 before의 앞 i글자를 after의 앞 j글자로 고치는 최소 횟수
cost = list(range(len(after) + 1))  # 빈 글자에서 시작하면 j번 넣어야 한다.

for i, a in enumerate(before, start=1):
    new = [i]  # 빈 글자로 만들려면 i번 빼야 한다.
    for j, b in enumerate(after, start=1):
        new.append(min(
            cost[j] + 1,             # a를 뺀다
            new[j - 1] + 1,          # b를 넣는다
            cost[j - 1] + (a != b),  # 같으면 그대로, 다르면 바꾼다
        ))
    cost = new

print(cost[-1])
