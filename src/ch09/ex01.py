"""9차시 대표 예제: 대여 물품 집계

입력: 첫째 줄에 기록의 수 N / 다음 N개의 줄에 물품 이름과 빌려 간 개수
출력: 물품 이름을 가나다순으로, 이름과 개수의 합계를 한 줄씩 출력
"""

totals = {}  # 물품 이름 -> 지금까지 빌려 간 개수

for _ in range(int(input())):
    item, count = input().split()

    # get(item, 0)은 item이 있으면 그 값을, 없으면 0을 돌려준다.
    # 그래서 처음 나온 물품인지 따로 확인하지 않아도 된다.
    totals[item] = totals.get(item, 0) + int(count)

# sorted에 딕셔너리를 넣으면 키(물품 이름)를 차례로 정렬해 준다.
for item in sorted(totals):
    print(item, totals[item])
