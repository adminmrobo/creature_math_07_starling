# -*- coding: utf-8 -*-
"""AI가 만든 코드 검사기 — 장 페이지의 프롬프트로 AI가 만든 코드를 실행해, 출력 숫자가 기준값과 맞는지 확인합니다.

사용법:
    python check_ai.py ch05 ai_steer.py

- AI 코드를 따로 만든 빈 폴더에서 실행하고(최대 120초), 화면에 찍힌 숫자를 모읍니다.
- 기준값(이 저장소의 python/ch0N_*.py가 낸 값)이 출력에 있는지 허용 오차 안에서 찾습니다.
- '흔한 실수 신호'에 해당하는 숫자가 보이면 따로 알려 줍니다.
- 결과는 판정을 돕는 참고입니다. 출력 형식이 다르면 숫자를 못 찾을 수 있으니, 이상하면 출력을 직접 읽어 보세요.
"""
import os, re, shutil, subprocess, sys, tempfile

# 장별 기준값: (설명, 값, 허용 오차)
EXPECT = {
    "ch01": [("A까지 거리", 5.0, 0.001), ("A의 cos", 0.6, 0.0005), ("B의 cos", -0.9701, 0.0005), ("C까지 거리", 8.246, 0.001), ("cos 135°", -0.7071, 0.0005)],
    "ch02": [("합의 가로", -1.0, 0.001), ("합의 세로", -0.5, 0.001), ("합의 크기", 1.118, 0.002), ("떨어지기 3초 뒤 최소 간격", 1.003, 0.01)],
    "ch03": [("평균 속도", 1.0, 0.001), ("맞추기 세로", 2.0, 0.001), ("숫자 평균(틀림)", 180, 0.5), ("120걸음 질서 지표", 1.0, 0.002)],
    "ch04": [("무게중심 가로", 3.0, 0.001), ("거리", 3.162, 0.002), ("나 포함 평균(비교)", 2.25, 0.005), ("이웃 무게중심 무리 수", 11, 0)],
    "ch05": [("합의 세로", 2.25, 0.001), ("합의 크기", 2.305, 0.002), ("자른 가로", 0.217, 0.002), ("자른 세로", 0.976, 0.002), ("속력 맞춘 가로", 2.429, 0.002)],
    "ch06": [("0·10·20° φ", 0.990, 0.002), ("제멋대로 400마리 φ", 0.054, 0.004), ("η 0.5 φ", 0.99, 0.02), ("η 4.5 φ", 0.16, 0.05)],
    "ch07": [("300마리 쌍", 44850, 0), ("1만 마리 쌍", 49995000, 0), ("1배 이웃 평균", 12.0, 0.05), ("3배 거리 기준 조각", 93, 0)],
}
# 흔한 실수 신호: (설명, 판정 함수(숫자 목록) → 참이면 경고)
FLAGS = {
    "ch01": [("시야각을 바꿔도 이웃 수가 같음(52마리가 두 번 이상) → 시야각 검사가 빠졌을 수 있음", lambda xs: xs.count(52) >= 2)],
    "ch02": [("합이 (1, 0.5) → (이웃 − 나)로 부호가 뒤집혔을 수 있음", lambda xs: any(abs(x - 0.5) < 1e-3 for x in xs) and not any(abs(x + 0.5) < 1e-3 for x in xs)),
             ("합이 (−1, −1) → d²가 아니라 d로 나눴을 수 있음", lambda xs: any(abs(x - 1.414) < 2e-3 for x in xs))],
    "ch03": [("각도 평균만 있고 벡터 결과 0°가 없음 → 방향을 숫자로 평균했을 수 있음", lambda xs: any(abs(x - 180) < 0.5 for x in xs) and not any(abs(x) < 0.5 or abs(x - 360) < 0.5 for x in xs))],
    "ch04": [("무리 수가 1뿐 → 이웃이 아니라 전체 무게중심을 썼을 수 있음", lambda xs: 1 in xs and 11 not in xs)],
    "ch05": [("자른 값이 (0.5, 1) → 성분마다 따로 잘라 방향이 바뀌었을 수 있음", lambda xs: any(abs(x - 0.5) < 1e-3 for x in xs) and not any(abs(x - 0.976) < 2e-3 for x in xs))],
    "ch06": [("0·10·20°에서 2.97 → N으로 나누지 않았을 수 있음", lambda xs: any(abs(x - 2.970) < 0.005 for x in xs))],
    "ch07": [("300마리 쌍이 89,700 → 같은 쌍을 두 번 셌을 수 있음", lambda xs: 89700 in xs)],
}

def numbers(text):
    return [float(m) for m in re.findall(r"-?\d+(?:\.\d+)?", text.replace(",", ""))]

def main():
    if len(sys.argv) != 3 or sys.argv[1] not in EXPECT:
        print(__doc__); print("장 이름:", ", ".join(EXPECT)); sys.exit(1)
    ch, code = sys.argv[1], os.path.abspath(sys.argv[2])
    d = tempfile.mkdtemp(); shutil.copy(code, d)
    try:
        r = subprocess.run([sys.executable, os.path.basename(code)], cwd=d, capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        print("✗ 120초 안에 끝나지 않았습니다. 그래프 창(plt.show)을 띄우는 코드라면 닫거나 저장만 하게 바꿔 보세요."); sys.exit(2)
    out = r.stdout
    print("── AI 코드 출력 ──────────────"); print(out.strip() or "(출력 없음)")
    if r.returncode:
        print("── 오류 ──"); print(r.stderr.strip()[-800:])
    xs = numbers(out)
    print("── 기준값 대조 ──────────────")
    ok = 0
    for label, val, tol in EXPECT[ch]:
        hit = any(abs(x - val) <= tol + 1e-12 for x in xs)
        ok += hit
        print(f"{'✓' if hit else '✗'} {label}: 기준 {val}" + ("" if hit else "  ← 출력에서 찾지 못함"))
    for label, f in FLAGS.get(ch, []):
        if f(xs): print("⚠", label)
    print(f"── {ok}/{len(EXPECT[ch])} 일치 ──")
    print("숫자가 다르면 장 페이지의 'AI 판단 코너'에서 무엇을 빼먹었는지 찾아보세요.")

if __name__ == "__main__":
    main()
