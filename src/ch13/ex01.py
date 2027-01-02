"""13차시 대표 예제: 겹친 응모권 찾기

입력: 첫째 줄에 응모권의 수 N / 둘째 줄에 번호 N개
출력: 같은 번호가 있으면 YES, 없으면 NO
"""

input()
numbers = list(map(int, input().split()))

seen = set()      # 지금까지 본 번호
answer = "NO"

for number in numbers:
    # 집합에서 찾는 일은 번호가 아무리 많아도 평균 O(1)이다.
    if number in seen:
        answer = "YES"
        break     # 하나만 찾으면 되므로 더 볼 필요가 없다.
    seen.add(number)

print(answer)
