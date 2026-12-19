# 4장 모이기 — 이웃 자리의 평균(무게중심)을 향해 간다
# 실행: python ch04_cohesion.py  →  ch04_cohesion.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False
T2 = lambda v: "(" + ", ".join(f"{x:g}" for x in v) + ")"   # (가로, 세로) 보기 좋게

me = np.array([0.0, 0.0])
nb = np.array([[2.0, 1.0], [4.0, 3.0], [3.0, -1.0]])
c = nb.mean(0)
print(f"이웃 자리 {', '.join(T2(p) for p in nb)} → 무게중심 {T2(c)}")
print(f"모이기 힘 = 무게중심 − 내 자리 = {T2(c - me)}, 거리 {np.linalg.norm(c - me):.3f}")
wrong = np.vstack([nb, me]).mean(0)
print(f"나까지 넣어 평균하면 ({wrong[0]:.2f}, {wrong[1]:.2f}) → 힘이 3/4로 약해짐")

# 흩어진 60마리: 이웃(반경 3) 무게중심으로 모이기 + 떨어지기 → 작은 무리 여럿
rng = np.random.default_rng(4)
P0 = rng.uniform(-10, 10, (60, 2))
def run(local=True, T=6.0, dt=0.05):
    p = P0.copy()
    for _ in range(int(T / dt)):
        d = p[:, None, :] - p[None, :, :]; d2 = (d ** 2).sum(2) + np.eye(len(p)) * 1e9
        nb = d2 < 9.0 if local else np.ones_like(d2, bool) & (d2 < 1e8)
        cnt = nb.sum(1, keepdims=True)
        cen = np.where(cnt > 0, (nb.astype(float) @ p) / np.maximum(cnt, 1), p)
        coh = cen - p
        sep = ((d / d2[..., None]) * (d2 < 0.81)[..., None]).sum(1)
        p += (0.8 * coh + 1.5 * sep) * dt
    return p
def groups(p, link=1.6):
    n = len(p); lab = -np.ones(n, int); g = 0
    for i in range(n):
        if lab[i] >= 0: continue
        st = [i]; lab[i] = g
        while st:
            k = st.pop()
            for j in np.where(np.hypot(*(p - p[k]).T) < link)[0]:
                if lab[j] < 0: lab[j] = g; st.append(j)
        g += 1
    return g
pl, pg = run(True), run(False)
print(f"6초 뒤 무리 수: 이웃 무게중심 {groups(pl)}개, 전체 무게중심 {groups(pg)}개")

fig, axs = plt.subplots(1, 3, figsize=(12, 4), dpi=110)
for ax, p, t in zip(axs, (P0, pl, pg), ("start (60 birds)", "local centers (radius 3)", "one global center")):
    ax.scatter(p[:, 0], p[:, 1], s=14, c="#2f7fb8"); ax.set_title(t); ax.set_aspect("equal"); ax.set_xlim(-11, 11); ax.set_ylim(-11, 11)
plt.tight_layout(); plt.savefig("ch04_cohesion.png")
