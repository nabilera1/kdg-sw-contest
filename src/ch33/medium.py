"""33차시 실습 중: 버튼을 아주 많이 누르기

입력: 처음 수 X, 곱하는 수 A, 더하는 수 B, 누르는 횟수 K
출력: 버튼을 K번 누른 뒤 화면의 수 (누를 때마다 A를 곱하고 B를 더한 뒤 끝의 세 자리만 남김)
"""

x, a, b, k = map(int, input().split())

history = []    # 차례로 나온 수
first = {}      # 수마다 처음 나온 차례

while x not in first:
    first[x] = len(history)
    history.append(x)
    x = (x * a + b) % 1000

# x가 다시 나왔다. 처음 나온 곳부터 지금까지가 되풀이되는 마디이다.
start = first[x]
length = len(history) - start
print(history[k] if k < start else history[start + (k - start) % length])
