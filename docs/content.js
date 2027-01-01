window.BOOK = {
 "units": [
  {
   "n": 1,
   "title": "입력, 계산, 출력",
   "intro": "모든 문제는 읽고, 계산하고, 출력하는 세 단계입니다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "name = input()                       # 한 줄을 문자열로\nn = int(input())                     # 정수 하나\na, b = map(int, input().split())     # 한 줄에 두 정수\nnums = list(map(int, input().split()))  # 여러 정수\n\nprint(a, b)              # 공백으로 구분\nprint(*nums)             # 리스트를 풀어서 출력\nprint(f\"{a:02d}:{b:02d}\")  # 두 자리, 빈자리는 0\nprint(f\"{a / b:.1f}\")      # 소수 첫째 자리까지",
     "note": "<p><code>input()</code>은 항상 <b>문자열</b>을 돌려줍니다. 계산하려면 <code>int()</code>로 바꿔야 해요.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nq = n // k\nr = n % k\n\n# 이렇게\nq, r = divmod(n, k)",
     "note": "<ul><li>몫은 <code>//</code>, 나머지는 <code>%</code>, 둘 다 필요하면 <code>divmod</code>입니다.</li><li>안내 문구를 넣은 <code>input(\"숫자: \")</code>은 채점에서 오답이 됩니다. 빈 <code>input()</code>을 쓰세요.</li><li>출력 형식은 공백 하나까지 문제와 같아야 합니다.</li></ul>"
    }
   ]
  },
  {
   "n": 2,
   "title": "조건으로 판단하기",
   "intro": "경우를 빠짐없이, 겹치지 않게 나누는 연습입니다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "if score >= 90:\n    grade = \"A\"\nelif score >= 80:    # 여기 왔다면 이미 90 미만\n    grade = \"B\"\nelse:\n    grade = \"C\"\n\nok = age >= 13 and height >= 120   # 둘 다\nfree = day == \"일\" or coupon        # 하나라도",
     "note": "<p>조건은 위에서부터 차례로 검사하고, 처음 맞은 곳만 실행합니다.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nif x >= 1 and x <= 10:\n    result = \"안\"\nelse:\n    result = \"밖\"\n\n# 이렇게\nresult = \"안\" if 1 <= x <= 10 else \"밖\"",
     "note": "<ul><li><code>1 &lt;= x &lt;= 10</code>처럼 수학과 같은 비교를 쓸 수 있습니다.</li><li>값이 여러 개 중 하나인지 볼 때는 <code>if x in (3, 6, 9)</code>가 깔끔합니다.</li><li><b>경계값</b>을 꼭 시험하세요. \"이상\"과 \"초과\"에서 가장 많이 틀립니다.</li></ul>"
    }
   ]
  },
  {
   "n": 3,
   "title": "반복하고 누적하기",
   "intro": "컴퓨터가 가장 잘하는 일, 지치지 않는 반복을 맡겨 봅시다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "for i in range(5):         # 0 1 2 3 4\n    print(i)\nfor i in range(1, 11, 2):  # 1 3 5 7 9\n    print(i)\n\ntotal = 0\nwhile total < 100:         # 조건이 참인 동안\n    total += 7\n\nfor x in nums:\n    if x < 0:\n        break              # 반복을 바로 끝냄",
     "note": "<p>횟수를 알면 <code>for</code>, 멈출 조건만 알면 <code>while</code>을 씁니다.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\ntotal = 0\nfor i in range(len(nums)):\n    if nums[i] % 2 == 0:\n        total += nums[i]\n\n# 이렇게\ntotal = sum(x for x in nums if x % 2 == 0)",
     "note": "<ul><li>번호가 필요 없으면 값을 바로 꺼내세요: <code>for x in nums</code>.</li><li>번호도 필요하면 <code>for i, x in enumerate(nums)</code>입니다.</li><li>일반 파이썬에서 1초에 가능한 단순 반복은 대략 <b>천만 번</b> 안팎으로 어림하세요.</li></ul>"
    }
   ]
  },
  {
   "n": 4,
   "title": "문자열 다루기",
   "intro": "글자의 줄을 자르고, 뒤집고, 바꾸는 방법을 익힙니다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "s = \"PYTHON\"\ns[0], s[-1]      # 'P', 'N'   앞과 뒤\ns[1:4]           # 'YTH'      1번부터 3번까지\ns[::-1]          # 'NOHTYP'   뒤집기\n\ns.count(\"T\")     # 1\ns.replace(\"P\", \"J\")\n\"a b c\".split()           # ['a', 'b', 'c']\n\"-\".join([\"a\", \"b\"])      # 'a-b'\nord(\"A\"), chr(66)         # 65, 'B'",
     "note": "<p>문자열은 고칠 수 없습니다. 바꾼 결과를 새 변수에 담으세요.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nresult = \"\"\nfor ch in s:\n    result = result + ch.lower()\n\n# 이렇게\nresult = \"\".join(ch.lower() for ch in s)",
     "note": "<ul><li>글자를 많이 이어 붙일 때는 <code>join</code>이 빠르고 깔끔합니다.</li><li>두 줄을 나란히 볼 때는 <code>for a, b in zip(s, t)</code>를 쓰세요.</li><li>원처럼 이어진 문자열은 <code>s + s</code>로 펼쳐 볼 수 있습니다.</li></ul>"
    }
   ]
  },
  {
   "n": 5,
   "title": "리스트와 정렬",
   "intro": "자료를 줄 세우면 보이지 않던 답이 보입니다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "nums = [3, 1, 2]\nnums.append(5)           # 뒤에 추가\nnums.pop()               # 뒤에서 꺼내기\nmax(nums), min(nums), sum(nums), len(nums)\n\nsorted(nums)             # 새 리스트 [1, 2, 3]\nnums.sort(reverse=True)  # 원본을 큰 순서로\n\n# 키 순, 키가 같으면 이름 순\npeople.sort(key=lambda p: (p[1], p[0]))",
     "note": "<p><code>sorted</code>는 새 리스트를 만들고, <code>.sort()</code>는 원본을 바꿉니다.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nsquares = []\nfor x in nums:\n    if x > 0:\n        squares.append(x * x)\n\n# 이렇게\nsquares = [x * x for x in nums if x > 0]",
     "note": "<ul><li>두 값 바꾸기는 <code>a, b = b, a</code> 한 줄입니다.</li><li>모두 만족하는지는 <code>all(...)</code>, 하나라도 있는지는 <code>any(...)</code>입니다.</li><li><code>nums = nums.sort()</code>는 <code>None</code>이 됩니다. 아주 흔한 실수예요.</li></ul>"
    }
   ]
  },
  {
   "n": 6,
   "title": "집합과 딕셔너리",
   "intro": "\"있는가?\"와 \"몇 개인가?\"를 순식간에 대답하는 자료구조입니다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "a, b = {1, 2, 3}, {3, 4}\na & b, a | b, a - b, a ^ b   # 교, 합, 차, 대칭차\n3 in a                       # 아주 빠름\na.add(9)\n\nprice = {\"빵\": 1500, \"우유\": 900}\nprice[\"빵\"]                   # 1500\nprice.get(\"사과\", 0)          # 없으면 0\nfor name, won in price.items():\n    print(name, won)",
     "note": "<p>빈 집합은 <code>set()</code>입니다. <code>{}</code>는 빈 딕셔너리예요.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\ncount = {}\nfor x in data:\n    if x in count:\n        count[x] += 1\n    else:\n        count[x] = 1\n\n# 이렇게\nfrom collections import Counter\ncount = Counter(data)",
     "note": "<ul><li>중복 제거는 <code>set(data)</code>, 종류의 수는 <code>len(set(data))</code>입니다.</li><li><code>x in 리스트</code>를 반복한다면 먼저 집합으로 바꾸세요.</li><li>집합에는 순서가 없습니다. 출력 전에 <code>sorted</code>를 잊지 마세요.</li></ul>"
    }
   ]
  },
  {
   "n": 7,
   "title": "격자와 시뮬레이션",
   "intro": "지도, 게임판, 좌석표처럼 행과 열이 있는 문제를 다룹니다.",
   "panes": [
    {
     "title": "핵심 문법",
     "code": "n = int(input())\ngrid = [list(map(int, input().split()))\n        for _ in range(n)]\ngrid[r][c]                  # r번째 줄, c번째 칸\n\nmoves = [(0, 1), (1, 0), (0, -1), (-1, 0)]\nfor dr, dc in moves:        # 오른쪽, 아래, 왼쪽, 위\n    nr, nc = r + dr, c + dc\n    if 0 <= nr < n and 0 <= nc < n:\n        print(grid[nr][nc])",
     "note": "<p><code>r</code>은 아래로, <code>c</code>는 오른쪽으로 커집니다. 범위 확인을 먼저 하세요.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nfor r in range(n):\n    line = \"\"\n    for c in range(n):\n        line += str(grid[r][c]) + \" \"\n    print(line)\n\n# 이렇게\nfor row in grid:\n    print(*row)",
     "note": "<ul><li>행과 열 바꾸기는 <code>zip(*grid)</code>입니다.</li><li>빈 격자는 <code>[[0] * m for _ in range(n)]</code>으로 만드세요.</li><li>시뮬레이션은 문제 설명의 순서를 <b>그대로</b> 따라가는 것이 비결입니다.</li></ul>"
    }
   ]
  },
  {
   "n": 8,
   "title": "전략으로 해결하기",
   "intro": "같은 문제도 전략에 따라 1초가 되기도, 100년이 되기도 합니다.",
   "panes": [
    {
     "title": "핵심 전략",
     "code": "# 완전 탐색: 가능한 답을 모두 확인\n# 탐욕법:    지금 가장 좋은 것을 고름\n# 동적 계획법: 작은 답을 적어 두고 재사용\n# 너비 우선 탐색: 가까운 곳부터 퍼져 나감\n\nfrom collections import deque\nqueue = deque([start])\nvisited = {start}\nwhile queue:\n    now = queue.popleft()\n    for nxt in graph[now]:\n        if nxt not in visited:\n            visited.add(nxt)\n            queue.append(nxt)",
     "note": "<p>위 너비 우선 탐색 틀은 통째로 익혀 둘 가치가 있습니다.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nfirst = queue_list.pop(0)   # 뒤를 모두 당겨 느림\n\n# 이렇게\nfrom collections import deque\nqueue = deque(queue_list)\nfirst = queue.popleft()     # 바로 꺼냄",
     "note": "<ul><li>입력 크기 N을 보고 전략을 고르세요. N이 20 이하면 완전 탐색, 수십만이면 정렬이나 한 번 훑기입니다.</li><li>작은 예시를 <b>손으로 먼저</b> 푸세요. 손이 한 일이 알고리즘입니다.</li><li>재귀 함수에 같은 입력이 반복되면 <code>@lru_cache</code>를 붙여 보세요.</li></ul>"
    }
   ]
  },
  {
   "n": 9,
   "title": "컴퓨팅 사고력 퍼즐",
   "intro": "코드를 쓰기 전에 생각으로 먼저 푸는 문제들입니다.",
   "panes": [
    {
     "title": "생각의 네 가지 도구",
     "code": "# 분해: 큰 문제를 작은 문제로 나눈다\ndef solve(data):\n    cleaned = prepare(data)\n    return count_answer(cleaned)\n\n# 패턴 찾기: 작은 경우를 적어 규칙을 본다\nfor n in range(1, 8):\n    print(n, brute_force(n))\n\n# 추상화: 필요한 정보만 남긴다\nstate = \"잠김\"          # 문의 색이나 크기는 몰라도 된다\n\n# 알고리즘: 순서를 정해 누구나 따라 하게 한다",
     "note": "<p>그림, 표, 화살표로 옮겨 적는 것만으로 절반은 풀립니다.</p>"
    },
    {
     "title": "파이썬답게",
     "code": "# 이렇게 쓰던 코드를\nif state == \"잠김\" and action == \"C\":\n    state = \"열림\"\nelif state == \"열림\" and action == \"P\":\n    state = \"잠김\"\n\n# 이렇게\nRULE = {(\"잠김\", \"C\"): \"열림\", (\"열림\", \"P\"): \"잠김\"}\nstate = RULE.get((state, action), state)",
     "note": "<ul><li>점과 선으로 바꿀 수 있는지 먼저 생각해 보세요. 길, 순서, 관계가 모두 그래프입니다.</li><li>홀수와 짝수만 기억하면 되는 문제가 많습니다. <code>x ^= 1</code>이나 집합의 <code>^=</code>를 써 보세요.</li><li>느려도 확실한 풀이를 먼저 만들고, 규칙을 찾은 뒤 결과를 비교하면 안전합니다.</li></ul>"
    }
   ]
  },
  {
   "n": 10,
   "title": "단계형 실전 도전",
   "intro": "같은 이야기가 쉬운 단계에서 어려운 단계로 이어집니다. 앞 단계의 풀이가 다음 단계의 부품이 됩니다.",
   "panes": [
    {
     "title": "앞 단계를 부품으로",
     "code": "# 1단계: 정원이 cap일 때 버스는 몇 대?\ndef buses_needed(groups, cap):\n    buses, riding = 1, 0\n    for group in groups:\n        if riding + group > cap:\n            buses, riding = buses + 1, 0\n        riding += group\n    return buses\n\n# 2단계: b대 이하가 되는 가장 작은 정원은?\ncap = max(groups)\nwhile buses_needed(groups, cap) > b:\n    cap += 1",
     "note": "<p>1단계를 <b>함수로</b> 만들어 두면 2단계는 몇 줄이면 됩니다.</p>"
    },
    {
     "title": "팀으로 풀 때의 순서",
     "code": "def solve(text):              # 입력을 글자로 받는 함수\n    n, *nums = map(int, text.split())\n    return max(nums) - min(nums)\n\n# 제출하기 전에 작은 예로 스스로 확인\nassert solve(\"3 1 5 2\") == 4\nassert solve(\"1 7\") == 0      # 가장 작은 입력",
     "note": "<ul><li>모든 문제를 먼저 훑고, 바로 풀 수 있는 낮은 단계부터 점수를 챙기세요.</li><li>한 사람이 코드를 쓰는 동안 다른 사람은 <b>경계값 예시</b>를 만들면 실수가 줄어듭니다.</li><li>다음 단계에서 입력이 커졌다면 반복 횟수를, 조건이 바뀌었다면 앞 풀이가 여전히 맞는지 확인하세요.</li></ul>"
    }
   ]
  }
 ],
 "problems": [
  {
   "id": "11",
   "title": "간식 상자 포장",
   "level": 1,
   "topic": "몫과 나머지",
   "body": "<p>축제 준비 위원회가 간식 N개를 한 상자에 K개씩 담으려고 합니다. 가득 찬 상자는 몇 개이고, 상자에 담지 못하고 남는 간식은 몇 개일까요?</p><p><b>입력</b> 첫째 줄에 간식 수 N과 한 상자에 담는 수 K가 공백으로 주어집니다. (0 ≤ N ≤ 100,000, 1 ≤ K ≤ 1,000)</p><p><b>출력</b> 가득 찬 상자 수와 남는 간식 수를 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "17 5",
     "3 2"
    ]
   ],
   "hints": "<ul><li>간식 17개를 5개씩 묶어 보세요. 몇 묶음이 나오고 몇 개가 남나요?</li><li>\"몇 묶음\"은 <b>몫</b>, \"몇 개 남나\"는 <b>나머지</b>입니다.</li><li>간식이 상자 크기보다 적을 때(예: 3개, 상자 5)도 답이 맞는지 확인하세요.</li></ul>",
   "solutions": [
    {
     "title": "몫(//)과 나머지(%)",
     "code": "n, k = map(int, input().split())\nprint(n // k, n % k)",
     "note": "<p><code>//</code>는 나눗셈의 몫, <code>%</code>는 나머지를 구합니다. 문제의 말이 연산자 두 개로 그대로 옮겨지는 가장 기본적인 풀이예요. <code>/</code>를 쓰면 3.4처럼 실수가 나오니 주의하세요.</p>"
    },
    {
     "title": "divmod로 한 번에",
     "code": "n, k = map(int, input().split())\nprint(*divmod(n, k))",
     "note": "<p><code>divmod(17, 5)</code>는 몫과 나머지를 <code>(3, 2)</code>로 함께 돌려줍니다. 앞에 붙은 <code>*</code>는 튜플을 풀어서 <code>print(3, 2)</code>처럼 전달해 줘요. 몫과 나머지가 모두 필요하면 가장 파이썬다운 선택입니다.</p>"
    },
    {
     "title": "직접 덜어 내기",
     "code": "n, k = map(int, input().split())\nboxes = 0\nwhile n >= k:\n    n -= k\n    boxes += 1\nprint(boxes, n)",
     "note": "<p>실제로 상자를 채우는 과정을 그대로 흉내 낸 풀이입니다. 나눗셈이 \"같은 수를 반복해서 빼기\"라는 것을 보여 줘요. N이 아주 크고 K가 작으면 반복이 많아져 느립니다.</p>"
    },
    {
     "title": "range의 길이 이용하기",
     "code": "n, k = map(int, input().split())\nboxes = len(range(k, n + 1, k))\nprint(boxes, n - boxes * k)",
     "note": "<p>K, 2K, 3K…처럼 N을 넘지 않는 K의 배수를 세면 가득 찬 상자 수가 됩니다. <code>range</code>는 숫자를 실제로 만들지 않고도 길이를 바로 알려 줘요. \"배수의 개수\"로 바꿔 생각하는 연습입니다.</p>"
    }
   ],
   "wrap": "<p>몫과 나머지는 묶기, 시간 계산, 자릿수 분리, 순환 문제의 출발점입니다. 실전에서는 <b>풀이 1</b>이나 <b>풀이 2</b>를 쓰고, 풀이 3은 원리를 설명할 때 떠올리세요.</p>",
   "more": "<p>간식이 남지 않게 하려면 간식을 최소 몇 개 더 사야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 196\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>간식 17개를 5개씩 담으면 상자 3개가 가득 차고 2개가 남는 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"196\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"30\" y=\"60\" width=\"112\" height=\"84\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"86\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"116\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"118\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"86\" cy=\"118\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"86\" y=\"172\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">상자 1</text><rect x=\"160\" y=\"60\" width=\"112\" height=\"84\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"186\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"216\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"246\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"186\" cy=\"118\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"216\" cy=\"118\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"216\" y=\"172\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">상자 2</text><rect x=\"290\" y=\"60\" width=\"112\" height=\"84\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"316\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"346\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"376\" cy=\"84\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"316\" cy=\"118\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"346\" cy=\"118\" r=\"11\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"346\" y=\"172\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">상자 3</text><circle cx=\"450\" cy=\"102\" r=\"11\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"490\" cy=\"102\" r=\"11\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"470\" y=\"172\" font-size=\"16\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">남은 2개</text><text x=\"280\" y=\"34\" font-size=\"18\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">간식 17개를 5개씩</text></svg>",
   "tests": [
    [
     "17 5",
     "3 2"
    ],
    [
     "3 5",
     "0 3"
    ],
    [
     "0 7",
     "0 0"
    ],
    [
     "100000 1",
     "100000 0"
    ],
    [
     "1000 1000",
     "1 0"
    ],
    [
     "99999 1000",
     "99 999"
    ]
   ]
  },
  {
   "id": "12",
   "title": "공연이 끝나는 시각",
   "level": 1,
   "topic": "시간 계산",
   "body": "<p>학교 축제 공연이 H시 M분에 시작해 D분 동안 이어집니다. 공연이 끝나는 시각을 24시간제 디지털시계 모양으로 나타내세요. 자정을 넘기면 다시 00시부터 셉니다.</p><p><b>입력</b> 첫째 줄에 H, M, D가 공백으로 주어집니다. (0 ≤ H ≤ 23, 0 ≤ M ≤ 59, 0 ≤ D ≤ 3,000)</p><p><b>출력</b> 끝나는 시각을 <code>HH:MM</code> 형식으로 출력합니다. 한 자리 수는 앞에 0을 붙입니다.</p>",
   "examples": [
    [
     "22 50 95",
     "00:25"
    ]
   ],
   "hints": "<ul><li>시와 분을 따로 더하면 올림 처리가 복잡합니다. <b>모두 분으로</b> 바꾸면 어떨까요?</li><li>하루는 24 × 60 = 1440분입니다. 1440분이 지나면 시계는 같은 자리로 돌아옵니다.</li><li>9를 <code>09</code>로 쓰는 방법도 필요합니다. f-string의 <code>:02d</code>를 기억하세요.</li></ul>",
   "solutions": [
    {
     "title": "분으로 통일하기",
     "code": "h, m, d = map(int, input().split())\ntotal = (h * 60 + m + d) % 1440\nprint(f\"{total // 60:02d}:{total % 60:02d}\")",
     "note": "<p>단위를 하나로 통일하면 덧셈 한 번으로 끝납니다. <code>% 1440</code>이 자정을 넘긴 경우를 처리해 줘요. <code>:02d</code>는 \"두 자리 정수, 빈자리는 0\"이라는 뜻입니다.</p>"
    },
    {
     "title": "divmod로 올림 처리",
     "code": "h, m, d = map(int, input().split())\ncarry, minute = divmod(m + d, 60)\nhour = (h + carry) % 24\nprint(f\"{hour:02d}:{minute:02d}\")",
     "note": "<p>분을 먼저 더한 뒤 60으로 나누면 몫은 \"올라갈 시간\", 나머지는 \"남는 분\"입니다. 손으로 시간을 계산하는 순서와 같아서 이해하기 쉬워요.</p>"
    },
    {
     "title": "반복문으로 시계 돌리기",
     "code": "h, m, d = map(int, input().split())\nm += d\nwhile m >= 60:\n    m -= 60\n    h += 1\n    if h == 24:\n        h = 0\nprint(f\"{h:02d}:{m:02d}\")",
     "note": "<p>60분이 모일 때마다 한 시간을 올리고, 24시가 되면 0시로 되돌립니다. 길지만 시계가 움직이는 규칙이 그대로 보이는 시뮬레이션 풀이입니다.</p>"
    },
    {
     "title": "datetime 모듈",
     "code": "from datetime import datetime, timedelta\n\nh, m, d = map(int, input().split())\nstart = datetime(2000, 1, 1, h, m)\nend = start + timedelta(minutes=d)\nprint(f\"{end:%H:%M}\")",
     "note": "<p>파이썬 표준 라이브러리에는 날짜와 시간을 다루는 도구가 이미 있습니다. 날짜는 아무 날이나 정해도 돼요. 윤년이나 요일까지 다루는 문제라면 이 방법이 훨씬 안전합니다.</p>"
    }
   ],
   "wrap": "<p>핵심은 <b>작은 단위로 통일한 뒤 계산하고, 마지막에 다시 나누기</b>입니다. 거스름돈, 초 단위 기록, 길이 단위 문제에도 똑같이 통합니다.</p>",
   "more": "<p>공연이 끝나는 시각과 D가 주어질 때, 거꾸로 시작한 시각을 구해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 226\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>22시 50분에서 95분이 지나면 다음 날 0시 25분이 되는 시계 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"226\" rx=\"14\" fill=\"#1F4B3F\"/><circle cx=\"110\" cy=\"112\" r=\"66\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"56\" x2=\"110\" y2=\"50\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"138\" y1=\"63.5026\" x2=\"141\" y2=\"58.3064\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"158.497\" y1=\"84\" x2=\"163.694\" y2=\"81\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"166\" y1=\"112\" x2=\"172\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"158.497\" y1=\"140\" x2=\"163.694\" y2=\"143\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"138\" y1=\"160.497\" x2=\"141\" y2=\"165.694\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"168\" x2=\"110\" y2=\"174\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"82\" y1=\"160.497\" x2=\"79\" y2=\"165.694\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"61.5026\" y1=\"140\" x2=\"56.3064\" y2=\"143\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"54\" y1=\"112\" x2=\"48\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"61.5026\" y1=\"84\" x2=\"56.3064\" y2=\"81\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"82\" y1=\"63.5026\" x2=\"79\" y2=\"58.3064\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"112\" x2=\"91.6456\" y2=\"85.7871\" stroke=\"#FFD75E\" stroke-width=\"6\"/><line x1=\"110\" y1=\"112\" x2=\"68.4308\" y2=\"88\" stroke=\"#FFD75E\" stroke-width=\"3.5\"/><circle cx=\"110\" cy=\"112\" r=\"5\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"110\" y=\"208\" font-size=\"20\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">22:50</text><line x1=\"200\" y1=\"112\" x2=\"358\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><text x=\"278\" y=\"96\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">95분 뒤</text><text x=\"278\" y=\"140\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">자정을 넘음</text><circle cx=\"450\" cy=\"112\" r=\"66\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"450\" y1=\"56\" x2=\"450\" y2=\"50\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"478\" y1=\"63.5026\" x2=\"481\" y2=\"58.3064\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"498.497\" y1=\"84\" x2=\"503.694\" y2=\"81\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"506\" y1=\"112\" x2=\"512\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"498.497\" y1=\"140\" x2=\"503.694\" y2=\"143\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"478\" y1=\"160.497\" x2=\"481\" y2=\"165.694\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"450\" y1=\"168\" x2=\"450\" y2=\"174\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"422\" y1=\"160.497\" x2=\"419\" y2=\"165.694\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"401.503\" y1=\"140\" x2=\"396.306\" y2=\"143\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"394\" y1=\"112\" x2=\"388\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"401.503\" y1=\"84\" x2=\"396.306\" y2=\"81\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"422\" y1=\"63.5026\" x2=\"419\" y2=\"58.3064\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"450\" y1=\"112\" x2=\"456.926\" y2=\"80.7585\" stroke=\"#9ADCF2\" stroke-width=\"6\"/><line x1=\"450\" y1=\"112\" x2=\"474\" y2=\"153.569\" stroke=\"#9ADCF2\" stroke-width=\"3.5\"/><circle cx=\"450\" cy=\"112\" r=\"5\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"450\" y=\"208\" font-size=\"20\" fill=\"#9ADCF2\" text-anchor=\"middle\" font-weight=\"600\">00:25</text></svg>",
   "tests": [
    [
     "22 50 95",
     "00:25"
    ],
    [
     "9 5 0",
     "09:05"
    ],
    [
     "23 59 1",
     "00:00"
    ],
    [
     "0 0 1440",
     "00:00"
    ],
    [
     "13 30 3000",
     "15:30"
    ],
    [
     "8 0 65",
     "09:05"
    ]
   ]
  },
  {
   "id": "13",
   "title": "자물쇠 숫자의 합",
   "level": 1,
   "topic": "자릿수 분리",
   "body": "<p>사물함 자물쇠에는 긴 숫자 N이 적혀 있습니다. 각 자리 숫자를 모두 더한 값이 비밀번호입니다. 비밀번호를 구하세요.</p><p><b>입력</b> 첫째 줄에 정수 N이 주어집니다. (0 ≤ N ≤ 10의 18제곱)</p><p><b>출력</b> N의 각 자리 숫자의 합을 출력합니다.</p>",
   "examples": [
    [
     "50729",
     "23"
    ]
   ],
   "hints": "<ul><li>50729를 5, 0, 7, 2, 9로 나누는 방법은 두 가지입니다.</li><li><b>숫자로 보기</b>: 10으로 나눈 나머지는 일의 자리, 몫은 나머지 자리입니다.</li><li><b>문자로 보기</b>: 입력을 문자열로 두면 한 글자씩 꺼낼 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "10으로 나누며 떼어 내기",
     "code": "n = int(input())\ntotal = 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)",
     "note": "<p><code>n % 10</code>으로 일의 자리를 꺼내고 <code>n //= 10</code>으로 그 자리를 버립니다. 50729 → 5072 → 507처럼 숫자가 줄어들다가 0이 되면 끝나요. 어느 언어에서나 쓸 수 있는 기본기입니다.</p>"
    },
    {
     "title": "문자열을 한 글자씩",
     "code": "total = 0\nfor digit in input().strip():\n    total += int(digit)\nprint(total)",
     "note": "<p>입력은 원래 문자열입니다. 굳이 정수로 바꾸지 않고 한 글자씩 꺼내 더하면 됩니다. 문자 <code>\"7\"</code>과 숫자 <code>7</code>은 다르므로 <code>int()</code>로 바꾸는 것을 잊지 마세요.</p>"
    },
    {
     "title": "sum과 map",
     "code": "print(sum(map(int, input().strip())))",
     "note": "<p><code>map(int, \"50729\")</code>은 모든 글자에 <code>int</code>를 적용합니다. 그 결과를 <code>sum</code>이 바로 더해요. \"각 글자를 정수로 바꿔 더한다\"는 문장이 그대로 코드가 된 모습입니다.</p>"
    },
    {
     "title": "재귀 함수",
     "code": "def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)\n\n\nprint(digit_sum(int(input())))",
     "note": "<p>\"자릿수 합 = 일의 자리 + 나머지 부분의 자릿수 합\"이라는 정의를 그대로 옮겼습니다. 한 자리 수가 되면 멈추는 <b>종료 조건</b>이 꼭 필요해요.</p>"
    }
   ],
   "wrap": "<p>자릿수 문제는 숫자와 문자열 중 편한 쪽을 고르는 것이 요령입니다. 파이썬에서는 <b>풀이 3</b>이 가장 간결하고, 계산 도중 숫자가 계속 바뀌는 문제라면 풀이 1이 유리합니다.</p>",
   "more": "<p>자릿수의 합이 한 자리가 될 때까지 더하기를 되풀이해 보세요. 50729는 23을 거쳐 5가 됩니다.</p>",
   "fig": "",
   "tests": [
    [
     "50729",
     "23"
    ],
    [
     "0",
     "0"
    ],
    [
     "9",
     "9"
    ],
    [
     "1000000000000000000",
     "1"
    ],
    [
     "999999999999999999",
     "162"
    ],
    [
     "1234567890",
     "45"
    ]
   ]
  },
  {
   "id": "14",
   "title": "사흘 동안의 평균 기온",
   "level": 1,
   "topic": "소수점 출력",
   "body": "<p>기상 동아리가 사흘 동안 낮 12시 기온을 정수로 기록했습니다. 사흘의 평균 기온을 소수 둘째 자리에서 반올림해 소수 첫째 자리까지 나타내세요.</p><p><b>입력</b> 첫째 줄에 세 기온이 공백으로 주어집니다. (-30 ≤ 기온 ≤ 45)</p><p><b>출력</b> 평균 기온을 소수 첫째 자리까지 출력합니다. 평균이 정수여도 <code>20.0</code>처럼 씁니다.</p>",
   "examples": [
    [
     "21 23 24",
     "22.7"
    ]
   ],
   "hints": "<ul><li>21 + 23 + 24 = 68, 68 ÷ 3 = 22.666…입니다.</li><li>나눗셈 결과를 소수로 얻으려면 <code>//</code>가 아니라 <code>/</code>를 씁니다.</li><li>계산은 끝까지 정확히 하고, 반올림은 <b>출력할 때 한 번만</b> 합니다.</li></ul>",
   "solutions": [
    {
     "title": "f-string으로 자릿수 정하기",
     "code": "a, b, c = map(int, input().split())\naverage = (a + b + c) / 3\nprint(f\"{average:.1f}\")",
     "note": "<p><code>:.1f</code>는 \"소수점 아래 한 자리까지\"라는 뜻입니다. 반올림도 함께 해 주고, 정수로 떨어져도 <code>20.0</code>처럼 자릿수를 맞춰 줘요. 나눗셈이 덧셈보다 먼저 계산되므로 괄호를 잊지 마세요.</p>"
    },
    {
     "title": "리스트와 sum, len",
     "code": "temps = list(map(int, input().split()))\naverage = sum(temps) / len(temps)\nprint(f\"{average:.1f}\")",
     "note": "<p>개수를 3이라고 직접 쓰지 않고 <code>len</code>으로 구합니다. 사흘이 일주일로 바뀌어도 코드를 고칠 필요가 없어요. 변하는 것을 코드가 스스로 알아내게 하는 것이 좋은 습관입니다.</p>"
    },
    {
     "title": "round 함수",
     "code": "temps = list(map(int, input().split()))\nprint(round(sum(temps) / len(temps), 1))",
     "note": "<p><code>round(값, 1)</code>은 소수 첫째 자리까지 반올림한 <b>숫자</b>를 돌려줍니다. 계산을 더 이어 갈 때 편해요. 다만 둘째 자리까지 구해도 <code>3.50</code>은 <code>3.5</code>로 출력되므로, 자릿수를 꼭 맞춰야 하면 f-string이 안전합니다.</p>"
    },
    {
     "title": "statistics 모듈",
     "code": "from statistics import mean\n\naverage = mean(map(int, input().split()))\nprint(format(float(average), \".1f\"))",
     "note": "<p>평균, 중앙값 같은 통계 계산은 표준 라이브러리에 준비되어 있습니다. <code>format(값, \".1f\")</code>은 f-string과 같은 서식을 함수로 쓰는 방법이에요.</p>"
    }
   ],
   "wrap": "<p>소수 출력 문제는 계산보다 <b>형식</b>에서 많이 틀립니다. \"몇째 자리까지\"인지 밑줄을 긋고 <code>:.1f</code>, <code>:.2f</code>를 골라 쓰세요.</p>",
   "more": "<p>가장 높은 기온과 가장 낮은 기온의 차이도 함께 출력해 보세요.</p>",
   "fig": "",
   "tests": [
    [
     "21 23 24",
     "22.7"
    ],
    [
     "20 20 20",
     "20.0"
    ],
    [
     "-3 -5 -6",
     "-4.7"
    ],
    [
     "-30 -30 -30",
     "-30.0"
    ],
    [
     "45 45 44",
     "44.7"
    ],
    [
     "0 0 1",
     "0.3"
    ]
   ]
  },
  {
   "id": "21",
   "title": "롤러코스터 탑승 안내",
   "level": 1,
   "topic": "조건 나누기",
   "body": "<p>놀이공원 안내 로봇이 손님의 키를 보고 탑승 여부를 알려 줍니다. 키가 140cm 이상이면 <code>혼자 탑승</code>, 120cm 이상 140cm 미만이면 보호자가 있을 때만 <code>함께 탑승</code>, 그 밖의 경우는 모두 <code>탑승 불가</code>입니다.</p><p><b>입력</b> 첫째 줄에 키 H와 보호자 여부 G가 공백으로 주어집니다. G는 보호자가 있으면 1, 없으면 0입니다. (50 ≤ H ≤ 220)</p><p><b>출력</b> 안내 문구를 출력합니다.</p>",
   "examples": [
    [
     "132 1",
     "함께 탑승"
    ],
    [
     "132 0",
     "탑승 불가"
    ]
   ],
   "hints": "<ul><li>다른 조건을 볼 필요 없이 바로 정해지는 경우부터 확인하면 뒤쪽 조건이 짧아집니다.</li><li>\"이상\"은 <code>&gt;=</code>, \"미만\"은 <code>&lt;</code>입니다. 경계값 120과 140을 꼭 넣어 보세요.</li><li>키가 140cm 이상이면 보호자 여부는 볼 필요가 없습니다.</li></ul>",
   "solutions": [
    {
     "title": "if, elif, else",
     "code": "h, g = map(int, input().split())\nif h >= 140:\n    print(\"혼자 탑승\")\nelif h >= 120 and g == 1:\n    print(\"함께 탑승\")\nelse:\n    print(\"탑승 불가\")",
     "note": "<p>위에서부터 차례로 검사하므로 <code>elif</code>에 왔다면 이미 140 미만입니다. 그래서 <code>h &lt; 140</code>을 다시 쓰지 않아도 돼요. 조건 순서를 잘 잡으면 코드가 짧아집니다.</p>"
    },
    {
     "title": "함수에서 일찍 돌아가기",
     "code": "def guide(height, guardian):\n    if height >= 140:\n        return \"혼자 탑승\"\n    if height >= 120 and guardian:\n        return \"함께 탑승\"\n    return \"탑승 불가\"\n\n\nprint(guide(*map(int, input().split())))",
     "note": "<p>답이 정해지는 순간 <code>return</code>으로 끝내는 방식입니다. <code>else</code>가 겹겹이 쌓이지 않아 조건이 많아져도 읽기 쉬워요. 함수로 만들면 여러 손님을 처리할 때도 다시 쓸 수 있습니다.</p>"
    },
    {
     "title": "match와 가드 조건",
     "code": "h, g = map(int, input().split())\nmatch g:\n    case _ if h >= 140:\n        print(\"혼자 탑승\")\n    case 1 if h >= 120:\n        print(\"함께 탑승\")\n    case _:\n        print(\"탑승 불가\")",
     "note": "<p>파이썬 3.10부터 쓸 수 있는 <code>match</code> 문입니다. <code>case</code> 뒤에 <code>if</code>를 붙이면 추가 조건을 걸 수 있어요. 값의 종류가 여러 개로 나뉘는 문제에서 특히 깔끔합니다. 대회 채점기의 파이썬 버전을 확인하고 쓰세요.</p>"
    },
    {
     "title": "규칙을 표로 만들기",
     "code": "h, g = map(int, input().split())\nrules = [\n    (h >= 140, \"혼자 탑승\"),\n    (h >= 120 and g == 1, \"함께 탑승\"),\n    (True, \"탑승 불가\"),\n]\nprint(next(text for ok, text in rules if ok))",
     "note": "<p>조건과 결과를 짝지어 리스트에 넣고, 처음으로 참인 것을 <code>next</code>로 꺼냅니다. 규칙이 늘어나도 표에 한 줄만 추가하면 돼요. 마지막 <code>True</code>는 <code>else</code> 역할입니다.</p>"
    }
   ],
   "wrap": "<p>조건문은 <b>순서</b>와 <b>경계값</b>이 전부입니다. 조건이 서너 개면 풀이 1, 여러 번 재사용하면 풀이 2, 규칙이 많으면 풀이 4를 고르세요.</p>",
   "more": "<p>손님 여러 명의 키가 한꺼번에 들어오면, 세 가지 안내가 각각 몇 번 나오는지 세어 보세요.</p>",
   "fig": "",
   "tests": [
    [
     "132 1",
     "함께 탑승"
    ],
    [
     "132 0",
     "탑승 불가"
    ],
    [
     "140 0",
     "혼자 탑승"
    ],
    [
     "139 1",
     "함께 탑승"
    ],
    [
     "120 1",
     "함께 탑승"
    ],
    [
     "119 1",
     "탑승 불가"
    ],
    [
     "120 0",
     "탑승 불가"
    ],
    [
     "200 1",
     "혼자 탑승"
    ]
   ]
  },
  {
   "id": "22",
   "title": "주차 요금 정산기",
   "level": 2,
   "topic": "올림과 한도",
   "body": "<p>주차장 요금은 처음 30분까지 1,000원입니다. 30분이 지나면 10분마다 500원씩 더해지며, 10분이 안 되는 시간도 10분으로 계산합니다. 아무리 오래 세워도 하루 요금은 10,000원을 넘지 않습니다.</p><p><b>입력</b> 첫째 줄에 주차 시간 T(분)가 주어집니다. (1 ≤ T ≤ 1,440)</p><p><b>출력</b> 내야 할 요금을 출력합니다.</p>",
   "examples": [
    [
     "45",
     "2000"
    ]
   ],
   "hints": "<ul><li>45분이면 30분을 넘긴 시간이 15분이고, 10분 단위로 올리면 2번 추가됩니다.</li><li>정수에서 <b>올림</b>은 어떻게 구할까요? 10으로 나눌 때 9를 미리 더해 보세요.</li><li>\"넘지 않는다\"는 <code>min</code>, \"0보다 작아지지 않는다\"는 <code>max</code>로 표현할 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "조건문으로 차근차근",
     "code": "t = int(input())\nfee = 1000\nif t > 30:\n    extra = t - 30\n    fee += (extra + 9) // 10 * 500\nif fee > 10000:\n    fee = 10000\nprint(fee)",
     "note": "<p>문제의 문장을 순서대로 옮긴 풀이입니다. <code>(extra + 9) // 10</code>은 10으로 나눈 값을 올림한 것과 같아요. 15분이면 24 // 10 = 2가 됩니다.</p>"
    },
    {
     "title": "max와 min으로 범위 지키기",
     "code": "t = int(input())\nextra = max(0, t - 30)\nfee = 1000 + -(-extra // 10) * 500\nprint(min(fee, 10000))",
     "note": "<p><code>max(0, …)</code>는 음수를 막고 <code>min(…, 10000)</code>은 한도를 지킵니다. <code>-(-a // b)</code>는 파이썬의 <code>//</code>가 항상 내림한다는 성질을 이용한 올림 기법이에요.</p>"
    },
    {
     "title": "시간을 따라가기",
     "code": "t = int(input())\nfee = 1000\nnow = 30\nwhile now < t and fee < 10000:\n    fee += 500\n    now += 10\nprint(fee)",
     "note": "<p>실제 정산기처럼 10분씩 시간을 옮기며 요금을 더합니다. 올림 공식을 몰라도 풀 수 있어요. 한도에 도달하면 반복도 멈춥니다.</p>"
    },
    {
     "title": "range로 추가 구간 세기",
     "code": "t = int(input())\ncount = len(range(30, t, 10))\nprint(min(1000 + count * 500, 10000))",
     "note": "<p>추가 요금은 30분, 40분, 50분…을 <b>넘는 순간</b> 붙습니다. 그 시점들이 바로 <code>range(30, t, 10)</code>이에요. T가 30 이하면 길이가 0이 되어 조건문도 필요 없습니다.</p>"
    }
   ],
   "wrap": "<p>\"한도\"는 <code>min</code>과 <code>max</code>, \"묶음 올림\"은 <code>(a + b - 1) // b</code>로 외워 두세요. 버스 대절, 택배 상자, 페이지 수 문제에 그대로 쓰입니다.</p>",
   "more": "<p>요금이 정해져 있을 때 최대 몇 분까지 세울 수 있는지 거꾸로 구해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 194\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>30분 기본요금 뒤에 10분 구간마다 500원이 붙는 시간 막대</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"194\" rx=\"14\" fill=\"#1F4B3F\"/><text x=\"280\" y=\"32\" font-size=\"18\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">45분 주차한 경우</text><rect x=\"40\" y=\"64\" width=\"240\" height=\"48\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"160\" y=\"94\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">처음 30분 1,000원</text><rect x=\"280\" y=\"64\" width=\"80\" height=\"48\" rx=\"6\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><text x=\"320\" y=\"94\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">+500</text><rect x=\"360\" y=\"64\" width=\"80\" height=\"48\" rx=\"6\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><text x=\"400\" y=\"94\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">+500</text><line x1=\"40\" y1=\"116\" x2=\"40\" y2=\"126\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"40\" y=\"146\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><line x1=\"280\" y1=\"116\" x2=\"280\" y2=\"126\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"280\" y=\"146\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">30</text><line x1=\"360\" y1=\"116\" x2=\"360\" y2=\"126\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"360\" y=\"146\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">40</text><line x1=\"440\" y1=\"116\" x2=\"440\" y2=\"126\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"440\" y=\"146\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">50</text><line x1=\"400\" y1=\"116\" x2=\"400\" y2=\"152\" stroke=\"#FF9C94\" stroke-width=\"3\"/><text x=\"400\" y=\"168\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">45분</text><text x=\"160\" y=\"176\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">5분만 지나도 10분으로 계산</text></svg>",
   "tests": [
    [
     "45",
     "2000"
    ],
    [
     "1",
     "1000"
    ],
    [
     "30",
     "1000"
    ],
    [
     "31",
     "1500"
    ],
    [
     "40",
     "1500"
    ],
    [
     "41",
     "2000"
    ],
    [
     "210",
     "10000"
    ],
    [
     "211",
     "10000"
    ],
    [
     "1440",
     "10000"
    ]
   ]
  },
  {
   "id": "23",
   "title": "가위바위보 심판",
   "level": 1,
   "topic": "순환 관계",
   "body": "<p>A와 B가 가위바위보를 합니다. 두 사람이 낸 것을 보고 이긴 사람을 알려 주는 심판 프로그램을 만드세요.</p><p><b>입력</b> 첫째 줄에 A와 B가 낸 것이 공백으로 주어집니다. 각각 <code>가위</code>, <code>바위</code>, <code>보</code> 중 하나입니다.</p><p><b>출력</b> A가 이기면 <code>A</code>, B가 이기면 <code>B</code>, 비기면 <code>무승부</code>를 출력합니다.</p>",
   "examples": [
    [
     "가위 보",
     "A"
    ]
   ],
   "hints": "<ul><li>가능한 경우는 3 × 3 = 9가지입니다. 비기는 3가지를 먼저 처리하면 6가지만 남습니다.</li><li>이기는 관계는 가위 → 보 → 바위 → 가위로 <b>빙글빙글 돕니다</b>.</li><li>도는 관계는 나머지 연산 <code>% 3</code>과 잘 어울립니다.</li></ul>",
   "solutions": [
    {
     "title": "이기는 경우 나열하기",
     "code": "a, b = input().split()\nif a == b:\n    print(\"무승부\")\nelif (a == \"가위\" and b == \"보\") or \\\n     (a == \"바위\" and b == \"가위\") or \\\n     (a == \"보\" and b == \"바위\"):\n    print(\"A\")\nelse:\n    print(\"B\")",
     "note": "<p>비기는 경우를 먼저 처리하고, A가 이기는 세 경우를 모두 적습니다. 가장 정직한 방법이지만 조건이 길어서 오타가 나기 쉬워요.</p>"
    },
    {
     "title": "딕셔너리로 관계 저장",
     "code": "beats = {\"가위\": \"보\", \"바위\": \"가위\", \"보\": \"바위\"}\n\na, b = input().split()\nif a == b:\n    print(\"무승부\")\nelif beats[a] == b:\n    print(\"A\")\nelse:\n    print(\"B\")",
     "note": "<p>\"무엇이 무엇을 이기는가\"를 딕셔너리에 담았습니다. 규칙은 데이터로, 판단은 짧은 코드로 나뉘어 읽기 쉬워요. 규칙이 바뀌어도 딕셔너리만 고치면 됩니다.</p>"
    },
    {
     "title": "나머지로 순환 표현",
     "code": "order = [\"가위\", \"바위\", \"보\"]\n\na, b = map(order.index, input().split())\nprint([\"무승부\", \"A\", \"B\"][(a - b) % 3])",
     "note": "<p>가위 0, 바위 1, 보 2로 번호를 매기면 <b>한 칸 앞선 쪽이 이깁니다</b>. 차이를 3으로 나눈 나머지가 0이면 무승부, 1이면 A, 2이면 B예요. 가위(0)와 보(2)의 차이 -2도 파이썬에서는 <code>-2 % 3 == 1</code>로 계산됩니다.</p>"
    },
    {
     "title": "이기는 짝을 집합에",
     "code": "WIN = {(\"가위\", \"보\"), (\"바위\", \"가위\"), (\"보\", \"바위\")}\n\na, b = input().split()\nif (a, b) in WIN:\n    print(\"A\")\nelif (b, a) in WIN:\n    print(\"B\")\nelse:\n    print(\"무승부\")",
     "note": "<p>이기는 짝 세 개를 집합에 넣고 <code>in</code>으로 찾습니다. 순서를 뒤집은 <code>(b, a)</code>가 있으면 B가 이긴 거예요. 조건을 길게 쓰지 않고도 의도가 분명하게 드러납니다.</p>"
    }
   ],
   "wrap": "<p><b>규칙을 데이터로 옮기면</b> 코드가 짧아집니다. 원처럼 도는 관계(요일, 방향, 차례)를 만나면 풀이 3의 나머지 연산을 떠올리세요.</p>",
   "more": "<p>세 사람이 함께 가위바위보를 할 때 이긴 사람을 모두 찾는 방법을 생각해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 226\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>가위는 보를, 보는 바위를, 바위는 가위를 이기는 순환 관계 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"226\" rx=\"14\" fill=\"#1F4B3F\"/><circle cx=\"280\" cy=\"52\" r=\"38\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"280\" y=\"58\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">가위</text><circle cx=\"420\" cy=\"170\" r=\"38\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"420\" y=\"176\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">보</text><circle cx=\"140\" cy=\"170\" r=\"38\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"140\" y=\"176\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">바위</text><path d=\"M322 62 Q392 78 412 126\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><path d=\"M378 182 L184 182\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><path d=\"M148 128 Q168 78 236 62\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><text x=\"280\" y=\"128\" font-size=\"15\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">화살표 방향으로 이깁니다</text></svg>",
   "tests": [
    [
     "가위 보",
     "A"
    ],
    [
     "보 가위",
     "B"
    ],
    [
     "바위 가위",
     "A"
    ],
    [
     "가위 바위",
     "B"
    ],
    [
     "보 바위",
     "A"
    ],
    [
     "바위 보",
     "B"
    ],
    [
     "보 보",
     "무승부"
    ],
    [
     "가위 가위",
     "무승부"
    ]
   ]
  },
  {
   "id": "24",
   "title": "선물 상자 고르기",
   "level": 2,
   "topic": "경우 나누기",
   "body": "<p>가로 W, 세로 H인 액자를 상자에 눕혀 담으려고 합니다. 상자는 소(20 × 15), 중(30 × 20), 대(40 × 30) 세 가지입니다. 액자는 90도 돌려 담아도 되고, 상자와 크기가 같아도 들어갑니다. 담을 수 있는 가장 작은 상자를 고르세요.</p><p><b>입력</b> 첫째 줄에 W와 H가 공백으로 주어집니다. (1 ≤ W, H ≤ 100)</p><p><b>출력</b> <code>소</code>, <code>중</code>, <code>대</code> 중 하나를 출력합니다. 어느 상자에도 담을 수 없으면 <code>불가</code>를 출력합니다.</p>",
   "examples": [
    [
     "18 25",
     "중"
    ]
   ],
   "hints": "<ul><li>18 × 25 액자는 그대로는 중 상자(30 × 20)에 안 들어가지만, 돌리면 25 × 18이 되어 들어갑니다.</li><li>돌리는 경우를 따로 생각하지 않으려면 <b>긴 쪽과 짧은 쪽</b>으로 나누면 됩니다.</li><li>작은 상자부터 확인하면 처음 맞는 상자가 답입니다.</li></ul>",
   "solutions": [
    {
     "title": "두 방향을 모두 적기",
     "code": "w, h = map(int, input().split())\nif (w <= 20 and h <= 15) or (h <= 20 and w <= 15):\n    print(\"소\")\nelif (w <= 30 and h <= 20) or (h <= 30 and w <= 20):\n    print(\"중\")\nelif (w <= 40 and h <= 30) or (h <= 40 and w <= 30):\n    print(\"대\")\nelse:\n    print(\"불가\")",
     "note": "<p>그대로 담는 경우와 돌려 담는 경우를 <code>or</code>로 이었습니다. 작은 상자부터 검사하므로 처음 참이 되는 곳이 답이에요. 조건이 길어 숫자를 바꿔 쓰기 쉬우니 괄호를 꼼꼼히 확인하세요.</p>"
    },
    {
     "title": "긴 쪽과 짧은 쪽으로 정리",
     "code": "w, h = map(int, input().split())\nlong, short = max(w, h), min(w, h)\nif long <= 20 and short <= 15:\n    print(\"소\")\nelif long <= 30 and short <= 20:\n    print(\"중\")\nelif long <= 40 and short <= 30:\n    print(\"대\")\nelse:\n    print(\"불가\")",
     "note": "<p>액자를 항상 긴 쪽이 가로가 되도록 돌려 놓고 시작합니다. 비교할 경우가 절반으로 줄었어요. 문제를 <b>한 가지 모양으로 통일</b>하면 조건이 단순해집니다.</p>"
    },
    {
     "title": "상자 목록과 for-else",
     "code": "boxes = [(\"소\", 20, 15), (\"중\", 30, 20), (\"대\", 40, 30)]\n\nshort, long = sorted(map(int, input().split()))\nfor name, a, b in boxes:\n    if long <= a and short <= b:\n        print(name)\n        break\nelse:\n    print(\"불가\")",
     "note": "<p>상자 정보를 리스트에 담고 작은 것부터 살핍니다. <code>for</code>에 붙은 <code>else</code>는 <code>break</code>를 만나지 않았을 때, 곧 맞는 상자가 없을 때만 실행돼요. 상자가 늘어나면 목록에 추가만 하면 됩니다.</p>"
    },
    {
     "title": "next와 기본값",
     "code": "boxes = {\"소\": (20, 15), \"중\": (30, 20), \"대\": (40, 30)}\n\nshort, long = sorted(map(int, input().split()))\nprint(next((name for name, (a, b) in boxes.items()\n            if long <= a and short <= b), \"불가\"))",
     "note": "<p><code>next(찾는 식, 기본값)</code>은 처음 맞는 것을 돌려주고, 하나도 없으면 기본값을 돌려줍니다. 파이썬 딕셔너리는 넣은 순서를 지키므로 작은 상자부터 확인해요.</p>"
    }
   ],
   "wrap": "<p>돌리거나 뒤집어도 되는 문제는 먼저 <b>정렬해서 모양을 통일</b>하세요. 규칙이 표로 정리되면 조건문을 길게 늘어놓지 않아도 됩니다.</p>",
   "more": "<p>액자에 두께가 생겨 세 변의 길이를 모두 비교해야 한다면 코드를 어떻게 바꿀까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 212\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>18×25 액자를 90도 돌려 30×20 상자에 담는 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"212\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"50\" y=\"24\" width=\"90\" height=\"125\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"95\" y=\"92\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">18 × 25</text><text x=\"95\" y=\"180\" font-size=\"14\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">그대로는 안 들어감</text><path d=\"M168 86 Q205 50 242 86\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"4\" marker-end=\"url(#aFFD75E)\"/><text x=\"205\" y=\"116\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">90도</text><rect x=\"300\" y=\"46\" width=\"180\" height=\"120\" rx=\"4\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"4\"/><rect x=\"306\" y=\"70\" width=\"150\" height=\"90\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"381\" y=\"120\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">25 × 18</text><text x=\"390\" y=\"194\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">중 상자 30 × 20에 쏙</text></svg>",
   "tests": [
    [
     "18 25",
     "중"
    ],
    [
     "20 15",
     "소"
    ],
    [
     "15 20",
     "소"
    ],
    [
     "21 10",
     "중"
    ],
    [
     "20 30",
     "중"
    ],
    [
     "31 5",
     "대"
    ],
    [
     "40 30",
     "대"
    ],
    [
     "30 41",
     "불가"
    ],
    [
     "31 31",
     "불가"
    ],
    [
     "100 1",
     "불가"
    ]
   ]
  },
  {
   "id": "31",
   "title": "전구가 보내는 숫자",
   "level": 2,
   "topic": "이진수",
   "body": "<p>등대지기는 한 줄로 놓인 전구로 숫자를 보냅니다. 맨 오른쪽 전구는 1, 그 왼쪽은 2, 그다음은 4, 8, 16…처럼 왼쪽으로 갈수록 값이 두 배가 됩니다. 켜진 전구의 값을 모두 더하면 보내려는 숫자입니다.</p><p><b>입력</b> 첫째 줄에 전구 상태가 주어집니다. <code>O</code>는 켜짐, <code>X</code>는 꺼짐이며 길이는 1 이상 40 이하입니다.</p><p><b>출력</b> 전구가 나타내는 숫자를 출력합니다.</p>",
   "examples": [
    [
     "OXOOX",
     "22"
    ]
   ],
   "hints": "<ul><li>OXOOX에서 켜진 전구의 값은 16, 4, 2입니다. 더하면 22입니다.</li><li>컴퓨터는 이렇게 0과 1만으로 수를 나타냅니다. 이것이 <b>이진수</b>입니다.</li><li>왼쪽부터 읽으며 답을 만들 수도, 오른쪽부터 값을 더할 수도 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "오른쪽부터 값을 두 배로",
     "code": "lamps = input().strip()\nvalue = 1\ntotal = 0\nfor lamp in reversed(lamps):\n    if lamp == \"O\":\n        total += value\n    value *= 2\nprint(total)",
     "note": "<p>맨 오른쪽 값 1에서 시작해 한 칸 갈 때마다 두 배로 만듭니다. 꺼진 전구를 지날 때도 값은 두 배가 되어야 하므로 <code>value *= 2</code>는 <code>if</code> 밖에 있어야 해요.</p>"
    },
    {
     "title": "왼쪽부터 누적하기",
     "code": "total = 0\nfor lamp in input().strip():\n    total = total * 2 + (lamp == \"O\")\nprint(total)",
     "note": "<p>새 전구가 오른쪽에 붙으면 지금까지의 값은 모두 두 배가 됩니다. 파이썬에서 <code>True</code>는 1, <code>False</code>는 0처럼 계산되므로 비교 결과를 바로 더할 수 있어요.</p>"
    },
    {
     "title": "enumerate와 거듭제곱",
     "code": "lamps = input().strip()\nprint(sum(2 ** i for i, lamp in enumerate(lamps[::-1])\n          if lamp == \"O\"))",
     "note": "<p><code>lamps[::-1]</code>로 뒤집으면 위치 번호 <code>i</code>가 곧 2의 지수가 됩니다. \"켜진 전구의 값을 모두 더한다\"는 설명이 한 문장으로 표현됐습니다.</p>"
    },
    {
     "title": "int(문자열, 2)",
     "code": "lamps = input().strip()\nbinary = lamps.replace(\"O\", \"1\").replace(\"X\", \"0\")\nprint(int(binary, 2))",
     "note": "<p><code>O</code>와 <code>X</code>를 1과 0으로 바꾸면 그대로 이진수입니다. <code>int(\"10110\", 2)</code>는 이진수 문자열을 정수로 바꿔 줘요. 반대로 정수를 이진수로 바꿀 때는 <code>f\"{22:b}\"</code>를 씁니다.</p>"
    }
   ],
   "wrap": "<p>이진수라는 것을 알아채면 <b>풀이 4</b>가 가장 빠릅니다. 규칙이 조금 바뀐 문제(값이 세 배씩 커지는 경우 등)에는 <b>풀이 2</b>를 고쳐 쓰면 됩니다.</p>",
   "more": "<p>반대로 숫자가 주어질 때 전구를 어떻게 켜야 하는지 출력해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 216\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>전구 다섯 개의 값 16, 8, 4, 2, 1 중 켜진 16, 4, 2를 더하면 22</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"216\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"120\" y1=\"76\" x2=\"130\" y2=\"76\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"108.284\" y1=\"104.284\" x2=\"115.355\" y2=\"111.355\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"80\" y1=\"116\" x2=\"80\" y2=\"126\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"51.7157\" y1=\"104.284\" x2=\"44.6447\" y2=\"111.355\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"76\" x2=\"30\" y2=\"76\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"51.7157\" y1=\"47.7157\" x2=\"44.6447\" y2=\"40.6447\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"80\" y1=\"36\" x2=\"80\" y2=\"26\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"108.284\" y1=\"47.7157\" x2=\"115.355\" y2=\"40.6447\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><circle cx=\"80\" cy=\"76\" r=\"32\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"68\" y=\"110\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"80\" y=\"156\" font-size=\"22\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">16</text><circle cx=\"180\" cy=\"76\" r=\"32\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"168\" y=\"110\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"180\" y=\"156\" font-size=\"22\" fill=\"#7FA598\" text-anchor=\"middle\" font-weight=\"600\">8</text><line x1=\"320\" y1=\"76\" x2=\"330\" y2=\"76\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"308.284\" y1=\"104.284\" x2=\"315.355\" y2=\"111.355\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"280\" y1=\"116\" x2=\"280\" y2=\"126\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"251.716\" y1=\"104.284\" x2=\"244.645\" y2=\"111.355\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"76\" x2=\"230\" y2=\"76\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"251.716\" y1=\"47.7157\" x2=\"244.645\" y2=\"40.6447\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"280\" y1=\"36\" x2=\"280\" y2=\"26\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"308.284\" y1=\"47.7157\" x2=\"315.355\" y2=\"40.6447\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><circle cx=\"280\" cy=\"76\" r=\"32\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"268\" y=\"110\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"280\" y=\"156\" font-size=\"22\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">4</text><line x1=\"420\" y1=\"76\" x2=\"430\" y2=\"76\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"408.284\" y1=\"104.284\" x2=\"415.355\" y2=\"111.355\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"380\" y1=\"116\" x2=\"380\" y2=\"126\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"351.716\" y1=\"104.284\" x2=\"344.645\" y2=\"111.355\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"340\" y1=\"76\" x2=\"330\" y2=\"76\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"351.716\" y1=\"47.7157\" x2=\"344.645\" y2=\"40.6447\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"380\" y1=\"36\" x2=\"380\" y2=\"26\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><line x1=\"408.284\" y1=\"47.7157\" x2=\"415.355\" y2=\"40.6447\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><circle cx=\"380\" cy=\"76\" r=\"32\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"368\" y=\"110\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"380\" y=\"156\" font-size=\"22\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2</text><circle cx=\"480\" cy=\"76\" r=\"32\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"468\" y=\"110\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"480\" y=\"156\" font-size=\"22\" fill=\"#7FA598\" text-anchor=\"middle\" font-weight=\"600\">1</text><text x=\"280\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">켜진 값만 더하기: 16 + 4 + 2 = 22</text></svg>",
   "tests": [
    [
     "OXOOX",
     "22"
    ],
    [
     "O",
     "1"
    ],
    [
     "X",
     "0"
    ],
    [
     "XXXX",
     "0"
    ],
    [
     "OOOOOOOO",
     "255"
    ],
    [
     "OXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXO",
     "549755813889"
    ]
   ]
  },
  {
   "id": "32",
   "title": "블록으로 쌓는 계단",
   "level": 2,
   "topic": "누적과 탐색",
   "body": "<p>정사각형 블록으로 계단을 만듭니다. 1단 계단은 1개, 2단 계단은 1 + 2 = 3개, 3단 계단은 1 + 2 + 3 = 6개가 필요합니다. 블록이 B개 있을 때 만들 수 있는 가장 높은 계단은 몇 단일까요?</p><p><b>입력</b> 첫째 줄에 블록 수 B가 주어집니다. (0 ≤ B ≤ 1,000,000,000)</p><p><b>출력</b> 만들 수 있는 가장 높은 계단의 단수를 출력합니다.</p>",
   "examples": [
    [
     "8",
     "3"
    ]
   ],
   "hints": "<ul><li>블록 8개로 1, 2, 3개를 쓰면 2개가 남습니다. 다음 줄에 필요한 4개가 안 되므로 3단입니다.</li><li>n단에 필요한 블록은 n × (n + 1) ÷ 2개입니다.</li><li>높이가 커지면 필요한 블록도 늘어납니다. <b>늘어나기만 하는 관계</b>에서는 이분 탐색을 쓸 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "한 단씩 쌓기",
     "code": "blocks = int(input())\nstep = 0\nwhile blocks >= step + 1:\n    step += 1\n    blocks -= step\nprint(step)",
     "note": "<p>다음 단에 필요한 블록은 <code>step + 1</code>개입니다. 충분하면 쌓고, 모자라면 멈춥니다. B가 10억이어도 약 4만 5천 번만 반복하므로 충분히 빨라요.</p>"
    },
    {
     "title": "누적 합과 next",
     "code": "from itertools import accumulate, count\n\nblocks = int(input())\ntotals = accumulate(count(1))\nprint(next(i for i, need in enumerate(totals)\n           if need > blocks))",
     "note": "<p><code>count(1)</code>은 1, 2, 3…을 끝없이 만들고 <code>accumulate</code>는 1, 3, 6…으로 누적합니다. 처음으로 블록 수를 넘는 위치가 곧 답이에요. 필요한 만큼만 계산하므로 무한 수열도 괜찮습니다.</p>"
    },
    {
     "title": "이분 탐색",
     "code": "blocks = int(input())\nlow, high = 0, 100_000\nwhile low < high:\n    mid = (low + high + 1) // 2\n    if mid * (mid + 1) // 2 <= blocks:\n        low = mid\n    else:\n        high = mid - 1\nprint(low)",
     "note": "<p>\"mid단을 만들 수 있나?\"를 물으며 범위를 절반씩 줄입니다. 가능하면 더 높게, 불가능하면 더 낮게 봐요. 10만 개의 후보도 17번이면 찾습니다.</p>"
    },
    {
     "title": "수학 공식",
     "code": "from math import isqrt\n\nblocks = int(input())\nprint((isqrt(8 * blocks + 1) - 1) // 2)",
     "note": "<p>n(n + 1) ÷ 2 ≤ B를 n에 대해 풀면 이 식이 나옵니다. <code>isqrt</code>는 제곱근의 정수 부분을 오차 없이 구해 줘요. <code>** 0.5</code>는 큰 수에서 오차가 생길 수 있으니 피하세요.</p>"
    }
   ],
   "wrap": "<p>반복 횟수를 먼저 어림해 보세요. 이 문제는 풀이 1로도 충분합니다. 반복이 1억 번을 넘을 것 같으면 <b>이분 탐색</b>이나 <b>공식</b>을 찾습니다.</p>",
   "more": "<p>한 줄에 블록을 1, 3, 5개처럼 홀수로 늘려 쌓는다면 몇 단까지 만들 수 있을까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 220\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>블록 8개로 3단 계단을 만들고 2개가 남는 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"220\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"60\" y=\"44\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"116\" y=\"71\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">1개</text><rect x=\"60\" y=\"86\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><rect x=\"102\" y=\"86\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"158\" y=\"113\" font-size=\"16\" fill=\"#9ADCF2\" text-anchor=\"start\" font-weight=\"600\">2개</text><rect x=\"60\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><rect x=\"102\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><rect x=\"144\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"200\" y=\"155\" font-size=\"16\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">3개</text><rect x=\"330\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><rect x=\"372\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><rect x=\"414\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"none\" stroke=\"#7FA598\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"456\" y=\"128\" width=\"42\" height=\"42\" rx=\"3\" fill=\"none\" stroke=\"#7FA598\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><text x=\"414\" y=\"84\" font-size=\"17\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">남은 블록 2개</text><text x=\"414\" y=\"108\" font-size=\"14\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">다음 줄에는 4개가 필요</text><text x=\"123\" y=\"200\" font-size=\"17\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">3단 완성</text></svg>",
   "tests": [
    [
     "8",
     "3"
    ],
    [
     "0",
     "0"
    ],
    [
     "1",
     "1"
    ],
    [
     "2",
     "1"
    ],
    [
     "3",
     "2"
    ],
    [
     "5",
     "2"
    ],
    [
     "6",
     "3"
    ],
    [
     "1000000000",
     "44720"
    ],
    [
     "999999999",
     "44720"
    ]
   ]
  },
  {
   "id": "33",
   "title": "세포 배양 실험",
   "level": 2,
   "topic": "조건이 될 때까지 반복",
   "body": "<p>과학 동아리가 세포 A개로 실험을 시작합니다. 하루가 지날 때마다 세포 수는 두 배가 되고, 그 직후 관찰을 위해 B개를 꺼냅니다. 세포가 처음으로 T개 이상이 되는 것은 며칠 뒤일까요? 처음부터 T개 이상이면 0일입니다.</p><p><b>입력</b> 첫째 줄에 A, B, T가 공백으로 주어집니다. (0 ≤ B &lt; A ≤ 1,000,000, 1 ≤ T ≤ 10의 15제곱)</p><p><b>출력</b> 필요한 날 수를 출력합니다.</p>",
   "examples": [
    [
     "5 3 30",
     "4"
    ]
   ],
   "hints": "<ul><li>예시는 5 → 7 → 11 → 19 → 35로 변합니다. 4일째에 처음 30개를 넘습니다.</li><li>몇 번 반복할지 모르면 <code>for</code>보다 <code>while</code>이 어울립니다.</li><li>B가 A보다 작으므로 세포는 매일 늘어나고, 반복은 반드시 끝납니다.</li></ul>",
   "solutions": [
    {
     "title": "while로 하루씩",
     "code": "cells, take, target = map(int, input().split())\nday = 0\nwhile cells < target:\n    cells = cells * 2 - take\n    day += 1\nprint(day)",
     "note": "<p>\"목표보다 적은 동안 하루를 더 보낸다\"를 그대로 옮겼습니다. 처음부터 목표 이상이면 반복을 한 번도 하지 않아 0이 출력돼요. 경계 조건이 저절로 해결됩니다.</p>"
    },
    {
     "title": "재귀 함수",
     "code": "def days(cells, take, target):\n    if cells >= target:\n        return 0\n    return 1 + days(cells * 2 - take, take, target)\n\n\nprint(days(*map(int, input().split())))",
     "note": "<p>\"오늘 부족하면, 하루를 더하고 내일 상태에서 다시 묻는다\"는 생각입니다. 세포가 빠르게 늘어 50번 안팎이면 끝나므로 재귀 깊이도 걱정 없어요.</p>"
    },
    {
     "title": "제너레이터로 과정과 판단 나누기",
     "code": "def grow(cells, take):\n    while True:\n        yield cells\n        cells = cells * 2 - take\n\n\na, b, t = map(int, input().split())\nfor day, cells in enumerate(grow(a, b)):\n    if cells >= t:\n        print(day)\n        break",
     "note": "<p><code>yield</code>는 값을 하나 내놓고 잠시 멈춥니다. 세포가 자라는 과정은 <code>grow</code>가, 언제 멈출지는 <code>for</code>가 맡아요. 역할을 나누면 다른 질문에도 <code>grow</code>를 다시 쓸 수 있습니다.</p>"
    },
    {
     "title": "규칙을 식으로",
     "code": "from itertools import count\n\na, b, t = map(int, input().split())\nprint(next(day for day in count()\n           if b + (a - b) * 2 ** day >= t))",
     "note": "<p>세포 수에서 B를 뺀 값을 보면 2 → 4 → 8 → 16 → 32로 정확히 두 배씩 커집니다. 그래서 day일 뒤의 세포 수는 <code>b + (a - b) * 2 ** day</code>예요. 변하지 않는 규칙을 찾는 것이 수학적 사고의 힘입니다.</p>"
    }
   ],
   "wrap": "<p>\"처음으로 ~가 되는 때\"를 묻는 문제는 <b>while</b>로 시작하세요. 과정을 표로 써 보면 풀이 4처럼 숨은 규칙이 보이기도 합니다.</p>",
   "more": "<p>B가 A보다 크거나 같다면 어떤 일이 생길까요? 그때는 무엇을 출력해야 할지 정해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 222\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>세포가 5, 7, 11, 19, 35로 늘어 4일째에 목표 30을 넘는 막대 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"222\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"50\" y=\"160\" width=\"56\" height=\"20\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"78\" y=\"152\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">5</text><text x=\"78\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0일</text><rect x=\"150\" y=\"152\" width=\"56\" height=\"28\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"178\" y=\"144\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">7</text><text x=\"178\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1일</text><rect x=\"250\" y=\"136\" width=\"56\" height=\"44\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"278\" y=\"128\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">11</text><text x=\"278\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">2일</text><rect x=\"350\" y=\"104\" width=\"56\" height=\"76\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"378\" y=\"96\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">19</text><text x=\"378\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3일</text><rect x=\"450\" y=\"40\" width=\"56\" height=\"140\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"478\" y=\"32\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">35</text><text x=\"478\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">4일</text><line x1=\"30\" y1=\"60\" x2=\"530\" y2=\"60\" stroke=\"#FF9C94\" stroke-width=\"2.5\" stroke-dasharray=\"8 6\"/><text x=\"60\" y=\"50\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">목표 30</text></svg>",
   "tests": [
    [
     "5 3 30",
     "4"
    ],
    [
     "10 0 10",
     "0"
    ],
    [
     "10 0 11",
     "1"
    ],
    [
     "2 1 1000000000000000",
     "50"
    ],
    [
     "1000000 999999 1000001",
     "1"
    ],
    [
     "7 2 1",
     "0"
    ]
   ]
  },
  {
   "id": "34",
   "title": "축제까지 며칠 남았을까",
   "level": 2,
   "topic": "날짜 누적",
   "body": "<p>학생회가 축제까지 남은 날을 세는 달력을 만듭니다. 오늘 날짜와 축제 날짜를 보고 며칠 남았는지 구하세요. 두 날짜는 같은 해에 있고, 2월은 28일까지 있다고 생각합니다.</p><p><b>입력</b> 첫째 줄에 오늘의 월과 일, 둘째 줄에 축제의 월과 일이 공백으로 주어집니다. 축제는 오늘이거나 오늘보다 뒤입니다.</p><p><b>출력</b> 남은 날 수를 출력합니다. 오늘이 축제 날이면 0입니다.</p>",
   "examples": [
    [
     "3 25\n5 10",
     "46"
    ]
   ],
   "hints": "<ul><li>3월에 남은 6일, 4월 30일, 5월의 10일을 더하면 46일입니다.</li><li>두 날짜를 모두 \"1월 1일부터 며칠째\"로 바꾸면 <b>뺄셈 한 번</b>이 됩니다.</li><li>달마다 날 수가 다르니 리스트에 적어 두면 편합니다.</li></ul>",
   "solutions": [
    {
     "title": "하루씩 넘기기",
     "code": "days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\nm, d = map(int, input().split())\ngoal_m, goal_d = map(int, input().split())\ncount = 0\nwhile (m, d) != (goal_m, goal_d):\n    d += 1\n    if d > days[m - 1]:\n        m, d = m + 1, 1\n    count += 1\nprint(count)",
     "note": "<p>달력을 하루씩 넘기며 축제 날이 될 때까지 셉니다. 월말을 지나면 다음 달 1일로 바꿔요. 두 값을 튜플로 묶으면 날짜를 한 번에 비교할 수 있습니다.</p>"
    },
    {
     "title": "며칠째인지 바꾸어 빼기",
     "code": "days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n\n\ndef day_of_year(month, day):\n    return sum(days[:month - 1]) + day\n\n\ntoday = day_of_year(*map(int, input().split()))\ngoal = day_of_year(*map(int, input().split()))\nprint(goal - today)",
     "note": "<p>앞선 달의 날 수를 모두 더하고 날짜를 더하면 한 해의 몇 번째 날인지 나옵니다. 같은 일을 두 번 하므로 함수로 만들었어요. 비교하기 어려운 것을 <b>하나의 수로 바꾸는</b> 생각입니다.</p>"
    },
    {
     "title": "누적 합 표 만들기",
     "code": "from itertools import accumulate\n\ndays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\nstart = [0, *accumulate(days)]\nm1, d1 = map(int, input().split())\nm2, d2 = map(int, input().split())\nprint(start[m2 - 1] + d2 - start[m1 - 1] - d1)",
     "note": "<p><code>accumulate</code>로 각 달이 시작되기 전까지의 날 수를 미리 구해 둡니다. 표를 한 번 만들면 날짜가 아무리 많이 들어와도 바로 답할 수 있어요.</p>"
    },
    {
     "title": "datetime 모듈",
     "code": "from datetime import date\n\nm1, d1 = map(int, input().split())\nm2, d2 = map(int, input().split())\ngap = date(2025, m2, d2) - date(2025, m1, d1)\nprint(gap.days)",
     "note": "<p>날짜끼리 빼면 기간이 나오고 <code>.days</code>로 날 수를 꺼냅니다. 2월이 28일이어야 하므로 윤년이 아닌 2025년을 골랐어요. 윤년인 2024년을 쓰면 답이 달라질 수 있습니다.</p>"
    }
   ],
   "wrap": "<p>날짜와 시간은 <b>기준점에서 얼마나 떨어졌는지</b> 하나의 수로 바꾸면 쉬워집니다. 월말과 연말은 꼭 시험해 보세요.</p>",
   "more": "<p>반대로 오늘 날짜와 D가 주어질 때 D일 뒤의 날짜를 구해 보세요. 해를 넘기는 경우도 생각해야 합니다.</p>",
   "fig": "",
   "tests": [
    [
     "3 25\n5 10",
     "46"
    ],
    [
     "1 1\n1 1",
     "0"
    ],
    [
     "1 1\n12 31",
     "364"
    ],
    [
     "2 28\n3 1",
     "1"
    ],
    [
     "4 30\n5 1",
     "1"
    ],
    [
     "6 1\n6 30",
     "29"
    ],
    [
     "12 30\n12 31",
     "1"
    ]
   ]
  },
  {
   "id": "41",
   "title": "밀린 글자 암호 풀기",
   "level": 2,
   "topic": "문자 변환",
   "body": "<p>친구가 알파벳을 K칸 뒤로 밀어 쓴 암호 편지를 보냈습니다. K가 3이면 A는 D, B는 E로 쓰고, 끝에 닿으면 처음으로 돌아가 X는 A가 됩니다. 암호를 원래 문장으로 되돌리세요.</p><p><b>입력</b> 첫째 줄에 K가 주어집니다. (0 ≤ K ≤ 25) 둘째 줄에 영어 대문자와 공백으로 된 암호문이 주어집니다. (길이 1 이상 1,000 이하)</p><p><b>출력</b> 원래 문장을 출력합니다. 공백은 그대로 둡니다.</p>",
   "examples": [
    [
     "3\nKHOOR ZRUOG",
     "HELLO WORLD"
    ]
   ],
   "hints": "<ul><li>뒤로 K칸 밀었으니 <b>앞으로 K칸</b> 당기면 원래 글자가 됩니다.</li><li>A에서 더 앞으로 가면 Z입니다. 26개가 순환하므로 <code>% 26</code>을 씁니다.</li><li>공백은 바꾸지 않아야 합니다.</li></ul>",
   "solutions": [
    {
     "title": "ord와 chr로 계산",
     "code": "k = int(input())\nresult = \"\"\nfor ch in input():\n    if ch == \" \":\n        result += ch\n    else:\n        pos = (ord(ch) - ord(\"A\") - k) % 26\n        result += chr(pos + ord(\"A\"))\nprint(result)",
     "note": "<p><code>ord</code>는 글자를 번호로, <code>chr</code>은 번호를 글자로 바꿉니다. A를 0번으로 맞춘 뒤 K를 빼고 26으로 나눈 나머지를 구하면 순환이 해결돼요.</p>"
    },
    {
     "title": "알파벳 문자열에서 찾기",
     "code": "from string import ascii_uppercase as ABC\n\nk = int(input())\nprint(\"\".join(ABC[ABC.index(ch) - k] if ch in ABC else ch\n              for ch in input()))",
     "note": "<p>파이썬은 음수 위치를 뒤에서부터 셉니다. <code>ABC[-1]</code>이 Z이므로 <code>% 26</code> 없이도 순환이 돼요. 글자를 모을 때는 <code>+=</code>보다 <code>\"\".join()</code>이 파이썬다운 방법입니다.</p>"
    },
    {
     "title": "딕셔너리 해독표",
     "code": "from string import ascii_uppercase as ABC\n\nk = int(input())\ntable = dict(zip(ABC[k:] + ABC[:k], ABC))\nprint(\"\".join(table.get(ch, ch) for ch in input()))",
     "note": "<p>K칸 민 알파벳과 원래 알파벳을 <code>zip</code>으로 짝지어 해독표를 만듭니다. <code>table.get(ch, ch)</code>는 표에 없는 글자(공백)를 그대로 돌려줘요.</p>"
    },
    {
     "title": "str.translate",
     "code": "from string import ascii_uppercase as ABC\n\nk = int(input())\ntable = str.maketrans(ABC[k:] + ABC[:k], ABC)\nprint(input().translate(table))",
     "note": "<p>문자를 다른 문자로 일괄 변환하는 전용 도구입니다. <code>maketrans</code>로 변환표를 만들고 <code>translate</code>로 한 번에 바꿔요. 표에 없는 글자는 알아서 그대로 둡니다.</p>"
    }
   ],
   "wrap": "<p>글자를 하나씩 바꾸는 문제는 <b>변환표</b>를 먼저 떠올리세요. <code>ord</code>와 <code>chr</code> 계산은 원리로 알아 두고, 실전에서는 풀이 3이나 풀이 4가 실수가 적습니다.</p>",
   "more": "<p>K를 모를 때 스물여섯 가지를 모두 출력해 알맞은 문장을 골라 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 202\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>암호 글자 K를 세 칸 앞으로 당기면 H가 되는 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"202\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"30\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"50\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"76\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"96\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"122\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"142\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">C</text><rect x=\"168\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"188\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">D</text><rect x=\"214\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"234\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">E</text><rect x=\"260\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"280\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">F</text><rect x=\"306\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"326\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">G</text><rect x=\"352\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><text x=\"372\" y=\"121\" font-size=\"20\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">H</text><rect x=\"398\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"418\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">I</text><rect x=\"444\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"464\" y=\"121\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">J</text><rect x=\"490\" y=\"92\" width=\"40\" height=\"44\" rx=\"6\" fill=\"#173A31\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><text x=\"510\" y=\"121\" font-size=\"20\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">K</text><path d=\"M510 86 Q441.0 36 374 86\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><text x=\"441\" y=\"44\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">3칸 앞으로</text><path d=\"M50 142 Q44 176 104 176\" fill=\"none\" stroke=\"#FF9C94\" stroke-width=\"3\"/><text x=\"114\" y=\"181\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">A에서 더 앞으로 가면 Z로 이어집니다</text></svg>",
   "tests": [
    [
     "3\nKHOOR ZRUOG",
     "HELLO WORLD"
    ],
    [
     "0\nSAME TEXT",
     "SAME TEXT"
    ],
    [
     "25\nZAB",
     "ABC"
    ],
    [
     "1\nA B Z",
     "Z A Y"
    ],
    [
     "13\nCLGUBA VF SHA",
     "PYTHON IS FUN"
    ]
   ]
  },
  {
   "id": "42",
   "title": "구슬 줄 짧게 적기",
   "level": 2,
   "topic": "연속 구간",
   "body": "<p>긴 구슬 줄을 공책에 적으려고 합니다. 같은 색 구슬이 이어지면 색 이름과 개수를 묶어서 적습니다. 예를 들어 <code>RRRBBG</code>는 <code>R3B2G1</code>로 적습니다.</p><p><b>입력</b> 첫째 줄에 영어 대문자로 된 문자열이 주어집니다. (길이 1 이상 1,000 이하)</p><p><b>출력</b> 줄여 적은 결과를 출력합니다.</p>",
   "examples": [
    [
     "RRRBBGRR",
     "R3B2G1R2"
    ]
   ],
   "hints": "<ul><li>예시에서 R은 두 번 나옵니다. 전체 개수가 아니라 <b>이어진 구간</b>을 세어야 합니다.</li><li>색이 바뀌는 순간에 지금까지의 기록을 적습니다.</li><li>마지막 구간은 뒤에 바뀌는 색이 없습니다. 빠뜨리지 않도록 주의하세요.</li></ul>",
   "solutions": [
    {
     "title": "바로 앞 구슬과 비교",
     "code": "beads = input().strip()\nresult = \"\"\ncount = 1\nfor i in range(1, len(beads)):\n    if beads[i] == beads[i - 1]:\n        count += 1\n    else:\n        result += beads[i - 1] + str(count)\n        count = 1\nprint(result + beads[-1] + str(count))",
     "note": "<p>앞 구슬과 같으면 개수를 늘리고, 다르면 기록한 뒤 1부터 다시 셉니다. 반복이 끝난 뒤 마지막 구간을 따로 붙이는 것이 핵심이에요.</p>"
    },
    {
     "title": "구간의 끝까지 달려가기",
     "code": "beads = input().strip()\nparts = []\nstart = 0\nwhile start < len(beads):\n    end = start\n    while end < len(beads) and beads[end] == beads[start]:\n        end += 1\n    parts.append(f\"{beads[start]}{end - start}\")\n    start = end\nprint(\"\".join(parts))",
     "note": "<p>구간의 시작에서 출발해 다른 색을 만날 때까지 <code>end</code>를 옮깁니다. 구간마다 똑같이 처리하므로 마지막 구간을 따로 챙길 필요가 없어요. 이런 방법을 <b>투 포인터</b>라고 부릅니다.</p>"
    },
    {
     "title": "itertools.groupby",
     "code": "from itertools import groupby\n\nbeads = input().strip()\nprint(\"\".join(f\"{color}{len(list(group))}\"\n              for color, group in groupby(beads)))",
     "note": "<p><code>groupby</code>는 이어지는 같은 값을 자동으로 묶어 줍니다. 묶음은 한 번만 읽을 수 있는 상태로 나오므로 <code>list</code>로 바꿔 길이를 재요. 연속 구간 문제의 맞춤 도구입니다.</p>"
    },
    {
     "title": "정규표현식",
     "code": "import re\n\nbeads = input().strip()\nprint(re.sub(r\"(.)\\1*\",\n             lambda m: f\"{m[1]}{len(m[0])}\", beads))",
     "note": "<p><code>(.)</code>은 아무 글자 하나, <code>\\1*</code>은 \"방금 그 글자의 반복\"을 뜻합니다. 찾은 덩어리마다 <code>글자 + 길이</code>로 바꿔요. 글자 패턴을 찾는 문제에서 강력하지만 읽는 사람을 위해 설명을 덧붙이면 좋습니다.</p>"
    }
   ],
   "wrap": "<p>\"이어진 것끼리 묶기\"는 <b>groupby</b>가 가장 간결합니다. 가장 긴 구간 찾기처럼 변형된 문제에서는 풀이 2의 투 포인터가 응용하기 쉽습니다.</p>",
   "more": "<p><code>R3B2G1</code>처럼 줄여 적은 기록을 다시 <code>RRRBBG</code>로 풀어 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 166\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>구슬 줄 RRRBBGRR을 이어진 구간마다 R3, B2, G1, R2로 묶은 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"166\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"20\" y1=\"70\" x2=\"540\" y2=\"70\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"70\" r=\"21\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"56\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><circle cx=\"120\" cy=\"70\" r=\"21\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"120\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><circle cx=\"184\" cy=\"70\" r=\"21\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"184\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><circle cx=\"248\" cy=\"70\" r=\"21\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"248\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">B</text><circle cx=\"312\" cy=\"70\" r=\"21\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"312\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">B</text><circle cx=\"376\" cy=\"70\" r=\"21\" fill=\"#9BE08C\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"376\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">G</text><circle cx=\"440\" cy=\"70\" r=\"21\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"440\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><circle cx=\"504\" cy=\"70\" r=\"21\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"504\" y=\"76\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><path d=\"M34 104 V114 H206 V104\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"120\" y=\"144\" font-size=\"22\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">R3</text><path d=\"M226 104 V114 H334 V104\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"280\" y=\"144\" font-size=\"22\" fill=\"#9ADCF2\" text-anchor=\"middle\" font-weight=\"600\">B2</text><path d=\"M354 104 V114 H398 V104\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"376\" y=\"144\" font-size=\"22\" fill=\"#9BE08C\" text-anchor=\"middle\" font-weight=\"600\">G1</text><path d=\"M418 104 V114 H526 V104\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"472\" y=\"144\" font-size=\"22\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">R2</text></svg>",
   "tests": [
    [
     "RRRBBGRR",
     "R3B2G1R2"
    ],
    [
     "A",
     "A1"
    ],
    [
     "AAAAAAAAAAAA",
     "A12"
    ],
    [
     "ABC",
     "A1B1C1"
    ],
    [
     "AABBAABB",
     "A2B2A2B2"
    ],
    [
     "ZZZY",
     "Z3Y1"
    ]
   ]
  },
  {
   "id": "43",
   "title": "같은 팔찌 찾기",
   "level": 3,
   "topic": "회전과 비교",
   "body": "<p>구슬을 꿰어 만든 둥근 팔찌가 두 개 있습니다. 팔찌는 둥글어서 어디를 시작점으로 잡느냐에 따라 적는 방법이 달라집니다. 시계 방향으로 읽어 적은 두 기록이 같은 팔찌인지 알아내세요. 팔찌를 돌릴 수는 있지만 뒤집을 수는 없습니다.</p><p><b>입력</b> 첫째 줄과 둘째 줄에 각 팔찌의 기록이 영어 대문자로 주어집니다. 두 기록의 길이는 같습니다. (1 이상 1,000 이하)</p><p><b>출력</b> 같은 팔찌이면 <code>같다</code>, 아니면 <code>다르다</code>를 출력합니다.</p>",
   "examples": [
    [
     "RGBBY\nBBYRG",
     "같다"
    ]
   ],
   "hints": "<ul><li><code>RGBBY</code>를 두 칸 돌리면 <code>BBYRG</code>가 됩니다.</li><li>길이가 N이면 시작점은 N가지뿐입니다. 모두 확인해도 괜찮습니다.</li><li>팔찌 기록을 <b>두 번 이어 적으면</b> 모든 시작점이 그 안에 들어 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "한 칸씩 돌려 보기",
     "code": "a = input().strip()\nb = input().strip()\nanswer = \"다르다\"\nfor _ in range(len(a)):\n    if a == b:\n        answer = \"같다\"\n        break\n    a = a[1:] + a[0]\nprint(answer)",
     "note": "<p>맨 앞 구슬을 떼어 맨 뒤에 붙이면 한 칸 돌린 것과 같습니다. N번 돌리면 처음으로 돌아오므로 그 안에 같아지지 않으면 다른 팔찌예요.</p>"
    },
    {
     "title": "any로 모든 시작점 확인",
     "code": "a = input().strip()\nb = input().strip()\nsame = any(a[i:] + a[:i] == b for i in range(len(a)))\nprint(\"같다\" if same else \"다르다\")",
     "note": "<p><code>a[i:] + a[:i]</code>는 i칸 돌린 모습입니다. <code>any</code>는 하나라도 참이면 <code>True</code>를 돌려주고 바로 멈춰요. \"하나라도 있는가?\"라는 질문에는 <code>any</code>가 정답입니다.</p>"
    },
    {
     "title": "두 번 이어 붙이기",
     "code": "a = input().strip()\nb = input().strip()\nprint(\"같다\" if b in a + a else \"다르다\")",
     "note": "<p><code>RGBBYRGBBY</code> 안에는 다섯 가지 시작점이 모두 들어 있습니다. 그러니 <code>b</code>가 그 안에 있는지만 보면 돼요. 생각을 바꾸면 코드가 한 줄로 줄어든다는 것을 보여 주는 풀이입니다.</p>"
    },
    {
     "title": "deque.rotate",
     "code": "from collections import deque\n\na = deque(input().strip())\nb = deque(input().strip())\nfor _ in range(len(a)):\n    if a == b:\n        print(\"같다\")\n        break\n    a.rotate(-1)\nelse:\n    print(\"다르다\")",
     "note": "<p><code>deque</code>에는 돌리기 전용 기능 <code>rotate</code>가 있습니다. <code>for</code>에 붙은 <code>else</code>는 <code>break</code> 없이 반복이 끝났을 때만 실행돼요. 파이썬만의 독특한 문법입니다.</p>"
    }
   ],
   "wrap": "<p>원형 문제의 단골 기법은 <b>두 번 이어 붙이기</b>입니다. 원탁 자리 배치, 회전 초밥, 순환 일정 문제에서 다시 만나게 됩니다.</p>",
   "more": "<p>팔찌를 뒤집는 것도 허용한다면 어떤 조건을 하나 더 확인해야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 244\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>RGBBY 팔찌를 두 칸 지난 곳에서 읽으면 BBYRG가 되는 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"244\" rx=\"14\" fill=\"#1F4B3F\"/><circle cx=\"140\" cy=\"112\" r=\"62\" fill=\"none\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><circle cx=\"140\" cy=\"50\" r=\"19\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"140\" y=\"56\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><circle cx=\"140\" cy=\"50\" r=\"25\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><circle cx=\"198.966\" cy=\"92.8409\" r=\"19\" fill=\"#9BE08C\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"198.966\" y=\"98.8409\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">G</text><circle cx=\"176.443\" cy=\"162.159\" r=\"19\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"176.443\" y=\"168.159\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">B</text><circle cx=\"103.557\" cy=\"162.159\" r=\"19\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"103.557\" y=\"168.159\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">B</text><circle cx=\"81.0345\" cy=\"92.8409\" r=\"19\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"81.0345\" y=\"98.8409\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">Y</text><circle cx=\"420\" cy=\"112\" r=\"62\" fill=\"none\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><circle cx=\"420\" cy=\"50\" r=\"19\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"420\" y=\"56\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">R</text><circle cx=\"478.966\" cy=\"92.8409\" r=\"19\" fill=\"#9BE08C\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"478.966\" y=\"98.8409\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">G</text><circle cx=\"456.443\" cy=\"162.159\" r=\"19\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"456.443\" y=\"168.159\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">B</text><circle cx=\"456.443\" cy=\"162.159\" r=\"25\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><circle cx=\"383.557\" cy=\"162.159\" r=\"19\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"383.557\" y=\"168.159\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">B</text><circle cx=\"361.034\" cy=\"92.8409\" r=\"19\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"361.034\" y=\"98.8409\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">Y</text><text x=\"140\" y=\"118\" font-size=\"17\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">RGBBY</text><text x=\"420\" y=\"118\" font-size=\"17\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">BBYRG</text><text x=\"280\" y=\"118\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">같은 팔찌</text><text x=\"280\" y=\"226\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">노란 테두리에서 시계 방향으로 읽기</text></svg>",
   "tests": [
    [
     "RGBBY\nBBYRG",
     "같다"
    ],
    [
     "RGBBY\nYBBGR",
     "다르다"
    ],
    [
     "A\nA",
     "같다"
    ],
    [
     "A\nB",
     "다르다"
    ],
    [
     "ABAB\nBABA",
     "같다"
    ],
    [
     "AAB\nABB",
     "다르다"
    ],
    [
     "ABCDE\nEABCD",
     "같다"
    ]
   ]
  },
  {
   "id": "44",
   "title": "비밀번호 안전 점수",
   "level": 2,
   "topic": "문자 종류 검사",
   "body": "<p>학교 누리집은 비밀번호의 안전 점수를 알려 줍니다. 다음 규칙을 하나 지킬 때마다 1점입니다. 길이가 8 이상이다, 영어 대문자가 있다, 영어 소문자가 있다, 숫자가 있다.</p><p><b>입력</b> 첫째 줄에 비밀번호가 주어집니다. 영어 대소문자와 숫자, <code>!</code>, <code>?</code>로만 이루어지고 길이는 1 이상 30 이하입니다.</p><p><b>출력</b> 안전 점수를 출력합니다.</p>",
   "examples": [
    [
     "Green2027",
     "4"
    ],
    [
     "hello!",
     "1"
    ]
   ],
   "hints": "<ul><li>같은 종류의 글자가 여러 번 나와도 점수는 1점입니다.</li><li>\"하나라도 있는가?\"는 <code>any</code>로 표현할 수 있습니다.</li><li>글자의 종류는 <code>isupper</code>, <code>islower</code>, <code>isdigit</code>로 알아냅니다.</li></ul>",
   "solutions": [
    {
     "title": "깃발 변수 세우기",
     "code": "word = input().strip()\nupper = lower = digit = False\nfor ch in word:\n    if ch.isupper():\n        upper = True\n    elif ch.islower():\n        lower = True\n    elif ch.isdigit():\n        digit = True\nscore = 0\nfor ok in [len(word) >= 8, upper, lower, digit]:\n    if ok:\n        score += 1\nprint(score)",
     "note": "<p>글자를 보다가 해당하는 종류를 만나면 깃발을 올립니다. 이미 올라간 깃발은 다시 올려도 그대로예요. 그래서 같은 종류가 여러 번 나와도 점수가 중복되지 않습니다.</p>"
    },
    {
     "title": "any와 True 더하기",
     "code": "word = input().strip()\nprint(sum([\n    len(word) >= 8,\n    any(ch.isupper() for ch in word),\n    any(ch.islower() for ch in word),\n    any(ch.isdigit() for ch in word),\n]))",
     "note": "<p>규칙 네 개가 그대로 네 줄이 되었습니다. <code>True</code>는 1로 계산되므로 <code>sum</code>이 곧 점수예요. 규칙이 추가되면 한 줄만 더 쓰면 됩니다.</p>"
    },
    {
     "title": "집합으로 겹치는지 보기",
     "code": "from string import ascii_lowercase, ascii_uppercase, digits\n\nword = input().strip()\ngroups = [ascii_uppercase, ascii_lowercase, digits]\nscore = sum(1 for g in groups if set(word) & set(g))\nprint(score + (len(word) >= 8))",
     "note": "<p>비밀번호의 글자 집합과 대문자 집합이 겹치면 대문자가 있는 것입니다. 빈 집합은 거짓으로 취급돼요. 특별한 글자 목록을 직접 정하는 규칙에도 쓸 수 있습니다.</p>"
    },
    {
     "title": "정규표현식 목록",
     "code": "import re\n\nword = input().strip()\nrules = [r\".{8,}\", r\"[A-Z]\", r\"[a-z]\", r\"[0-9]\"]\nprint(sum(bool(re.search(rule, word)) for rule in rules))",
     "note": "<p>규칙을 모두 글자 패턴으로 바꾸었습니다. <code>.{8,}</code>는 아무 글자나 8개 이상, <code>[A-Z]</code>는 대문자 하나를 뜻해요. 규칙이 데이터가 되어 반복문 한 번으로 모두 검사합니다.</p>"
    }
   ],
   "wrap": "<p>여러 조건의 <b>개수</b>를 물으면 <code>sum</code>에 참과 거짓을 넣어 보세요. 조건마다 <code>if</code>를 쓰는 것보다 짧고, 빠진 규칙도 눈에 잘 띕니다.</p>",
   "more": "<p>점수가 4점이 아닐 때, 지키지 않은 규칙이 무엇인지도 알려 주도록 바꿔 보세요.</p>",
   "fig": "",
   "tests": [
    [
     "Green2027",
     "4"
    ],
    [
     "hello!",
     "1"
    ],
    [
     "!",
     "0"
    ],
    [
     "ABCDEFGH",
     "2"
    ],
    [
     "abc123",
     "2"
    ],
    [
     "Aa1",
     "3"
    ],
    [
     "????????",
     "1"
    ],
    [
     "Aa1aaaa",
     "3"
    ],
    [
     "Aa1aaaaa",
     "4"
    ]
   ]
  },
  {
   "id": "51",
   "title": "점수판 등수 매기기",
   "level": 2,
   "topic": "순위",
   "body": "<p>N명의 점수가 주어질 때 각 학생의 등수를 구하세요. 등수는 자신보다 점수가 높은 사람 수에 1을 더한 값입니다. 점수가 같으면 등수도 같습니다.</p><p><b>입력</b> 첫째 줄에 학생 수 N, 둘째 줄에 N개의 점수가 공백으로 주어집니다. (1 ≤ N ≤ 1,000, 0 ≤ 점수 ≤ 1,000)</p><p><b>출력</b> 입력된 순서대로 각 학생의 등수를 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "5\n80 95 80 70 100",
     "3 2 3 5 1"
    ]
   ],
   "hints": "<ul><li>80점보다 높은 사람은 95점과 100점, 두 명입니다. 그래서 80점은 모두 3등입니다.</li><li>정렬하면 등수가 쉽게 보이지만, 출력은 <b>원래 순서</b>대로 해야 합니다.</li><li>같은 점수의 등수를 여러 번 구하지 않으려면 결과를 저장해 두세요.</li></ul>",
   "solutions": [
    {
     "title": "나보다 높은 사람 세기",
     "code": "n = int(input())\nscores = list(map(int, input().split()))\nranks = []\nfor mine in scores:\n    rank = 1\n    for other in scores:\n        if other > mine:\n            rank += 1\n    ranks.append(rank)\nprint(*ranks)",
     "note": "<p>등수의 정의를 그대로 옮긴 풀이입니다. 1,000명이면 100만 번 비교하는데, 이 정도는 괜찮아요. <code>print(*ranks)</code>는 리스트를 공백으로 구분해 출력합니다.</p>"
    },
    {
     "title": "정렬한 뒤 위치 찾기",
     "code": "n = int(input())\nscores = list(map(int, input().split()))\norder = sorted(scores, reverse=True)\nprint(*[order.index(s) + 1 for s in scores])",
     "note": "<p>높은 순으로 정렬하면 <code>index</code>가 그 점수의 <b>첫 번째 위치</b>를 알려 줍니다. 그 앞에 있는 사람이 모두 나보다 높은 사람이므로 동점 처리도 저절로 돼요.</p>"
    },
    {
     "title": "딕셔너리에 등수 저장",
     "code": "n = int(input())\nscores = list(map(int, input().split()))\nrank = {}\nfor i, s in enumerate(sorted(scores, reverse=True), start=1):\n    rank.setdefault(s, i)\nprint(*[rank[s] for s in scores])",
     "note": "<p><code>setdefault</code>는 처음 보는 점수일 때만 값을 저장합니다. 등수표를 한 번만 만들고 바로 찾아 쓰므로 학생이 10만 명이어도 빨라요.</p>"
    },
    {
     "title": "이분 탐색 bisect",
     "code": "from bisect import bisect_right\n\nn = int(input())\nscores = list(map(int, input().split()))\norder = sorted(scores)\nprint(*[n - bisect_right(order, s) + 1 for s in scores])",
     "note": "<p><code>bisect_right(order, s)</code>는 s 이하인 점수의 개수입니다. 전체에서 빼면 나보다 높은 사람 수가 나와요. \"몇 개가 나보다 큰가?\"를 여러 번 물을 때 아주 강력합니다.</p>"
    }
   ],
   "wrap": "<p>풀이 1과 2는 N이 커지면 N × N번 일하고, 풀이 3과 4는 정렬 한 번이면 됩니다. <b>같은 질문을 반복한다면 미리 정리해 두기</b>를 기억하세요.</p>",
   "more": "<p>동점이 있어도 다음 등수를 건너뛰지 않는 방식(1, 2, 2, 3)으로 바꿔 보세요.</p>",
   "fig": "",
   "tests": [
    [
     "5\n80 95 80 70 100",
     "3 2 3 5 1"
    ],
    [
     "1\n50",
     "1"
    ],
    [
     "4\n10 10 10 10",
     "1 1 1 1"
    ],
    [
     "6\n1 2 3 4 5 6",
     "6 5 4 3 2 1"
    ],
    [
     "7\n0 1000 500 500 0 999 1000",
     "6 1 4 4 6 3 1"
    ]
   ]
  },
  {
   "id": "52",
   "title": "화분을 깬 사람은?",
   "level": 3,
   "topic": "논리와 가정",
   "body": "<p>교실 화분이 깨졌습니다. 범인은 1번부터 N번 학생 중 정확히 한 명입니다. 학생들은 한마디씩 했고, 선생님은 그중 <b>정확히 K명만 진실</b>을 말했다는 것을 알고 있습니다. 범인은 몇 번일까요?</p><p><b>입력</b> 첫째 줄에 N과 K가 주어집니다. (2 ≤ N ≤ 100) 둘째 줄에 1번 학생부터 차례로 발언이 정수로 주어집니다. 양수 a는 \"범인은 a번이다\", 음수 -a는 \"a번은 범인이 아니다\"라는 뜻입니다.</p><p><b>출력</b> 범인의 번호를 출력합니다. 답은 항상 하나입니다.</p>",
   "examples": [
    [
     "4 1\n2 -4 2 -2",
     "4"
    ]
   ],
   "hints": "<ul><li>누가 진실을 말했는지 고민하지 말고, <b>범인을 한 명 가정</b>해 보세요.</li><li>4번이 범인이라면 \"범인은 2번\"은 거짓, \"4번은 아니다\"도 거짓, \"2번은 아니다\"만 진실입니다. 진실이 1명이므로 조건에 맞습니다.</li><li>가능한 범인은 N명뿐이니 모두 가정해 볼 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "한 명씩 범인으로 가정",
     "code": "n, k = map(int, input().split())\nwords = list(map(int, input().split()))\nfor culprit in range(1, n + 1):\n    truth = 0\n    for w in words:\n        if w > 0 and w == culprit:\n            truth += 1\n        elif w < 0 and -w != culprit:\n            truth += 1\n    if truth == k:\n        print(culprit)",
     "note": "<p>범인을 가정하면 각 발언이 진실인지 바로 판단할 수 있습니다. 진실의 수가 K와 같으면 그 가정이 맞는 거예요. 모든 가능성을 확인하는 이 방법을 <b>완전 탐색</b>이라고 합니다.</p>"
    },
    {
     "title": "함수와 next로 간결하게",
     "code": "def is_true(word, culprit):\n    return word == culprit if word > 0 else -word != culprit\n\n\nn, k = map(int, input().split())\nwords = list(map(int, input().split()))\nprint(next(c for c in range(1, n + 1)\n           if sum(is_true(w, c) for w in words) == k))",
     "note": "<p>발언의 참과 거짓을 판단하는 일을 함수로 떼어 냈습니다. <code>True</code>는 1로 계산되므로 <code>sum</code>으로 진실의 수를 셀 수 있어요. 마지막 줄이 \"진실이 K명인 범인 c\"라고 읽힙니다.</p>"
    },
    {
     "title": "점수판에 더하고 빼기",
     "code": "n, k = map(int, input().split())\nwords = list(map(int, input().split()))\ntruth = [0] * (n + 1)\ndenials = 0\nfor w in words:\n    if w > 0:\n        truth[w] += 1\n    else:\n        denials += 1\n        truth[-w] -= 1\nfor c in range(1, n + 1):\n    if truth[c] + denials == k:\n        print(c)",
     "note": "<p>\"a번은 아니다\"는 a가 아닌 모든 사람에게 진실입니다. 그래서 전체에 1점을 주고 a만 1점을 빼요. 발언을 한 번만 읽으면 되므로 N이 커져도 빠릅니다.</p>"
    },
    {
     "title": "Counter로 발언 묶기",
     "code": "from collections import Counter\n\nn, k = map(int, input().split())\nwords = Counter(map(int, input().split()))\ndenials = sum(cnt for w, cnt in words.items() if w < 0)\nprint(*[c for c in range(1, n + 1)\n        if words[c] + denials - words[-c] == k])",
     "note": "<p>c가 범인일 때 진실은 \"c가 범인\"이라고 한 수와 \"c는 아니다\"를 뺀 나머지 부정 발언의 수입니다. <code>Counter</code>는 없는 값을 0으로 알려 주어 식이 깔끔해져요.</p>"
    }
   ],
   "wrap": "<p>복잡한 논리 문제는 <b>답을 가정하고 조건을 검사</b>하면 단순해집니다. 가능한 답이 몇 개인지 먼저 세어 보고, 적으면 망설이지 말고 모두 확인하세요.</p>",
   "more": "<p>범인이 두 명이라면 몇 가지 경우를 가정해야 할까요? <code>combinations</code>로 확인해 보세요.</p>",
   "fig": "",
   "tests": [
    [
     "4 1\n2 -4 2 -2",
     "4"
    ],
    [
     "3 2\n3 -1 -1",
     "2"
    ],
    [
     "3 0\n3 -1 -1",
     "1"
    ],
    [
     "5 5\n-2 -3 5 -2 -3",
     "5"
    ],
    [
     "2 2\n2 -1",
     "2"
    ],
    [
     "2 0\n2 -1",
     "1"
    ]
   ]
  },
  {
   "id": "53",
   "title": "키 순서로 줄 바꾸기",
   "level": 3,
   "topic": "이웃 교환",
   "body": "<p>N명이 한 줄로 서 있습니다. 바로 옆에 선 두 사람끼리만 자리를 바꿀 수 있을 때, 왼쪽부터 키가 작은 순서로 서려면 자리를 최소 몇 번 바꿔야 할까요?</p><p><b>입력</b> 첫째 줄에 사람 수 N, 둘째 줄에 왼쪽부터 차례로 N명의 키가 주어집니다. (1 ≤ N ≤ 500) 키가 같은 사람이 있을 수 있습니다.</p><p><b>출력</b> 자리를 바꾸는 최소 횟수를 출력합니다.</p>",
   "examples": [
    [
     "4\n170 160 175 165",
     "3"
    ]
   ],
   "hints": "<ul><li>170 앞에 있어야 할 160과 165가 뒤에 있습니다. 175 뒤에도 165가 있습니다.</li><li>순서가 뒤집힌 짝은 (170, 160), (170, 165), (175, 165)로 세 개입니다.</li><li>이웃을 한 번 바꾸면 뒤집힌 짝은 <b>정확히 하나</b> 줄어듭니다. 그래서 짝의 수가 곧 답입니다.</li></ul>",
   "solutions": [
    {
     "title": "버블 정렬하며 세기",
     "code": "n = int(input())\nline = list(map(int, input().split()))\nswaps = 0\nfor end in range(n - 1, 0, -1):\n    for i in range(end):\n        if line[i] > line[i + 1]:\n            line[i], line[i + 1] = line[i + 1], line[i]\n            swaps += 1\nprint(swaps)",
     "note": "<p>이웃끼리 비교해 순서가 틀리면 바꾸는 버블 정렬입니다. 필요한 교환만 하므로 횟수가 최소가 돼요. <code>a, b = b, a</code>는 임시 변수 없이 값을 바꾸는 파이썬 문법입니다.</p>"
    },
    {
     "title": "뒤집힌 짝 세기",
     "code": "n = int(input())\nline = list(map(int, input().split()))\ncount = 0\nfor i in range(n):\n    for j in range(i + 1, n):\n        if line[i] > line[j]:\n            count += 1\nprint(count)",
     "note": "<p>실제로 자리를 바꾸지 않고 뒤집힌 짝만 셉니다. \"무엇을 세면 답이 되는가\"를 찾아내면 시뮬레이션이 필요 없어져요.</p>"
    },
    {
     "title": "combinations로 짝 만들기",
     "code": "from itertools import combinations\n\nn = int(input())\nline = list(map(int, input().split()))\nprint(sum(left > right\n          for left, right in combinations(line, 2)))",
     "note": "<p><code>combinations(line, 2)</code>는 앞뒤 순서를 지키며 모든 짝을 만듭니다. 비교 결과 <code>True</code>를 1로 더하면 끝이에요. 번호 <code>i</code>, <code>j</code>가 사라져 실수할 곳이 줄었습니다.</p>"
    },
    {
     "title": "정렬된 줄에 끼워 넣기",
     "code": "from bisect import bisect_right, insort\n\nn = int(input())\nplaced = []\ncount = 0\nfor height in map(int, input().split()):\n    count += len(placed) - bisect_right(placed, height)\n    insort(placed, height)\nprint(count)",
     "note": "<p>한 명씩 정렬된 줄에 넣으며, 나보다 큰 사람이 몇 명 앞에 있었는지 셉니다. 정렬된 줄에서는 이분 탐색으로 바로 알 수 있어요. N이 수만 명이어도 견디는 풀이입니다.</p>"
    }
   ],
   "wrap": "<p>\"이웃 교환의 최소 횟수 = 뒤집힌 짝의 수\"입니다. 행동을 흉내 내는 대신 <b>변하지 않는 양을 세는</b> 생각은 대회에서 자주 쓰입니다.</p>",
   "more": "<p>이웃이 아닌 두 사람도 바꿀 수 있다면 최소 횟수는 어떻게 달라질까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 214\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>이웃한 두 사람을 세 번 바꾸어 키 순서로 서는 과정</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"214\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"20\" y=\"75\" width=\"22\" height=\"75\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"31\" cy=\"63\" r=\"9\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"31\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">170</text><rect x=\"48\" y=\"105\" width=\"22\" height=\"45\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"59\" cy=\"93\" r=\"9\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"59\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">160</text><rect x=\"76\" y=\"60\" width=\"22\" height=\"90\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"87\" cy=\"48\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"87\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">175</text><rect x=\"104\" y=\"90\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"78\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"115\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">165</text><text x=\"74\" y=\"196\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">1번째 교환</text><rect x=\"156\" y=\"105\" width=\"22\" height=\"45\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"167\" cy=\"93\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"167\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">160</text><rect x=\"184\" y=\"75\" width=\"22\" height=\"75\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"195\" cy=\"63\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"195\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">170</text><rect x=\"212\" y=\"60\" width=\"22\" height=\"90\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"223\" cy=\"48\" r=\"9\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"223\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">175</text><rect x=\"240\" y=\"90\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"251\" cy=\"78\" r=\"9\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"251\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">165</text><text x=\"210\" y=\"196\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2번째 교환</text><rect x=\"292\" y=\"105\" width=\"22\" height=\"45\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"303\" cy=\"93\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"303\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">160</text><rect x=\"320\" y=\"75\" width=\"22\" height=\"75\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"331\" cy=\"63\" r=\"9\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"331\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">170</text><rect x=\"348\" y=\"90\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"359\" cy=\"78\" r=\"9\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"359\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">165</text><rect x=\"376\" y=\"60\" width=\"22\" height=\"90\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"387\" cy=\"48\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"387\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">175</text><text x=\"346\" y=\"196\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">3번째 교환</text><rect x=\"428\" y=\"105\" width=\"22\" height=\"45\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"439\" cy=\"93\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"439\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">160</text><rect x=\"456\" y=\"90\" width=\"22\" height=\"60\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"467\" cy=\"78\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"467\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">165</text><rect x=\"484\" y=\"75\" width=\"22\" height=\"75\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"495\" cy=\"63\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"495\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">170</text><rect x=\"512\" y=\"60\" width=\"22\" height=\"90\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><circle cx=\"523\" cy=\"48\" r=\"9\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"523\" y=\"168\" font-size=\"11\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">175</text><text x=\"482\" y=\"196\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">완성</text></svg>",
   "tests": [
    [
     "4\n170 160 175 165",
     "3"
    ],
    [
     "1\n150",
     "0"
    ],
    [
     "5\n5 4 3 2 1",
     "10"
    ],
    [
     "5\n1 2 3 4 5",
     "0"
    ],
    [
     "4\n160 160 160 160",
     "0"
    ],
    [
     "6\n3 1 3 2 1 3",
     "6"
    ]
   ]
  },
  {
   "id": "54",
   "title": "가장 빠른 계주 구간",
   "level": 2,
   "topic": "이웃한 값의 차이",
   "body": "<p>계주 선수 N명이 차례로 달렸습니다. 기록원은 출발한 뒤 각 선수가 구간을 마친 순간의 시간을 초 단위로 적었습니다. 가장 빠르게 달린 선수의 순서와 그 구간 기록을 구하세요. 기록이 같으면 먼저 달린 선수를 고릅니다.</p><p><b>입력</b> 첫째 줄에 N, 둘째 줄에 각 선수가 구간을 마친 시간이 차례로 주어집니다. (1 ≤ N ≤ 1,000, 시간은 계속 커집니다.)</p><p><b>출력</b> 가장 빠른 선수의 순서와 구간 기록을 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "4\n15 28 43 56",
     "2 13"
    ]
   ],
   "hints": "<ul><li>구간 기록은 15, 28 - 15 = 13, 43 - 28 = 15, 56 - 43 = 13입니다.</li><li>첫 번째 선수는 0초에 출발했습니다. 맨 앞에 <b>0을 붙이면</b> 모든 선수를 똑같이 계산할 수 있습니다.</li><li>2번과 4번이 13초로 같으니 먼저 달린 2번이 답입니다.</li></ul>",
   "solutions": [
    {
     "title": "앞 시간을 기억하며 비교",
     "code": "n = int(input())\ntimes = list(map(int, input().split()))\nbefore = 0\nbest, runner = times[0] + 1, 0\nfor i in range(n):\n    lap = times[i] - before\n    if lap < best:\n        best, runner = lap, i + 1\n    before = times[i]\nprint(runner, best)",
     "note": "<p>바로 앞 선수가 마친 시간을 <code>before</code>에 기억하고 차이를 구합니다. 더 <b>작을 때만</b> 바꾸므로 기록이 같으면 먼저 달린 선수가 남아요.</p>"
    },
    {
     "title": "구간 기록 리스트와 index",
     "code": "n = int(input())\ntimes = [0] + list(map(int, input().split()))\nlaps = [times[i] - times[i - 1] for i in range(1, n + 1)]\nbest = min(laps)\nprint(laps.index(best) + 1, best)",
     "note": "<p>맨 앞에 0을 붙여 첫 번째 선수도 같은 식으로 계산합니다. <code>index</code>는 처음 나온 위치를 알려 주므로 동점 처리도 저절로 돼요. 위치는 0부터 세므로 1을 더합니다.</p>"
    },
    {
     "title": "zip으로 이웃 짝짓기",
     "code": "n = int(input())\ntimes = [0, *map(int, input().split())]\nlaps = [b - a for a, b in zip(times, times[1:])]\nbest, runner = min((lap, i) for i, lap in enumerate(laps, 1))\nprint(runner, best)",
     "note": "<p><code>zip(times, times[1:])</code>은 이웃한 두 값을 짝지어 주는 파이썬 관용구입니다. (기록, 순서) 튜플의 최솟값을 구하면 기록이 같을 때 순서가 빠른 쪽이 뽑혀요.</p>"
    },
    {
     "title": "pairwise와 key",
     "code": "from itertools import pairwise\n\nn = int(input())\ntimes = [0, *map(int, input().split())]\nlaps = {i: b - a for i, (a, b) in enumerate(pairwise(times), 1)}\nrunner = min(laps, key=laps.get)\nprint(runner, laps[runner])",
     "note": "<p>파이썬 3.10부터는 이웃 짝을 만드는 <code>pairwise</code>가 있습니다. 딕셔너리에 선수별 기록을 담고, <code>key=laps.get</code>으로 기록이 가장 작은 선수를 찾아요.</p>"
    }
   ],
   "wrap": "<p>누적된 값에서 구간 값을 구하려면 <b>이웃끼리 뺍니다</b>. 맨 앞에 0을 붙이면 첫 번째 값을 따로 처리하지 않아도 됩니다.</p>",
   "more": "<p>시간이 <code>1:05</code>처럼 분과 초로 주어진다면 어디를 바꿔야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 182\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>15, 28, 43, 56초로 나뉜 계주 기록에서 2번 구간이 13초로 가장 빠른 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"182\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"36\" y=\"50\" width=\"129\" height=\"50\" rx=\"4\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"100.5\" y=\"82\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">15초</text><text x=\"100.5\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1번</text><rect x=\"165\" y=\"50\" width=\"111.8\" height=\"50\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"220.9\" y=\"82\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">13초</text><text x=\"220.9\" y=\"36\" font-size=\"15\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2번</text><rect x=\"276.8\" y=\"50\" width=\"129\" height=\"50\" rx=\"4\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"341.3\" y=\"82\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">15초</text><text x=\"341.3\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3번</text><rect x=\"405.8\" y=\"50\" width=\"111.8\" height=\"50\" rx=\"4\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"461.7\" y=\"82\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">13초</text><text x=\"461.7\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">4번</text><line x1=\"36\" y1=\"102\" x2=\"36\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"36\" y=\"132\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><line x1=\"165\" y1=\"102\" x2=\"165\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"165\" y=\"132\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">15</text><line x1=\"276.8\" y1=\"102\" x2=\"276.8\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"276.8\" y=\"132\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">28</text><line x1=\"405.8\" y1=\"102\" x2=\"405.8\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"405.8\" y=\"132\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">43</text><line x1=\"517.6\" y1=\"102\" x2=\"517.6\" y2=\"112\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"517.6\" y=\"132\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">56</text><text x=\"280\" y=\"164\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">적힌 시간을 이웃끼리 빼면 구간 기록</text></svg>",
   "tests": [
    [
     "4\n15 28 43 56",
     "2 13"
    ],
    [
     "1\n20",
     "1 20"
    ],
    [
     "3\n10 20 30",
     "1 10"
    ],
    [
     "5\n20 39 57 74 90",
     "5 16"
    ],
    [
     "3\n1 100 200",
     "1 1"
    ]
   ]
  },
  {
   "id": "61",
   "title": "한 동아리만 가입한 학생",
   "level": 2,
   "topic": "집합",
   "body": "<p>코딩 동아리와 로봇 동아리의 명단이 있습니다. 두 동아리 중 <b>한 곳에만</b> 가입한 학생을 찾아 안내문을 보내려고 합니다. 대상 학생을 이름순으로 출력하세요.</p><p><b>입력</b> 첫째 줄에 코딩 동아리, 둘째 줄에 로봇 동아리 학생 이름이 공백으로 주어집니다. 한 명단 안에 같은 이름은 없습니다. (각 명단 1명 이상 1,000명 이하)</p><p><b>출력</b> 한 곳에만 가입한 학생을 이름순으로 공백으로 구분해 출력합니다. 없으면 <code>없음</code>을 출력합니다.</p>",
   "examples": [
    [
     "minsu jiho sora\nsora yuna minsu",
     "jiho yuna"
    ]
   ],
   "hints": "<ul><li>벤 다이어그램을 그리면 겹치는 가운데를 뺀 양쪽 부분이 답입니다.</li><li>리스트에서 <code>in</code>은 앞에서부터 하나씩 찾고, 집합에서 <code>in</code>은 바로 찾습니다.</li><li>집합에는 순서가 없으므로 출력하기 전에 <code>sorted</code>가 필요합니다.</li></ul>",
   "solutions": [
    {
     "title": "리스트로 하나씩 확인",
     "code": "coding = input().split()\nrobot = input().split()\nonly = []\nfor name in coding:\n    if name not in robot:\n        only.append(name)\nfor name in robot:\n    if name not in coding:\n        only.append(name)\nprint(*sorted(only) or [\"없음\"])",
     "note": "<p>양쪽 명단을 서로 확인합니다. 빈 리스트는 거짓으로 취급되므로 <code>or [\"없음\"]</code>이 대신 출력돼요. 이해하기 쉽지만 명단이 길어지면 느려집니다.</p>"
    },
    {
     "title": "대칭 차집합 ^",
     "code": "coding = set(input().split())\nrobot = set(input().split())\nprint(*sorted(coding ^ robot) or [\"없음\"])",
     "note": "<p><code>^</code>는 \"둘 중 한 곳에만 있는 원소\"를 구하는 집합 연산자입니다. 문제와 정확히 일치하는 도구를 알고 있으면 한 줄로 끝나요.</p>"
    },
    {
     "title": "합집합에서 교집합 빼기",
     "code": "coding = set(input().split())\nrobot = set(input().split())\nboth = coding & robot\nonly = (coding | robot) - both\nprint(\" \".join(sorted(only)) if only else \"없음\")",
     "note": "<p><code>^</code>가 기억나지 않아도 괜찮습니다. 전체 <code>|</code>에서 겹치는 부분 <code>&amp;</code>를 빼면 같은 결과예요. 벤 다이어그램을 색칠하는 순서와 똑같습니다.</p>"
    },
    {
     "title": "Counter로 등장 횟수 세기",
     "code": "from collections import Counter\n\nnames = Counter(input().split() + input().split())\nonly = [name for name, cnt in names.items() if cnt == 1]\nprint(*sorted(only) or [\"없음\"])",
     "note": "<p>두 명단을 합치면 양쪽에 있는 학생은 두 번 나옵니다. 그러니 한 번만 나온 이름이 답이에요. 동아리가 세 개, 네 개로 늘어나도 그대로 쓸 수 있는 풀이입니다.</p>"
    }
   ],
   "wrap": "<p>\"겹친다\", \"빠졌다\", \"한쪽에만 있다\"가 보이면 <b>집합</b>입니다. <code>&amp;</code> 교집합, <code>|</code> 합집합, <code>-</code> 차집합, <code>^</code> 대칭 차집합을 손에 익혀 두세요.</p>",
   "more": "<p>동아리가 세 개일 때, 정확히 두 곳에 가입한 학생을 찾아보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 220\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>코딩 동아리와 로봇 동아리의 벤 다이어그램. 겹친 부분을 뺀 jiho와 yuna가 답</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"220\" rx=\"14\" fill=\"#1F4B3F\"/><circle cx=\"230\" cy=\"116\" r=\"84\" fill=\"#FFD75E\" fill-opacity=\".28\" stroke=\"#FFD75E\" stroke-width=\"3\"/><circle cx=\"330\" cy=\"116\" r=\"84\" fill=\"#9ADCF2\" fill-opacity=\".28\" stroke=\"#9ADCF2\" stroke-width=\"3\"/><path d=\"M280 48.5 A84 84 0 0 1 280 183.5 A84 84 0 0 1 280 48.5\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2\"/><text x=\"190\" y=\"122\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">jiho</text><text x=\"370\" y=\"122\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">yuna</text><text x=\"280\" y=\"110\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">minsu</text><text x=\"280\" y=\"132\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">sora</text><text x=\"82\" y=\"60\" font-size=\"17\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">코딩</text><text x=\"478\" y=\"60\" font-size=\"17\" fill=\"#9ADCF2\" text-anchor=\"middle\" font-weight=\"600\">로봇</text></svg>",
   "tests": [
    [
     "minsu jiho sora\nsora yuna minsu",
     "jiho yuna"
    ],
    [
     "a b\nb a",
     "없음"
    ],
    [
     "kim\nlee",
     "kim lee"
    ],
    [
     "a b c d\nc",
     "a b d"
    ],
    [
     "z y x\nx w v",
     "v w y z"
    ]
   ]
  },
  {
   "id": "62",
   "title": "급식 메뉴 투표",
   "level": 2,
   "topic": "개수 세기",
   "body": "<p>학생들이 먹고 싶은 메뉴에 투표했습니다. 표를 가장 많이 받은 메뉴와 표 수를 구하세요. 표 수가 같으면 사전에서 앞에 오는 메뉴를 고릅니다.</p><p><b>입력</b> 첫째 줄에 투표한 메뉴 이름이 공백으로 구분되어 주어집니다. 이름은 영어 소문자이며, 투표 수는 1 이상 1,000 이하, 메뉴 종류는 50가지 이하입니다.</p><p><b>출력</b> 1위 메뉴와 표 수를 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "pasta curry ramen curry pasta",
     "curry 2"
    ]
   ],
   "hints": "<ul><li>메뉴마다 칸을 하나씩 만들고 표가 나올 때마다 1을 더합니다. 이 칸이 <b>딕셔너리</b>입니다.</li><li>pasta와 curry가 2표로 같습니다. 사전 순서로는 curry가 앞입니다.</li><li>\"표는 많은 순, 이름은 빠른 순\"처럼 기준이 둘이면 튜플로 비교합니다.</li></ul>",
   "solutions": [
    {
     "title": "딕셔너리로 세기",
     "code": "votes = {}\nfor menu in input().split():\n    votes[menu] = votes.get(menu, 0) + 1\n\nbest = \"\"\nfor menu in sorted(votes):\n    if best == \"\" or votes[menu] > votes[best]:\n        best = menu\nprint(best, votes[best])",
     "note": "<p><code>get(menu, 0)</code>은 처음 나온 메뉴를 0표로 봅니다. 이름순으로 살피며 <b>더 클 때만</b> 바꾸기 때문에, 표가 같으면 앞선 이름이 그대로 남아요.</p>"
    },
    {
     "title": "Counter와 튜플 기준",
     "code": "from collections import Counter\n\nvotes = Counter(input().split())\nmenu, count = min(votes.items(),\n                  key=lambda item: (-item[1], item[0]))\nprint(menu, count)",
     "note": "<p>기준을 <code>(-표 수, 이름)</code>으로 만들면 표는 많은 순, 이름은 빠른 순이 됩니다. 튜플은 앞의 값부터 비교하고, 같으면 다음 값을 비교해요. 정렬 문제에서 가장 많이 쓰는 기법입니다.</p>"
    },
    {
     "title": "정렬된 이름에서 max",
     "code": "votes = input().split()\nbest = max(sorted(set(votes)), key=votes.count)\nprint(best, votes.count(best))",
     "note": "<p><code>max</code>는 값이 같으면 <b>먼저 만난 것</b>을 고릅니다. 그래서 이름순으로 정렬해 두면 동점 처리가 끝나요. 메뉴 종류가 적을 때 쓰기 좋은 짧은 풀이입니다.</p>"
    },
    {
     "title": "정렬한 뒤 groupby",
     "code": "from itertools import groupby\n\nvotes = sorted(input().split())\nbest, top = \"\", 0\nfor menu, group in groupby(votes):\n    count = len(list(group))\n    if count > top:\n        best, top = menu, count\nprint(best, top)",
     "note": "<p>정렬하면 같은 메뉴가 나란히 모입니다. 묶음의 길이가 바로 표 수예요. 딕셔너리 없이도 셀 수 있다는 것을 보여 주는 풀이입니다.</p>"
    }
   ],
   "wrap": "<p>개수 세기의 기본은 <b>딕셔너리</b>, 실전 도구는 <b>Counter</b>입니다. 동점 기준이 있다면 풀이 2의 튜플 비교를 꼭 익혀 두세요.</p>",
   "more": "<p>표를 많이 받은 순서대로 3위까지 출력해 보세요.</p>",
   "fig": "",
   "tests": [
    [
     "pasta curry ramen curry pasta",
     "curry 2"
    ],
    [
     "bibimbap",
     "bibimbap 1"
    ],
    [
     "b a c",
     "a 1"
    ],
    [
     "a b b b a",
     "b 3"
    ],
    [
     "z z y y x x",
     "x 2"
    ],
    [
     "aa a aa a aaa",
     "a 2"
    ]
   ]
  },
  {
   "id": "63",
   "title": "합이 맞는 카드 두 장",
   "level": 3,
   "topic": "짝 찾기",
   "body": "<p>서로 다른 숫자가 적힌 카드 N장이 있습니다. 두 장을 골라 더한 값이 정확히 S가 되는 경우는 몇 가지일까요? 고르는 순서는 생각하지 않습니다.</p><p><b>입력</b> 첫째 줄에 N과 S, 둘째 줄에 N개의 서로 다른 정수가 주어집니다. (1 ≤ N ≤ 1,000, 카드 숫자는 1 이상 100,000 이하)</p><p><b>출력</b> 합이 S가 되는 두 장의 경우의 수를 출력합니다.</p>",
   "examples": [
    [
     "6 10\n1 9 5 3 7 4",
     "2"
    ]
   ],
   "hints": "<ul><li>예시에서는 (1, 9)와 (3, 7)입니다. 5는 한 장뿐이라 5 + 5는 안 됩니다.</li><li>카드 x를 들었다면 필요한 짝은 <b>S - x</b> 하나로 정해집니다.</li><li>정렬하면 합을 키우거나 줄이는 방향을 알 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "모든 짝 확인",
     "code": "n, s = map(int, input().split())\ncards = list(map(int, input().split()))\ncount = 0\nfor i in range(n):\n    for j in range(i + 1, n):\n        if cards[i] + cards[j] == s:\n            count += 1\nprint(count)",
     "note": "<p><code>j</code>를 <code>i + 1</code>부터 시작해 같은 짝을 두 번 세지 않습니다. N이 1,000이면 약 50만 번이라 충분해요. 가장 먼저 떠올려야 할 풀이입니다.</p>"
    },
    {
     "title": "combinations",
     "code": "from itertools import combinations\n\nn, s = map(int, input().split())\ncards = map(int, input().split())\nprint(sum(a + b == s for a, b in combinations(cards, 2)))",
     "note": "<p>풀이 1과 같은 일을 하지만 번호를 다루지 않습니다. \"두 장을 고른다\"는 말이 <code>combinations(cards, 2)</code>로 바로 표현돼요. 세 장을 고르는 문제라면 2를 3으로 바꾸면 됩니다.</p>"
    },
    {
     "title": "집합에서 짝 찾기",
     "code": "n, s = map(int, input().split())\nseen = set()\ncount = 0\nfor card in map(int, input().split()):\n    if s - card in seen:\n        count += 1\n    seen.add(card)\nprint(count)",
     "note": "<p>카드를 한 장씩 보며, 필요한 짝이 <b>이미 나왔는지</b> 집합에서 확인합니다. 확인한 뒤에 자신을 넣으므로 자기 자신과 짝이 될 일도 없어요. N번만 반복하는 가장 빠른 풀이입니다.</p>"
    },
    {
     "title": "정렬과 투 포인터",
     "code": "n, s = map(int, input().split())\ncards = sorted(map(int, input().split()))\nleft, right = 0, n - 1\ncount = 0\nwhile left < right:\n    total = cards[left] + cards[right]\n    if total == s:\n        count += 1\n    if total <= s:\n        left += 1\n    else:\n        right -= 1\nprint(count)",
     "note": "<p>가장 작은 카드와 가장 큰 카드에서 출발합니다. 합이 작으면 왼쪽을 키우고, 크면 오른쪽을 줄여요. 정렬된 자료에서 합을 맞추는 대표 기법입니다.</p>"
    }
   ],
   "wrap": "<p>모든 짝을 보면 N × N번, 집합이나 투 포인터를 쓰면 훨씬 적게 일합니다. <b>\"필요한 짝은 무엇인가?\"</b>라고 거꾸로 묻는 습관을 들이세요.</p>",
   "more": "<p>세 장을 골라 합이 S가 되는 경우를 세어 보세요. 어떤 풀이를 고치는 것이 가장 쉬울까요?</p>",
   "fig": "",
   "tests": [
    [
     "6 10\n1 9 5 3 7 4",
     "2"
    ],
    [
     "1 2\n1",
     "0"
    ],
    [
     "2 3\n1 2",
     "1"
    ],
    [
     "5 100\n1 2 3 4 5",
     "0"
    ],
    [
     "8 9\n1 2 3 4 5 6 7 8",
     "4"
    ],
    [
     "3 10\n5 1 2",
     "0"
    ]
   ]
  },
  {
   "id": "64",
   "title": "체험 학습 출석 확인",
   "level": 2,
   "topic": "빠진 것 찾기",
   "body": "<p>1번부터 N번까지의 학생이 체험 학습 버스를 타면서 학생증을 찍었습니다. 실수로 여러 번 찍은 학생도 있습니다. 한 번도 찍지 않은 학생의 번호를 모두 찾으세요.</p><p><b>입력</b> 첫째 줄에 학생 수 N, 둘째 줄에 찍힌 번호들이 공백으로 주어집니다. (1 ≤ N ≤ 1,000, 찍힌 횟수는 1번 이상 3,000번 이하)</p><p><b>출력</b> 찍지 않은 학생의 번호를 작은 순서로 공백으로 구분해 출력합니다. 모두 찍었으면 <code>전원 출석</code>을 출력합니다.</p>",
   "examples": [
    [
     "6\n3 1 3 6 1",
     "2 4 5"
    ]
   ],
   "hints": "<ul><li>명단을 앞에 두고 찍힌 번호에 동그라미를 칩니다. 동그라미가 없는 번호가 답입니다.</li><li>같은 번호에 동그라미를 두 번 쳐도 결과는 같습니다.</li><li>번호가 1부터 시작하므로 칸을 N + 1개 만들면 번호를 그대로 쓸 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "출석표에 표시하기",
     "code": "n = int(input())\nhere = [False] * (n + 1)\nfor num in map(int, input().split()):\n    here[num] = True\nabsent = [i for i in range(1, n + 1) if not here[i]]\nprint(*absent or [\"전원 출석\"])",
     "note": "<p>번호를 리스트의 위치로 쓰는 방법입니다. 번호를 찾으러 다닐 필요 없이 바로 표시할 수 있어 빨라요. 0번 칸은 쓰지 않고 비워 둡니다.</p>"
    },
    {
     "title": "집합의 차이",
     "code": "n = int(input())\neveryone = set(range(1, n + 1))\ntapped = set(map(int, input().split()))\nabsent = sorted(everyone - tapped)\nprint(*absent or [\"전원 출석\"])",
     "note": "<p>전체에서 찍은 사람을 빼면 안 찍은 사람이 남습니다. 집합으로 바꾸는 순간 여러 번 찍은 기록도 하나로 정리돼요. 문장과 코드가 가장 가까운 풀이입니다.</p>"
    },
    {
     "title": "명단에서 지워 나가기",
     "code": "n = int(input())\nwaiting = dict.fromkeys(range(1, n + 1))\nfor num in map(int, input().split()):\n    waiting.pop(num, None)\nprint(*waiting or [\"전원 출석\"])",
     "note": "<p>기다리는 명단에서 찍은 학생을 하나씩 지웁니다. <code>pop(num, None)</code>은 이미 지운 번호가 또 나와도 오류를 내지 않아요. 딕셔너리는 넣은 순서를 지키므로 정렬하지 않아도 됩니다.</p>"
    },
    {
     "title": "정렬해서 빈틈 찾기",
     "code": "n = int(input())\nnums = sorted(map(int, input().split()))\nabsent = []\nexpect = 1\nfor num in nums + [n + 1]:\n    while expect < num:\n        absent.append(expect)\n        expect += 1\n    if expect == num:\n        expect += 1\nprint(*absent or [\"전원 출석\"])",
     "note": "<p>번호를 정렬하면 빠진 번호는 <b>빈틈</b>으로 나타납니다. 다음에 나올 번호를 기대하며 읽다가 건너뛴 만큼 기록해요. 끝에 N + 1을 붙여 마지막 빈틈도 놓치지 않습니다.</p>"
    }
   ],
   "wrap": "<p>\"빠진 것 찾기\"는 전체를 먼저 떠올리고 있는 것을 빼는 문제입니다. 번호가 1부터 N까지라면 <b>표시하는 리스트</b>도 집합만큼 좋은 도구입니다.</p>",
   "more": "<p>두 번 이상 찍은 학생의 번호를 찾으려면 어떤 자료구조가 어울릴까요?</p>",
   "fig": "",
   "tests": [
    [
     "6\n3 1 3 6 1",
     "2 4 5"
    ],
    [
     "3\n2 3 1",
     "전원 출석"
    ],
    [
     "1\n1",
     "전원 출석"
    ],
    [
     "5\n5",
     "1 2 3 4"
    ],
    [
     "5\n1 1 1",
     "2 3 4 5"
    ],
    [
     "4\n2 3",
     "1 4"
    ]
   ]
  },
  {
   "id": "71",
   "title": "청소 로봇의 도착 위치",
   "level": 2,
   "topic": "방향과 이동",
   "body": "<p>N × N 칸으로 된 교실의 왼쪽 위 (1, 1)에 청소 로봇이 오른쪽을 보고 서 있습니다. 명령 <code>F</code>는 보는 방향으로 한 칸 이동, <code>L</code>은 왼쪽으로 90도 회전, <code>R</code>은 오른쪽으로 90도 회전입니다. 벽에 막히면 <code>F</code>는 무시합니다. 로봇이 도착하는 칸은 어디일까요?</p><p><b>입력</b> 첫째 줄에 N, 둘째 줄에 명령 문자열이 주어집니다. (1 ≤ N ≤ 100, 명령은 1개 이상 1,000개 이하)</p><p><b>출력</b> 마지막 위치의 행과 열을 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "4\nFFRFLF",
     "2 4"
    ]
   ],
   "hints": "<ul><li>오른쪽 → 아래 → 왼쪽 → 위 순서로 번호를 붙이면 <code>R</code>은 +1, <code>L</code>은 -1입니다.</li><li>아래로 가면 <b>행이 커집니다</b>. 수학의 좌표평면과 방향이 다르니 주의하세요.</li><li>먼저 다음 칸을 계산하고, 교실 안일 때만 옮깁니다.</li></ul>",
   "solutions": [
    {
     "title": "방향마다 조건문",
     "code": "n = int(input())\nr, c, d = 1, 1, 0  # 0 오른쪽, 1 아래, 2 왼쪽, 3 위\nfor cmd in input().strip():\n    if cmd == \"R\":\n        d = (d + 1) % 4\n    elif cmd == \"L\":\n        d = (d - 1) % 4\n    elif d == 0 and c < n:\n        c += 1\n    elif d == 1 and r < n:\n        r += 1\n    elif d == 2 and c > 1:\n        c -= 1\n    elif d == 3 and r > 1:\n        r -= 1\nprint(r, c)",
     "note": "<p>방향을 0에서 3까지의 번호로 나타내고 경우마다 처리합니다. 벽에 막히면 어느 조건에도 걸리지 않아 자연스럽게 무시돼요.</p>"
    },
    {
     "title": "방향 배열",
     "code": "n = int(input())\nmoves = [(0, 1), (1, 0), (0, -1), (-1, 0)]\nr, c, d = 1, 1, 0\nfor cmd in input().strip():\n    if cmd == \"F\":\n        nr, nc = r + moves[d][0], c + moves[d][1]\n        if 1 <= nr <= n and 1 <= nc <= n:\n            r, c = nr, nc\n    else:\n        d = (d + (1 if cmd == \"R\" else -1)) % 4\nprint(r, c)",
     "note": "<p>방향마다 (행 변화, 열 변화)를 리스트에 담았습니다. 이동 코드가 하나로 합쳐져 대각선이 추가되어도 리스트만 늘리면 돼요. 격자 문제의 <b>표준 기법</b>입니다.</p>"
    },
    {
     "title": "회전을 좌표로 계산",
     "code": "n = int(input())\nr = c = 1\ndr, dc = 0, 1\nfor cmd in input().strip():\n    if cmd == \"R\":\n        dr, dc = dc, -dr\n    elif cmd == \"L\":\n        dr, dc = -dc, dr\n    else:\n        r = min(max(r + dr, 1), n)\n        c = min(max(c + dc, 1), n)\nprint(r, c)",
     "note": "<p>방향 (dr, dc)를 90도 돌리면 두 값이 자리를 바꾸고 하나의 부호가 바뀝니다. <code>min</code>과 <code>max</code>로 위치를 1과 N 사이에 붙잡아 두면 벽 처리도 끝나요.</p>"
    },
    {
     "title": "복소수로 평면 이동",
     "code": "n = int(input())\npos, way = 0j, 1 + 0j\nfor cmd in input().strip():\n    if cmd == \"R\":\n        way *= 1j\n    elif cmd == \"L\":\n        way *= -1j\n    else:\n        new = pos + way\n        if 0 <= new.real < n and 0 <= new.imag < n:\n            pos = new\nprint(int(pos.imag) + 1, int(pos.real) + 1)",
     "note": "<p>복소수 하나에 열(실수부)과 행(허수부)을 함께 담았습니다. <code>1j</code>를 곱하면 90도 회전이 돼요. 수학에서 배운 복소평면이 코드로 살아나는 재미있는 풀이입니다.</p>"
    }
   ],
   "wrap": "<p>격자 이동은 <b>풀이 2의 방향 배열</b>을 외워 두는 것이 가장 좋습니다. 항상 \"다음 칸 계산 → 범위 확인 → 이동\" 순서를 지키세요.</p>",
   "more": "<p>로봇이 지나간 서로 다른 칸의 수도 함께 구해 보세요. 집합이 도움이 됩니다.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 236\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>4×4 교실에서 로봇이 (1,1)에서 출발해 (2,4)에 도착하는 경로</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"236\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"70\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"118\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"166\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"214\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"70\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"118\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"166\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"214\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"70\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"118\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"166\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"214\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"70\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"118\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"166\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><rect x=\"214\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\"></text><line x1=\"94\" y1=\"46\" x2=\"142\" y2=\"46\" stroke=\"#FFD75E\" stroke-width=\"3.5\" marker-end=\"url(#aFFD75E)\"/><line x1=\"142\" y1=\"46\" x2=\"190\" y2=\"46\" stroke=\"#FFD75E\" stroke-width=\"3.5\" marker-end=\"url(#aFFD75E)\"/><line x1=\"190\" y1=\"46\" x2=\"190\" y2=\"94\" stroke=\"#FFD75E\" stroke-width=\"3.5\" marker-end=\"url(#aFFD75E)\"/><line x1=\"190\" y1=\"94\" x2=\"238\" y2=\"94\" stroke=\"#FFD75E\" stroke-width=\"3.5\" marker-end=\"url(#aFFD75E)\"/><circle cx=\"94\" cy=\"46\" r=\"9\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"238\" cy=\"94\" r=\"11\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"300\" y=\"52\" font-size=\"22\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">FFRFLF</text><text x=\"300\" y=\"88\" font-size=\"15\" fill=\"#9ADCF2\" text-anchor=\"start\" font-weight=\"600\">파랑: 출발 (1, 1), 오른쪽 보기</text><text x=\"300\" y=\"116\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">R: 오른쪽으로 90도 회전</text><text x=\"300\" y=\"142\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">L: 왼쪽으로 90도 회전</text><text x=\"300\" y=\"170\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">분홍: 도착 (2, 4)</text></svg>",
   "tests": [
    [
     "4\nFFRFLF",
     "2 4"
    ],
    [
     "1\nFRFLF",
     "1 1"
    ],
    [
     "3\nFFFFF",
     "1 3"
    ],
    [
     "5\nRFFLFFLF",
     "2 3"
    ],
    [
     "2\nLFLFRRFRF",
     "2 2"
    ],
    [
     "6\nFFRFFRFFRF",
     "2 1"
    ]
   ]
  },
  {
   "id": "72",
   "title": "보물 지도 돌리기",
   "level": 2,
   "topic": "격자 변환",
   "body": "<p>N × N 칸으로 된 보물 지도를 옆으로 잘못 들고 있었습니다. 지도를 <b>시계 방향으로 90도</b> 돌린 모습을 출력하세요.</p><p><b>입력</b> 첫째 줄에 N이 주어지고, 둘째 줄부터 N개의 줄에 지도가 길이 N인 문자열로 주어집니다. (1 ≤ N ≤ 100)</p><p><b>출력</b> 돌린 지도를 N개의 줄에 출력합니다.</p>",
   "examples": [
    [
     "3\nABC\nDEF\nGHI",
     "GDA\nHEB\nIFC"
    ]
   ],
   "hints": "<ul><li>돌린 지도의 첫 줄 <code>GDA</code>는 원래 지도의 첫 번째 <b>열을 아래에서 위로</b> 읽은 것입니다.</li><li>새 지도의 (r, c)에는 원래 지도의 (N - 1 - c, r)이 옵니다.</li><li>외우기 어렵다면 작은 3 × 3을 그려 모서리 하나만 따라가 보세요.</li></ul>",
   "solutions": [
    {
     "title": "빈 지도에 옮겨 적기",
     "code": "n = int(input())\ngrid = [input().strip() for _ in range(n)]\nresult = [[\"\"] * n for _ in range(n)]\nfor r in range(n):\n    for c in range(n):\n        result[c][n - 1 - r] = grid[r][c]\nfor row in result:\n    print(\"\".join(row))",
     "note": "<p>(r, c)의 글자는 새 지도의 (c, N - 1 - r)로 이동합니다. 빈 2차원 리스트는 꼭 <code>[[\"\"] * n for _ in range(n)]</code>으로 만드세요. <code>[[\"\"] * n] * n</code>은 모든 줄이 같은 리스트가 되어 버립니다.</p>"
    },
    {
     "title": "컴프리헨션으로 읽어 오기",
     "code": "n = int(input())\ngrid = [input().strip() for _ in range(n)]\nfor c in range(n):\n    print(\"\".join(grid[r][c]\n                  for r in range(n - 1, -1, -1)))",
     "note": "<p>새 지도를 저장하지 않고, 각 열을 아래에서 위로 읽어 바로 출력합니다. \"새 지도의 한 줄은 원래 지도의 한 열\"이라는 관찰이 그대로 담겼어요.</p>"
    },
    {
     "title": "뒤집고 zip",
     "code": "n = int(input())\ngrid = [input().strip() for _ in range(n)]\nfor row in zip(*grid[::-1]):\n    print(\"\".join(row))",
     "note": "<p><code>grid[::-1]</code>로 줄의 순서를 뒤집고 <code>zip(*…)</code>으로 행과 열을 바꾸면 시계 방향 회전이 됩니다. 파이썬 사용자들이 즐겨 쓰는 관용구이니 꼭 익혀 두세요.</p>"
    },
    {
     "title": "줄을 하나씩 앞에 붙이기",
     "code": "n = int(input())\ncolumns = [\"\"] * n\nfor _ in range(n):\n    row = input().strip()\n    columns = [ch + old for ch, old in zip(row, columns)]\nprint(*columns, sep=\"\\n\")",
     "note": "<p>지도를 한 줄 읽을 때마다 각 글자를 새 지도 줄의 <b>맨 앞</b>에 붙입니다. 나중에 읽은 아랫줄이 앞으로 오므로 저절로 회전돼요. 전체 지도를 저장하지 않아도 됩니다.</p>"
    }
   ],
   "wrap": "<p>좌표식이 헷갈리면 <b>모서리 한 칸</b>을 따라가며 확인하세요. 실전에서는 풀이 3의 <code>zip(*grid[::-1])</code>이 가장 빠르고 안전합니다.</p>",
   "more": "<p>시계 반대 방향으로 90도 돌리려면 무엇을 바꿔야 할까요? 180도도 해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 222\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>3×3 지도를 시계 방향으로 90도 돌리면 첫 번째 열이 첫 번째 줄이 되는 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"222\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"50\" y=\"32\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"76\" y=\"65\" font-size=\"22\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"102\" y=\"32\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"128\" y=\"65\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"154\" y=\"32\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"180\" y=\"65\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">C</text><rect x=\"50\" y=\"84\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"76\" y=\"117\" font-size=\"22\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">D</text><rect x=\"102\" y=\"84\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"128\" y=\"117\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">E</text><rect x=\"154\" y=\"84\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"180\" y=\"117\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">F</text><rect x=\"50\" y=\"136\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"76\" y=\"169\" font-size=\"22\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">G</text><rect x=\"102\" y=\"136\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"128\" y=\"169\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">H</text><rect x=\"154\" y=\"136\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"180\" y=\"169\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">I</text><rect x=\"354\" y=\"32\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"380\" y=\"65\" font-size=\"22\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">G</text><rect x=\"406\" y=\"32\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"432\" y=\"65\" font-size=\"22\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">D</text><rect x=\"458\" y=\"32\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"484\" y=\"65\" font-size=\"22\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"354\" y=\"84\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"380\" y=\"117\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">H</text><rect x=\"406\" y=\"84\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"432\" y=\"117\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">E</text><rect x=\"458\" y=\"84\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"484\" y=\"117\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"354\" y=\"136\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"380\" y=\"169\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">I</text><rect x=\"406\" y=\"136\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"432\" y=\"169\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">F</text><rect x=\"458\" y=\"136\" width=\"52\" height=\"52\" rx=\"0\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"484\" y=\"169\" font-size=\"22\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">C</text><path d=\"M226 124 Q280 62 334 104\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"4\" marker-end=\"url(#aFFD75E)\"/><text x=\"280\" y=\"146\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">시계 방향</text><text x=\"280\" y=\"168\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">90도</text></svg>",
   "tests": [
    [
     "3\nABC\nDEF\nGHI",
     "GDA\nHEB\nIFC"
    ],
    [
     "1\nX",
     "X"
    ],
    [
     "2\n#.\n.#",
     ".#\n#."
    ],
    [
     "4\nS...\n.##.\n..#.\n...E",
     "...S\n..#.\n.##.\nE..."
    ],
    [
     "5\nABCDE\nFGHIJ\nKLMNO\nPQRST\nUVWXY",
     "UPKFA\nVQLGB\nWRMHC\nXSNID\nYTOJE"
    ]
   ]
  },
  {
   "id": "73",
   "title": "가장 햇빛이 좋은 꽃밭",
   "level": 3,
   "topic": "구역의 합",
   "body": "<p>N × N 칸으로 나눈 운동장의 칸마다 햇빛 점수가 있습니다. K × K 크기의 정사각형 꽃밭을 만들 때, 꽃밭 안 햇빛 점수의 합은 최대 얼마일까요?</p><p><b>입력</b> 첫째 줄에 N과 K, 둘째 줄부터 N개의 줄에 햇빛 점수가 공백으로 주어집니다. (1 ≤ K ≤ N ≤ 30, 0 ≤ 점수 ≤ 100)</p><p><b>출력</b> 가능한 가장 큰 합을 출력합니다.</p>",
   "examples": [
    [
     "4 2\n1 2 0 3\n4 5 1 2\n0 7 8 1\n3 1 6 2",
     "22"
    ]
   ],
   "hints": "<ul><li>꽃밭의 <b>왼쪽 위 칸</b>을 정하면 꽃밭 전체가 정해집니다.</li><li>왼쪽 위 칸이 될 수 있는 행과 열은 각각 0부터 N - K까지입니다.</li><li>꽃밭을 한 칸 옮기면 대부분의 칸이 겹칩니다. 겹치는 계산을 줄일 수 있을까요?</li></ul>",
   "solutions": [
    {
     "title": "네 번 겹친 반복문",
     "code": "n, k = map(int, input().split())\nsun = [list(map(int, input().split())) for _ in range(n)]\nbest = 0\nfor r in range(n - k + 1):\n    for c in range(n - k + 1):\n        total = 0\n        for i in range(k):\n            for j in range(k):\n                total += sun[r + i][c + j]\n        best = max(best, total)\nprint(best)",
     "note": "<p>바깥의 두 반복문은 꽃밭의 위치, 안쪽의 두 반복문은 꽃밭 안의 칸을 정합니다. 범위의 끝 <code>n - k + 1</code>이 가장 틀리기 쉬운 부분이에요.</p>"
    },
    {
     "title": "슬라이싱과 sum",
     "code": "n, k = map(int, input().split())\nsun = [list(map(int, input().split())) for _ in range(n)]\nprint(max(sum(sum(row[c:c + k]) for row in sun[r:r + k])\n          for r in range(n - k + 1)\n          for c in range(n - k + 1)))",
     "note": "<p><code>sun[r:r + k]</code>는 꽃밭에 걸친 줄들, <code>row[c:c + k]</code>는 그 줄에서 꽃밭에 속한 부분입니다. 안쪽 반복문이 <code>sum</code>으로 바뀌어 짧고 빨라졌어요.</p>"
    },
    {
     "title": "세로로 먼저 더하기",
     "code": "n, k = map(int, input().split())\nsun = [list(map(int, input().split())) for _ in range(n)]\nbest = 0\nfor r in range(n - k + 1):\n    cols = [sum(col) for col in zip(*sun[r:r + k])]\n    total = sum(cols[:k])\n    best = max(best, total)\n    for c in range(k, n):\n        total += cols[c] - cols[c - k]\n        best = max(best, total)\nprint(best)",
     "note": "<p>K개의 줄을 세로로 더해 한 줄로 만든 뒤 창문을 옆으로 밉니다. 새로 들어온 열을 더하고 빠진 열을 빼면 돼요. 이 기법을 <b>슬라이딩 윈도</b>라고 합니다.</p>"
    },
    {
     "title": "2차원 누적 합",
     "code": "n, k = map(int, input().split())\nacc = [[0] * (n + 1) for _ in range(n + 1)]\nfor r in range(1, n + 1):\n    row = list(map(int, input().split()))\n    for c in range(1, n + 1):\n        acc[r][c] = (row[c - 1] + acc[r - 1][c]\n                     + acc[r][c - 1] - acc[r - 1][c - 1])\nprint(max(acc[r][c] - acc[r - k][c]\n          - acc[r][c - k] + acc[r - k][c - k]\n          for r in range(k, n + 1) for c in range(k, n + 1)))",
     "note": "<p><code>acc[r][c]</code>는 왼쪽 위 모서리부터 그 칸까지의 합입니다. 두 번 뺀 모서리를 한 번 더해 주면 어떤 구역의 합도 덧셈과 뺄셈 세 번으로 구해요. 구역을 수없이 묻는 문제의 해결사입니다.</p>"
    }
   ],
   "wrap": "<p>먼저 풀이 1로 정답을 확인하고, 느리면 <b>겹치는 계산</b>을 줄이세요. 크기가 고정된 창은 풀이 3, 크기가 제각각인 질문은 풀이 4가 어울립니다.</p>",
   "more": "<p>가장 큰 합이 여러 곳에서 나온다면 가장 위쪽, 그다음 가장 왼쪽 꽃밭의 위치를 출력해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 236\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>4×4 햇빛 점수표에서 합이 22인 2×2 꽃밭을 표시한 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"236\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"70\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"118\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">2</text><rect x=\"166\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"214\" y=\"22\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"52\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3</text><rect x=\"70\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">4</text><rect x=\"118\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">5</text><rect x=\"166\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"214\" y=\"70\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"100\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">2</text><rect x=\"70\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"118\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#8A7420\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">7</text><rect x=\"166\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#8A7420\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">8</text><rect x=\"214\" y=\"118\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"148\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"70\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"94\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3</text><rect x=\"118\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#8A7420\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"142\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"166\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#8A7420\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"190\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">6</text><rect x=\"214\" y=\"166\" width=\"48\" height=\"48\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><text x=\"238\" y=\"196\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">2</text><rect x=\"118\" y=\"118\" width=\"96\" height=\"96\" rx=\"4\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"4\"/><rect x=\"70\" y=\"22\" width=\"96\" height=\"96\" rx=\"4\" fill=\"none\" stroke=\"#9ADCF2\" stroke-width=\"3\" stroke-dasharray=\"7 5\"/><text x=\"310\" y=\"70\" font-size=\"17\" fill=\"#9ADCF2\" text-anchor=\"start\" font-weight=\"600\">1 + 2 + 4 + 5 = 12</text><text x=\"310\" y=\"156\" font-size=\"17\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">7 + 8 + 1 + 6 = 22</text><text x=\"310\" y=\"182\" font-size=\"15\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">가장 큰 합</text></svg>",
   "tests": [
    [
     "4 2\n1 2 0 3\n4 5 1 2\n0 7 8 1\n3 1 6 2",
     "22"
    ],
    [
     "1 1\n7",
     "7"
    ],
    [
     "3 3\n1 2 3\n4 5 6\n7 8 9",
     "45"
    ],
    [
     "3 1\n1 2 3\n9 5 6\n7 8 0",
     "9"
    ],
    [
     "5 3\n0 0 0 0 9\n0 1 1 1 9\n0 1 1 1 9\n0 1 1 1 0\n5 0 0 0 0",
     "31"
    ],
    [
     "2 2\n0 0\n0 0",
     "0"
    ]
   ]
  },
  {
   "id": "74",
   "title": "십자 전등 스위치",
   "level": 3,
   "topic": "격자 상태 바꾸기",
   "body": "<p>N × N 칸의 벽마다 전등이 하나씩 있고, 처음에는 모두 꺼져 있습니다. 어떤 칸의 스위치를 누르면 그 칸과 위, 아래, 왼쪽, 오른쪽 전등의 상태가 반대로 바뀝니다. 스위치를 M번 누른 뒤 켜져 있는 전등은 몇 개일까요?</p><p><b>입력</b> 첫째 줄에 N과 M, 둘째 줄부터 M개의 줄에 누른 칸의 행과 열이 주어집니다. (1 ≤ N ≤ 100, 1 ≤ M ≤ 1,000, 행과 열은 1부터 셉니다.)</p><p><b>출력</b> 켜져 있는 전등의 수를 출력합니다.</p>",
   "examples": [
    [
     "4 2\n2 2\n2 3",
     "6"
    ]
   ],
   "hints": "<ul><li>(2, 2)를 누르면 5개가 켜집니다. 이어서 (2, 3)을 누르면 겹치는 두 칸은 꺼집니다.</li><li>벽 밖에는 전등이 없으니 범위를 확인해야 합니다.</li><li>두 번 바뀌면 원래대로 돌아옵니다. <b>홀수 번 바뀐 칸만</b> 켜져 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "다섯 칸을 하나씩 바꾸기",
     "code": "n, m = map(int, input().split())\non = [[False] * n for _ in range(n)]\nfor _ in range(m):\n    r, c = map(int, input().split())\n    r, c = r - 1, c - 1\n    on[r][c] = not on[r][c]\n    if r > 0:\n        on[r - 1][c] = not on[r - 1][c]\n    if r < n - 1:\n        on[r + 1][c] = not on[r + 1][c]\n    if c > 0:\n        on[r][c - 1] = not on[r][c - 1]\n    if c < n - 1:\n        on[r][c + 1] = not on[r][c + 1]\nprint(sum(map(sum, on)))",
     "note": "<p>가운데와 네 방향을 차례로 처리하고, 방향마다 벽 안인지 확인합니다. 이해하기 쉽지만 비슷한 줄이 반복돼요. 반복되는 코드는 데이터로 바꿀 수 있다는 신호입니다.</p>"
    },
    {
     "title": "방향 목록으로 묶기",
     "code": "CROSS = [(0, 0), (-1, 0), (1, 0), (0, -1), (0, 1)]\n\nn, m = map(int, input().split())\non = [[0] * n for _ in range(n)]\nfor _ in range(m):\n    r, c = map(int, input().split())\n    for dr, dc in CROSS:\n        nr, nc = r - 1 + dr, c - 1 + dc\n        if 0 <= nr < n and 0 <= nc < n:\n            on[nr][nc] ^= 1\nprint(sum(map(sum, on)))",
     "note": "<p>바뀌는 다섯 칸을 목록으로 만들어 반복문 하나로 처리합니다. <code>^= 1</code>은 0을 1로, 1을 0으로 뒤집는 연산이에요. 십자 모양이 바뀌어도 목록만 고치면 됩니다.</p>"
    },
    {
     "title": "켜진 칸의 집합",
     "code": "n, m = map(int, input().split())\non = set()\nfor _ in range(m):\n    r, c = map(int, input().split())\n    on ^= {(r, c), (r - 1, c), (r + 1, c),\n           (r, c - 1), (r, c + 1)}\nprint(sum(1 <= r <= n and 1 <= c <= n for r, c in on))",
     "note": "<p>켜진 칸의 좌표만 집합에 담습니다. <code>^=</code>는 없던 것은 넣고 있던 것은 빼므로 전등을 뒤집는 것과 똑같아요. 벽 밖의 칸은 마지막에 세지 않으면 됩니다.</p>"
    },
    {
     "title": "바뀐 횟수 세기",
     "code": "from collections import Counter\n\nn, m = map(int, input().split())\nflips = Counter()\nfor _ in range(m):\n    r, c = map(int, input().split())\n    flips.update([(r, c), (r - 1, c), (r + 1, c),\n                  (r, c - 1), (r, c + 1)])\nprint(sum(cnt % 2 for (r, c), cnt in flips.items()\n          if 1 <= r <= n and 1 <= c <= n))",
     "note": "<p>상태를 바꾸지 않고 칸마다 바뀐 횟수만 셉니다. 횟수가 홀수면 켜져 있어요. 누르는 순서가 답에 영향을 주지 않는다는 사실을 이용한 풀이입니다.</p>"
    }
   ],
   "wrap": "<p>\"뒤집기\"는 <b>홀짝</b>의 문제입니다. 순서가 중요한지 먼저 따져 보면, 모든 과정을 흉내 내지 않고 횟수만 세어도 될 때가 있습니다.</p>",
   "more": "<p>대각선 네 칸까지 함께 바뀌는 스위치라면 풀이 2에서 무엇을 고쳐야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 238\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>4×4 전등에서 (2,2)를 누르면 5개, 이어서 (2,3)을 누르면 6개가 켜진 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"238\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"50\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"71\" cy=\"43\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"92\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"113\" cy=\"43\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"134\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"155\" cy=\"43\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"176\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"197\" cy=\"43\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"50\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"71\" cy=\"85\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"92\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"113\" cy=\"85\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"95\" y=\"67\" width=\"36\" height=\"36\" rx=\"6\" fill=\"none\" stroke=\"#FF9C94\" stroke-width=\"3\"/><rect x=\"134\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"155\" cy=\"85\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"176\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"197\" cy=\"85\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"50\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"71\" cy=\"127\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"92\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"113\" cy=\"127\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"134\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"155\" cy=\"127\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"176\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"197\" cy=\"127\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"50\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"71\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"92\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"113\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"134\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"155\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"176\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"197\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"342\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"363\" cy=\"43\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"384\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"405\" cy=\"43\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"426\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"447\" cy=\"43\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"468\" y=\"22\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"489\" cy=\"43\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"342\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"363\" cy=\"85\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"384\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"405\" cy=\"85\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"426\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"447\" cy=\"85\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"429\" y=\"67\" width=\"36\" height=\"36\" rx=\"6\" fill=\"none\" stroke=\"#FF9C94\" stroke-width=\"3\"/><rect x=\"468\" y=\"64\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"489\" cy=\"85\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"342\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"363\" cy=\"127\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"384\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"405\" cy=\"127\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"426\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"447\" cy=\"127\" r=\"12\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><rect x=\"468\" y=\"106\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"489\" cy=\"127\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"342\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"363\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"384\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"405\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"426\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"447\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><rect x=\"468\" y=\"148\" width=\"42\" height=\"42\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"489\" cy=\"169\" r=\"12\" fill=\"#1F4B3F\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><line x1=\"236\" y1=\"106\" x2=\"322\" y2=\"106\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><text x=\"134\" y=\"218\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">(2, 2)를 누름: 5개</text><text x=\"426\" y=\"218\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">(2, 3)을 누름: 6개</text></svg>",
   "tests": [
    [
     "4 2\n2 2\n2 3",
     "6"
    ],
    [
     "1 1\n1 1",
     "1"
    ],
    [
     "1 2\n1 1\n1 1",
     "0"
    ],
    [
     "3 1\n1 1",
     "3"
    ],
    [
     "3 3\n1 1\n2 2\n3 3",
     "3"
    ],
    [
     "5 4\n1 5\n5 1\n3 3\n3 3",
     "6"
    ]
   ]
  },
  {
   "id": "81",
   "title": "강당 예약 최대로 받기",
   "level": 3,
   "topic": "탐욕법",
   "body": "<p>학교 강당에 예약 신청 N개가 들어왔습니다. 신청마다 시작 시각과 끝 시각이 있고, 강당은 한 번에 한 팀만 쓸 수 있습니다. 앞 팀이 끝나는 시각에 다음 팀이 바로 시작해도 됩니다. 최대 몇 팀까지 받을 수 있을까요?</p><p><b>입력</b> 첫째 줄에 N, 둘째 줄부터 N개의 줄에 시작 시각 S와 끝 시각 E가 주어집니다. (1 ≤ N ≤ 1,000, 0 ≤ S &lt; E ≤ 100,000)</p><p><b>출력</b> 받을 수 있는 최대 팀 수를 출력합니다.</p>",
   "examples": [
    [
     "5\n1 4\n3 5\n0 6\n5 7\n6 9",
     "2"
    ]
   ],
   "hints": "<ul><li>일찍 시작하는 팀을 먼저 받으면 어떨까요? (0, 6)처럼 긴 예약이 강당을 막아 버립니다.</li><li><b>가장 일찍 끝나는 팀</b>을 받으면 남은 시간이 가장 많아집니다.</li><li>지금 가장 좋은 선택을 반복해 답을 구하는 방법을 탐욕법이라고 합니다.</li></ul>",
   "solutions": [
    {
     "title": "끝나는 시각으로 정렬",
     "code": "n = int(input())\nteams = [tuple(map(int, input().split())) for _ in range(n)]\nteams.sort(key=lambda team: team[1])\ncount = now = 0\nfor start, end in teams:\n    if start >= now:\n        count += 1\n        now = end\nprint(count)",
     "note": "<p>일찍 끝나는 순서로 보며, 강당이 비어 있으면 받습니다. 가장 일찍 끝나는 팀을 골라서 손해 볼 일이 없다는 것이 핵심이에요. 정렬만 하면 한 번 훑고 끝납니다.</p>"
    },
    {
     "title": "고르고 지우기 반복",
     "code": "n = int(input())\nteams = [tuple(map(int, input().split())) for _ in range(n)]\ncount = 0\nwhile teams:\n    _, end = min(teams, key=lambda team: team[1])\n    count += 1\n    teams = [t for t in teams if t[0] >= end]\nprint(count)",
     "note": "<p>가장 일찍 끝나는 팀을 고르고, 겹치는 팀을 모두 지우는 과정을 반복합니다. 손으로 푸는 방법과 똑같아서 원리를 이해하기 좋아요.</p>"
    },
    {
     "title": "거꾸로 생각하기",
     "code": "n = int(input())\nteams = [tuple(map(int, input().split())) for _ in range(n)]\ncount, limit = 0, float(\"inf\")\nfor start, end in sorted(teams, reverse=True):\n    if end <= limit:\n        count += 1\n        limit = start\nprint(count)",
     "note": "<p>하루의 끝에서부터 거꾸로 채웁니다. 이때는 <b>가장 늦게 시작하는 팀</b>이 앞쪽 시간을 가장 많이 남겨 줘요. 시간을 뒤집어도 같은 논리가 통한다는 것을 보여 줍니다.</p>"
    },
    {
     "title": "동적 계획법과 이분 탐색",
     "code": "from bisect import bisect_right\n\nn = int(input())\nteams = [tuple(map(int, input().split())) for _ in range(n)]\nteams.sort(key=lambda team: team[1])\nends = [end for _, end in teams]\nbest = [0] * (n + 1)\nfor i, (start, _) in enumerate(teams):\n    before = bisect_right(ends, start)\n    best[i + 1] = max(best[i], best[before] + 1)\nprint(best[n])",
     "note": "<p>팀마다 \"받지 않는다\"와 \"받는다\" 중 좋은 쪽을 고릅니다. <code>before</code>는 이 팀이 시작하기 전에 끝나는 팀의 수예요. 팀마다 점수가 달라지면 탐욕법은 틀리지만, 이 풀이는 <code>+ 1</code>을 점수로 바꾸면 됩니다.</p>"
    }
   ],
   "wrap": "<p>탐욕법은 <b>왜 그 선택이 손해가 아닌지</b> 설명할 수 있어야 합니다. 작은 반례를 찾아보고, 반례가 나오면 동적 계획법으로 넘어가세요.</p>",
   "more": "<p>팀마다 점수가 있어 점수의 합을 최대로 해야 한다면 풀이 4를 어떻게 고칠까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 224\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>강당 예약 다섯 개의 시간 막대. 1~4시와 5~7시를 고르면 두 팀</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"224\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"102\" y=\"20\" width=\"156\" height=\"24\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2\"/><text x=\"180\" y=\"37\" font-size=\"13\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1시~4시</text><rect x=\"206\" y=\"52\" width=\"104\" height=\"24\" rx=\"5\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"2\"/><text x=\"258\" y=\"69\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3시~5시</text><rect x=\"50\" y=\"84\" width=\"312\" height=\"24\" rx=\"5\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"2\"/><text x=\"206\" y=\"101\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0시~6시</text><rect x=\"310\" y=\"116\" width=\"104\" height=\"24\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#FFD75E\" stroke-width=\"2\"/><text x=\"362\" y=\"133\" font-size=\"13\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">5시~7시</text><rect x=\"362\" y=\"148\" width=\"156\" height=\"24\" rx=\"5\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"2\"/><text x=\"440\" y=\"165\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">6시~9시</text><line x1=\"50\" y1=\"188\" x2=\"518\" y2=\"188\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"184\" x2=\"50\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"50\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><line x1=\"102\" y1=\"184\" x2=\"102\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"102\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1</text><line x1=\"154\" y1=\"184\" x2=\"154\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"154\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">2</text><line x1=\"206\" y1=\"184\" x2=\"206\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"206\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3</text><line x1=\"258\" y1=\"184\" x2=\"258\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"258\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">4</text><line x1=\"310\" y1=\"184\" x2=\"310\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"310\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">5</text><line x1=\"362\" y1=\"184\" x2=\"362\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"362\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">6</text><line x1=\"414\" y1=\"184\" x2=\"414\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"414\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">7</text><line x1=\"466\" y1=\"184\" x2=\"466\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"466\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">8</text><line x1=\"518\" y1=\"184\" x2=\"518\" y2=\"192\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"518\" y=\"210\" font-size=\"13\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">9</text></svg>",
   "tests": [
    [
     "5\n1 4\n3 5\n0 6\n5 7\n6 9",
     "2"
    ],
    [
     "1\n0 1",
     "1"
    ],
    [
     "3\n1 2\n2 3\n3 4",
     "3"
    ],
    [
     "4\n0 10\n1 2\n3 4\n5 6",
     "3"
    ],
    [
     "3\n1 5\n1 5\n1 5",
     "1"
    ],
    [
     "6\n0 3\n2 5\n4 7\n6 9\n8 11\n10 13",
     "3"
    ]
   ]
  },
  {
   "id": "82",
   "title": "부서진 징검다리",
   "level": 3,
   "topic": "동적 계획법",
   "body": "<p>징검다리를 건너려고 합니다. 한 번에 한 칸 또는 두 칸을 갈 수 있지만, 부서진 돌은 밟을 수 없습니다. 출발 지점은 첫 번째 돌 바로 앞이고, 마지막 돌을 밟으면 도착입니다. 건너는 방법은 모두 몇 가지일까요?</p><p><b>입력</b> 첫째 줄에 돌의 상태가 문자열로 주어집니다. <code>O</code>는 멀쩡한 돌, <code>X</code>는 부서진 돌입니다. 길이는 1 이상 60 이하이고 마지막 돌은 항상 <code>O</code>입니다.</p><p><b>출력</b> 마지막 돌에 도착하는 방법의 수를 출력합니다. 건널 수 없으면 0을 출력합니다.</p>",
   "examples": [
    [
     "OOXOO",
     "2"
    ]
   ],
   "hints": "<ul><li>어떤 돌에 오는 방법은 <b>한 칸 전</b>에서 오거나 <b>두 칸 전</b>에서 오는 것뿐입니다.</li><li>그래서 (이 돌의 방법 수) = (한 칸 전) + (두 칸 전)입니다.</li><li>부서진 돌은 방법의 수가 0입니다. 출발 지점은 1가지로 시작합니다.</li></ul>",
   "solutions": [
    {
     "title": "앞에서부터 표 채우기",
     "code": "stones = input().strip()\nn = len(stones)\nways = [0] * (n + 1)\nways[0] = 1\nfor i in range(1, n + 1):\n    if stones[i - 1] == \"O\":\n        ways[i] = ways[i - 1]\n        if i >= 2:\n            ways[i] += ways[i - 2]\nprint(ways[n])",
     "note": "<p><code>ways[i]</code>는 i번째 돌까지 오는 방법의 수입니다. 작은 문제의 답을 표에 적어 두고 다음 답을 만드는 방법을 <b>동적 계획법</b>이라고 해요. 부서진 돌은 0으로 남습니다.</p>"
    },
    {
     "title": "재귀와 기억하기",
     "code": "from functools import lru_cache\n\nstones = \" \" + input().strip()\n\n\n@lru_cache(maxsize=None)\ndef ways(i):\n    if i == 0:\n        return 1\n    if i < 0 or stones[i] == \"X\":\n        return 0\n    return ways(i - 1) + ways(i - 2)\n\n\nprint(ways(len(stones) - 1))",
     "note": "<p>점화식을 함수로 그대로 옮겼습니다. <code>@lru_cache</code>는 한 번 구한 답을 기억해 두는 장식이에요. 이 한 줄이 없으면 같은 계산을 끝없이 반복해 시간 초과가 납니다.</p>"
    },
    {
     "title": "변수 두 개만 사용",
     "code": "before, now = 0, 1\nfor stone in input().strip():\n    before, now = now, (before + now if stone == \"O\" else 0)\nprint(now)",
     "note": "<p>다음 값을 구하는 데 필요한 것은 바로 앞의 두 값뿐입니다. 그래서 표 전체 대신 변수 두 개만 들고 갑니다. 동시 대입 덕분에 임시 변수도 필요 없어요.</p>"
    },
    {
     "title": "앞으로 나눠 주기",
     "code": "from collections import defaultdict\n\nstones = input().strip()\nways = defaultdict(int, {0: 1})\nfor i in range(len(stones)):\n    for jump in (1, 2):\n        nxt = i + jump\n        if nxt <= len(stones) and stones[nxt - 1] == \"O\":\n            ways[nxt] += ways[i]\nprint(ways[len(stones)])",
     "note": "<p>\"어디에서 왔나\"가 아니라 \"어디로 갈 수 있나\"를 생각합니다. 지금 위치의 방법 수를 갈 수 있는 돌에 더해 줘요. 세 칸 점프가 추가되면 <code>(1, 2, 3)</code>으로만 바꾸면 됩니다.</p>"
    }
   ],
   "wrap": "<p>동적 계획법은 <b>표의 의미</b>를 한 문장으로 정하는 것에서 시작합니다. 그다음 \"바로 앞 단계와 어떤 관계인가?\"를 물어보세요. 막히면 작은 경우를 손으로 채워 보면 됩니다.</p>",
   "more": "<p>세 칸까지 뛸 수 있다면 네 가지 풀이를 각각 어떻게 바꿔야 하는지 비교해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 188\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>세 번째 돌이 부서진 징검다리와 각 돌에 오는 방법의 수</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"188\" rx=\"14\" fill=\"#1F4B3F\"/><path d=\"M0 96 Q70 84 140 96 T280 96 T420 96 T560 96 V200 H0Z\" fill=\"#2C6B78\" stroke=\"#9ADCF2\" stroke-width=\"0\"/><rect x=\"10\" y=\"92\" width=\"78\" height=\"40\" rx=\"4\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"49\" y=\"118\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">출발</text><ellipse cx=\"140\" cy=\"112\" rx=\"30\" ry=\"15\" fill=\"#F6F3E7\"/><text x=\"140\" y=\"118\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><ellipse cx=\"220\" cy=\"112\" rx=\"30\" ry=\"15\" fill=\"#F6F3E7\"/><text x=\"220\" y=\"118\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">2</text><ellipse cx=\"300\" cy=\"112\" rx=\"28\" ry=\"13\" fill=\"none\" stroke=\"#FF9C94\" stroke-width=\"2.5\" stroke-dasharray=\"5 5\"/><text x=\"300\" y=\"118\" font-size=\"17\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">X</text><ellipse cx=\"380\" cy=\"112\" rx=\"30\" ry=\"15\" fill=\"#F6F3E7\"/><text x=\"380\" y=\"118\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">4</text><ellipse cx=\"460\" cy=\"112\" rx=\"30\" ry=\"15\" fill=\"#F6F3E7\"/><text x=\"460\" y=\"118\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">5</text><text x=\"50\" y=\"166\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">1가지</text><text x=\"140\" y=\"166\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">1가지</text><text x=\"220\" y=\"166\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2가지</text><text x=\"300\" y=\"166\" font-size=\"16\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">0가지</text><text x=\"380\" y=\"166\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2가지</text><text x=\"460\" y=\"166\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2가지</text><path d=\"M226 92 Q300 34 374 90\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><path d=\"M146 92 Q180 60 214 90\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\" marker-end=\"url(#aF6F3E7)\"/><path d=\"M386 92 Q420 60 454 90\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\" marker-end=\"url(#aF6F3E7)\"/><path d=\"M60 88 Q138 24 212 88\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\" marker-end=\"url(#aF6F3E7)\"/><path d=\"M60 88 Q96 64 134 90\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\" marker-end=\"url(#aF6F3E7)\"/></svg>",
   "tests": [
    [
     "OOXOO",
     "2"
    ],
    [
     "O",
     "1"
    ],
    [
     "OOO",
     "3"
    ],
    [
     "XO",
     "1"
    ],
    [
     "XXO",
     "0"
    ],
    [
     "OXOXO",
     "1"
    ],
    [
     "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
     "2504730781961"
    ]
   ]
  },
  {
   "id": "83",
   "title": "지하 기지 탈출",
   "level": 3,
   "topic": "그래프와 최단 거리",
   "body": "<p>지하 기지에는 1번부터 N번까지 방이 있고, 방과 방을 잇는 통로 M개가 있습니다. 통로는 양쪽으로 다닐 수 있습니다. 1번 방에서 출발해 N번 방까지 가려면 통로를 최소 몇 개 지나야 할까요?</p><p><b>입력</b> 첫째 줄에 N과 M, 둘째 줄부터 M개의 줄에 통로로 이어진 두 방의 번호가 주어집니다. (2 ≤ N ≤ 200, 0 ≤ M ≤ 1,000)</p><p><b>출력</b> 지나야 하는 통로의 최소 개수를 출력합니다. 갈 수 없으면 -1을 출력합니다.</p>",
   "examples": [
    [
     "6 7\n1 2\n1 3\n2 4\n3 4\n3 5\n4 6\n5 6",
     "3"
    ]
   ],
   "hints": "<ul><li>1번 방에서 한 번에 갈 수 있는 방은 2번과 3번, 두 번에 갈 수 있는 방은 4번과 5번입니다.</li><li>이렇게 <b>가까운 방부터 물결처럼</b> 퍼져 나가면, 처음 도착한 순간이 가장 빠른 길입니다.</li><li>이미 간 방에 다시 가지 않도록 표시해 두어야 합니다.</li></ul>",
   "solutions": [
    {
     "title": "큐를 이용한 너비 우선 탐색",
     "code": "from collections import deque\n\nn, m = map(int, input().split())\ngraph = [[] for _ in range(n + 1)]\nfor _ in range(m):\n    a, b = map(int, input().split())\n    graph[a].append(b)\n    graph[b].append(a)\n\ndist = [-1] * (n + 1)\ndist[1] = 0\nqueue = deque([1])\nwhile queue:\n    room = queue.popleft()\n    for nxt in graph[room]:\n        if dist[nxt] == -1:\n            dist[nxt] = dist[room] + 1\n            queue.append(nxt)\nprint(dist[n])",
     "note": "<p>먼저 발견한 방을 먼저 살피도록 큐를 씁니다. <code>dist</code>가 -1이면 아직 가지 않은 방이므로 방문 표시까지 겸해요. 끝까지 도착하지 못하면 -1이 그대로 출력됩니다.</p>"
    },
    {
     "title": "집합으로 물결 퍼뜨리기",
     "code": "n, m = map(int, input().split())\ngraph = {room: set() for room in range(1, n + 1)}\nfor _ in range(m):\n    a, b = map(int, input().split())\n    graph[a].add(b)\n    graph[b].add(a)\n\nwave, visited, steps = {1}, {1}, 0\nwhile wave and n not in wave:\n    wave = {nxt for room in wave for nxt in graph[room]}\n    wave -= visited\n    visited |= wave\n    steps += 1\nprint(steps if wave else -1)",
     "note": "<p><code>wave</code>는 지금 걸음 수로 도착한 방들의 집합입니다. 다음 물결에서 이미 간 방을 빼면 새로 도착한 방만 남아요. 그림으로 이해한 과정이 집합 연산으로 표현됩니다.</p>"
    },
    {
     "title": "거리표를 계속 고치기",
     "code": "n, m = map(int, input().split())\npaths = [tuple(map(int, input().split())) for _ in range(m)]\nINF = float(\"inf\")\ndist = [INF] * (n + 1)\ndist[1] = 0\nchanged = True\nwhile changed:\n    changed = False\n    for a, b in paths:\n        for x, y in ((a, b), (b, a)):\n            if dist[x] + 1 < dist[y]:\n                dist[y] = dist[x] + 1\n                changed = True\nprint(dist[n] if dist[n] < INF else -1)",
     "note": "<p>통로를 하나씩 보며 \"이 길로 가면 더 가까운가?\"를 확인합니다. 더 고칠 것이 없으면 끝이에요. 연결 목록을 만들지 않아도 되지만 방이 많으면 느립니다.</p>"
    },
    {
     "title": "우선순위 큐(다익스트라)",
     "code": "from heapq import heappop, heappush\n\nn, m = map(int, input().split())\ngraph = [[] for _ in range(n + 1)]\nfor _ in range(m):\n    a, b = map(int, input().split())\n    graph[a].append(b)\n    graph[b].append(a)\n\nheap, done = [(0, 1)], {}\nwhile heap:\n    d, room = heappop(heap)\n    if room in done:\n        continue\n    done[room] = d\n    for nxt in graph[room]:\n        heappush(heap, (d + 1, nxt))\nprint(done.get(n, -1))",
     "note": "<p>항상 가장 가까운 방부터 꺼내 거리를 확정합니다. 모든 통로의 길이가 같으면 풀이 1로 충분해요. 통로마다 걸리는 시간이 다르면 <code>d + 1</code>을 <code>d + 시간</code>으로 바꾼 이 풀이가 필요합니다.</p>"
    }
   ],
   "wrap": "<p>\"최소 몇 번 만에\"와 \"연결\"이 함께 나오면 <b>너비 우선 탐색</b>을 떠올리세요. 지도, 친구 관계, 퍼즐 상태도 모두 점과 선으로 바꿀 수 있습니다.</p>",
   "more": "<p>최소 개수뿐 아니라 지나온 방의 번호도 출력해 보세요. 어느 방에서 왔는지 기억하면 됩니다.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 238\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>여섯 개의 방과 일곱 개의 통로. 1, 2, 4, 6번 방을 지나는 길이 최단 경로</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"238\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"60\" y1=\"110\" x2=\"190\" y2=\"50\" stroke=\"#FFD75E\" stroke-width=\"5\"/><line x1=\"60\" y1=\"110\" x2=\"190\" y2=\"170\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><line x1=\"190\" y1=\"50\" x2=\"340\" y2=\"50\" stroke=\"#FFD75E\" stroke-width=\"5\"/><line x1=\"190\" y1=\"170\" x2=\"340\" y2=\"50\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><line x1=\"190\" y1=\"170\" x2=\"340\" y2=\"170\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><line x1=\"340\" y1=\"50\" x2=\"480\" y2=\"110\" stroke=\"#FFD75E\" stroke-width=\"5\"/><line x1=\"340\" y1=\"170\" x2=\"480\" y2=\"110\" stroke=\"#7FA598\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"110\" r=\"24\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"60\" y=\"117\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">1</text><text x=\"60\" y=\"78\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0번</text><circle cx=\"190\" cy=\"50\" r=\"24\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"190\" y=\"57\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">2</text><text x=\"190\" y=\"18\" font-size=\"14\" fill=\"#9ADCF2\" text-anchor=\"middle\" font-weight=\"600\">1번</text><circle cx=\"190\" cy=\"170\" r=\"24\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"190\" y=\"177\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">3</text><text x=\"190\" y=\"138\" font-size=\"14\" fill=\"#9ADCF2\" text-anchor=\"middle\" font-weight=\"600\">1번</text><circle cx=\"340\" cy=\"50\" r=\"24\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"340\" y=\"57\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">4</text><text x=\"340\" y=\"18\" font-size=\"14\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">2번</text><circle cx=\"340\" cy=\"170\" r=\"24\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"340\" y=\"177\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">5</text><text x=\"340\" y=\"138\" font-size=\"14\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">2번</text><circle cx=\"480\" cy=\"110\" r=\"24\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"480\" y=\"117\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">6</text><text x=\"480\" y=\"78\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">3번</text><text x=\"280\" y=\"222\" font-size=\"14\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">방 위의 글자는 지나온 통로의 수</text></svg>",
   "tests": [
    [
     "6 7\n1 2\n1 3\n2 4\n3 4\n3 5\n4 6\n5 6",
     "3"
    ],
    [
     "2 0",
     "-1"
    ],
    [
     "2 1\n1 2",
     "1"
    ],
    [
     "5 3\n1 2\n2 3\n4 5",
     "-1"
    ],
    [
     "5 5\n1 2\n2 3\n3 4\n4 5\n5 1",
     "1"
    ],
    [
     "4 4\n1 2\n2 1\n2 3\n3 4",
     "3"
    ]
   ]
  },
  {
   "id": "84",
   "title": "토큰을 가장 적게 내기",
   "level": 3,
   "topic": "탐욕법의 함정",
   "body": "<p>학교 축제에서는 몇 종류의 토큰으로 값을 냅니다. 각 토큰은 얼마든지 쓸 수 있습니다. 거스름돈 없이 정확히 M원을 내려면 토큰이 최소 몇 개 필요할까요?</p><p><b>입력</b> 첫째 줄에 토큰 종류 수 K와 금액 M, 둘째 줄에 K개의 토큰 금액이 주어집니다. (1 ≤ K ≤ 10, 1 ≤ M ≤ 500, 토큰 금액은 서로 다르며 1 이상 500 이하)</p><p><b>출력</b> 필요한 토큰의 최소 개수를 출력합니다. 정확히 낼 수 없으면 -1을 출력합니다.</p>",
   "examples": [
    [
     "3 6\n1 3 4",
     "2"
    ]
   ],
   "hints": "<ul><li>가장 큰 4부터 쓰면 4 + 1 + 1로 3개입니다. 그런데 3 + 3이면 2개입니다.</li><li>큰 것부터 고르는 방법은 토큰 금액에 따라 <b>틀릴 수 있습니다</b>.</li><li>마지막에 낸 토큰이 c라면, 그 전까지는 M - c원을 최소로 낸 것입니다.</li></ul>",
   "solutions": [
    {
     "title": "작은 금액부터 표 채우기",
     "code": "k, m = map(int, input().split())\ncoins = list(map(int, input().split()))\nINF = float(\"inf\")\nbest = [0] + [INF] * m\nfor money in range(1, m + 1):\n    for coin in coins:\n        if coin <= money:\n            best[money] = min(best[money],\n                              best[money - coin] + 1)\nprint(best[m] if best[m] < INF else -1)",
     "note": "<p><code>best[money]</code>는 그 금액을 내는 최소 개수입니다. 마지막에 낸 토큰을 하나씩 바꿔 보며 가장 좋은 것을 골라요. 만들 수 없는 금액은 무한대로 남습니다.</p>"
    },
    {
     "title": "토큰을 하나씩 추가하기",
     "code": "k, m = map(int, input().split())\ncoins = list(map(int, input().split()))\nINF = m + 1\nbest = [0] + [INF] * m\nfor coin in coins:\n    for money in range(coin, m + 1):\n        best[money] = min(best[money], best[money - coin] + 1)\nprint(best[m] if best[m] < INF else -1)",
     "note": "<p>이번에는 토큰 종류를 바깥 반복문에 두고 표를 계속 고칩니다. 토큰은 많아야 M개이므로 <code>m + 1</code>을 \"불가능\"으로 쓸 수 있어요. 범위를 <code>coin</code>부터 시작해 조건문이 사라졌습니다.</p>"
    },
    {
     "title": "만들 수 있는 금액을 넓혀 가기",
     "code": "k, m = map(int, input().split())\ncoins = list(map(int, input().split()))\nreach, seen, used = {0}, {0}, 0\nwhile reach and m not in reach:\n    reach = {money + coin for money in reach\n             for coin in coins if money + coin <= m} - seen\n    seen |= reach\n    used += 1\nprint(used if reach else -1)",
     "note": "<p>토큰 1개로 만들 수 있는 금액, 2개로 만들 수 있는 금액을 차례로 구합니다. M이 처음 나타난 순간의 개수가 최소예요. 금액을 방, 토큰을 통로로 본 <b>너비 우선 탐색</b>입니다.</p>"
    },
    {
     "title": "재귀와 기억하기",
     "code": "from functools import lru_cache\n\nk, m = map(int, input().split())\ncoins = list(map(int, input().split()))\n\n\n@lru_cache(maxsize=None)\ndef need(money):\n    if money == 0:\n        return 0\n    return min((need(money - c) + 1 for c in coins\n                if c <= money), default=float(\"inf\"))\n\n\nfor money in range(m):\n    need(money)\nanswer = need(m)\nprint(answer if answer < float(\"inf\") else -1)",
     "note": "<p>\"M원의 답은 M - c원의 답에 1을 더한 것\"이라는 관계를 함수로 옮겼습니다. 작은 금액부터 미리 불러 두면 답이 저장되어 재귀가 깊어지지 않아요. <code>default</code>는 낼 수 있는 토큰이 없을 때의 값입니다.</p>"
    }
   ],
   "wrap": "<p>탐욕법이 통하는지 확신이 없으면 <b>작은 반례</b>를 찾아보세요. 500, 100, 50, 10처럼 큰 것이 작은 것의 배수라면 큰 것부터 골라도 되지만, 그렇지 않으면 동적 계획법이 안전합니다.</p>",
   "more": "<p>최소 개수뿐 아니라 어떤 토큰을 냈는지도 출력하려면 무엇을 더 기억해야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 190\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>6원을 4, 1, 1로 내면 3개, 3, 3으로 내면 2개인 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"190\" rx=\"14\" fill=\"#1F4B3F\"/><text x=\"280\" y=\"34\" font-size=\"17\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1, 3, 4원 토큰으로 6원 내기</text><text x=\"40\" y=\"88\" font-size=\"16\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">큰 것부터</text><rect x=\"200\" y=\"60\" width=\"176\" height=\"44\" rx=\"22\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"288\" y=\"89\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">4</text><rect x=\"382\" y=\"60\" width=\"44\" height=\"44\" rx=\"22\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"404\" y=\"89\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"432\" y=\"60\" width=\"44\" height=\"44\" rx=\"22\" fill=\"#FF9C94\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"454\" y=\"89\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><text x=\"530\" y=\"88\" font-size=\"20\" fill=\"#FF9C94\" text-anchor=\"end\" font-weight=\"600\">3개</text><text x=\"40\" y=\"152\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">가장 적게</text><rect x=\"200\" y=\"124\" width=\"132\" height=\"44\" rx=\"22\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"266\" y=\"153\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">3</text><rect x=\"338\" y=\"124\" width=\"132\" height=\"44\" rx=\"22\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"404\" y=\"153\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">3</text><text x=\"530\" y=\"152\" font-size=\"20\" fill=\"#FFD75E\" text-anchor=\"end\" font-weight=\"600\">2개</text></svg>",
   "tests": [
    [
     "3 6\n1 3 4",
     "2"
    ],
    [
     "1 7\n2",
     "-1"
    ],
    [
     "1 500\n1",
     "500"
    ],
    [
     "2 11\n5 3",
     "3"
    ],
    [
     "4 480\n10 50 100 500",
     "8"
    ],
    [
     "3 1\n2 3 5",
     "-1"
    ],
    [
     "3 499\n7 11 250",
     "24"
    ]
   ]
  },
  {
   "id": "91",
   "title": "카드로 여는 출입문",
   "level": 2,
   "topic": "상태와 전이",
   "body": "<p>도서관 출입문은 처음에 잠겨 있습니다. 카드를 대면(<code>C</code>) 문이 열린 상태가 되고, 이미 열려 있으면 그대로입니다. 문을 밀면(<code>P</code>) 열려 있을 때는 한 사람이 들어가고 바로 잠기며, 잠겨 있을 때는 경고음이 울립니다. 하루 동안의 기록을 보고 들어간 사람 수와 경고음 횟수를 구하세요.</p><p><b>입력</b> 첫째 줄에 <code>C</code>와 <code>P</code>로 된 기록이 주어집니다. (길이 1 이상 1,000 이하)</p><p><b>출력</b> 들어간 사람 수와 경고음 횟수를 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "CPPCCP",
     "2 1"
    ]
   ],
   "hints": "<ul><li>기억해야 할 것은 하나뿐입니다. 지금 문이 <b>잠겼는가, 열렸는가</b>.</li><li>상태를 동그라미로, 바뀌는 길을 화살표로 그리면 규칙이 한눈에 보입니다.</li><li>사람이 들어가는 순간 바로 앞 기록은 항상 무엇일까요?</li></ul>",
   "solutions": [
    {
     "title": "열림 여부를 기억하기",
     "code": "is_open = False\nenter = alarm = 0\nfor action in input().strip():\n    if action == \"C\":\n        is_open = True\n    elif is_open:\n        enter += 1\n        is_open = False\n    else:\n        alarm += 1\nprint(enter, alarm)",
     "note": "<p>문의 상태를 <code>is_open</code> 하나로 나타내고 기록을 차례로 읽습니다. 상태에 따라 같은 행동의 결과가 달라지는 것이 핵심이에요. 신호등, 자판기, 게임 캐릭터도 이런 방식으로 움직입니다.</p>"
    },
    {
     "title": "상태 전이표",
     "code": "RULE = {\n    (\"잠김\", \"C\"): (\"열림\", None),\n    (\"열림\", \"C\"): (\"열림\", None),\n    (\"열림\", \"P\"): (\"잠김\", \"입장\"),\n    (\"잠김\", \"P\"): (\"잠김\", \"경고\"),\n}\n\nstate = \"잠김\"\nresult = {\"입장\": 0, \"경고\": 0, None: 0}\nfor action in input().strip():\n    state, event = RULE[state, action]\n    result[event] += 1\nprint(result[\"입장\"], result[\"경고\"])",
     "note": "<p>(지금 상태, 행동)에서 (다음 상태, 사건)으로 가는 표를 만들었습니다. 그림의 화살표 하나가 표의 한 줄이에요. 규칙이 복잡해져도 반복문은 바뀌지 않습니다.</p>"
    },
    {
     "title": "바로 앞 기록과 짝짓기",
     "code": "log = input().strip()\npairs = list(zip(\"P\" + log, log))\nprint(pairs.count((\"C\", \"P\")), pairs.count((\"P\", \"P\")))",
     "note": "<p>문을 밀었을 때의 결과는 바로 앞 기록이 정합니다. 앞이 <code>C</code>면 입장, <code>P</code>면 경고예요. 처음에는 잠겨 있으므로 맨 앞에 <code>P</code>를 붙여 시작 상태를 표현했습니다.</p>"
    },
    {
     "title": "규칙을 꿰뚫어 세기",
     "code": "log = input().strip()\nenter = log.count(\"CP\")\nprint(enter, log.count(\"P\") - enter)",
     "note": "<p>입장은 기록 속 <code>CP</code>의 개수와 정확히 같습니다. 나머지 <code>P</code>는 모두 경고예요. 상태를 충분히 이해하면 반복문 없이도 답이 보입니다.</p>"
    }
   ],
   "wrap": "<p>\"지금 상태에 따라 결과가 달라진다\"면 <b>상태를 변수로</b> 두세요. 그림으로 상태와 화살표를 그린 뒤 코드로 옮기면 빠뜨리는 경우가 없습니다.</p>",
   "more": "<p>카드를 두 번 연속으로 대면 두 사람이 들어갈 수 있는 문으로 바꿔 보세요. 상태가 몇 개 필요할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 214\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>잠김과 열림 두 상태 사이를 C와 P로 오가는 상태 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"214\" rx=\"14\" fill=\"#1F4B3F\"/><circle cx=\"150\" cy=\"112\" r=\"48\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><text x=\"150\" y=\"118\" font-size=\"20\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">잠김</text><circle cx=\"410\" cy=\"112\" r=\"48\" fill=\"#173A31\" stroke=\"#FFD75E\" stroke-width=\"2.5\"/><text x=\"410\" y=\"118\" font-size=\"20\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">열림</text><path d=\"M190 82 Q280 34 368 80\" fill=\"none\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><text x=\"280\" y=\"46\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">C 카드</text><path d=\"M370 142 Q280 190 192 144\" fill=\"none\" stroke=\"#9ADCF2\" stroke-width=\"3\" marker-end=\"url(#a9ADCF2)\"/><text x=\"280\" y=\"192\" font-size=\"16\" fill=\"#9ADCF2\" text-anchor=\"middle\" font-weight=\"600\">P 밀기: 입장</text><path d=\"M112 82 Q44 50 50 112 Q52 160 106 138\" fill=\"none\" stroke=\"#FF9C94\" stroke-width=\"3\" marker-end=\"url(#aFF9C94)\"/><text x=\"62\" y=\"190\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">P 밀기: 경고</text><path d=\"M448 82 Q516 50 510 112 Q508 160 454 138\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"2.5\" marker-end=\"url(#aF6F3E7)\"/><text x=\"498\" y=\"190\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">C 카드</text></svg>",
   "tests": [
    [
     "CPPCCP",
     "2 1"
    ],
    [
     "P",
     "0 1"
    ],
    [
     "C",
     "0 0"
    ],
    [
     "CP",
     "1 0"
    ],
    [
     "PPPP",
     "0 4"
    ],
    [
     "CCCC",
     "0 0"
    ],
    [
     "PCPCPCCPPC",
     "3 2"
    ]
   ]
  },
  {
   "id": "92",
   "title": "한붓그리기 판별사",
   "level": 3,
   "topic": "그래프의 성질",
   "body": "<p>점과 선으로 된 그림을 펜을 떼지 않고, 같은 선을 두 번 지나지 않으면서 그릴 수 있을까요? 점마다 이어진 선의 수를 셌을 때 <b>홀수인 점이 0개이거나 2개</b>면 그릴 수 있다는 사실이 알려져 있습니다. 그림을 그릴 수 있는지 알아내세요.</p><p><b>입력</b> 첫째 줄에 점의 수 N과 선의 수 M, 둘째 줄부터 M개의 줄에 선으로 이어진 두 점의 번호가 주어집니다. (2 ≤ N ≤ 100, 1 ≤ M ≤ 1,000) 모든 점은 선을 따라 서로 이어져 있습니다.</p><p><b>출력</b> 그릴 수 있으면 <code>가능</code>, 아니면 <code>불가능</code>을 출력합니다.</p>",
   "examples": [
    [
     "5 8\n1 2\n1 3\n2 3\n2 4\n2 5\n3 4\n3 5\n4 5",
     "가능"
    ]
   ],
   "hints": "<ul><li>어떤 점을 지나가면 들어오는 선 하나, 나가는 선 하나를 씁니다. 그래서 중간에 지나는 점의 선은 짝수여야 합니다.</li><li>홀수여도 되는 점은 출발점과 도착점뿐입니다.</li><li>예시에서는 4번과 5번만 선이 3개로 홀수입니다.</li></ul>",
   "solutions": [
    {
     "title": "점마다 선의 수 세기",
     "code": "n, m = map(int, input().split())\ndegree = [0] * (n + 1)\nfor _ in range(m):\n    a, b = map(int, input().split())\n    degree[a] += 1\n    degree[b] += 1\nodd = 0\nfor d in degree:\n    if d % 2 == 1:\n        odd += 1\nprint(\"가능\" if odd in (0, 2) else \"불가능\")",
     "note": "<p>선 하나는 양 끝 두 점의 수를 1씩 늘립니다. 홀수인 점을 센 뒤 0이나 2인지 확인해요. 실제로 그려 보지 않고도 <b>개수만으로</b> 답을 알 수 있습니다.</p>"
    },
    {
     "title": "Counter로 모으기",
     "code": "from collections import Counter\n\nn, m = map(int, input().split())\ndegree = Counter()\nfor _ in range(m):\n    degree.update(input().split())\nodd = sum(d % 2 for d in degree.values())\nprint(\"가능\" if odd in (0, 2) else \"불가능\")",
     "note": "<p>한 줄에 적힌 두 점을 <code>update</code>로 한꺼번에 셉니다. 번호로 계산할 일이 없으니 정수로 바꿀 필요도 없어요. <code>d % 2</code>는 홀수일 때 1이므로 그대로 더하면 홀수의 개수입니다.</p>"
    },
    {
     "title": "홀수인 점만 집합에 남기기",
     "code": "n, m = map(int, input().split())\nodd = set()\nfor _ in range(m):\n    a, b = input().split()\n    odd ^= {a}\n    odd ^= {b}\nprint(\"가능\" if len(odd) in (0, 2) else \"불가능\")",
     "note": "<p>점이 나올 때마다 집합에 넣었다 뺐다 합니다. 홀수 번 나온 점만 마지막에 남아요. 개수를 모두 기억하지 않고 <b>홀짝만</b> 기억하는 영리한 방법입니다.</p>"
    },
    {
     "title": "모든 번호를 한 줄로",
     "code": "n, m = map(int, input().split())\nends = [p for _ in range(m) for p in input().split()]\nodd = [p for p in set(ends) if ends.count(p) % 2]\nprint(\"가능\" if len(odd) in (0, 2) else \"불가능\")",
     "note": "<p>선의 양 끝 번호를 모두 한 리스트에 모으고, 점마다 몇 번 나왔는지 셉니다. 짧지만 점마다 리스트 전체를 훑으므로 점이 많아지면 느려져요.</p>"
    }
   ],
   "wrap": "<p>복잡해 보이는 그림도 점과 선으로 바꾸면 <b>세는 문제</b>가 됩니다. 이 성질은 수학자 오일러가 다리 건너기 문제를 풀면서 찾아냈습니다.</p>",
   "more": "<p>그릴 수 있다면 어느 점에서 출발해야 할까요? 홀수인 점이 2개일 때와 0개일 때를 나누어 생각해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 232\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>집 모양 그림에서 선의 수가 홀수인 점은 4번과 5번 두 개</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"232\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"200\" y1=\"34\" x2=\"120\" y2=\"98\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"200\" y1=\"34\" x2=\"280\" y2=\"98\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"120\" y1=\"98\" x2=\"280\" y2=\"98\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"120\" y1=\"98\" x2=\"120\" y2=\"198\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"120\" y1=\"98\" x2=\"280\" y2=\"198\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"280\" y1=\"98\" x2=\"120\" y2=\"198\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"280\" y1=\"98\" x2=\"280\" y2=\"198\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><line x1=\"120\" y1=\"198\" x2=\"280\" y2=\"198\" stroke=\"#F6F3E7\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"34\" r=\"17\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"200\" y=\"40\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">1</text><circle cx=\"120\" cy=\"98\" r=\"17\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"120\" y=\"104\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">2</text><circle cx=\"280\" cy=\"98\" r=\"17\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"280\" y=\"104\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">3</text><circle cx=\"120\" cy=\"198\" r=\"17\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"120\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">4</text><circle cx=\"280\" cy=\"198\" r=\"17\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"280\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">5</text><text x=\"340\" y=\"80\" font-size=\"17\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">선의 수</text><text x=\"340\" y=\"110\" font-size=\"15\" fill=\"#9ADCF2\" text-anchor=\"start\" font-weight=\"600\">1번 2개, 2번 4개, 3번 4개</text><text x=\"340\" y=\"138\" font-size=\"15\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">4번 3개, 5번 3개</text><text x=\"340\" y=\"168\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">홀수인 점이 2개: 가능</text></svg>",
   "tests": [
    [
     "5 8\n1 2\n1 3\n2 3\n2 4\n2 5\n3 4\n3 5\n4 5",
     "가능"
    ],
    [
     "2 1\n1 2",
     "가능"
    ],
    [
     "4 6\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4",
     "불가능"
    ],
    [
     "3 3\n1 2\n2 3\n3 1",
     "가능"
    ],
    [
     "4 3\n1 2\n1 3\n1 4",
     "불가능"
    ],
    [
     "2 2\n1 2\n1 2",
     "가능"
    ]
   ]
  },
  {
   "id": "93",
   "title": "가짜 금화 찾기",
   "level": 2,
   "topic": "세 묶음으로 나누기",
   "body": "<p>똑같이 생긴 금화 N개 중 하나는 가짜라서 조금 더 무겁습니다. 양팔 저울로 무게를 비교할 수 있을 때, 어떤 경우에도 가짜를 찾아내려면 저울을 최소 몇 번 써야 할까요?</p><p><b>입력</b> 첫째 줄에 금화의 수 N이 주어집니다. (1 ≤ N ≤ 10의 15제곱)</p><p><b>출력</b> 필요한 최소 횟수를 출력합니다. 금화가 하나뿐이면 0입니다.</p>",
   "examples": [
    [
     "9",
     "2"
    ]
   ],
   "hints": "<ul><li>저울의 결과는 왼쪽이 무겁다, 오른쪽이 무겁다, 같다의 <b>세 가지</b>입니다.</li><li>9개를 3개씩 나누어 두 묶음을 올리면, 가짜가 어느 묶음에 있는지 한 번에 알 수 있습니다.</li><li>한 번에 후보가 3분의 1로 줄어듭니다. 거꾸로 k번이면 3을 k번 곱한 수만큼 찾을 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "찾을 수 있는 수를 늘려 가기",
     "code": "n = int(input())\ncan = 1\ntimes = 0\nwhile can < n:\n    can *= 3\n    times += 1\nprint(times)",
     "note": "<p>0번이면 1개, 1번이면 3개, 2번이면 9개까지 찾을 수 있습니다. N개 이상을 감당하게 되는 순간의 횟수가 답이에요. 1,000조 개도 32번이면 충분합니다.</p>"
    },
    {
     "title": "후보를 줄여 가는 재귀",
     "code": "def weigh(coins):\n    if coins == 1:\n        return 0\n    return 1 + weigh((coins + 2) // 3)\n\n\nprint(weigh(int(input())))",
     "note": "<p>가장 큰 묶음에 가짜가 있는 최악의 경우를 생각합니다. 셋으로 나눈 가장 큰 묶음의 크기는 3으로 나누어 올림한 값 <code>(coins + 2) // 3</code>이에요. 남은 묶음은 더 작은 같은 문제입니다.</p>"
    },
    {
     "title": "처음으로 넘는 거듭제곱",
     "code": "from itertools import count\n\nn = int(input())\nprint(next(k for k in count() if 3 ** k >= n))",
     "note": "<p>\"3을 k번 곱해 N 이상이 되는 가장 작은 k\"라는 문장을 그대로 옮겼습니다. <code>count()</code>는 0, 1, 2…를 끝없이 내놓고, <code>next</code>는 처음 맞는 것에서 멈춰요.</p>"
    },
    {
     "title": "삼진수의 자릿수",
     "code": "n = int(input()) - 1\ndigits = \"\"\nwhile n:\n    n, r = divmod(n, 3)\n    digits = str(r) + digits\nprint(len(digits))",
     "note": "<p>금화에 0번부터 N - 1번까지 삼진수 번호를 붙인다고 생각해 보세요. 저울 한 번으로 번호의 숫자 한 자리를 알아낼 수 있습니다. 그래서 가장 큰 번호의 <b>자릿수</b>가 곧 답이에요.</p>"
    }
   ],
   "wrap": "<p>한 번의 질문으로 답이 몇 갈래로 나뉘는지 세어 보세요. 두 갈래면 2의 거듭제곱, 세 갈래면 3의 거듭제곱으로 후보가 줄어듭니다.</p>",
   "more": "<p>예, 아니요로만 대답하는 질문으로 1부터 1,000까지의 수 하나를 맞히려면 몇 번 물어야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 226\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>금화 9개를 3개씩 나누어 두 묶음을 저울에 올린 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"226\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"280\" y1=\"60\" x2=\"280\" y2=\"168\" stroke=\"#F6F3E7\" stroke-width=\"4\"/><line x1=\"130\" y1=\"76\" x2=\"430\" y2=\"76\" stroke=\"#F6F3E7\" stroke-width=\"4\"/><path d=\"M240 170 H320\" fill=\"none\" stroke=\"#F6F3E7\" stroke-width=\"5\"/><line x1=\"130\" y1=\"76\" x2=\"86\" y2=\"120\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"130\" y1=\"76\" x2=\"174\" y2=\"120\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><path d=\"M76 120 Q130 146 184 120 Z\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"102\" cy=\"108\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"130\" cy=\"108\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"158\" cy=\"108\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><line x1=\"430\" y1=\"76\" x2=\"386\" y2=\"120\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><line x1=\"430\" y1=\"76\" x2=\"474\" y2=\"120\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><path d=\"M376 120 Q430 146 484 120 Z\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"402\" cy=\"108\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"430\" cy=\"108\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"458\" cy=\"108\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"252\" cy=\"200\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"280\" cy=\"200\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"308\" cy=\"200\" r=\"12\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"130\" y=\"172\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3개</text><text x=\"430\" y=\"172\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3개</text><text x=\"350\" y=\"206\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">남긴 3개</text><text x=\"280\" y=\"36\" font-size=\"15\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">왼쪽, 오른쪽, 남긴 쪽 중 어디에 있는지 한 번에 확인</text></svg>",
   "tests": [
    [
     "9",
     "2"
    ],
    [
     "1",
     "0"
    ],
    [
     "2",
     "1"
    ],
    [
     "3",
     "1"
    ],
    [
     "4",
     "2"
    ],
    [
     "10",
     "3"
    ],
    [
     "27",
     "3"
    ],
    [
     "28",
     "4"
    ],
    [
     "1000000000000000",
     "32"
    ]
   ]
  },
  {
   "id": "94",
   "title": "뒤집힌 카드 한 장",
   "level": 3,
   "topic": "오류 찾기",
   "body": "<p>마술사가 카드를 N × N으로 놓았습니다. 앞면은 1, 뒷면은 0입니다. 마술사는 모든 줄과 모든 칸(세로줄)에서 앞면의 수가 <b>짝수</b>가 되도록 놓았는데, 관객이 카드 한 장을 몰래 뒤집었습니다. 뒤집힌 카드의 위치를 찾으세요.</p><p><b>입력</b> 첫째 줄에 N, 둘째 줄부터 N개의 줄에 뒤집힌 뒤의 카드 상태가 공백으로 주어집니다. (2 ≤ N ≤ 100)</p><p><b>출력</b> 뒤집힌 카드의 행과 열을 공백으로 구분해 출력합니다. 행과 열은 1부터 셉니다.</p>",
   "examples": [
    [
     "4\n1 0 1 0\n0 1 1 1\n1 1 0 0\n0 1 0 1",
     "2 2"
    ]
   ],
   "hints": "<ul><li>카드 한 장을 뒤집으면 그 카드가 있는 가로줄과 세로줄의 앞면 수만 홀수로 바뀝니다.</li><li>홀수인 가로줄과 홀수인 세로줄이 <b>만나는 곳</b>이 답입니다.</li><li>컴퓨터도 자료를 보낼 때 이런 방법으로 오류를 찾습니다.</li></ul>",
   "solutions": [
    {
     "title": "줄마다 더해서 확인",
     "code": "n = int(input())\ncards = [list(map(int, input().split())) for _ in range(n)]\nrow = col = 0\nfor i in range(n):\n    row_sum = col_sum = 0\n    for j in range(n):\n        row_sum += cards[i][j]\n        col_sum += cards[j][i]\n    if row_sum % 2 == 1:\n        row = i + 1\n    if col_sum % 2 == 1:\n        col = i + 1\nprint(row, col)",
     "note": "<p>i번째 가로줄과 i번째 세로줄의 합을 함께 구합니다. 첨자의 순서만 바꾸면 <code>cards[i][j]</code>는 가로, <code>cards[j][i]</code>는 세로를 따라가요.</p>"
    },
    {
     "title": "zip으로 세로줄 만들기",
     "code": "n = int(input())\ncards = [list(map(int, input().split())) for _ in range(n)]\n\n\ndef odd_line(lines):\n    return next(i for i, line in enumerate(lines, 1)\n                if sum(line) % 2)\n\n\nprint(odd_line(cards), odd_line(zip(*cards)))",
     "note": "<p><code>zip(*cards)</code>는 세로줄을 가로줄처럼 바꿔 줍니다. 그러면 가로와 세로를 같은 함수로 처리할 수 있어요. 같은 일을 두 번 쓰지 않는 것이 파이썬다운 정리법입니다.</p>"
    },
    {
     "title": "홀짝 목록에서 1의 위치",
     "code": "n = int(input())\ncards = [list(map(int, input().split())) for _ in range(n)]\nrows = [sum(line) % 2 for line in cards]\ncols = [sum(line) % 2 for line in zip(*cards)]\nprint(rows.index(1) + 1, cols.index(1) + 1)",
     "note": "<p>줄마다 홀수면 1, 짝수면 0을 적은 목록을 만듭니다. 1은 정확히 한 번 나오므로 <code>index</code>로 위치를 찾으면 돼요. 중간 결과를 출력해 보면 원리가 잘 보입니다.</p>"
    },
    {
     "title": "앞면의 번호를 모두 XOR",
     "code": "n = int(input())\nrow = col = 0\nfor r in range(1, n + 1):\n    for c, card in enumerate(input().split(), 1):\n        if card == \"1\":\n            row ^= r\n            col ^= c\nprint(row, col)",
     "note": "<p>XOR 연산 <code>^</code>는 같은 수를 짝수 번 만나면 지워지고 홀수 번 만나면 남습니다. 앞면의 줄 번호를 모두 XOR하면 짝이 맞지 않는 줄 번호만 남아요. 표 전체를 저장하지 않아도 되는 놀라운 방법입니다.</p>"
    }
   ],
   "wrap": "<p>여분의 규칙(짝수 맞추기)을 더해 두면 <b>잘못된 곳을 스스로 찾을 수</b> 있습니다. 바코드나 책 번호(ISBN)의 마지막 숫자도 비슷한 역할을 합니다.</p>",
   "more": "<p>카드 두 장을 뒤집었다면 항상 찾아낼 수 있을까요? 같은 줄의 두 장을 뒤집은 경우를 그려 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 238\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>4×4 카드에서 앞면이 홀수인 두 번째 가로줄과 두 번째 세로줄이 만나는 칸</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"238\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"96\" y=\"16\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"116\" y=\"43\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"142\" y=\"16\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"162\" y=\"43\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"188\" y=\"16\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"208\" y=\"43\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"234\" y=\"16\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"254\" y=\"43\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><text x=\"290\" y=\"43\" font-size=\"15\" fill=\"#7FA598\" text-anchor=\"start\" font-weight=\"600\">짝수</text><rect x=\"96\" y=\"62\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"116\" y=\"89\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"142\" y=\"62\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#FF9C94\" stroke-width=\"5\"/><text x=\"162\" y=\"89\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"188\" y=\"62\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"208\" y=\"89\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"234\" y=\"62\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"254\" y=\"89\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><text x=\"290\" y=\"89\" font-size=\"15\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">홀수</text><rect x=\"96\" y=\"108\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"116\" y=\"135\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"142\" y=\"108\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"162\" y=\"135\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"188\" y=\"108\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"208\" y=\"135\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"234\" y=\"108\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"254\" y=\"135\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><text x=\"290\" y=\"135\" font-size=\"15\" fill=\"#7FA598\" text-anchor=\"start\" font-weight=\"600\">짝수</text><rect x=\"96\" y=\"154\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"116\" y=\"181\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"142\" y=\"154\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"162\" y=\"181\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><rect x=\"188\" y=\"154\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"208\" y=\"181\" font-size=\"18\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">0</text><rect x=\"234\" y=\"154\" width=\"40\" height=\"40\" rx=\"5\" fill=\"#F6F3E7\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"254\" y=\"181\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">1</text><text x=\"290\" y=\"181\" font-size=\"15\" fill=\"#7FA598\" text-anchor=\"start\" font-weight=\"600\">짝수</text><text x=\"116\" y=\"222\" font-size=\"14\" fill=\"#7FA598\" text-anchor=\"middle\" font-weight=\"600\">짝수</text><text x=\"162\" y=\"222\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">홀수</text><text x=\"208\" y=\"222\" font-size=\"14\" fill=\"#7FA598\" text-anchor=\"middle\" font-weight=\"600\">짝수</text><text x=\"254\" y=\"222\" font-size=\"14\" fill=\"#7FA598\" text-anchor=\"middle\" font-weight=\"600\">짝수</text><text x=\"370\" y=\"96\" font-size=\"16\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">홀수인 두 줄이</text><text x=\"370\" y=\"122\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">만나는 카드가 범인</text></svg>",
   "tests": [
    [
     "4\n1 0 1 0\n0 1 1 1\n1 1 0 0\n0 1 0 1",
     "2 2"
    ],
    [
     "2\n1 0\n0 0",
     "1 1"
    ],
    [
     "2\n1 1\n1 0",
     "2 2"
    ],
    [
     "3\n0 0 0\n0 0 0\n0 0 1",
     "3 3"
    ],
    [
     "3\n1 1 1\n1 0 1\n0 1 1",
     "1 3"
    ]
   ]
  },
  {
   "id": "95",
   "title": "공연 준비 순서 정하기",
   "level": 3,
   "topic": "먼저 할 일",
   "body": "<p>공연 준비에는 1번부터 N번까지의 일이 있습니다. \"A를 끝내야 B를 시작할 수 있다\"는 규칙이 M개 있고, 일은 한 번에 하나씩 합니다. 지금 시작할 수 있는 일이 여러 개면 번호가 가장 작은 일을 먼저 합니다. 일을 하는 순서를 구하세요.</p><p><b>입력</b> 첫째 줄에 N과 M, 둘째 줄부터 M개의 줄에 A와 B가 주어집니다. (1 ≤ N ≤ 100, 0 ≤ M ≤ 1,000) 같은 규칙은 한 번만 주어지며, 모든 일을 끝낼 수 있습니다.</p><p><b>출력</b> 일을 하는 순서대로 번호를 공백으로 구분해 출력합니다.</p>",
   "examples": [
    [
     "5 5\n3 1\n3 4\n1 2\n4 2\n2 5",
     "3 1 4 2 5"
    ]
   ],
   "hints": "<ul><li>먼저 끝내야 할 일이 하나도 없는 일부터 시작할 수 있습니다. 예시에서는 3번뿐입니다.</li><li>3번을 끝내면 1번과 4번을 할 수 있게 됩니다. 번호가 작은 1번이 먼저입니다.</li><li>일마다 <b>남은 선행 작업의 수</b>를 세면 시작할 수 있는지 바로 알 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "매번 처음부터 찾아보기",
     "code": "n, m = map(int, input().split())\nrules = [tuple(map(int, input().split())) for _ in range(m)]\ndone = []\nwhile len(done) < n:\n    for job in range(1, n + 1):\n        if job in done:\n            continue\n        if all(a in done for a, b in rules if b == job):\n            done.append(job)\n            break\nprint(*done)",
     "note": "<p>번호가 작은 일부터 \"지금 할 수 있나?\"를 확인하고, 하나를 하면 처음부터 다시 봅니다. 느리지만 문제의 규칙과 똑같아서 정답을 확인하는 기준으로 쓰기 좋아요.</p>"
    },
    {
     "title": "선행 작업 집합에서 지우기",
     "code": "n, m = map(int, input().split())\nneed = {job: set() for job in range(1, n + 1)}\nfor _ in range(m):\n    a, b = map(int, input().split())\n    need[b].add(a)\norder = []\nwhile need:\n    job = min(j for j, before in need.items() if not before)\n    order.append(job)\n    del need[job]\n    for before in need.values():\n        before.discard(job)\nprint(*order)",
     "note": "<p>일마다 먼저 끝내야 할 일을 집합으로 적어 둡니다. 집합이 비면 시작할 수 있어요. 일을 끝내면 다른 집합에서 그 번호를 지웁니다. <code>discard</code>는 없는 값을 지워도 오류가 나지 않습니다.</p>"
    },
    {
     "title": "남은 수와 우선순위 큐",
     "code": "from heapq import heapify, heappop, heappush\n\nn, m = map(int, input().split())\nafter = [[] for _ in range(n + 1)]\nleft = [0] * (n + 1)\nfor _ in range(m):\n    a, b = map(int, input().split())\n    after[a].append(b)\n    left[b] += 1\n\nready = [job for job in range(1, n + 1) if left[job] == 0]\nheapify(ready)\norder = []\nwhile ready:\n    job = heappop(ready)\n    order.append(job)\n    for nxt in after[job]:\n        left[nxt] -= 1\n        if left[nxt] == 0:\n            heappush(ready, nxt)\nprint(*order)",
     "note": "<p>선행 작업의 개수만 세고, 0이 되면 준비된 일의 큐에 넣습니다. <code>heappop</code>은 항상 가장 작은 번호를 꺼내요. 일이 수만 개여도 빠른 <b>위상 정렬</b>의 표준 풀이입니다.</p>"
    },
    {
     "title": "graphlib 모듈",
     "code": "from graphlib import TopologicalSorter\nfrom heapq import heappop, heappush\n\nn, m = map(int, input().split())\ngraph = {job: [] for job in range(1, n + 1)}\nfor _ in range(m):\n    a, b = map(int, input().split())\n    graph[b].append(a)\n\nsorter = TopologicalSorter(graph)\nsorter.prepare()\nready, order = [], []\nwhile sorter.is_active():\n    for job in sorter.get_ready():\n        heappush(ready, job)\n    order.append(heappop(ready))\n    sorter.done(order[-1])\nprint(*order)",
     "note": "<p>파이썬에는 순서 정하기 전용 도구가 있습니다. <code>get_ready</code>는 새로 할 수 있게 된 일을 알려 주고, <code>done</code>으로 끝낸 일을 보고해요. 번호가 작은 일부터 하려고 큐를 함께 썼습니다.</p>"
    }
   ],
   "wrap": "<p>\"먼저 ~해야 한다\"가 나오면 일을 점, 규칙을 <b>화살표</b>로 그리세요. 들어오는 화살표가 없는 점부터 지워 나가면 순서가 나옵니다.</p>",
   "more": "<p>규칙이 빙 돌아 서로를 기다리는 경우에는 어떤 일이 생길까요? 그런 경우를 찾아내는 방법을 생각해 보세요.</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 214\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>3번에서 시작해 1, 4, 2, 5번 순서로 이어지는 작업 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"214\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"70\" y1=\"110\" x2=\"172.761\" y2=\"62.5717\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><line x1=\"70\" y1=\"110\" x2=\"172.761\" y2=\"157.428\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><line x1=\"200\" y1=\"50\" x2=\"312.426\" y2=\"98.1824\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><line x1=\"200\" y1=\"170\" x2=\"312.426\" y2=\"121.818\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><line x1=\"340\" y1=\"110\" x2=\"450\" y2=\"110\" stroke=\"#F6F3E7\" stroke-width=\"3\" marker-end=\"url(#aF6F3E7)\"/><circle cx=\"70\" cy=\"110\" r=\"25\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"70\" y=\"117\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">3</text><text x=\"70\" y=\"77\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">1번째</text><circle cx=\"200\" cy=\"50\" r=\"25\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"200\" y=\"57\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">1</text><text x=\"200\" y=\"17\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">2번째</text><circle cx=\"200\" cy=\"170\" r=\"25\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"200\" y=\"177\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">4</text><text x=\"200\" y=\"137\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">3번째</text><circle cx=\"340\" cy=\"110\" r=\"25\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"340\" y=\"117\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">2</text><text x=\"340\" y=\"77\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">4번째</text><circle cx=\"480\" cy=\"110\" r=\"25\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"480\" y=\"117\" font-size=\"20\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">5</text><text x=\"480\" y=\"77\" font-size=\"14\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">5번째</text></svg>",
   "tests": [
    [
     "5 5\n3 1\n3 4\n1 2\n4 2\n2 5",
     "3 1 4 2 5"
    ],
    [
     "1 0",
     "1"
    ],
    [
     "4 0",
     "1 2 3 4"
    ],
    [
     "3 2\n3 2\n2 1",
     "3 2 1"
    ],
    [
     "6 5\n6 1\n5 2\n4 3\n1 3\n2 3",
     "4 5 2 6 1 3"
    ],
    [
     "4 3\n4 1\n1 2\n1 3",
     "4 1 2 3"
    ]
   ]
  },
  {
   "id": "96",
   "title": "자라나는 무늬",
   "level": 2,
   "topic": "규칙 반복과 개수",
   "body": "<p>디자인 동아리가 두 글자로 된 무늬를 만듭니다. 무늬는 <code>A</code>에서 시작하고, 단계마다 모든 글자가 동시에 바뀝니다. <code>A</code>는 <code>AB</code>가 되고 <code>B</code>는 <code>A</code>가 됩니다. N단계 뒤 무늬의 길이는 얼마일까요?</p><p><b>입력</b> 첫째 줄에 단계 수 N이 주어집니다. (0 ≤ N ≤ 20)</p><p><b>출력</b> N단계 뒤 무늬의 길이를 출력합니다.</p>",
   "examples": [
    [
     "4",
     "8"
    ]
   ],
   "hints": "<ul><li>A → AB → ABA → ABAAB → ABAABABA로 자랍니다. 길이는 1, 2, 3, 5, 8입니다.</li><li>길이만 필요하다면 글자의 순서는 중요하지 않습니다. <b>A와 B의 개수</b>만 알면 됩니다.</li><li>다음 단계의 A는 지금의 A와 B에서 하나씩 나오고, B는 지금의 A에서만 나옵니다.</li></ul>",
   "solutions": [
    {
     "title": "무늬를 직접 만들기",
     "code": "n = int(input())\npattern = \"A\"\nfor _ in range(n):\n    new = \"\"\n    for ch in pattern:\n        if ch == \"A\":\n            new += \"AB\"\n        else:\n            new += \"A\"\n    pattern = new\nprint(len(pattern))",
     "note": "<p>규칙대로 무늬를 끝까지 만든 뒤 길이를 잽니다. 20단계면 1만 7천 글자쯤이라 괜찮아요. 하지만 50단계가 되면 글자가 수백억 개로 늘어나 만들 수 없습니다.</p>"
    },
    {
     "title": "translate로 한꺼번에 바꾸기",
     "code": "n = int(input())\nrule = str.maketrans({\"A\": \"AB\", \"B\": \"A\"})\npattern = \"A\"\nfor _ in range(n):\n    pattern = pattern.translate(rule)\nprint(len(pattern))",
     "note": "<p><code>translate</code>는 모든 글자를 <b>동시에</b> 바꿉니다. <code>replace</code>를 두 번 쓰면 먼저 바꾼 글자가 또 바뀌어 틀린 무늬가 돼요. 동시에 바뀌는 규칙에는 변환표가 안전합니다.</p>"
    },
    {
     "title": "개수만 기억하기",
     "code": "n = int(input())\na, b = 1, 0\nfor _ in range(n):\n    a, b = a + b, a\nprint(a + b)",
     "note": "<p>A의 개수와 B의 개수만 들고 갑니다. 새 A는 <code>a + b</code>개, 새 B는 <code>a</code>개예요. 필요 없는 정보를 버리는 <b>추상화</b> 덕분에 N이 수천이어도 순식간에 풀립니다.</p>"
    },
    {
     "title": "길이의 규칙을 재귀로",
     "code": "from functools import lru_cache\n\n\n@lru_cache(maxsize=None)\ndef length(step):\n    if step < 2:\n        return step + 1\n    return length(step - 1) + length(step - 2)\n\n\nprint(length(int(input())))",
     "note": "<p>길이 1, 2, 3, 5, 8에서 앞의 두 수를 더하면 다음 수가 됩니다. 이 수열을 피보나치수열이라고 해요. 작은 경우를 표로 적으면 이런 규칙이 눈에 들어옵니다.</p>"
    }
   ],
   "wrap": "<p>문제가 묻는 것이 무엇인지 다시 확인하세요. 길이만 물었다면 무늬 전체는 필요 없습니다. <b>무엇을 버려도 되는지</b> 아는 것이 컴퓨팅 사고력입니다.</p>",
   "more": "<p><code>A</code>는 <code>ABB</code>, <code>B</code>는 <code>A</code>로 바뀐다면 개수를 구하는 식은 어떻게 달라질까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 220\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>A가 AB로, B가 A로 바뀌며 길이가 1, 2, 3, 5, 8로 자라는 무늬</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"220\" rx=\"14\" fill=\"#1F4B3F\"/><text x=\"40\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">0단계</text><rect x=\"150\" y=\"15\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"165\" y=\"36\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><text x=\"530\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"end\" font-weight=\"600\">길이 1</text><text x=\"40\" y=\"78\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">1단계</text><rect x=\"150\" y=\"57\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"165\" y=\"78\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"184\" y=\"57\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"199\" y=\"78\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><text x=\"530\" y=\"78\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"end\" font-weight=\"600\">길이 2</text><text x=\"40\" y=\"120\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">2단계</text><rect x=\"150\" y=\"99\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"165\" y=\"120\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"184\" y=\"99\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"199\" y=\"120\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"218\" y=\"99\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"233\" y=\"120\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><text x=\"530\" y=\"120\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"end\" font-weight=\"600\">길이 3</text><text x=\"40\" y=\"162\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">3단계</text><rect x=\"150\" y=\"141\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"165\" y=\"162\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"184\" y=\"141\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"199\" y=\"162\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"218\" y=\"141\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"233\" y=\"162\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"252\" y=\"141\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"267\" y=\"162\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"286\" y=\"141\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"301\" y=\"162\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><text x=\"530\" y=\"162\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"end\" font-weight=\"600\">길이 5</text><text x=\"40\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">4단계</text><rect x=\"150\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"165\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"184\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"199\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"218\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"233\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"252\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"267\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"286\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"301\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"320\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"335\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><rect x=\"354\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"369\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">B</text><rect x=\"388\" y=\"183\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"403\" y=\"204\" font-size=\"16\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">A</text><text x=\"530\" y=\"204\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"end\" font-weight=\"600\">길이 8</text></svg>",
   "tests": [
    [
     "4",
     "8"
    ],
    [
     "0",
     "1"
    ],
    [
     "1",
     "2"
    ],
    [
     "2",
     "3"
    ],
    [
     "10",
     "144"
    ],
    [
     "20",
     "17711"
    ]
   ]
  },
  {
   "id": "101",
   "title": "현장 체험 버스 ① 몇 대가 필요할까",
   "level": 2,
   "topic": "차례대로 채우기",
   "body": "<p>여러 모둠이 줄을 선 순서대로 버스에 탑니다. 한 모둠은 반드시 같은 버스에 타야 합니다. 지금 버스에 자리가 모자라면 그 버스는 출발하고, 모둠은 다음 버스에 탑니다. 버스 정원이 C명일 때 버스는 모두 몇 대 필요할까요?</p><p><b>입력</b> 첫째 줄에 모둠 수 N과 버스 정원 C, 둘째 줄에 각 모둠의 인원이 줄을 선 순서대로 주어집니다. (1 ≤ N ≤ 1,000, 1 ≤ 모둠 인원 ≤ C ≤ 1,000)</p><p><b>출력</b> 필요한 버스의 수를 출력합니다.</p>",
   "examples": [
    [
     "6 8\n4 5 3 6 2 7",
     "4"
    ]
   ],
   "hints": "<ul><li>첫 버스에 4명이 타면 4자리가 남습니다. 5명은 함께 탈 수 없어 다음 버스에 탑니다.</li><li>출발한 버스에는 다시 탈 수 없습니다. 지금 버스의 남은 자리만 기억하면 됩니다.</li><li>마지막 버스를 빠뜨리지 않으려면 처음부터 1대로 시작하세요.</li></ul>",
   "solutions": [
    {
     "title": "탄 인원을 기억하기",
     "code": "n, c = map(int, input().split())\nbuses = 1\nriding = 0\nfor group in map(int, input().split()):\n    if riding + group > c:\n        buses += 1\n        riding = 0\n    riding += group\nprint(buses)",
     "note": "<p>태웠을 때 정원을 넘으면 새 버스를 부르고 인원을 0으로 되돌립니다. 그다음에는 어느 경우든 모둠을 태워요. 공통된 일을 <code>if</code> 밖에 두면 코드가 단순해집니다.</p>"
    },
    {
     "title": "남은 자리로 생각하기",
     "code": "n, c = map(int, input().split())\nbuses = seats = 0\nfor group in map(int, input().split()):\n    if seats < group:\n        buses, seats = buses + 1, c\n    seats -= group\nprint(buses)",
     "note": "<p>처음에는 버스도 자리도 0이라고 둡니다. 자리가 모자라면 새 버스가 와서 자리가 C개가 돼요. 첫 번째 버스도 같은 규칙으로 처리되므로 특별한 시작값이 필요 없습니다.</p>"
    },
    {
     "title": "버스별 명단 만들기",
     "code": "n, c = map(int, input().split())\nbuses = [[]]\nfor group in map(int, input().split()):\n    if sum(buses[-1]) + group > c:\n        buses.append([])\n    buses[-1].append(group)\nprint(len(buses))",
     "note": "<p>버스마다 어떤 모둠이 탔는지 리스트로 남깁니다. <code>buses[-1]</code>은 항상 지금 버스예요. <code>print(buses)</code>로 과정을 확인할 수 있어 틀린 곳을 찾을 때 편합니다.</p>"
    },
    {
     "title": "누적 합에서 건너뛰기",
     "code": "from bisect import bisect_right\nfrom itertools import accumulate\n\nn, c = map(int, input().split())\ntotal = [0, *accumulate(map(int, input().split()))]\nstart = buses = 0\nwhile start < n:\n    start = bisect_right(total, total[start] + c) - 1\n    buses += 1\nprint(buses)",
     "note": "<p><code>total[i]</code>는 앞의 i개 모둠을 더한 인원입니다. 지금 위치에서 C명을 더 태울 수 있는 마지막 지점을 이분 탐색으로 찾아 한 번에 건너뛰어요. 정원을 바꿔 가며 여러 번 물을 때 빛나는 방법입니다.</p>"
    }
   ],
   "wrap": "<p>\"차례대로, 넘치면 새로\"는 대회에 자주 나오는 모양입니다. 이 풀이를 함수로 만들어 두면 다음 단계 문제의 <b>부품</b>이 됩니다.</p>",
   "more": "<p>다음 문제로 이어집니다. 버스 수가 정해져 있다면 정원은 최소 몇 명이어야 할까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 186\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>정원 8명 버스에 모둠을 차례대로 태우면 네 대가 필요한 그림</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"186\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"18\" y=\"52\" width=\"122\" height=\"72\" rx=\"10\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"46\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"112\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"79\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">1호차</text><rect x=\"27\" y=\"66\" width=\"52\" height=\"40\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"53\" y=\"92\" font-size=\"17\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">4</text><rect x=\"152\" y=\"52\" width=\"122\" height=\"72\" rx=\"10\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"180\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"246\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"213\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">2호차</text><rect x=\"161\" y=\"66\" width=\"65\" height=\"40\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"193.5\" y=\"92\" font-size=\"17\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">5</text><rect x=\"226\" y=\"66\" width=\"39\" height=\"40\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"245.5\" y=\"92\" font-size=\"17\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">3</text><rect x=\"286\" y=\"52\" width=\"122\" height=\"72\" rx=\"10\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"314\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"380\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"347\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">3호차</text><rect x=\"295\" y=\"66\" width=\"78\" height=\"40\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"334\" y=\"92\" font-size=\"17\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">6</text><rect x=\"373\" y=\"66\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#9ADCF2\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"386\" y=\"92\" font-size=\"17\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">2</text><rect x=\"420\" y=\"52\" width=\"122\" height=\"72\" rx=\"10\" fill=\"#173A31\" stroke=\"#F6F3E7\" stroke-width=\"2.5\"/><circle cx=\"448\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><circle cx=\"514\" cy=\"126\" r=\"11\" fill=\"#F6F3E7\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"481\" y=\"36\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"middle\" font-weight=\"600\">4호차</text><rect x=\"429\" y=\"66\" width=\"91\" height=\"40\" rx=\"4\" fill=\"#FFD75E\" stroke=\"#F6F3E7\" stroke-width=\"2\"/><text x=\"474.5\" y=\"92\" font-size=\"17\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"600\">7</text><text x=\"280\" y=\"168\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">정원 8명, 모둠 4 5 3 6 2 7을 차례대로</text></svg>",
   "tests": [
    [
     "6 8\n4 5 3 6 2 7",
     "4"
    ],
    [
     "6 10\n4 5 3 6 2 7",
     "3"
    ],
    [
     "1 5\n5",
     "1"
    ],
    [
     "4 10\n5 5 5 5",
     "2"
    ],
    [
     "5 3\n3 3 3 3 3",
     "5"
    ],
    [
     "5 100\n1 2 3 4 5",
     "1"
    ],
    [
     "4 7\n1 6 1 6",
     "2"
    ]
   ]
  },
  {
   "id": "102",
   "title": "현장 체험 버스 ② 가장 작은 정원",
   "level": 3,
   "topic": "답을 정하고 확인하기",
   "body": "<p>이번에는 버스가 B대뿐입니다. 모둠은 줄을 선 순서대로 타고, 한 모둠은 같은 버스에 타야 합니다. 모든 버스의 정원이 같을 때, B대 이하로 모두 태울 수 있는 가장 작은 정원은 몇 명일까요?</p><p><b>입력</b> 첫째 줄에 모둠 수 N과 버스 수 B, 둘째 줄에 각 모둠의 인원이 줄을 선 순서대로 주어집니다. (1 ≤ B ≤ N ≤ 50, 1 ≤ 모둠 인원 ≤ 50)</p><p><b>출력</b> 가장 작은 정원을 출력합니다.</p>",
   "examples": [
    [
     "6 3\n4 5 3 6 2 7",
     "9"
    ]
   ],
   "hints": "<ul><li>정원이 9명이면 (4, 5), (3, 6), (2, 7)로 3대에 모두 탑니다. 8명이면 3대로는 안 됩니다.</li><li>앞 문제의 풀이로 \"정원이 C일 때 몇 대 필요한가?\"를 바로 알 수 있습니다.</li><li>정원이 커질수록 필요한 버스는 줄거나 같습니다. 그렇다면 <b>이분 탐색</b>을 쓸 수 있습니다.</li></ul>",
   "solutions": [
    {
     "title": "정원을 하나씩 늘려 보기",
     "code": "def buses_needed(groups, cap):\n    buses, riding = 1, 0\n    for group in groups:\n        if riding + group > cap:\n            buses, riding = buses + 1, 0\n        riding += group\n    return buses\n\n\nn, b = map(int, input().split())\ngroups = list(map(int, input().split()))\ncap = max(groups)\nwhile buses_needed(groups, cap) > b:\n    cap += 1\nprint(cap)",
     "note": "<p>앞 문제의 풀이를 함수로 만들어 다시 썼습니다. 가장 큰 모둠은 탈 수 있어야 하므로 그 인원부터 시작해 1명씩 늘려요. 처음으로 B대 이하가 되는 정원이 답입니다.</p>"
    },
    {
     "title": "정답을 이분 탐색",
     "code": "def fits(groups, cap, b):\n    riding = 0\n    for group in groups:\n        if riding + group > cap:\n            b, riding = b - 1, 0\n        riding += group\n    return b >= 1\n\n\nn, b = map(int, input().split())\ngroups = list(map(int, input().split()))\nlow, high = max(groups), sum(groups)\nwhile low < high:\n    mid = (low + high) // 2\n    if fits(groups, mid, b):\n        high = mid\n    else:\n        low = mid + 1\nprint(low)",
     "note": "<p>가능한 정원은 가장 큰 모둠의 인원부터 전체 인원 사이에 있습니다. 가운데 값이 되면 더 작게, 안 되면 더 크게 좁혀요. 이렇게 답을 정해 놓고 확인하는 방법을 <b>매개 변수 탐색</b>이라고 합니다.</p>"
    },
    {
     "title": "마지막 버스를 기준으로 나누기",
     "code": "from functools import lru_cache\nfrom itertools import accumulate\n\nn, b = map(int, input().split())\ntotal = [0, *accumulate(map(int, input().split()))]\n\n\n@lru_cache(maxsize=None)\ndef best(end, buses):\n    if buses == 1:\n        return total[end]\n    return min(max(best(cut, buses - 1), total[end] - total[cut])\n               for cut in range(buses - 1, end))\n\n\nprint(best(n, b))",
     "note": "<p>앞에서부터 <code>end</code>개의 모둠을 버스 몇 대에 나누어 태우는 가장 작은 정원을 구합니다. 마지막 버스가 어디서 시작하는지 모두 시도하고, 더 붐비는 쪽이 가장 작아지는 경우를 골라요.</p>"
    },
    {
     "title": "bisect에 key 주기",
     "code": "from bisect import bisect_left\n\nn, b = map(int, input().split())\ngroups = list(map(int, input().split()))\n\n\ndef ok(cap):\n    buses = seats = 0\n    for group in groups:\n        if seats < group:\n            buses, seats = buses + 1, cap\n        seats -= group\n    return buses <= b\n\n\ncaps = range(max(groups), sum(groups) + 1)\nprint(caps[bisect_left(caps, True, key=ok)])",
     "note": "<p>정원을 키우면 <code>ok</code>의 결과는 거짓, 거짓, 참, 참처럼 한 번만 바뀝니다. <code>bisect_left</code>로 처음 참이 되는 곳을 찾으면 끝이에요. <code>key</code>는 파이썬 3.10부터 쓸 수 있습니다.</p>"
    }
   ],
   "wrap": "<p>\"최솟값을 구하라\"가 어려우면 \"이 값이면 <b>가능한가?</b>\"로 질문을 바꾸세요. 확인하는 일이 쉽고 답이 한 방향으로만 바뀐다면 이분 탐색이 통합니다.</p>",
   "more": "<p>모둠이 줄 선 순서를 마음대로 바꿀 수 있다면 왜 훨씬 어려운 문제가 될까요?</p>",
   "fig": "",
   "tests": [
    [
     "6 3\n4 5 3 6 2 7",
     "9"
    ],
    [
     "1 1\n5",
     "5"
    ],
    [
     "4 4\n3 9 2 1",
     "9"
    ],
    [
     "5 1\n1 2 3 4 5",
     "15"
    ],
    [
     "5 2\n1 2 3 4 5",
     "9"
    ],
    [
     "10 3\n50 1 50 1 50 1 50 1 50 1",
     "102"
    ]
   ]
  },
  {
   "id": "103",
   "title": "게시판 사진 붙이기 ① 붙일 수 있는 자리",
   "level": 2,
   "topic": "격자 완전 탐색",
   "body": "<p>N × M 칸으로 된 게시판에 K × K 크기의 정사각형 사진을 한 장 붙이려고 합니다. 얼룩이 있는 칸은 사진으로 덮을 수 없습니다. 사진을 붙일 수 있는 자리는 모두 몇 곳일까요?</p><p><b>입력</b> 첫째 줄에 N, M, K, 둘째 줄부터 N개의 줄에 게시판 상태가 주어집니다. <code>.</code>은 깨끗한 칸, <code>#</code>은 얼룩입니다. (1 ≤ N, M ≤ 30, 1 ≤ K ≤ 30)</p><p><b>출력</b> 사진을 붙일 수 있는 자리의 수를 출력합니다.</p>",
   "examples": [
    [
     "4 5 2\n.....\n.#...\n.....\n...#.",
     "6"
    ]
   ],
   "hints": "<ul><li>사진의 왼쪽 위 칸을 정하면 자리가 하나 정해집니다.</li><li>사진이 게시판보다 크면 붙일 수 있는 자리는 0곳입니다.</li><li>K줄을 잘라 보고 그 안에 <code>#</code>이 <b>하나도 없는지</b> 확인하면 됩니다.</li></ul>",
   "solutions": [
    {
     "title": "모든 자리를 칸마다 확인",
     "code": "n, m, k = map(int, input().split())\nboard = [input().strip() for _ in range(n)]\ncount = 0\nfor r in range(n - k + 1):\n    for c in range(m - k + 1):\n        clean = True\n        for i in range(r, r + k):\n            for j in range(c, c + k):\n                if board[i][j] == \"#\":\n                    clean = False\n        if clean:\n            count += 1\nprint(count)",
     "note": "<p>왼쪽 위 칸을 모두 시도하고, 사진이 덮는 칸을 하나씩 살핍니다. 사진이 게시판보다 크면 <code>range</code>가 비어 반복이 일어나지 않으므로 답은 저절로 0이 돼요.</p>"
    },
    {
     "title": "문자열을 잘라 in으로 확인",
     "code": "n, m, k = map(int, input().split())\nboard = [input().strip() for _ in range(n)]\nprint(sum(all(\"#\" not in line[c:c + k]\n              for line in board[r:r + k])\n          for r in range(n - k + 1)\n          for c in range(m - k + 1)))",
     "note": "<p>줄을 잘라 <code>#</code>이 없는지 보고, K줄 모두 깨끗하면 <code>all</code>이 참이 됩니다. 안쪽 반복문 두 개가 \"모든 줄에 얼룩이 없다\"라는 문장으로 바뀌었어요.</p>"
    },
    {
     "title": "얼룩이 막는 자리 지우기",
     "code": "n, m, k = map(int, input().split())\nspots = {(r, c) for r in range(n - k + 1)\n         for c in range(m - k + 1)}\nfor r in range(n):\n    for c, cell in enumerate(input().strip()):\n        if cell == \"#\":\n            spots -= {(r - i, c - j) for i in range(k)\n                      for j in range(k)}\nprint(len(spots))",
     "note": "<p>거꾸로 생각합니다. 얼룩 하나는 자신을 덮게 되는 자리들을 못 쓰게 만들어요. 가능한 자리의 집합에서 그 자리들을 지우면 남은 것이 답입니다. 얼룩이 적을수록 빠릅니다.</p>"
    },
    {
     "title": "얼룩 수의 누적 합",
     "code": "n, m, k = map(int, input().split())\nacc = [[0] * (m + 1) for _ in range(n + 1)]\nfor r in range(1, n + 1):\n    line = input().strip()\n    for c in range(1, m + 1):\n        acc[r][c] = ((line[c - 1] == \"#\") + acc[r - 1][c]\n                     + acc[r][c - 1] - acc[r - 1][c - 1])\nprint(sum(acc[r][c] - acc[r - k][c]\n          - acc[r][c - k] + acc[r - k][c - k] == 0\n          for r in range(k, n + 1) for c in range(k, m + 1)))",
     "note": "<p>왼쪽 위부터의 얼룩 수를 미리 구해 두면 어떤 구역의 얼룩 수도 바로 나옵니다. 0이면 붙일 수 있는 자리예요. 게시판이 수백 칸으로 커져도 걱정 없습니다.</p>"
    }
   ],
   "wrap": "<p>격자에서 정사각형을 찾을 때는 <b>기준이 되는 한 칸</b>을 먼저 정하세요. 끝나는 위치 <code>n - k + 1</code>은 작은 그림으로 꼭 확인합니다.</p>",
   "more": "<p>다음 문제로 이어집니다. 사진의 크기를 고를 수 있다면 가장 큰 사진은 얼마나 클까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 216\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>얼룩이 두 칸 있는 4×5 게시판에서 2×2 사진을 붙일 수 있는 자리와 없는 자리</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"216\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"60\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"126\" cy=\"86\" r=\"12\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><rect x=\"148\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"214\" cy=\"174\" r=\"12\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><rect x=\"236\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"150\" y=\"22\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#2E9C6B\" stroke-width=\"5\"/><rect x=\"62\" y=\"22\" width=\"84\" height=\"84\" rx=\"6\" fill=\"none\" stroke=\"#D0473F\" stroke-width=\"5\"/><text x=\"310\" y=\"70\" font-size=\"16\" fill=\"#9BE08C\" text-anchor=\"start\" font-weight=\"600\">초록: 얼룩이 없어 가능</text><text x=\"310\" y=\"102\" font-size=\"16\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">빨강: 얼룩을 덮어 불가능</text><text x=\"310\" y=\"142\" font-size=\"16\" fill=\"#FFD75E\" text-anchor=\"start\" font-weight=\"600\">가능한 자리는 모두 6곳</text></svg>",
   "tests": [
    [
     "4 5 2\n.....\n.#...\n.....\n...#.",
     "6"
    ],
    [
     "1 1 1\n#",
     "0"
    ],
    [
     "2 3 3\n...\n...",
     "0"
    ],
    [
     "3 3 1\n.#.\n#.#\n.#.",
     "5"
    ],
    [
     "3 4 3\n....\n....\n....",
     "2"
    ],
    [
     "5 5 2\n#...#\n.....\n..#..\n.....\n#...#",
     "8"
    ]
   ]
  },
  {
   "id": "104",
   "title": "게시판 사진 붙이기 ② 가장 큰 사진",
   "level": 3,
   "topic": "작은 답으로 큰 답 만들기",
   "body": "<p>같은 게시판에 이번에는 가능한 한 큰 정사각형 사진을 붙이려고 합니다. 얼룩이 있는 칸은 덮을 수 없습니다. 붙일 수 있는 가장 큰 사진의 한 변은 몇 칸일까요?</p><p><b>입력</b> 첫째 줄에 N과 M, 둘째 줄부터 N개의 줄에 게시판 상태가 주어집니다. <code>.</code>은 깨끗한 칸, <code>#</code>은 얼룩입니다. (1 ≤ N, M ≤ 30)</p><p><b>출력</b> 가장 큰 사진의 한 변의 길이를 출력합니다. 깨끗한 칸이 없으면 0을 출력합니다.</p>",
   "examples": [
    [
     "4 5\n.....\n.#...\n.....\n...#.",
     "3"
    ]
   ],
   "hints": "<ul><li>앞 문제의 풀이로 \"K 크기의 사진을 붙일 수 있는가?\"를 확인할 수 있습니다.</li><li>K 크기를 붙일 수 있으면 그보다 작은 크기도 붙일 수 있습니다.</li><li>어떤 칸을 <b>오른쪽 아래 모서리</b>로 하는 가장 큰 정사각형은 왼쪽, 위, 왼쪽 위 칸의 답으로 정해집니다.</li></ul>",
   "solutions": [
    {
     "title": "큰 사진부터 시도",
     "code": "def can_attach(board, k):\n    n, m = len(board), len(board[0])\n    for r in range(n - k + 1):\n        for c in range(m - k + 1):\n            if all(\"#\" not in line[c:c + k]\n                   for line in board[r:r + k]):\n                return True\n    return False\n\n\nn, m = map(int, input().split())\nboard = [input().strip() for _ in range(n)]\nsize = min(n, m)\nwhile size > 0 and not can_attach(board, size):\n    size -= 1\nprint(size)",
     "note": "<p>앞 문제의 확인 방법을 함수로 만들고 가장 큰 크기부터 줄여 봅니다. 처음 성공한 크기가 답이에요. 자리를 하나만 찾으면 되므로 <code>return True</code>로 바로 끝냅니다.</p>"
    },
    {
     "title": "크기를 이분 탐색",
     "code": "n, m = map(int, input().split())\nboard = [input().strip() for _ in range(n)]\n\n\ndef ok(k):\n    return any(all(\"#\" not in line[c:c + k]\n                   for line in board[r:r + k])\n               for r in range(n - k + 1)\n               for c in range(m - k + 1))\n\n\nlow, high = 0, min(n, m)\nwhile low < high:\n    mid = (low + high + 1) // 2\n    if ok(mid):\n        low = mid\n    else:\n        high = mid - 1\nprint(low)",
     "note": "<p>K가 되면 더 작은 크기도 모두 되므로 답을 이분 탐색할 수 있습니다. 30가지 크기도 5번만 확인하면 끝나요. 최댓값을 찾을 때는 가운데 값을 올림해야 무한 반복에 빠지지 않습니다.</p>"
    },
    {
     "title": "모서리마다 답을 적는 표",
     "code": "n, m = map(int, input().split())\nbest = [[0] * (m + 1) for _ in range(n + 1)]\nfor r in range(1, n + 1):\n    line = input().strip()\n    for c in range(1, m + 1):\n        if line[c - 1] == \".\":\n            best[r][c] = 1 + min(best[r - 1][c],\n                                 best[r][c - 1],\n                                 best[r - 1][c - 1])\nprint(max(map(max, best)))",
     "note": "<p><code>best[r][c]</code>는 그 칸이 오른쪽 아래 모서리인 가장 큰 정사각형의 크기입니다. 이웃한 세 칸 중 <b>가장 작은 답</b>에 1을 더하면 돼요. 모든 칸을 한 번씩만 보는 동적 계획법입니다.</p>"
    },
    {
     "title": "한 줄만 기억하기",
     "code": "n, m = map(int, input().split())\nabove = [0] * (m + 1)\nanswer = 0\nfor _ in range(n):\n    now = [0]\n    for c, cell in enumerate(input().strip()):\n        size = 0\n        if cell == \".\":\n            size = 1 + min(now[c], above[c], above[c + 1])\n        now.append(size)\n    answer = max(answer, *now)\n    above = now\nprint(answer)",
     "note": "<p>표를 채울 때 필요한 것은 바로 윗줄뿐입니다. 그래서 두 줄만 번갈아 쓰면 기억 공간이 크게 줄어요. 게시판이 아주 길어도 한 줄씩 읽으며 답을 구할 수 있습니다.</p>"
    }
   ],
   "wrap": "<p>앞 문제를 <b>부품</b>으로 쓰면 풀이 1과 2가 바로 나옵니다. 더 빠른 답이 필요하면 \"이 칸에서 끝나는 가장 큰 답\"을 표에 적어 보세요.</p>",
   "more": "<p>정사각형이 아니라 직사각형 사진도 된다면 넓이가 가장 큰 사진을 어떻게 찾을까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 216\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>얼룩이 두 칸 있는 4×5 게시판에서 가장 큰 3×3 사진의 자리</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"216\" rx=\"14\" fill=\"#1F4B3F\"/><rect x=\"60\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"20\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"126\" cy=\"86\" r=\"12\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><rect x=\"148\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"64\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"108\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"104\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"192\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#173A31\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><circle cx=\"214\" cy=\"174\" r=\"12\" fill=\"#FF9C94\" stroke=\"none\" stroke-width=\"2.5\"/><rect x=\"236\" y=\"152\" width=\"44\" height=\"44\" rx=\"0\" fill=\"#F6F3E7\" stroke=\"#7FA598\" stroke-width=\"1.5\"/><rect x=\"150\" y=\"22\" width=\"128\" height=\"128\" rx=\"6\" fill=\"none\" stroke=\"#2E9C6B\" stroke-width=\"5\"/><text x=\"310\" y=\"84\" font-size=\"17\" fill=\"#9BE08C\" text-anchor=\"start\" font-weight=\"600\">한 변이 3칸인 사진</text><text x=\"310\" y=\"116\" font-size=\"15\" fill=\"#F6F3E7\" text-anchor=\"start\" font-weight=\"600\">4칸은 얼룩을 피할 수 없음</text></svg>",
   "tests": [
    [
     "4 5\n.....\n.#...\n.....\n...#.",
     "3"
    ],
    [
     "1 1\n#",
     "0"
    ],
    [
     "1 1\n.",
     "1"
    ],
    [
     "3 3\n...\n...\n...",
     "3"
    ],
    [
     "2 4\n.#.#\n#.#.",
     "1"
    ],
    [
     "5 6\n......\n..#...\n......\n......\n#.....",
     "3"
    ]
   ]
  },
  {
   "id": "105",
   "title": "숫자 버튼 ① 가장 적게 누르기",
   "level": 2,
   "topic": "거꾸로 생각하기",
   "body": "<p>화면에 1이 적힌 기계에 버튼이 두 개 있습니다. 하나는 수에 1을 더하고, 다른 하나는 수를 2배로 만듭니다. 화면의 수를 N으로 만들려면 버튼을 최소 몇 번 눌러야 할까요?</p><p><b>입력</b> 첫째 줄에 N이 주어집니다. (1 ≤ N ≤ 1,000)</p><p><b>출력</b> 버튼을 누르는 최소 횟수를 출력합니다.</p>",
   "examples": [
    [
     "10",
     "4"
    ]
   ],
   "hints": "<ul><li>1 → 2 → 4 → 5 → 10으로 4번이면 됩니다.</li><li>앞에서 시작하면 매번 두 갈래로 나뉩니다. <b>10에서 거꾸로</b> 가면 어떨까요?</li><li>홀수는 2배를 해서 만들 수 없으므로 바로 앞 수에서 1을 더한 것입니다.</li></ul>",
   "solutions": [
    {
     "title": "N에서 거꾸로 돌아가기",
     "code": "n = int(input())\ncount = 0\nwhile n > 1:\n    if n % 2 == 0:\n        n //= 2\n    else:\n        n -= 1\n    count += 1\nprint(count)",
     "note": "<p>짝수면 2로 나누고 홀수면 1을 뺍니다. 수가 클 때는 1씩 빼는 것보다 절반으로 줄이는 쪽이 항상 이득이에요. 거꾸로 가면 선택할 것이 없어져 문제가 단순해집니다.</p>"
    },
    {
     "title": "재귀 함수로 표현",
     "code": "def press(n):\n    if n == 1:\n        return 0\n    if n % 2:\n        return press(n - 1) + 1\n    return press(n // 2) + 1\n\n\nprint(press(int(input())))",
     "note": "<p>\"N을 만드는 횟수는 바로 앞 수를 만드는 횟수에 1을 더한 것\"입니다. 수가 빠르게 줄어들어 재귀 깊이는 20을 넘지 않아요. 점화식을 그대로 코드로 옮긴 모습입니다.</p>"
    },
    {
     "title": "이진수로 보기",
     "code": "binary = f\"{int(input()):b}\"\nprint(len(binary) - 1 + binary.count(\"1\") - 1)",
     "note": "<p>이진수에서 2배는 뒤에 0을 붙이는 것, 1을 더하는 것은 끝의 0을 1로 바꾸는 것입니다. 그래서 답은 늘어난 자릿수와 새로 생긴 1의 개수를 더한 값이에요. 10은 <code>1010</code>이므로 3 + 1 = 4입니다.</p>"
    },
    {
     "title": "작은 수부터 표 채우기",
     "code": "n = int(input())\nbest = [0] * (n + 1)\nfor x in range(2, n + 1):\n    best[x] = best[x - 1] + 1\n    if x % 2 == 0:\n        best[x] = min(best[x], best[x // 2] + 1)\nprint(best[n])",
     "note": "<p>어떤 수에 오는 방법은 1 작은 수에서 오거나 절반에서 오는 것뿐입니다. 둘 중 나은 쪽을 골라 표를 채워요. 규칙이 조금 바뀌어도 통하는 튼튼한 방법입니다.</p>"
    }
   ],
   "wrap": "<p>앞으로 가는 길이 여러 갈래라면 <b>도착점에서 거꾸로</b> 살펴보세요. 선택지가 줄어드는 경우가 많습니다.</p>",
   "more": "<p>다음 문제로 이어집니다. 화면에 나오면 안 되는 수가 있다면 거꾸로 가는 방법이 여전히 통할까요?</p>",
   "fig": "",
   "tests": [
    [
     "10",
     "4"
    ],
    [
     "1",
     "0"
    ],
    [
     "2",
     "1"
    ],
    [
     "3",
     "2"
    ],
    [
     "15",
     "6"
    ],
    [
     "16",
     "4"
    ],
    [
     "1000",
     "14"
    ],
    [
     "511",
     "16"
    ],
    [
     "999",
     "16"
    ]
   ]
  },
  {
   "id": "106",
   "title": "숫자 버튼 ② 금지된 수 피하기",
   "level": 3,
   "topic": "상태 공간 탐색",
   "body": "<p>앞 문제의 기계가 고장 나서, 화면에 금지된 수가 나타나면 멈춰 버립니다. 1에서 시작해 1을 더하는 버튼과 2배로 만드는 버튼만으로, 금지된 수를 한 번도 거치지 않고 N을 만들려면 최소 몇 번 눌러야 할까요?</p><p><b>입력</b> 첫째 줄에 N과 금지된 수의 개수 K, 둘째 줄에 금지된 수 K개가 주어집니다. (2 ≤ N ≤ 1,000, 1 ≤ K ≤ 100) 1과 N은 금지된 수가 아닙니다.</p><p><b>출력</b> 최소 횟수를 출력합니다. 만들 수 없으면 -1을 출력합니다.</p>",
   "examples": [
    [
     "10 1\n5",
     "5"
    ]
   ],
   "hints": "<ul><li>금지된 수가 없으면 1 → 2 → 4 → 5 → 10으로 4번입니다. 5를 피하면 1 → 2 → 4 → 8 → 9 → 10으로 5번입니다.</li><li>거꾸로 가며 짝수를 무조건 절반으로 줄이면 금지된 5에 부딪힙니다. 이제는 두 갈래를 모두 살펴야 합니다.</li><li>화면의 수를 <b>방</b>, 버튼을 <b>통로</b>라고 생각하면 최단 거리 문제가 됩니다.</li></ul>",
   "solutions": [
    {
     "title": "너비 우선 탐색",
     "code": "from collections import deque\n\nn, k = map(int, input().split())\nbanned = set(map(int, input().split()))\npress = {1: 0}\nqueue = deque([1])\nwhile queue:\n    x = queue.popleft()\n    for nxt in (x + 1, x * 2):\n        if nxt <= n and nxt not in banned and nxt not in press:\n            press[nxt] = press[x] + 1\n            queue.append(nxt)\nprint(press.get(n, -1))",
     "note": "<p>1에서 한 번, 두 번 눌러 갈 수 있는 수를 차례로 넓혀 갑니다. <code>press</code>는 횟수를 적는 표이면서 이미 가 본 수의 목록이에요. 수는 커지기만 하므로 N을 넘으면 버려도 됩니다.</p>"
    },
    {
     "title": "집합으로 한 번씩 누르기",
     "code": "n, k = map(int, input().split())\nseen = set(map(int, input().split())) | {1}\nnow, count = {1}, 0\nwhile now and n not in now:\n    now = {y for x in now for y in (x + 1, x * 2) if y <= n}\n    now -= seen\n    seen |= now\n    count += 1\nprint(count if now else -1)",
     "note": "<p><code>now</code>는 지금 횟수로 만들 수 있는 모든 수입니다. 금지된 수를 처음부터 \"이미 본 수\"에 넣어 두면 저절로 걸러져요. 더 갈 곳이 없어 집합이 비면 만들 수 없는 것입니다.</p>"
    },
    {
     "title": "작은 수부터 표 채우기",
     "code": "n, k = map(int, input().split())\nbanned = set(map(int, input().split()))\nINF = float(\"inf\")\nbest = [INF] * (n + 1)\nbest[1] = 0\nfor x in range(2, n + 1):\n    if x in banned:\n        continue\n    best[x] = best[x - 1] + 1\n    if x % 2 == 0:\n        best[x] = min(best[x], best[x // 2] + 1)\nprint(best[n] if best[n] < INF else -1)",
     "note": "<p>앞 문제의 풀이 4에서 금지된 수를 건너뛰는 두 줄만 더했습니다. 금지된 수는 무한대로 남아 길에서 저절로 빠져요. 튼튼한 풀이를 알아 두면 조건이 바뀌어도 조금만 고치면 됩니다.</p>"
    },
    {
     "title": "기억하는 재귀",
     "code": "from functools import lru_cache\n\nn, k = map(int, input().split())\nbanned = set(map(int, input().split()))\n\n\n@lru_cache(maxsize=None)\ndef press(x):\n    if x == 1:\n        return 0\n    if x in banned:\n        return float(\"inf\")\n    ways = [press(x - 1)]\n    if x % 2 == 0:\n        ways.append(press(x // 2))\n    return min(ways) + 1\n\n\nfor x in range(1, n):\n    press(x)\nanswer = press(n)\nprint(answer if answer < float(\"inf\") else -1)",
     "note": "<p>도착점에서 거꾸로 두 갈래를 모두 물어보고 나은 쪽을 고릅니다. 작은 수부터 미리 불러 답을 저장해 두었으므로 재귀가 깊어지지 않아요.</p>"
    }
   ],
   "wrap": "<p>조건 하나가 바뀌면 지름길이 틀릴 수 있습니다. 앞 단계의 풀이를 그대로 쓰기 전에 <b>왜 맞았는지</b> 떠올리고, 새 조건에서도 맞는지 작은 예로 확인하세요.</p>",
   "more": "<p>1을 빼는 버튼이 하나 더 생긴다면 네 가지 풀이 중 어떤 것을 가장 쉽게 고칠 수 있을까요?</p>",
   "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 200\" role=\"img\" font-family=\"Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif\"><title>5를 피해 1, 2, 4, 8, 9, 10으로 가는 다섯 번의 버튼</title><defs><marker id=\"aF6F3E7\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#F6F3E7\"/></marker><marker id=\"aFFD75E\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FFD75E\"/></marker><marker id=\"aFF9C94\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#FF9C94\"/></marker><marker id=\"a9ADCF2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#9ADCF2\"/></marker></defs><rect width=\"560\" height=\"200\" rx=\"14\" fill=\"#1F4B3F\"/><line x1=\"64\" y1=\"70\" x2=\"99\" y2=\"70\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><line x1=\"149\" y1=\"70\" x2=\"184\" y2=\"70\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><line x1=\"234\" y1=\"70\" x2=\"294\" y2=\"70\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><line x1=\"344\" y1=\"70\" x2=\"394\" y2=\"70\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><line x1=\"444\" y1=\"70\" x2=\"489\" y2=\"70\" stroke=\"#FFD75E\" stroke-width=\"3\" marker-end=\"url(#aFFD75E)\"/><text x=\"82.5\" y=\"52\" font-size=\"13\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">×2</text><text x=\"167.5\" y=\"52\" font-size=\"13\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">×2</text><text x=\"265\" y=\"52\" font-size=\"13\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">×2</text><text x=\"370\" y=\"52\" font-size=\"13\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">+1</text><text x=\"467.5\" y=\"52\" font-size=\"13\" fill=\"#FFD75E\" text-anchor=\"middle\" font-weight=\"600\">+1</text><line x1=\"224\" y1=\"92\" x2=\"248\" y2=\"134\" stroke=\"#7FA598\" stroke-width=\"3\" marker-end=\"url(#a7FA598)\"/><circle cx=\"265\" cy=\"156\" r=\"24\" fill=\"#173A31\" stroke=\"#FF9C94\" stroke-width=\"2.5\"/><text x=\"265\" y=\"163\" font-size=\"19\" fill=\"#FF9C94\" text-anchor=\"middle\" font-weight=\"600\">5</text><text x=\"300\" y=\"162\" font-size=\"15\" fill=\"#FF9C94\" text-anchor=\"start\" font-weight=\"600\">금지</text><circle cx=\"40\" cy=\"70\" r=\"23\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"40\" y=\"77\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">1</text><circle cx=\"125\" cy=\"70\" r=\"23\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"125\" y=\"77\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">2</text><circle cx=\"210\" cy=\"70\" r=\"23\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"210\" y=\"77\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">4</text><circle cx=\"320\" cy=\"70\" r=\"23\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"320\" y=\"77\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">8</text><circle cx=\"420\" cy=\"70\" r=\"23\" fill=\"#9ADCF2\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"420\" y=\"77\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">9</text><circle cx=\"515\" cy=\"70\" r=\"23\" fill=\"#FFD75E\" stroke=\"none\" stroke-width=\"2.5\"/><text x=\"515\" y=\"77\" font-size=\"18\" fill=\"#173A31\" text-anchor=\"middle\" font-weight=\"800\">10</text></svg>",
   "tests": [
    [
     "10 1\n5",
     "5"
    ],
    [
     "2 1\n5",
     "1"
    ],
    [
     "7 1\n6",
     "-1"
    ],
    [
     "10 2\n5 9",
     "-1"
    ],
    [
     "1000 3\n500 250 125",
     "17"
    ],
    [
     "64 2\n32 63",
     "-1"
    ],
    [
     "9 2\n4 3",
     "-1"
    ]
   ]
  }
 ]
};
