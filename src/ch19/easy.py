"""19차시 실습 하: 엘리베이터가 걸린 시간

입력: 첫째 줄에 들를 층의 수 N / 둘째 줄에 들를 층 N개
출력: 1층에서 출발해 차례로 모두 들르는 데 걸린 시간 (한 층에 2초, 설 때마다 5초)
"""

input()
now = 1
seconds = 0

for floor in map(int, input().split()):
    seconds += abs(floor - now) * 2  # 올라가든 내려가든 층의 차이만큼 움직인다.
    seconds += 5                     # 문을 열고 닫는 시간
    now = floor

print(seconds)
