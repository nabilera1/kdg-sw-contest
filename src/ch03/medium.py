"""3차시 실습 중: 택배 요금 정하기

입력: 가로, 세로, 높이(cm)와 무게(kg)
출력: 택배 요금, 보낼 수 없으면 -1
"""

a, b, c, weight = map(int, input().split())
size = a + b + c

# 작은 등급부터 확인한다. 크기와 무게가 "모두" 맞아야 하므로 and를 쓴다.
# 앞 조건에서 걸리지 않았다면 그 등급에는 맞지 않는 상자이다.
if size <= 80 and weight <= 5:
    print(4000)
elif size <= 120 and weight <= 15:
    print(6000)
elif size <= 160 and weight <= 25:
    print(9000)
else:
    print(-1)
