"""8차시 실습 하: 매점 판매표

입력: 첫째 줄에 요일 수 R과 상품 수 C / 다음 R개의 줄에 상품별 판매량 C개
출력: 첫째 줄에 요일별 합계, 둘째 줄에 상품별 합계
"""

r, c = map(int, input().split())
table = [list(map(int, input().split())) for _ in range(r)]

# 한 줄이 리스트 하나이므로 가로 합은 sum으로 바로 구한다.
row_sums = [sum(row) for row in table]

# 세로 합은 열 번호를 고정하고, 모든 행에서 그 열의 값을 모아 더한다.
col_sums = [sum(table[i][j] for i in range(r)) for j in range(c)]

print(*row_sums)
print(*col_sums)
