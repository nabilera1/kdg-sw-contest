"""문제 설명용 칠판 그림(SVG)을 만든다. 각 함수는 문제의 첫 번째 예시를 그린다."""
from math import cos, pi, sin

W, Y, P, B, DIM = "#F6F3E7", "#FFD75E", "#FF9C94", "#9ADCF2", "#7FA598"
BOARD, DARK = "#1F4B3F", "#173A31"


def t(x, y, s, size=16, fill=W, anchor="middle", weight=600):
    return (f'<text x="{x:g}" y="{y:g}" font-size="{size}" fill="{fill}" '
            f'text-anchor="{anchor}" font-weight="{weight}">{s}</text>')


def box(x, y, w, h, stroke=W, fill="none", r=6, sw=2.5, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r}" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>')


def dot(x, y, r, fill=Y, stroke="none"):
    return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>'


def line(x1, y1, x2, y2, c=W, sw=2.5, arrow=False, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    a = f' marker-end="url(#a{c[1:]})"' if arrow else ""
    return f'<line x1="{x1:g}" y1="{y1:g}" x2="{x2:g}" y2="{y2:g}" stroke="{c}" stroke-width="{sw}"{d}{a}/>'


def path(d, c=W, sw=2.5, arrow=False, fill="none"):
    a = f' marker-end="url(#a{c[1:]})"' if arrow else ""
    return f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{sw}"{a}/>'


def svg(h, title, *parts):
    marks = "".join(
        f'<marker id="a{c[1:]}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" '
        f'markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>'
        for c in (W, Y, P, B))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 {h}" role="img" '
            f'font-family="Pretendard,\'Apple SD Gothic Neo\',\'Malgun Gothic\',\'Noto Sans KR\',sans-serif">'
            f'<title>{title}</title><defs>{marks}</defs>'
            f'<rect width="560" height="{h}" rx="14" fill="{BOARD}"/>{"".join(parts)}</svg>')


