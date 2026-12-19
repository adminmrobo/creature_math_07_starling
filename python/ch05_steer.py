# 5장 세 힘의 합 — 무게를 곱해 더하고(벡터 합), 크기를 자르고, 속력을 범위 안에 둔다
# 실행: python ch05_steer.py  →  ch05_steer.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False
T2 = lambda v: "(" + ", ".join(f"{x:g}" for x in v) + ")"   # (가로, 세로) 보기 좋게

def limit(v, mx):
    L = np.linalg.norm(v); return v * (mx / L) if L > mx else v
def clamp_speed(v, lo, hi):
    L = np.linalg.norm(v); return v * (min(hi, max(lo, L)) / L)

S, A, C = np.array([-1.0, -0.5]), np.array([-1.0, 2.0]), np.array([3.0, 1.0])   # 2·3·4장의 결과
wS, wA, wC = 1.5, 1.0, 1.0
a = wS * S + wA * A + wC * C
print(f"a = {wS}×{T2(S)} + {wA}×{T2(A)} + {wC}×{T2(C)} = {T2(a)}")
print(f"크기 |a| = √({a[0]}² + {a[1]}²) = {np.linalg.norm(a):.3f}")
al = limit(a, 1.0)
print(f"최대 힘 1로 자르면 ({al[0]:.3f}, {al[1]:.3f})  방향은 그대로, 크기만 1")
v = np.array([2.0, -1.0]); dt = 0.5
v2 = v + al * dt
print(f"새 속도 = {T2(v)} + a × {dt} = ({v2[0]:.3f}, {v2[1]:.3f}), 속력 {np.linalg.norm(v2):.3f}")
v3 = clamp_speed(v2, 2.5, 5.0)
print(f"속력을 2.5~5 범위로 → ({v3[0]:.3f}, {v3[1]:.3f}), 속력 {np.linalg.norm(v3):.3f}")

# 120마리 보이드 10초: 속력 제한이 있을 때와 없을 때 평균 속력
rng = np.random.default_rng(5)
def boids(limit_on=True, N=120, L=30.0, T=10.0, dt=0.05):
    p = rng.uniform(0, L, (N, 2)); th = rng.uniform(-np.pi, np.pi, N); v = 3.5 * np.c_[np.cos(th), np.sin(th)]
    speeds = []
    for _ in range(int(T / dt)):
        d = p[:, None, :] - p[None, :, :]; d -= L * np.round(d / L)
        d2 = (d ** 2).sum(2) + np.eye(N) * 1e9; nb = d2 < 2.4 ** 2; cnt = np.maximum(nb.sum(1, keepdims=True), 1)
        sep = ((d / d2[..., None]) * (d2 < 0.81)[..., None]).sum(1)
        ali = (nb.astype(float) @ v) / cnt - v * (nb.sum(1, keepdims=True) > 0)
        coh = -(d * nb[..., None]).sum(1) / cnt
        acc = 1.5 * sep + 1.0 * ali + 1.0 * coh
        if limit_on:
            n = np.linalg.norm(acc, axis=1, keepdims=True); acc = np.where(n > 6, acc * 6 / np.maximum(n, 1e-9), acc)
        v = v + acc * dt
        if limit_on:
            s = np.linalg.norm(v, axis=1, keepdims=True); v = v * np.clip(s, 2.5, 5.0) / np.maximum(s, 1e-9)
        p = (p + v * dt) % L
        speeds.append(np.linalg.norm(v, axis=1).mean())
    return np.array(speeds)
s1 = boids(True); rng = np.random.default_rng(5); s2 = boids(False)
print(f"10초 뒤 평균 속력: 제한 있음 {s1[-1]:.2f}, 제한 없음 {s2[-1]:.2f}")

fig, axs = plt.subplots(1, 2, figsize=(11, 4.2), dpi=110)
ax = axs[0]
for vec, col, lab in [(wS * S, "#e2577f", "1.5 x separation"), (wA * A, "#2f7fb8", "alignment"), (wC * C, "#2f8f63", "cohesion")]:
    ax.arrow(0, 0, *vec, width=0.04, color=col, length_includes_head=True, label=lab)
ax.arrow(0, 0, *a, width=0.07, color="#e0952f", length_includes_head=True, label="sum a")
ax.set_xlim(-3, 3.5); ax.set_ylim(-1.5, 3); ax.set_aspect("equal"); ax.legend(loc="lower right"); ax.set_title("Weighted vector sum")
axs[1].plot(np.arange(len(s1)) * 0.05, s1, label="with limits", color="#2f7fb8"); axs[1].plot(np.arange(len(s2)) * 0.05, s2, label="no limits", color="#e2577f")
axs[1].set_xlabel("time (s)"); axs[1].set_ylabel("mean speed"); axs[1].legend(); axs[1].set_title("Speed with and without limits")
plt.tight_layout(); plt.savefig("ch05_steer.png")
