"""10차시 대표 예제: 괄호 짝 검사

입력: 괄호 ( ) [ ] { }로 이루어진 문자열
출력: 모든 괄호가 바르게 짝지어졌으면 YES, 아니면 NO
"""

# 닫는 괄호를 키로, 짝이 되는 여는 괄호를 값으로 둔다.
PAIR = {")": "(", "]": "[", "}": "{"}


def is_balanced(text):
    """괄호가 바르게 짝지어졌으면 True를 돌려준다."""
    stack = []  # 아직 닫히지 않은 여는 괄호들. 맨 뒤가 가장 최근 것이다.

    for ch in text:
        if ch not in PAIR:
            stack.append(ch)  # 여는 괄호는 쌓아 둔다.
        elif not stack or stack.pop() != PAIR[ch]:
            # 닫는 괄호인데 열린 것이 없거나, 가장 최근에 연 것과 짝이 아니다.
            # not stack을 먼저 확인하므로 빈 스택에서 pop하지 않는다.
            return False

    # 끝까지 보았을 때 닫히지 않은 괄호가 남아 있으면 안 된다.
    return not stack


print("YES" if is_balanced(input()) else "NO")
