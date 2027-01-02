"""18차시 실습 상: 모든 전등 켜기

입력: 첫째 줄에 전등의 수 N과 스위치의 수 M / 다음 M개의 줄에 스위치가 바꾸는 전등의 수와 번호들
출력: 모두 꺼진 전등을 모두 켜기 위해 누를 스위치의 최소 개수 (불가능하면 -1)
"""

n, m = map(int, input().split())

# 전등 i를 i번째 자리의 비트로 나타낸다. 스위치 하나가 수 하나가 된다.
switches = []
for _ in range(m):
    _, *lamps = map(int, input().split())
    switches.append(sum(1 << (lamp - 1) for lamp in lamps))

all_on = (1 << n) - 1  # 모든 비트가 1인 수
best = -1

# 스위치를 두 번 누르면 누르지 않은 것과 같다. 누른다, 안 누른다만 정하면 된다.
for choice in range(1 << m):
    lights = 0
    for i, switch in enumerate(switches):
        if choice >> i & 1:
            lights ^= switch  # 켜진 것은 꺼지고, 꺼진 것은 켜진다.

    pressed = choice.bit_count()
    if lights == all_on and (best == -1 or pressed < best):
        best = pressed

print(best)
