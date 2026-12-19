# 3장 맞추기 — 이웃 속도의 평균(벡터 평균)으로 방향을 맞춘다. 각도를 그냥 평균하면 틀린다
# 실행: python ch03_alignment.py  →  ch03_alignment.png
import math
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False
T2 = lambda v: "(" + ", ".join(f"{x:g}" for x in v) + ")"   # (가로, 세로) 보기 좋게

vels = np.array([[2.0, 0.0], [1.0, 1.0], [0.0, 2.0]])
mine = np.array([2.0, -1.0])
avg = vels.mean(0)
print(f"이웃 속도 {', '.join(T2(v) for v in vels)} → 평균 {T2(avg)}")
print(f"맞추기 힘 = 평균 − 내 속도 = {T2(avg - mine)}")

a, b = 350.0, 10.0
print(f"각도 {a:.0f}°와 {b:.0f}°를 그냥 평균 → {(a + b) / 2:.0f}°  (정반대!)")
v = np.array([math.cos(math.radians(a)) + math.cos(math.radians(b)), math.sin(math.radians(a)) + math.sin(math.radians(b))])
print(f"벡터로 더해서 방향 → {round(math.degrees(math.atan2(v[1], v[0]))) % 360:.0f}°")

# 50마리, 이웃 평균 방향으로 돌기만: 질서 지표(1이면 모두 같은 쪽)가 커짐
rng = np.random.default_rng(3)
N, L, R = 50, 10.0, 2.5
pos = rng.uniform(0, L, (N, 2)); ang = rng.uniform(-np.pi, np.pi, N)
order = []
for step in range(120):
    u = np.c_[np.cos(ang), np.sin(ang)]
    order.append(np.linalg.norm(u.sum(0)) / N)
    d = pos[:, None, :] - pos[None, :, :]; d -= L * np.round(d / L)
    nb = (d ** 2).sum(2) < R * R
    m = nb.astype(float) @ u
    ang = np.arctan2(m[:, 1], m[:, 0])
    pos = (pos + 0.1 * np.c_[np.cos(ang), np.sin(ang)]) % L
print(f"질서 지표: 처음 {order[0]:.3f} → 10걸음 {order[10]:.3f} → 120걸음 {order[-1]:.3f}")

fig, ax = plt.subplots(figsize=(7, 3.6), dpi=110)
ax.plot(order, color="#2f7fb8", lw=2); ax.set_ylim(0, 1.05)
ax.set_xlabel("step"); ax.set_ylabel("order (|sum of unit velocities| / N)"); ax.set_title("Alignment only: 50 birds turn the same way")
plt.tight_layout(); plt.savefig("ch03_alignment.png")
