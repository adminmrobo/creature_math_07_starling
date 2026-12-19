# 7장 일곱 이웃 — 거리 대신 '가장 가까운 7마리'를 보면 무리가 퍼져도 끊기지 않는다. 쌍의 수 N(N−1)/2
# 실행: python ch07_topology.py  →  ch07_topology.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

for N in (300, 10000):
    print(f"{N:,}마리가 서로를 모두 비교하면 쌍 {N*(N-1)//2:,}개, 7마리씩만 보면 {N*7:,}번")

def groups(adj):
    n = len(adj); lab = -np.ones(n, int); g = 0
    for i in range(n):
        if lab[i] >= 0: continue
        st = [i]; lab[i] = g
        while st:
            k = st.pop()
            for j in np.where(adj[k])[0]:
                if lab[j] < 0: lab[j] = g; st.append(j)
        g += 1
    return g

rng = np.random.default_rng(7)
base = rng.uniform(-5, 5, (200, 2))
R, K = 1.5, 7
rows = []
for s in (1, 2, 3):
    p = base * s
    d2 = ((p[:, None, :] - p[None, :, :]) ** 2).sum(2); np.fill_diagonal(d2, np.inf)
    metric = d2 < R * R
    idx = np.argsort(d2, axis=1)[:, :K]; topo = np.zeros_like(metric); np.put_along_axis(topo, idx, True, axis=1)
    topo = topo | topo.T; m2 = metric | metric.T
    rows.append((s, metric.sum(1).mean(), groups(m2), groups(topo)))
    print(f"퍼진 배율 {s}: 거리 {R} 안의 이웃 평균 {metric.sum(1).mean():.1f}마리 · 무리 수 — 거리 기준 {groups(m2)}개, 7마리 기준 {groups(topo)}개")

fig, axs = plt.subplots(1, 2, figsize=(10, 4.4), dpi=110)
p = base * 3
d2 = ((p[:, None, :] - p[None, :, :]) ** 2).sum(2); np.fill_diagonal(d2, np.inf)
for ax, title, mode in zip(axs, (f"spread x3, metric radius {R}", f"spread x3, {K} nearest"), ("m", "t")):
    if mode == "m": A = d2 < R * R
    else:
        A = np.zeros_like(d2, bool); np.put_along_axis(A, np.argsort(d2, axis=1)[:, :K], True, axis=1)
    for i, j in zip(*np.where(np.triu(A | A.T))): ax.plot(*p[[i, j]].T, color="#9ec5e6", lw=0.6)
    ax.scatter(p[:, 0], p[:, 1], s=8, c="#2f7fb8"); ax.set_title(title); ax.set_aspect("equal")
plt.tight_layout(); plt.savefig("ch07_topology.png")
