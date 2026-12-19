// starling-core.js — 찌르레기 떼 엔진 (계산만 하고 그리지는 않는다)
// creature_math_07_starling · 글 안상선 ((주)M-Robo)
//
// 이 파일 하나에 찌르레기 수천 마리를 한 몸처럼 움직이는 수학이 모두 들어 있다.
//   1장 이웃 찾기     : canSee()       — 거리 √(Δx²+Δy²+Δz²) < R 이고, 앞쪽과 이루는 각이 시야각의 반보다 작으면 이웃
//   2장 떨어지기      : separation()   — Σ (나 − 이웃) ÷ d²  : 가까울수록 세게 밀어냄 (세기 1/d)
//   3장 맞추기        : alignment()    — 이웃 속도의 평균(벡터 평균) − 내 속도
//   4장 모이기        : cohesion()     — 이웃 자리의 평균(무게중심) − 내 자리
//   5장 세 힘의 합    : steer()        — a = 1.5·떨어지기 + 1.0·맞추기 + 1.0·모이기, 크기 제한, 속력 제한
//   6장 질서 지표     : order()        — φ = |Σ 단위 속도| ÷ N  (0 = 제멋대로, 1 = 모두 같은 쪽)
//   7장 일곱 이웃     : kNearest()     — 거리와 상관없이 가장 가까운 7마리만 봄, 쌍의 수 N(N−1)/2

export const DEFAULTS = {
  count: 300,        // 새의 수
  R: 3.0,            // 1장: 이웃으로 보는 거리
  fov: 270,          // 1장: 시야각(도). 360이면 뒤도 봄
  sepR: 1.2,         // 2장: 이 거리 안의 이웃에게서만 떨어짐
  wSep: 1.5,         // 5장: 떨어지기 무게
  wAli: 1.0,         // 5장: 맞추기 무게
  wCoh: 1.0,         // 5장: 모이기 무게
  maxForce: 6,       // 5장: 한 번에 낼 수 있는 힘(가속도)의 최대 크기
  minSpeed: 2.5, maxSpeed: 5,   // 5장: 속력의 범위
  noise: 0.05,       // 6장: 매 순간 방향을 흔드는 정도 (라디안/√초)
  topo: 0,           // 7장: 1이면 거리 대신 가장 가까운 k마리
  k: 7,              // 7장: 위상적 이웃 수
  hawk: 0,           // 1이면 매가 무리를 가로지름
  flee: 4,           // 매에게서 달아나는 무게
  glow: 0.45,
};

export const DEG = Math.PI / 180;
export const GLYPHS = '0123456789ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠ';   // 아메바 편과 같은 글자판
export const KIND = { BODY: 0, WING: 1, HEAD: 2, HAWK: 3 };

