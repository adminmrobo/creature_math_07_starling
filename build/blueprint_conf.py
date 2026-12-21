# -*- coding: utf-8 -*-
"""찌르레기 봇 설계도 설정(공통 틀 build/blueprint.py가 읽음). 부품 k번 = k장."""
import math, random
from blueprint import INK, LINE, AMB, COR, LIL, GRN, CYN, BG, arrow, dim, rep

CONF = dict(
    creature="찌르레기 봇", code="ST-07", view="평면도", scale="1 : 1 (놀이용 값)", date="2026-12-21",
    designer="moa", reviewer="doctor", helper="bot",
    note="모아가 무리 한가운데의 한 마리를 위에서 내려다보고 그린 평면도입니다. 값은 놀이터와 같습니다(R 3.0, 시야 270°). 부품 번호를 누르면 원리 카드로, 카드를 누르면 그 장으로 갑니다.",
    parts=[
        ("시야 270° 레이더", "d < R 이고 cos θ ≥ cos 135°", "거리와 보이는 각도로 이웃을 고름", "neighbor", (300, 200)),
        ("떨어지기 추진기", "S = Σ (나 − 이웃) ÷ d²", "가까울수록 세게 밀어냄", "separate", (396, 333)),
        ("맞추기 방향타", "A = 평균 속도 − 내 속도", "이웃이 나는 쪽으로 조금씩 돎", "align", (400, 375)),
        ("모이기 자석", "C = 무게중심 − 내 자리", "이웃 가운데로 다가감", "cohesion", (465, 348)),
        ("세 힘 합성기", "a = 1.5S + 1A + 1C,  최대 힘에서 자름", "세 화살표를 하나로 더함", "vecsum", (461, 307)),
        ("질서 계기", "φ = |v̂₁ + … + v̂ₙ| ÷ N", "모두 한 방향이면 1", "order", (660, 380)),
        ("일곱 이웃 고리", "쌍의 수 = N(N − 1) ÷ 2", "거리 대신 가장 가까운 7마리", "seven", (660, 170)),
    ],
)

def bird(x, y, a, c=CYN, s=1.0, extra=""):
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({a:.1f}) scale({s})"><path d="M14 0 L-10 -9 L-5 0 L-10 9 Z" fill="{c}"/>{extra}</g>'

def drawing():
    cx, cy, R = 430, 300, 150
    a0 = math.radians(135)
    radar = (f'<path d="M{cx} {cy} L{cx + R * math.cos(a0):.1f} {cy - R * math.sin(a0):.1f} A{R} {R} 0 1 1 {cx + R * math.cos(a0):.1f} {cy + R * math.sin(a0):.1f} Z" fill="rgba(159,224,255,.08)" stroke="{CYN}" stroke-width="1.6">'
             f'<animate attributeName="fill-opacity" values=".6;1;.6" {rep("3s")}/></path>'
             f'<path d="M{cx} {cy} L{cx + R * math.cos(a0):.1f} {cy - R * math.sin(a0):.1f} A{R} {R} 0 0 0 {cx + R * math.cos(a0):.1f} {cy + R * math.sin(a0):.1f} Z" fill="none" stroke="{COR}" stroke-dasharray="4 4" opacity=".7"/>'
             f'<text x="{cx - 128}" y="{cy + 5}" font-size="12" fill="{COR}" text-anchor="middle">안 보임 90°</text>'
             f'<circle cx="{cx}" cy="{cy}" r="{R * .4:.0f}" fill="none" stroke="{COR}" stroke-width="1.2" stroke-dasharray="2 4"/>')
    rnd = random.Random(21); flock = ""
    others = [(cx + 35, cy - 35), (cx + 95, cy - 70), (cx + 120, cy - 20), (cx - 30, cy - 110), (cx + 30, cy - 100), (cx - 60, cy - 40), (cx + 80, cy + 40),
              (cx - 150, cy - 70), (cx - 80, cy - 170), (cx - 120, cy + 140)]
    for k, (x, y) in enumerate(others):
        near = k < 7
        a = -8 + rnd.uniform(-25, 25)
        flock += bird(x, y, a, AMB if near else "#ffffff66", .9)
        if near: flock += f'<line x1="{cx}" y1="{cy}" x2="{x}" y2="{y}" stroke="{AMB}" stroke-width="1" opacity=".45"/>'
    me = f'<g>{bird(cx, cy, -8, "#fff", 1.6)}<animateTransform attributeName="transform" type="translate" values="0 0;4 -2;0 0" {rep("2s")}/></g>'
    # 세 힘을 꼬리에 머리를 이어 더하기: 1.5S → A → C, 합은 처음에서 끝으로
    P0 = (cx, cy); P1 = (cx - 67, cy + 67); P2 = (P1[0] + 75, P1[1] + 15); P3 = (P2[0] + 55, P2[1] - 67)
    forces = (arrow(*P0, *P1, COR, 2.6) + arrow(*P1, *P2, CYN, 2.6) + arrow(*P2, *P3, GRN, 2.6)
              + f'<path d="M{cx + 33} {cy - 48} h12 M{cx + 39} {cy - 54} v12" stroke="{GRN}" stroke-width="2.4"/>'
              + f'<g>{arrow(*P0, *P3, AMB, 3.4)}<animate attributeName="opacity" values=".2;1;1;.2" keyTimes="0;.4;.8;1" {rep("3s")}/></g>')
    # 질서 계기(오른쪽 가운데)
    om = f'<rect x="604" y="330" width="116" height="100" rx="8" fill="none" stroke="{LINE}" stroke-dasharray="4 4"/><circle cx="662" cy="380" r="36" fill="none" stroke="#fff" stroke-opacity=".35"/>'
    for a in (-35, -15, 0, 20, 40):
        r = math.radians(a); om += f'<line x1="662" y1="380" x2="{662 + 36 * math.cos(r):.1f}" y2="{380 - 36 * math.sin(r):.1f}" stroke="{CYN}" stroke-width="1.2"/>'
    om += f'<g>{arrow(662, 380, 694, 378, AMB, 3)}<animateTransform attributeName="transform" type="scale" values="1;1.04;1" {rep("2s")}/></g>'
    # 일곱 이웃 고리(오른쪽 위)
    sv = f'<rect x="604" y="118" width="116" height="104" rx="8" fill="none" stroke="{LINE}" stroke-dasharray="4 4"/>'
    rr = random.Random(9); pts = sorted([(rr.uniform(612, 712), rr.uniform(126, 214)) for _ in range(14)], key=lambda p: (p[0] - 662) ** 2 + (p[1] - 170) ** 2)
    for i, (x, y) in enumerate(pts):
        if i < 7: sv += f'<line x1="662" y1="170" x2="{x:.1f}" y2="{y:.1f}" stroke="{AMB}"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;{i * .08:.2f};.9;1" {rep("3s")}/></line>'
        sv += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.5" fill="{AMB if i < 7 else CYN}"/>'
    sv += f'<circle cx="662" cy="170" r="5" fill="#fff"/>'
    dims = dim(cx, cy + R + 22, cx + R, cy + R + 22, "R = 3.0", 1, 13) + dim(cx - R * .4, cy - 70, cx, cy - 70, "sepR 1.2", 1, 12)
    return radar + flock + me + forces + om + sv + dims
