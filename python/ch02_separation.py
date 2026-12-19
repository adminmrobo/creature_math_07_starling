# 2장 떨어지기 — 가까운 이웃마다 (나 − 이웃) ÷ d² 를 더한다. 방향은 멀어지는 쪽, 세기는 1/d
# 실행: python ch02_separation.py  →  ch02_separation.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False
T2 = lambda v: "(" + ", ".join(f"{x:g}" for x in v) + ")"   # (가로, 세로) 보기 좋게

def separation(me, others, sepR=1.5):
    s = np.zeros(2)
    for o in others:
        d = me - o; d2 = d @ d
        if 1e-12 < d2 < sepR * sepR:
            s += d / d2
    return s

me = np.array([0.0, 0.0])
nb = [np.array([1.0, 0.0]), np.array([0.0, 2.0])]
for o in nb:
    d = me - o; print(f"이웃 {T2(o)}: (나 − 이웃) = {T2(d)}, d = {np.linalg.norm(d):.1f} → 밀어내는 힘 {T2(d / (d @ d))}, 세기 {1/np.linalg.norm(d):.2f}")
S = separation(me, nb, sepR=2.5)
print(f"합 = ({S[0]:.3f}, {S[1]:.3f}), 크기 {np.linalg.norm(S):.3f}")
print(f"부호를 뒤집으면(이웃 − 나) = ({-S[0]:.3f}, {-S[1]:.3f}) → 오히려 이웃 쪽으로 당겨짐")

# 1차원 줄 세우기: 20마리를 한 점 근처에 몰아 두고 떨어지기만 3초
rng = np.random.default_rng(2)
def run(sign=1, power=2, T=3.0, dt=0.02):
    x = rng.uniform(-0.5, 0.5, size=(20, 2)) if sign else None
    p = x.copy()
    for _ in range(int(T / dt)):
        f = np.zeros_like(p)
        for i in range(len(p)):
            d = p[i] - p; d2 = (d ** 2).sum(1); m = (d2 > 1e-12) & (d2 < 1.0)
            f[i] = sign * (d[m] / d2[m, None] ** (power / 2)).sum(0)
        p += np.clip(f, -3, 3) * dt
    dd = np.hypot(*(p[:, None, :] - p[None, :, :]).transpose(2, 0, 1)) + np.eye(len(p)) * 9
    return p, dd.min()
p1, m1 = run(1)
rng = np.random.default_rng(2); p2, m2 = run(-1)
print(f"3초 뒤 가장 가까운 두 마리 사이: 떨어지기 {m1:.3f}, 부호 뒤집기 {m2:.3f}")

fig, axs = plt.subplots(1, 2, figsize=(10, 4.4), dpi=110)
for ax, p, t in zip(axs, (p1, p2), ("separation (me - other) / d^2", "sign flipped (other - me): clumps")):
    ax.scatter(p[:, 0], p[:, 1], c="#2f7fb8", s=30); ax.set_title(t); ax.set_aspect("equal"); ax.set_xlim(-1.5, 1.5); ax.set_ylim(-1.5, 1.5)
plt.tight_layout(); plt.savefig("ch02_separation.png")
