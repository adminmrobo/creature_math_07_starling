// 장 실험 공통: 2차원 새 무리 (가장자리가 이어진 공간) + 새 그리기
import { add, sub, mul, dot, len, unit, limit, clampSpeed, canSee, rng, gauss, separation, alignment, cohesion, kNearest } from '../starling-core.js';
import { C } from '../chapter.js';

// 화면 좌표 (px) ↔ 수학 좌표: 가운데 (cx, cy), 1 = S 픽셀
export function frame(cx, cy, S) { return { X: x => cx + x * S, Y: y => cy - y * S, ix: px => (px - cx) / S, iy: py => (cy - py) / S, S }; }

// 새 한 마리: 앞이 뾰족한 화살촉 모양
export function drawBird(g, x, y, vx, vy, size = 7, col = C.cyan) {
  const a = Math.atan2(-vy, vx);
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col;
  g.beginPath(); g.moveTo(size, 0); g.lineTo(-size * 0.8, -size * 0.7); g.lineTo(-size * 0.4, 0); g.lineTo(-size * 0.8, size * 0.7); g.closePath(); g.fill();
  g.restore();
}
export function arrow(g, x1, y1, x2, y2, col, lw = 2) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return;
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  const h = Math.min(8, L * 0.4);
  g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)); g.lineTo(x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)); g.closePath(); g.fill();
  g.lineWidth = 1;
}
// 방향 → 색 (6장): 각도마다 다른 색
export const hueOf = (vx, vy) => `hsl(${(Math.atan2(vy, vx) * 180 / Math.PI + 360) % 360},80%,68%)`;

// 2차원 무리. W, H는 수학 좌표의 폭·높이(가장자리가 이어짐)
export class Flock2D {
  constructor(n, W, H, seed = 3, opt = {}) {
    this.W = W; this.H = H; this.seed = seed; this.opt = opt; this.reset(n);
  }
  reset(n = this.birds.length, spread = null) {
    const R = rng(this.seed++); this.R = R;
    const s = this.opt.speed ?? 3;
    this.birds = [];
    for (let i = 0; i < n; i++) {
      const a = R() * 2 * Math.PI;
      const pos = spread ? [spread.x + (R() - 0.5) * spread.r * 2, spread.y + (R() - 0.5) * spread.r * 2, 0] : [(R() - 0.5) * this.W, (R() - 0.5) * this.H, 0];
      this.birds.push({ id: i, pos, vel: [Math.cos(a) * s, Math.sin(a) * s, 0], nb: [] });
    }
  }
  wrapD(d) {                                        // 이어진 공간에서 가장 가까운 쪽 차이
    d[0] -= this.W * Math.round(d[0] / this.W); d[1] -= this.H * Math.round(d[1] / this.H); return d;
  }
  // 이웃 찾기 (1장). 반대편 가장자리 너머의 새도 '가까운 쪽'으로 본다
  neighbors(me, R, fov = 360, topoK = 0) {
    const out = [];
    const ghosts = this.birds.filter(o => o !== me).map(o => ({ o, pos: add(me.pos, this.wrapD(sub(o.pos, me.pos))), vel: o.vel }));
    if (topoK) return kNearest({ pos: me.pos }, ghosts, topoK);
    for (const q of ghosts) if (canSee(me, q, R, fov)) out.push(q);
    return out;
  }
  move(dt, acc, p) {
    this.birds.forEach((b, i) => {
      let v = add(b.vel, mul(acc[i], dt));
      if (p.noise) { const j = p.noise * Math.sqrt(dt), s = len(v); v = add(v, [gauss(this.R) * j * s, gauss(this.R) * j * s, 0]); }
      b.vel = p.free ? v : clampSpeed(v, p.minSpeed ?? 2, p.maxSpeed ?? 4);
      b.pos = add(b.pos, mul(b.vel, dt));
      b.pos[0] = ((b.pos[0] + this.W / 2) % this.W + this.W) % this.W - this.W / 2;
      b.pos[1] = ((b.pos[1] + this.H / 2) % this.H + this.H) % this.H - this.H / 2;
    });
  }
  order() { let s = [0, 0, 0]; for (const b of this.birds) s = add(s, unit(b.vel)); return len(s) / this.birds.length; }
  minGap() {
    let m = 1e9;
    for (let i = 0; i < this.birds.length; i++) for (let j = i + 1; j < this.birds.length; j++) m = Math.min(m, len(this.wrapD(sub(this.birds[i].pos, this.birds[j].pos))));
    return m;
  }
}
export { add, sub, mul, dot, len, unit, limit, separation, alignment, cohesion };

// 이어진 새끼리 묶어 조각 수 세기 (7장)
export function groupCount(n, edges) {
  const par = [...Array(n).keys()], f = x => (par[x] === x ? x : (par[x] = f(par[x])));
  for (const [a, b] of edges) par[f(a)] = f(b);
  return new Set(par.map((_, i) => f(i))).size;
}
