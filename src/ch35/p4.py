"""35차시 모의 대회 2회, 문제 4: 거꾸로 읽어도 같은 간판

입력: 영어 소문자로 된 문자열
출력: 거꾸로 읽어도 같은 말이 되도록 끼워 넣을 글자의 최소 개수
"""

word = input().strip()
n = len(word)

# need[i][j]는 word[i]부터 word[j]까지를 고치는 데 필요한 글자 수이다.
need = [[0] * n for _ in range(n)]
for length in range(2, n + 1):           # 짧은 구간부터 채운다.
    for i in range(n - length + 1):
        j = i + length - 1
        if word[i] == word[j]:
            need[i][j] = need[i + 1][j - 1]
        else:                            # 한쪽 끝 글자의 짝을 끼워 넣는다.
            need[i][j] = 1 + min(need[i + 1][j], need[i][j - 1])

print(need[0][n - 1])
