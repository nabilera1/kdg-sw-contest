"""10차시 실습 하: 뒤로 가기 버튼

입력: 첫째 줄에 기록의 수 Q / 다음 Q개의 줄에 GO 화면 또는 BACK
출력: 마지막에 보고 있는 화면 (처음 화면은 HOME)
"""

screens = ["HOME"]  # 지나온 화면들. 맨 뒤가 지금 보고 있는 화면이다.

for _ in range(int(input())):
    command = input().split()
    if command[0] == "GO":
        screens.append(command[1])
    elif len(screens) > 1:
        # 처음 화면 하나만 남았으면 더 뒤로 갈 수 없다.
        screens.pop()

print(screens[-1])