def f11():
    p = []
    for b in range(3):
        x = 30 + b * 130
        p.append(box(x, 60, 112, 84, fill=DARK))
        p += [dot(x + 26 + (i % 3) * 30, 84 + (i // 3) * 34, 11) for i in range(5)]
        p.append(t(x + 56, 172, f"상자 {b + 1}"))
    p += [dot(450, 102, 11, P), dot(490, 102, 11, P)]
    p += [t(470, 172, "남은 2개", fill=P), t(280, 34, "간식 17개를 5개씩", 18, Y)]
    return svg(196, "간식 17개를 5개씩 담으면 상자 3개가 가득 차고 2개가 남는 그림", *p)


def f12():
    def clock(cx, h, m, label, c):
        q = [dot(cx, 112, 66, DARK, W)]
        for k in range(12):
            a = k * pi / 6
            q.append(line(cx + 56 * sin(a), 112 - 56 * cos(a), cx + 62 * sin(a), 112 - 62 * cos(a)))
        a, b = (h % 12 + m / 60) * pi / 6, m * pi / 30
        q += [line(cx, 112, cx + 32 * sin(a), 112 - 32 * cos(a), c, 6),
              line(cx, 112, cx + 48 * sin(b), 112 - 48 * cos(b), c, 3.5), dot(cx, 112, 5, c)]
        q.append(t(cx, 208, label, 20, c))
        return "".join(q)
    return svg(226, "22시 50분에서 95분이 지나면 다음 날 0시 25분이 되는 시계 그림",
               clock(110, 22, 50, "22:50", Y), line(200, 112, 358, 112, W, 3, True),
               t(278, 96, "95분 뒤", 18), t(278, 140, "자정을 넘음", 15, P),
               clock(450, 0, 25, "00:25", B))


def f22():
    x = lambda m: 40 + m * 8
    p = [t(280, 32, "45분 주차한 경우", 18, Y)]
    p += [box(x(0), 64, 240, 48, fill=DARK), t(160, 94, "처음 30분 1,000원"),
          box(x(30), 64, 80, 48, Y), t(x(35), 94, "+500", fill=Y),
          box(x(40), 64, 80, 48, Y), t(x(45), 94, "+500", fill=Y)]
    for m in (0, 30, 40, 50):
        p += [line(x(m), 116, x(m), 126), t(x(m), 146, m, 14)]
    p += [line(x(45), 116, x(45), 152, P, 3), t(x(45), 168, "45분", 15, P),
          t(160, 176, "5분만 지나도 10분으로 계산", 14, W)]
    return svg(194, "30분 기본요금 뒤에 10분 구간마다 500원이 붙는 시간 막대", *p)


def f23():
    pts = {"가위": (280, 52), "보": (420, 170), "바위": (140, 170)}
    p = [dot(x, y, 38, DARK, W) + t(x, y + 6, n, 18) for n, (x, y) in pts.items()]
    p += [path("M322 62 Q392 78 412 126", Y, 3, True), path("M378 182 L184 182", Y, 3, True),
          path("M148 128 Q168 78 236 62", Y, 3, True),
          t(280, 128, "화살표 방향으로 이깁니다", 15, Y)]
    return svg(226, "가위는 보를, 보는 바위를, 바위는 가위를 이기는 순환 관계 그림", *p)


def f31():
    p = []
    for i, ch in enumerate("OXOOX"):
        x = 80 + i * 100
        on = ch == "O"
        if on:
            p += [line(x + 40 * cos(a), 76 + 40 * sin(a), x + 50 * cos(a), 76 + 50 * sin(a), Y)
                  for a in (k * pi / 4 for k in range(8))]
        p += [dot(x, 76, 32, Y if on else DARK, Y if on else DIM), box(x - 12, 110, 24, 14, W, DARK, 3),
              t(x, 156, 2 ** (4 - i), 22, Y if on else DIM)]
    p.append(t(280, 196, "켜진 값만 더하기: 16 + 4 + 2 = 22", 18))
    return svg(216, "전구 다섯 개의 값 16, 8, 4, 2, 1 중 켜진 16, 4, 2를 더하면 22", *p)


def f32():
    p, s = [], 42
    for r in range(3):
        for c in range(r + 1):
            p.append(box(60 + c * s, 44 + r * s, s, s, W, [Y, B, P][r], 3))
        p.append(t(60 + (r + 1) * s + 14, 71 + r * s, f"{r + 1}개", 16, [Y, B, P][r], "start"))
    p += [box(330 + i * s, 128, s, s, W, DARK, 3) for i in range(2)]
    p += [box(330 + (2 + i) * s, 128, s, s, DIM, "none", 3, 2, "5 5") for i in range(2)]
    p += [t(414, 84, "남은 블록 2개", 17), t(414, 108, "다음 줄에는 4개가 필요", 14, P),
          t(123, 200, "3단 완성", 17, Y)]
    return svg(220, "블록 8개로 3단 계단을 만들고 2개가 남는 그림", *p)


def f33():
    p, vals = [], [5, 7, 11, 19, 35]
    for i, v in enumerate(vals):
        x, h = 50 + i * 100, v * 4
        p += [box(x, 180 - h, 56, h, W, B if v < 30 else Y, 4), t(x + 28, 172 - h, v, 18),
              t(x + 28, 204, f"{i}일", 15)]
    p += [line(30, 60, 530, 60, P, 2.5, dash="8 6"), t(60, 50, "목표 30", 15, P, "start")]
    return svg(222, "세포가 5, 7, 11, 19, 35로 늘어 4일째에 목표 30을 넘는 막대 그림", *p)


def f41():
    p = []
    for i, ch in enumerate("ABCDEFGHIJK"):
        x = 30 + i * 46
        hit = ch in "HK"
        p += [box(x, 92, 40, 44, Y if hit else W, DARK), t(x + 20, 121, ch, 20, Y if hit else W)]
    x = lambda ch: 50 + "ABCDEFGHIJK".index(ch) * 46
    p += [path(f"M{x('K')} 86 Q{(x('K') + x('H')) / 2} 36 {x('H') + 2} 86", Y, 3, True),
          t((x("K") + x("H")) / 2, 44, "3칸 앞으로", 16, Y),
          path(f"M{x('A')} 142 Q{x('A') - 6} 176 {x('B') + 8} 176", P, 3),
          t(x("B") + 18, 181, "A에서 더 앞으로 가면 Z로 이어집니다", 15, P, "start")]
    return svg(202, "암호 글자 K를 세 칸 앞으로 당기면 H가 되는 그림", *p)


COLOR = {"R": P, "G": "#9BE08C", "B": B, "Y": Y}


def bead(x, y, c, r=21):
    return dot(x, y, r, COLOR[c], W) + t(x, y + 6, c, 16, DARK, weight=800)


def f42():
    p = [line(20, 70, 540, 70, DIM)]
    s = "RRRBBGRR"
    p += [bead(56 + i * 64, 70, c) for i, c in enumerate(s)]
    i = 0
    for c, n in (("R", 3), ("B", 2), ("G", 1), ("R", 2)):
        a, b = 34 + i * 64, 78 + (i + n - 1) * 64
        p += [path(f"M{a} 104 V114 H{b} V104"), t((a + b) / 2, 144, f"{c}{n}", 22, COLOR[c])]
        i += n
    return svg(166, "구슬 줄 RRRBBGRR을 이어진 구간마다 R3, B2, G1, R2로 묶은 그림", *p)


def f43():
    def ring(cx, s, start):
        q = [dot(cx, 112, 62, "none", DIM)]
        for i, c in enumerate(s):
            a = 2 * pi * i / 5
            x, y = cx + 62 * sin(a), 112 - 62 * cos(a)
            q.append(bead(x, y, c, 19))
            if i == start:
                q.append(dot(x, y, 25, "none", Y))
        return "".join(q)
    return svg(244, "RGBBY 팔찌를 두 칸 지난 곳에서 읽으면 BBYRG가 되는 그림",
               ring(140, "RGBBY", 0), ring(420, "RGBBY", 2),
               t(140, 118, "RGBBY", 17), t(420, 118, "BBYRG", 17),
               t(280, 118, "같은 팔찌", 16, Y),
               t(280, 226, "노란 테두리에서 시계 방향으로 읽기", 15, W))


def f53():
    p = []
    rows = [([170, 160, 175, 165], (0, 1)), ([160, 170, 175, 165], (2, 3)),
            ([160, 170, 165, 175], (1, 2)), ([160, 165, 170, 175], None)]
    for k, (row, sw) in enumerate(rows):
        x0 = 20 + k * 136
        for i, h in enumerate(row):
            x, hh = x0 + i * 28, (h - 145) * 3
            c = Y if sw and i in sw else B
            p += [box(x, 150 - hh, 22, hh, W, c, 4, 2), dot(x + 11, 138 - hh, 9, c, W),
                  t(x + 11, 168, h, 11)]
        p.append(t(x0 + 54, 196, f"{k + 1}번째 교환" if sw else "완성", 14, Y if sw else W))
    return svg(214, "이웃한 두 사람을 세 번 바꾸어 키 순서로 서는 과정", *p)


def f61():
    return svg(220, "코딩 동아리와 로봇 동아리의 벤 다이어그램. 겹친 부분을 뺀 jiho와 yuna가 답",
               f'<circle cx="230" cy="116" r="84" fill="{Y}" fill-opacity=".28" stroke="{Y}" stroke-width="3"/>',
               f'<circle cx="330" cy="116" r="84" fill="{B}" fill-opacity=".28" stroke="{B}" stroke-width="3"/>',
               path("M280 48.5 A84 84 0 0 1 280 183.5 A84 84 0 0 1 280 48.5", DIM, 2, False, BOARD),
               t(190, 122, "jiho", 20), t(370, 122, "yuna", 20),
               t(280, 110, "minsu", 15), t(280, 132, "sora", 15),
               t(82, 60, "코딩", 17, Y), t(478, 60, "로봇", 17, B))


def grid(x0, y0, s, rows, fill=lambda r, c: DARK, size=18):
    return "".join(box(x0 + c * s, y0 + r * s, s, s, DIM, fill(r, c), 0, 1.5)
                   + t(x0 + c * s + s / 2, y0 + r * s + s / 2 + 6, v, size)
                   for r, row in enumerate(rows) for c, v in enumerate(row))


def f71():
    c = lambda r, k: (70 + (k - 1) * 48 + 24, 22 + (r - 1) * 48 + 24)
    pts = [c(1, 1), c(1, 2), c(1, 3), c(2, 3), c(2, 4)]
    p = [grid(70, 22, 48, [[""] * 4] * 4)]
    p += [line(*a, *b, Y, 3.5, True) for a, b in zip(pts, pts[1:])]
    p += [dot(*pts[0], 9, B), dot(*pts[-1], 11, P)]
    p += [t(300, 52, "FFRFLF", 22, Y, "start"), t(300, 88, "파랑: 출발 (1, 1), 오른쪽 보기", 15, B, "start"),
          t(300, 116, "R: 오른쪽으로 90도 회전", 15, W, "start"), t(300, 142, "L: 왼쪽으로 90도 회전", 15, W, "start"),
          t(300, 170, "분홍: 도착 (2, 4)", 15, P, "start")]
    return svg(236, "4×4 교실에서 로봇이 (1,1)에서 출발해 (2,4)에 도착하는 경로", *p)


def f72():
    hi = lambda ch: {"A": Y, "D": Y, "G": Y}.get(ch)
    def g(x, rows):
        return "".join(box(x + c * 52, 32 + r * 52, 52, 52, W, hi(v) or DARK, 0, 2)
                       + t(x + c * 52 + 26, 65 + r * 52, v, 22, DARK if hi(v) else W)
                       for r, row in enumerate(rows) for c, v in enumerate(row))
    return svg(222, "3×3 지도를 시계 방향으로 90도 돌리면 첫 번째 열이 첫 번째 줄이 되는 그림",
               g(50, ["ABC", "DEF", "GHI"]), g(354, ["GDA", "HEB", "IFC"]),
               path("M226 124 Q280 62 334 104", Y, 4, True), t(280, 146, "시계 방향", 16, Y), t(280, 168, "90도", 16, Y))


def f73():
    rows = [[1, 2, 0, 3], [4, 5, 1, 2], [0, 7, 8, 1], [3, 1, 6, 2]]
    best = {(2, 1), (2, 2), (3, 1), (3, 2)}
    return svg(236, "4×4 햇빛 점수표에서 합이 22인 2×2 꽃밭을 표시한 그림",
               grid(70, 22, 48, rows, lambda r, c: "#8A7420" if (r, c) in best else DARK),
               box(118, 118, 96, 96, Y, "none", 4, 4), box(70, 22, 96, 96, B, "none", 4, 3, "7 5"),
               t(310, 70, "1 + 2 + 4 + 5 = 12", 17, B, "start"), t(310, 156, "7 + 8 + 1 + 6 = 22", 17, Y, "start"),
               t(310, 182, "가장 큰 합", 15, Y, "start"))


def f81():
    teams = [(1, 4), (3, 5), (0, 6), (5, 7), (6, 9)]
    x = lambda h: 50 + h * 52
    p = []
    for i, (s, e) in enumerate(teams):
        on = i in (0, 3)
        p += [box(x(s), 20 + i * 32, x(e) - x(s), 24, Y if on else DIM, Y if on else DARK, 5, 2),
              t((x(s) + x(e)) / 2, 37 + i * 32, f"{s}시~{e}시", 13, DARK if on else W)]
    p.append(line(50, 188, 518, 188))
    for h in range(10):
        p += [line(x(h), 184, x(h), 192), t(x(h), 210, h, 13)]
    return svg(224, "강당 예약 다섯 개의 시간 막대. 1~4시와 5~7시를 고르면 두 팀", *p)


def f82():
    p = [path("M0 96 Q70 84 140 96 T280 96 T420 96 T560 96 V200 H0Z", B, 0, False, "#2C6B78")]
    xs = [50, 140, 220, 300, 380, 460]
    for i, x in enumerate(xs):
        if i == 0:
            p += [box(10, 92, 78, 40, W, DARK, 4), t(49, 118, "출발", 15)]
        elif i == 3:
            p += [f'<ellipse cx="{x}" cy="112" rx="28" ry="13" fill="none" stroke="{P}" stroke-width="2.5" stroke-dasharray="5 5"/>',
                  t(x, 118, "X", 17, P)]
        else:
            p.append(f'<ellipse cx="{x}" cy="112" rx="30" ry="15" fill="{W}"/>' + t(x, 118, i, 16, DARK))
    for i, v in enumerate((1, 1, 2, 0, 2, 2)):
        p.append(t(xs[i], 166, f"{v}가지", 16, P if i == 3 else Y))
    p += [path("M226 92 Q300 34 374 90", Y, 3, True), path("M146 92 Q180 60 214 90", W, 2.5, True),
          path("M386 92 Q420 60 454 90", W, 2.5, True), path("M60 88 Q138 24 212 88", W, 2.5, True),
          path("M60 88 Q96 64 134 90", W, 2.5, True)]
    return svg(188, "세 번째 돌이 부서진 징검다리와 각 돌에 오는 방법의 수", *p)


def f83():
    pos = {1: (60, 110), 2: (190, 50), 3: (190, 170), 4: (340, 50), 5: (340, 170), 6: (480, 110)}
    short = {(1, 2), (2, 4), (4, 6)}
    p = [line(*pos[a], *pos[b], Y if (a, b) in short else DIM, 5 if (a, b) in short else 2.5)
         for a, b in ((1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 6), (5, 6))]
    d = {1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3}
    for k, (x, y) in pos.items():
        p += [dot(x, y, 24, [W, B, P, Y][d[k]]), t(x, y + 7, k, 20, DARK, weight=800),
              t(x, y - 32, f"{d[k]}번", 14, [W, B, P, Y][d[k]])]
    p.append(t(280, 222, "방 위의 글자는 지나온 통로의 수", 14))
    return svg(238, "여섯 개의 방과 일곱 개의 통로. 1, 2, 4, 6번 방을 지나는 길이 최단 경로", *p)


def f24():
    return svg(212, "18×25 액자를 90도 돌려 30×20 상자에 담는 그림",
               box(50, 24, 90, 125, W, Y, 4), t(95, 92, "18 × 25", 16, DARK),
               t(95, 180, "그대로는 안 들어감", 14, P),
               path("M168 86 Q205 50 242 86", Y, 4, True), t(205, 116, "90도", 16, Y),
               box(300, 46, 180, 120, W, DARK, 4, 4), box(306, 70, 150, 90, W, Y, 4), t(381, 120, "25 × 18", 16, DARK),
               t(390, 194, "중 상자 30 × 20에 쏙", 15))


def f54():
    times = [0, 15, 28, 43, 56]
    x = lambda s: 36 + s * 8.6
    p = []
    for i, (a, b) in enumerate(zip(times, times[1:])):
        on = i == 1
        p += [box(x(a), 50, x(b) - x(a), 50, W, Y if on else DARK, 4), t((x(a) + x(b)) / 2, 82, f"{b - a}초", 18, DARK if on else W),
              t((x(a) + x(b)) / 2, 36, f"{i + 1}번", 15, Y if on else W)]
    p += [line(x(s), 102, x(s), 112) + t(x(s), 132, s, 15) for s in times]
    p.append(t(280, 164, "적힌 시간을 이웃끼리 빼면 구간 기록", 15))
    return svg(182, "15, 28, 43, 56초로 나뉜 계주 기록에서 2번 구간이 13초로 가장 빠른 그림", *p)


def f74():
    def g(x0, hit, press):
        q = []
        for r in range(4):
            for c in range(4):
                x, y = x0 + c * 42, 22 + r * 42
                on = (r, c) in hit
                q += [box(x, y, 42, 42, DIM, DARK, 0, 1.5), dot(x + 21, y + 21, 12, Y if on else BOARD, Y if on else DIM)]
                if (r, c) == press:
                    q.append(box(x + 3, y + 3, 36, 36, P, "none", 6, 3))
        return "".join(q)
    cross = lambda r, c: {(r, c), (r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)}
    a, b = cross(1, 1), cross(1, 2)
    return svg(238, "4×4 전등에서 (2,2)를 누르면 5개, 이어서 (2,3)을 누르면 6개가 켜진 그림",
               g(50, a, (1, 1)), g(342, a ^ b, (1, 2)), line(236, 106, 322, 106, W, 3, True),
               t(134, 218, "(2, 2)를 누름: 5개", 15), t(426, 218, "(2, 3)을 누름: 6개", 15))


def f84():
    def row(y, coins, label, c):
        q, x = [t(40, y + 6, label, 16, c, "start")], 200
        for v in coins:
            w = v * 44
            q += [box(x, y - 22, w, 44, W, c, 22), t(x + w / 2, y + 7, f"{v}", 20, DARK)]
            x += w + 6
        return "".join(q) + t(530, y + 6, f"{len(coins)}개", 20, c, "end")
    return svg(190, "6원을 4, 1, 1로 내면 3개, 3, 3으로 내면 2개인 그림",
               t(280, 34, "1, 3, 4원 토큰으로 6원 내기", 17),
               row(82, (4, 1, 1), "큰 것부터", P), row(146, (3, 3), "가장 적게", Y))


def f91():
    return svg(214, "잠김과 열림 두 상태 사이를 C와 P로 오가는 상태 그림",
               dot(150, 112, 48, DARK, W), t(150, 118, "잠김", 20), dot(410, 112, 48, DARK, Y), t(410, 118, "열림", 20, Y),
               path("M190 82 Q280 34 368 80", Y, 3, True), t(280, 46, "C 카드", 16, Y),
               path("M370 142 Q280 190 192 144", B, 3, True), t(280, 192, "P 밀기: 입장", 16, B),
               path("M112 82 Q44 50 50 112 Q52 160 106 138", P, 3, True), t(62, 190, "P 밀기: 경고", 15, P),
               path("M448 82 Q516 50 510 112 Q508 160 454 138", W, 2.5, True), t(498, 190, "C 카드", 15))


def f92():
    pos = {1: (200, 34), 2: (120, 98), 3: (280, 98), 4: (120, 198), 5: (280, 198)}
    es = ((1, 2), (1, 3), (2, 3), (2, 4), (2, 5), (3, 4), (3, 5), (4, 5))
    p = [line(*pos[a], *pos[b], W, 3) for a, b in es]
    for k, (x, y) in pos.items():
        d = sum(k in e for e in es)
        c = Y if d % 2 else B
        p += [dot(x, y, 17, c), t(x, y + 6, k, 16, DARK, weight=800)]
    p += [t(340, 80, "선의 수", 17, W, "start"), t(340, 110, "1번 2개, 2번 4개, 3번 4개", 15, B, "start"),
          t(340, 138, "4번 3개, 5번 3개", 15, Y, "start"), t(340, 168, "홀수인 점이 2개: 가능", 16, Y, "start")]
    return svg(232, "집 모양 그림에서 선의 수가 홀수인 점은 4번과 5번 두 개", *p)


def f93():
    p = [line(280, 60, 280, 168, W, 4), line(130, 76, 430, 76, W, 4), path("M240 170 H320", W, 5)]
    for x in (130, 430):
        p += [line(x, 76, x - 44, 120), line(x, 76, x + 44, 120), path(f"M{x - 54} 120 Q{x} 146 {x + 54} 120 Z", W, 2.5, False, DARK)]
        p += [dot(x - 28 + i * 28, 108, 12, Y) for i in range(3)]
    p += [dot(252 + i * 28, 200, 12, Y) for i in range(3)]
    p += [t(130, 172, "3개", 16), t(430, 172, "3개", 16), t(350, 206, "남긴 3개", 15, W, "start"),
          t(280, 36, "왼쪽, 오른쪽, 남긴 쪽 중 어디에 있는지 한 번에 확인", 15, Y)]
    return svg(226, "금화 9개를 3개씩 나누어 두 묶음을 저울에 올린 그림", *p)


def f94():
    rows = ["1010", "0111", "1100", "0101"]
    p = []
    for r, row in enumerate(rows):
        for c, v in enumerate(row):
            hit = (r, c) == (1, 1)
            p += [box(96 + c * 46, 16 + r * 46, 40, 40, P if hit else W, W if v == "1" else DARK, 5, 5 if hit else 2),
                  t(116 + c * 46, 43 + r * 46, v, 18, DARK if v == "1" else W)]
        odd = row.count("1") % 2
        p.append(t(290, 43 + r * 46, "홀수" if odd else "짝수", 15, Y if odd else DIM, "start"))
    for c in range(4):
        odd = sum(row[c] == "1" for row in rows) % 2
        p.append(t(116 + c * 46, 222, "홀수" if odd else "짝수", 14, Y if odd else DIM))
    p += [t(370, 96, "홀수인 두 줄이", 16, W, "start"), t(370, 122, "만나는 카드가 범인", 16, Y, "start")]
    return svg(238, "4×4 카드에서 앞면이 홀수인 두 번째 가로줄과 두 번째 세로줄이 만나는 칸", *p)


def f95():
    pos = {3: (70, 110), 1: (200, 50), 4: (200, 170), 2: (340, 110), 5: (480, 110)}
    p = []
    for a, b in ((3, 1), (3, 4), (1, 2), (4, 2), (2, 5)):
        (x1, y1), (x2, y2) = pos[a], pos[b]
        d = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** .5
        p.append(line(x1, y1, x2 - (x2 - x1) * 30 / d, y2 - (y2 - y1) * 30 / d, W, 3, True))
    for i, k in enumerate((3, 1, 4, 2, 5)):
        x, y = pos[k]
        p += [dot(x, y, 25, Y if i == 0 else B), t(x, y + 7, k, 20, DARK, weight=800), t(x, y - 33, f"{i + 1}번째", 14, Y)]
    return svg(214, "3번에서 시작해 1, 4, 2, 5번 순서로 이어지는 작업 그림", *p)


def f96():
    p, s = [], "A"
    for k in range(5):
        y, w = 30 + k * 42, 34
        x0 = 210
        p.append(t(40, y + 6, f"{k}단계", 15, W, "start"))
        for i, ch in enumerate(s):
            p += [box(x0 + i * w - 60, y - 15, w - 4, 30, W, Y if ch == "A" else B, 5, 2), t(x0 + i * w - 45, y + 6, ch, 16, DARK)]
        p.append(t(530, y + 6, f"길이 {len(s)}", 15, W, "end"))
        s = "".join({"A": "AB", "B": "A"}[c] for c in s)
    return svg(220, "A가 AB로, B가 A로 바뀌며 길이가 1, 2, 3, 5, 8로 자라는 무늬", *p)


def f101():
    p = []
    for i, bus in enumerate(((4,), (5, 3), (6, 2), (7,))):
        x = 18 + i * 134
        p += [box(x, 52, 122, 72, W, DARK, 10), dot(x + 28, 126, 11, W), dot(x + 94, 126, 11, W), t(x + 61, 36, f"{i + 1}호차", 15)]
        at = x + 9
        for g in bus:
            p += [box(at, 66, g * 13, 40, W, Y if g > 2 else B, 4, 2), t(at + g * 6.5, 92, g, 17, DARK)]
            at += g * 13
    p.append(t(280, 168, "정원 8명, 모둠 4 5 3 6 2 7을 차례대로", 16, Y))
    return svg(186, "정원 8명 버스에 모둠을 차례대로 태우면 네 대가 필요한 그림", *p)


def photo(h, title, size, spots, *notes):
    rows = [".....", ".#...", ".....", "...#."]
    p = []
    for r, row in enumerate(rows):
        for c, v in enumerate(row):
            p.append(box(60 + c * 44, 20 + r * 44, 44, 44, DIM, W if v == "." else DARK, 0, 1.5))
            if v == "#":
                p.append(dot(82 + c * 44, 42 + r * 44, 12, P))
    p += [box(62 + c * 44, 22 + r * 44, size * 44 - 4, size * 44 - 4, k, "none", 6, 5) for r, c, k in spots]
    return svg(h, title, *p, *notes)


def f103():
    return photo(216, "얼룩이 두 칸 있는 4×5 게시판에서 2×2 사진을 붙일 수 있는 자리와 없는 자리", 2,
                 [(0, 2, "#2E9C6B"), (0, 0, "#D0473F")],
                 t(310, 70, "초록: 얼룩이 없어 가능", 16, "#9BE08C", "start"),
                 t(310, 102, "빨강: 얼룩을 덮어 불가능", 16, P, "start"), t(310, 142, "가능한 자리는 모두 6곳", 16, Y, "start"))


def f104():
    return photo(216, "얼룩이 두 칸 있는 4×5 게시판에서 가장 큰 3×3 사진의 자리", 3, [(0, 2, "#2E9C6B")],
                 t(310, 84, "한 변이 3칸인 사진", 17, "#9BE08C", "start"), t(310, 116, "4칸은 얼룩을 피할 수 없음", 15, W, "start"))


def f106():
    xs = {1: 40, 2: 125, 4: 210, 8: 320, 9: 420, 10: 515, 5: 265}
    p = [line(xs[a] + 24, 70, xs[b] - 26, 70, Y, 3, True) for a, b in ((1, 2), (2, 4), (4, 8), (8, 9), (9, 10))]
    p += [t((xs[a] + xs[b]) / 2, 52, s, 13, Y) for a, b, s in ((1, 2, "×2"), (2, 4, "×2"), (4, 8, "×2"), (8, 9, "+1"), (9, 10, "+1"))]
    p += [line(224, 92, 248, 134, DIM, 3, True), dot(265, 156, 24, DARK, P), t(265, 163, 5, 19, P), t(300, 162, "금지", 15, P, "start")]
    p += [dot(xs[v], 70, 23, B if v < 10 else Y) + t(xs[v], 77, v, 18, DARK, weight=800) for v in (1, 2, 4, 8, 9, 10)]
    return svg(200, "5를 피해 1, 2, 4, 8, 9, 10으로 가는 다섯 번의 버튼", *p)


FIGURES = {name[1:]: fn for name, fn in globals().items() if name[0] == "f" and name[1:].isdigit()}
