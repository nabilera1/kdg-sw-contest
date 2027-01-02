"""9차시 실습 하: 방명록 정리

입력: 첫째 줄에 방명록의 줄 수 N / 다음 N개의 줄에 이름
출력: 첫째 줄에 서로 다른 이름의 수, 둘째 줄에 처음 나온 순서대로 이름
"""

seen = set()  # 이미 나온 이름. 있는지 빠르게 확인하는 데 쓴다.
order = []    # 처음 나온 순서. 집합은 순서를 기억하지 않으므로 따로 둔다.

for _ in range(int(input())):
    name = input()
    if name not in seen:
        seen.add(name)
        order.append(name)

print(len(order))
print(*order)
