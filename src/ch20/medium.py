"""20차시 실습 중: 상자 속의 상자

입력: 수와 대괄호로 이루어진 한 줄 (예: [3,[1,2],[[4]]])
출력: 모든 수의 합 / 가장 깊은 곳의 깊이
"""
import json


def explore(box):
    """상자 안의 (수의 합, 깊이)를 돌려준다."""
    total, deepest = 0, 0
    for item in box:
        if isinstance(item, list):
            # 안에 든 상자도 상자이므로 같은 함수에게 맡긴다.
            inner_total, inner_depth = explore(item)
            total += inner_total
            deepest = max(deepest, inner_depth)
        else:
            total += item
    return total, deepest + 1  # 안쪽에서 가장 깊은 것에 나 자신을 더한다.


# 이 모양은 JSON의 리스트와 같으므로 json으로 읽을 수 있다.
total, depth = explore(json.loads(input()))
print(total)
print(depth)
