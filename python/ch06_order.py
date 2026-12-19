# 6장 질서 지표 — φ = |Σ 단위 속도| ÷ N. 흔들림(노이즈)이 커지면 질서가 무너진다
# 실행: python ch06_order.py  →  ch06_order.png   (빅섹 모형, 1995)
import math
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

def phi(angles_deg):
    a = np.radians(angles_deg); return math.hypot(np.cos(a).sum(), np.sin(a).sum()) / len(a)
print(f"0°, 10°, 20° 세 마리 → φ = {phi([0, 10, 20]):.3f}")
print(f"0°, 180° 두 마리 → φ = {phi([0, 180]):.3f}")
print(f"0°, 90°, 180°, 270° 네 마리 → φ = {phi([0, 90, 180, 270]):.3f}")
rng = np.random.default_rng(6)
print(f"제멋대로 400마리 → φ ≈ {phi(rng.uniform(0, 360, 400)):.3f}  (대략 1/√400 = {1/20:.3f})")

def vicsek(eta, N=300, L=7.0, r=1.0, v0=0.1, steps=400, seed=1):
    g = np.random.default_rng(seed)
    p = g.uniform(0, L, (N, 2)); th = g.uniform(-np.pi, np.pi, N); out = []
    for t in range(steps):
        d = p[:, None, :] - p[None, :, :]; d -= L * np.round(d / L)
        nb = (d ** 2).sum(2) < r * r
        s = nb.astype(float) @ np.sin(th); c = nb.astype(float) @ np.cos(th)
        th = np.arctan2(s, c) + eta * (g.random(N) - 0.5)
        p = (p + v0 * np.c_[np.cos(th), np.sin(th)]) % L
        if t >= steps - 100: out.append(math.hypot(np.cos(th).sum(), np.sin(th).sum()) / N)
    return float(np.mean(out))
etas = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5]
res = [vicsek(e) for e in etas]
for e, f in zip(etas, res): print(f"흔들림 η = {e:.1f} → φ = {f:.2f}")

fig, ax = plt.subplots(figsize=(7, 3.8), dpi=110)
ax.plot(etas, res, "o-", color="#2f7fb8", lw=2); ax.set_ylim(0, 1.05)
ax.set_xlabel("noise eta (radians)"); ax.set_ylabel("order phi"); ax.set_title("Vicsek model, 300 birds: more noise, less order")
plt.tight_layout(); plt.savefig("ch06_order.png")
