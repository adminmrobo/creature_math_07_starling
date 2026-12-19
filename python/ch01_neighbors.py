# 1장 이웃 찾기 — 가까운가(거리 < R)? 그리고 보이는 쪽인가(앞쪽과의 각 < 시야각의 반)?
# 실행: python ch01_neighbors.py  →  ch01_neighbors.png
import math
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False   # 그래프 글자는 영어 (한글 글꼴이 없어도 깨지지 않게)

R, FOV = 6.0, 270.0                      # 이웃으로 보는 거리, 시야각(도)
me, heading = np.array([0.0, 0.0]), np.array([1.0, 0.0])   # 나는 (0,0)에서 오른쪽(+x)을 보고 난다

def look(other):
    d = other - me
    dist = math.hypot(*d)                                  # 피타고라스: √(Δx² + Δy²)
    cos_t = float(d @ heading) / (dist * np.linalg.norm(heading))
    ang = math.degrees(math.acos(max(-1, min(1, cos_t))))
    near = dist < R
    front = cos_t >= math.cos(math.radians(FOV / 2))       # cos 135° = −0.7071
    return dist, cos_t, ang, near and front, near

print(f"시야각 {FOV:.0f}° → 반은 {FOV/2:.0f}°, cos {FOV/2:.0f}° = {math.cos(math.radians(FOV/2)):.4f}")
for name, p in [("A", (3, 4)), ("B", (-4, -1)), ("C", (8, 2))]:
    dist, c, ang, seen, near = look(np.array(p, float))
    why = "이웃" if seen else ("너무 멂" if not near else "뒤쪽(보이지 않는 자리)")
    print(f"새 {name} {p}: 거리 {dist:.3f}, cos {c:.4f}, 각 {ang:.1f}° → {why}")
print(f"제곱끼리 비교: A의 거리² = 25 < R² = {R*R:.0f} → √ 없이도 '가깝다'")

# 무리 200마리 중 내가 보는 이웃 수: 시야각에 따라
rng = np.random.default_rng(7)
pts = rng.uniform(-10, 10, size=(200, 2))
d = pts - me; dist = np.hypot(d[:, 0], d[:, 1]); cosv = d @ heading / dist
for fov in (120, 270, 360):
    n = int(np.sum((dist < R) & (cosv >= math.cos(math.radians(fov / 2)))))
    print(f"시야각 {fov}°: 이웃 {n}마리")

fig, ax = plt.subplots(figsize=(6, 6), dpi=110)
seen = (dist < R) & (cosv >= math.cos(math.radians(FOV / 2)))
ax.scatter(pts[~seen, 0], pts[~seen, 1], s=12, c="#9aa8b6", label="not a neighbor")
ax.scatter(pts[seen, 0], pts[seen, 1], s=18, c="#2f7fb8", label="neighbor")
th = np.radians(np.linspace(-FOV / 2, FOV / 2, 200))
ax.fill(np.r_[0, R * np.cos(th), 0], np.r_[0, R * np.sin(th), 0], color="#2f7fb8", alpha=0.12)
ax.arrow(0, 0, 1.6, 0, width=0.12, color="#e0952f")
ax.set_title(f"Neighbors: distance < {R:.0f} and inside a {FOV:.0f} deg view"); ax.set_aspect("equal"); ax.legend(loc="upper left")
plt.tight_layout(); plt.savefig("ch01_neighbors.png")
