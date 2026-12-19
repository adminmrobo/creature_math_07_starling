# 첫 화면 목차 카드: 장마다 미니 인포그래픽 + 그 장을 이끄는 조수 얼굴
from html import escape as E
from chapters import CAST, CHAPTERS

GUIDE = {1: "sia", 2: "haru", 3: "moa", 4: "sia", 5: "haru", 6: "moa", 7: "sia"}   # 장 대화에서 박사와 묻고 답하는 조수
G, GD, A, C, B, S = "#7bd389", "#2f8f63", "#f2a541", "#e2577f", "#2f7fb8", "#5b6878"


def t(x, y, s, size=12, col=GD, anchor="middle", w="700"):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}" font-weight="{w}">{s}</text>'


def arrow(i, col):
    return f'<defs><marker id="ar{i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10z" fill="{col}"/></marker></defs>'


def bird(x, y, ang=0, col=B, s=1.0):
    return f'<path d="M{6*s:.1f} 0L{-5*s:.1f} {-4.5*s:.1f}L{-2.5*s:.1f} 0L{-5*s:.1f} {4.5*s:.1f}z" fill="{col}" transform="translate({x} {y}) rotate({ang})"/>'


def art(n):
    if n == 1:   # 이웃 찾기: 부채꼴 시야
        pts = [(150, 30, 1), (168, 66, 1), (182, 44, 0), (90, 46, 0), (132, 84, 1), (60, 70, 0), (205, 80, 0)]
        return (f'<path d="M110 56 L 145.4 91.4 A 50 50 0 1 1 145.4 20.6 Z" fill="{B}" opacity=".15" stroke="{B}"/>'
                + "".join(bird(x, y, -10, B if k else S, 1.1) for x, y, k in pts) + bird(110, 56, 0, A, 1.5)
                + t(120, 112, "d &lt; R 이고 cos θ ≥ cos 135°", col=B))
    if n == 2:   # 떨어지기: 화살표가 밖으로
        return ("".join(bird(x, y, 0, B, 1.2) for x, y in [(96, 52), (130, 40), (124, 70)])
                + arrow(2, C) + f'<g stroke="{C}" stroke-width="2.5" marker-end="url(#ar2)"><line x1="92" y1="54" x2="58" y2="66"/><line x1="134" y1="36" x2="160" y2="16"/><line x1="128" y1="74" x2="156" y2="92"/></g>'
                + t(120, 112, "Σ (나 − 이웃) ÷ d²", col=C))
    if n == 3:   # 맞추기: 제각각 → 같은 쪽
        left = "".join(bird(x, y, a, S, 1.1) for x, y, a in [(40, 40, 30), (66, 70, -80), (30, 80, 160), (80, 34, 200)])
        right = "".join(bird(x, y, -15, B, 1.1) for x, y in [(160, 36), (190, 50), (170, 72), (204, 80), (150, 60)])
        return (left + arrow(3, S) + f'<line x1="100" y1="58" x2="132" y2="58" stroke="{S}" stroke-width="2" marker-end="url(#ar3)"/>' + right
                + t(120, 112, "평균 속도 − 내 속도", col=B))
    if n == 4:   # 모이기: 무게중심
        pts = [(70, 30), (170, 26), (190, 80), (60, 84)]
        return ("".join(bird(x, y, 0, B, 1.2) for x, y in pts)
                + f'<path d="M114 50L126 62M126 50L114 62" stroke="{C}" stroke-width="3"/>' + arrow(4, GD)
                + "".join(f'<line x1="{x}" y1="{y}" x2="{x + (120 - x) * .55:.0f}" y2="{y + (56 - y) * .55:.0f}" stroke="{GD}" stroke-width="2" marker-end="url(#ar4)"/>' for x, y in pts)
                + t(120, 112, "무게중심 − 내 자리", col=GD))
    if n == 5:   # 세 힘의 합
        return (arrow(5, A) + f'<g transform="translate(80 92)" stroke-width="3" fill="none">'
                f'<line x1="0" y1="0" x2="-30" y2="15" stroke="{C}"/><line x1="-30" y1="15" x2="-50" y2="-25" stroke="{B}"/><line x1="-50" y1="-25" x2="10" y2="-45" stroke="{GD}"/>'
                f'<line x1="0" y1="0" x2="10" y2="-45" stroke="{A}" stroke-width="4" marker-end="url(#ar5)"/></g>'
                + bird(80, 92, -78, A, 1.4) + t(170, 46, "1.5·S", 12, C) + t(170, 64, "+ A + C", 12, B) + t(170, 82, "→ 크기 자르기", 12, A)
                + t(120, 112, "a = w·S + w·A + w·C", col=A))
    if n == 6:   # 질서 지표 곡선
        xs = [(40, 22), (70, 26), (100, 36), (130, 56), (160, 84), (190, 92)]
        return (f'<line x1="30" y1="96" x2="210" y2="96" stroke="{S}"/><line x1="30" y1="14" x2="30" y2="96" stroke="{S}"/>'
                f'<polyline points="{" ".join(f"{x},{y}" for x, y in xs)}" fill="none" stroke="{B}" stroke-width="3"/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="3.5" fill="{B}"/>' for x, y in xs) + t(44, 12, "φ", 11, S) + t(200, 88, "흔들림", 10, S, w="400")
                + t(120, 112, "φ = |Σ 단위 속도| ÷ N", col=B))
    if n == 7:   # 일곱 이웃 그물
        pts = [(40, 30), (80, 20), (120, 40), (160, 24), (200, 44), (60, 70), (110, 80), (150, 66), (190, 86)]
        links = [(0, 1), (1, 2), (2, 3), (3, 4), (0, 5), (5, 6), (6, 7), (7, 8), (2, 6), (2, 7), (4, 8), (1, 5), (3, 7)]
        return ("".join(f'<line x1="{pts[a][0]}" y1="{pts[a][1]}" x2="{pts[b][0]}" y2="{pts[b][1]}" stroke="{B}" opacity=".4" stroke-width="1.5"/>' for a, b in links)
                + "".join(bird(x, y, 0, B, 1.1) for x, y in pts) + t(120, 112, "가장 가까운 7마리 · 쌍 N(N−1)÷2"))


def cards():
    out = []
    for c in CHAPTERS:
        q, _, concept = c["title"].partition(" — ")
        g = GUIDE[c["num"]]
        faces = "".join(f'<img src="{CAST[k][1]}" alt="{CAST[k][0]}" title="{CAST[k][0]}" width="26" height="26">' for k in ("doctor", g, "bot", "fly"))
        out.append(
            f'<a class="toc-card" href="{c["slug"]}.html">'
            f'<div class="art"><svg viewBox="0 0 240 120" role="img" aria-label="{E(concept)} 미리보기 그림">{art(c["num"])}</svg><span class="no">{c["num"]}</span></div>'
            f'<div class="body"><div class="q">{E(q)}</div><div class="concept">{E(concept)}</div>'
            f'<div class="who"><img class="guide" src="{CAST[g][1]}" alt="" width="40" height="40"><span><b>{CAST[g][0]}</b>와 함께</span><span class="faces">{faces}</span></div></div></a>')
    return "\n    ".join(out)
