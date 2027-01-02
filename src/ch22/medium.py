"""22차시 실습 중: 둘이 타는 보트

입력: 첫째 줄에 사람 수 N과 보트의 한계 무게 L / 둘째 줄에 몸무게 N개
출력: 모두 타는 데 필요한 보트의 최소 수 (한 대에 두 명까지)
"""

_, limit = map(int, input().split())
people = sorted(map(int, input().split()))

light, heavy = 0, len(people) - 1
boats = 0

while light <= heavy:
    # 가장 무거운 사람은 어차피 타야 한다.
    # 가장 가벼운 사람과도 함께 못 타면 누구와도 함께 탈 수 없다.
    if people[light] + people[heavy] <= limit:
        light += 1
    heavy -= 1
    boats += 1

print(boats)