export function rng(seed) {                        // 같은 씨앗이면 늘 같은 난수 (영상 재현용)
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── 벡터 도구 (2차원이면 z = 0) ────────────────────────────────────────
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], (a[2] || 0) + (b[2] || 0)];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], (a[2] || 0) - (b[2] || 0)];
export const mul = (a, k) => [a[0] * k, a[1] * k, (a[2] || 0) * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + (a[2] || 0) * (b[2] || 0);
export const len = a => Math.sqrt(dot(a, a));                       // 피타고라스
export const unit = a => { const L = len(a); return L > 1e-12 ? mul(a, 1 / L) : [0, 0, 0]; };
export function limit(a, max) { const L = len(a); return L > max ? mul(a, max / L) : a; }   // 방향은 그대로, 크기만 잘라냄
export function clampSpeed(v, lo, hi) { const L = len(v); if (L < 1e-9) return [lo, 0, 0]; return mul(v, Math.min(hi, Math.max(lo, L)) / L); }

// ── 1장. 이웃 찾기: 가까운가? 그리고 보이는 쪽인가? ─────────────────────
// cos θ = (속도 · 상대 위치) ÷ (|속도| |상대 위치|). θ가 시야각의 반보다 작으면 보인다.
// 거리 비교는 제곱끼리 해도 같다(√ 계산을 아낌).
export function canSee(me, other, R, fovDeg) {
  const d = sub(other.pos, me.pos), d2 = dot(d, d);
  if (d2 > R * R || d2 < 1e-12) return false;
  if (fovDeg >= 360) return true;
  const c = dot(me.vel, d) / (len(me.vel) * Math.sqrt(d2) + 1e-12);
  return c >= Math.cos(fovDeg / 2 * DEG);
}
export function angleTo(me, other) {               // 앞쪽과 상대가 이루는 각 (도)
  const d = sub(other.pos, me.pos);
  return Math.acos(Math.max(-1, Math.min(1, dot(me.vel, d) / (len(me.vel) * len(d) + 1e-12)))) / DEG;
}

// ── 2장. 떨어지기: Σ (나 − 이웃) ÷ d² ──────────────────────────────────
// (나 − 이웃)은 이웃에게서 멀어지는 방향, 길이 d. d²로 나누면 길이가 1/d → 가까울수록 세다.
export function separation(me, nbrs, sepR) {
  let s = [0, 0, 0];
  for (const o of nbrs) {
    const d = sub(me.pos, o.pos), d2 = dot(d, d);
    if (d2 < sepR * sepR && d2 > 1e-12) s = add(s, mul(d, 1 / d2));
  }
  return s;
}

// ── 3장. 맞추기: 이웃 속도의 평균 − 내 속도 ────────────────────────────
// 각도(도)를 그냥 평균하면 350°와 10°의 평균이 180°가 된다. 벡터로 더해야 0°가 나온다.
export function alignment(me, nbrs) {
  if (!nbrs.length) return [0, 0, 0];
  let m = [0, 0, 0];
  for (const o of nbrs) m = add(m, o.vel);
  return sub(mul(m, 1 / nbrs.length), me.vel);
}

// ── 4장. 모이기: 이웃 자리의 평균(무게중심) − 내 자리 ───────────────────
export function center(nbrs) {
  let c = [0, 0, 0];
  for (const o of nbrs) c = add(c, o.pos);
  return mul(c, 1 / Math.max(1, nbrs.length));
}
export function cohesion(me, nbrs) {
  if (!nbrs.length) return [0, 0, 0];
  return sub(center(nbrs), me.pos);
}

// ── 5장. 세 힘의 합: 무게를 곱해 더하고, 크기를 자른다 ────────────────────
export function steer(me, nbrs, p) {
  const S = separation(me, nbrs, p.sepR), A = alignment(me, nbrs), C = cohesion(me, nbrs);
  const a = add(add(mul(S, p.wSep), mul(A, p.wAli)), mul(C, p.wCoh));
  return { S, A, C, raw: a, a: limit(a, p.maxForce) };
}

// ── 6장. 질서 지표: 단위 속도를 모두 더한 길이 ÷ 마리 수 ──────────────────
export function order(birds) {
  let s = [0, 0, 0];
  for (const b of birds) s = add(s, unit(b.vel));
  return len(s) / Math.max(1, birds.length);
}

// ── 7장. 위상적 이웃: 가장 가까운 k마리 / 쌍의 수 ──────────────────────
export function kNearest(me, birds, k) {
  const arr = [];
  for (const o of birds) if (o !== me) { const d = sub(o.pos, me.pos); arr.push([dot(d, d), o]); }
  arr.sort((x, y) => x[0] - y[0]);
  return arr.slice(0, k).map(x => x[1]);
}
export const pairCount = N => N * (N - 1) / 2;

// 가우스 난수 (상자-뮬러)
export function gauss(R) { const u = Math.max(1e-12, R()), v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

// ── 무리 (3D 놀이터·영상이 쓰는 본체) ──────────────────────────────────
// 칸 나누기: 거리 R 안의 이웃만 찾으려고 공간을 R 크기 칸으로 나눠, 내 칸과 옆 칸만 본다.
const PAL = [[0.62, 0.42, 1.0], [0.36, 0.85, 0.72], [0.45, 0.62, 1.0], [0.85, 0.55, 1.0]];
export class Flock {
  constructor(params = {}, opt = {}) {
    this.p = Object.assign({}, DEFAULTS, params);
    this.seed = opt.seed ?? 7;
    this.box = opt.box ?? [16, 7, 16];               // 이 상자를 넘으면 안쪽으로 부드럽게 돌아옴
    this.dim = opt.dim ?? 3;
    this.cap = (opt.maxBirds ?? 1200) * 4 + 16;
    this.position = new Float32Array(this.cap * 3);
    this.color = new Float32Array(this.cap * 3);
    this.size = new Float32Array(this.cap);
    this.glyph = new Float32Array(this.cap);
    this.kind = new Float32Array(this.cap);
    this.count = 0;
    this.rebuild();
  }
  rebuild() {
    const R = rng(this.seed); this.rand = R; this.time = 0;
    const n = Math.round(this.p.count), [bx, by, bz] = this.box;
    this.birds = [];
    for (let i = 0; i < n; i++) {
      const pos = [(R() * 2 - 1) * bx * 0.6, this.dim === 3 ? (R() * 2 - 1) * by * 0.6 : 0, (R() * 2 - 1) * bz * 0.6];
      const a = R() * 2 * Math.PI, e = this.dim === 3 ? (R() - 0.5) * 0.6 : 0, s = (this.p.minSpeed + this.p.maxSpeed) / 2;
      this.birds.push({ id: i, pos, vel: [Math.cos(a) * Math.cos(e) * s, Math.sin(e) * s, Math.sin(a) * Math.cos(e) * s], nb: 0, phase: R() * 6.283, tint: PAL[i % PAL.length] });
    }
    this.hawkPos = [this.box[0] * 1.4, 0, 0]; this.hawkVel = [-6, 0, 0];
    this.write();
  }
  neighbors(me, grid) {
    const p = this.p;
    if (p.topo) return kNearest(me, this.birds, p.k).filter(o => p.fov >= 360 || canSee(me, o, 1e9, p.fov));
    const out = [], c = p.R, ix = Math.floor(me.pos[0] / c), iy = Math.floor(me.pos[1] / c), iz = Math.floor(me.pos[2] / c);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) {
      const cell = grid.get(`${ix + dx},${iy + dy},${iz + dz}`);
      if (cell) for (const o of cell) if (o !== me && canSee(me, o, p.R, p.fov)) out.push(o);
    }
    return out;
  }
  step(dt) {
    const p = this.p, R = this.rand; this.time += dt;
    const grid = new Map(), c = p.R;
    for (const b of this.birds) { const k = `${Math.floor(b.pos[0] / c)},${Math.floor(b.pos[1] / c)},${Math.floor(b.pos[2] / c)}`; (grid.get(k) || grid.set(k, []).get(k)).push(b); }
    // 매: 무리 가운데를 노리고 가로지름
    if (p.hawk) {
      let m = [0, 0, 0]; for (const b of this.birds) m = add(m, b.pos); m = mul(m, 1 / this.birds.length);
      const want = mul(unit(sub(m, this.hawkPos)), 9);
      this.hawkVel = limit(add(this.hawkVel, mul(sub(want, this.hawkVel), 0.9 * dt)), 9);
      this.hawkPos = add(this.hawkPos, mul(this.hawkVel, dt));
      if (len(sub(this.hawkPos, m)) < 1.5) this.hawkVel = mul(this.hawkVel, 1.0);
    }
    const acc = this.birds.map(b => {
      const nb = this.neighbors(b, grid); b.nb = nb.length;
      let a = steer(b, nb, p).a;
      // 상자 밖으로 나가면 안쪽으로
      for (let k = 0; k < 3; k++) { const lim = this.box[k], x = b.pos[k]; if (Math.abs(x) > lim) a[k] -= Math.sign(x) * (Math.abs(x) - lim) * 2.5; }
      if (p.hawk) { const d = sub(b.pos, this.hawkPos), d2 = dot(d, d); if (d2 < 16) a = add(a, mul(unit(d), p.flee * (4 - Math.sqrt(d2)) * 2)); }
      return a;
    });
    this.birds.forEach((b, i) => {
      let v = add(b.vel, mul(acc[i], dt));
      if (p.noise > 0) {                               // 6장: 방향 흔들기
        const s = len(v), j = p.noise * Math.sqrt(dt);
        v = add(v, [gauss(R) * j * s, this.dim === 3 ? gauss(R) * j * s * 0.5 : 0, gauss(R) * j * s]);
      }
      if (this.dim === 2) v[1] = 0;
      b.vel = clampSpeed(v, p.minSpeed, p.maxSpeed);
      b.pos = add(b.pos, mul(b.vel, dt));
      b.phase += dt * (9 + len(b.vel));
    });
    this.write();
  }
  // 그리기용 점 쓰기: 새 한 마리 = 몸(숫자 = 이웃 수) + 머리(모음) + 날개 끝 둘(자음)
  write() {
    const P = this.position, Cc = this.color, S = this.size, G = this.glyph, K = this.kind;
    let n = 0;
    const put = (x, y, z, col, size, glyph, kind) => { P[n * 3] = x; P[n * 3 + 1] = y; P[n * 3 + 2] = z; Cc[n * 3] = col[0]; Cc[n * 3 + 1] = col[1]; Cc[n * 3 + 2] = col[2]; S[n] = size; G[n] = glyph; K[n] = kind; n++; };
    for (const b of this.birds) {
      const f = unit(b.vel), side = unit([-f[2], 0, f[0]]), up = [0, 1, 0], flap = Math.sin(b.phase) * 0.16;
      const [x, y, z] = b.pos, col = b.tint;
      put(x, y, z, col, 0.46, Math.min(9, b.nb), KIND.BODY);
      put(x + f[0] * 0.26, y + f[1] * 0.26, z + f[2] * 0.26, [1, 0.86, 0.35], 0.26, 24 + (b.id % 8), KIND.HEAD);
      for (const sgn of [-1, 1]) put(x + side[0] * 0.3 * sgn - f[0] * 0.08 + up[0] * flap, y + up[1] * flap + side[1] * 0.3 * sgn, z + side[2] * 0.3 * sgn - f[2] * 0.08, col, 0.32, 16, KIND.WING);
    }
    if (this.p.hawk) {
      const [x, y, z] = this.hawkPos, f = unit(this.hawkVel), side = unit([-f[2], 0, f[0]]);
      put(x, y, z, [1, 0.45, 0.5], 1.6, 23, KIND.HAWK);
      for (const sgn of [-1, 1]) for (const r of [0.5, 0.95]) put(x + side[0] * r * sgn, y + Math.sin(this.time * 6) * 0.15, z + side[2] * r * sgn, [1, 0.45, 0.5], 1.1, 16, KIND.HAWK);
    }
    this.count = n;
  }
}
