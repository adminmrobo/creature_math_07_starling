// 4장 실험: 모이기 — 이웃 무게중심으로 다가가기 (+ 약한 떨어지기)
import { panel, loop, C, label } from '../chapter.js';
import { Flock2D, frame, drawBird, add, sub, mul, dot, limit, groupCount, len } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'w', label: '모이기 세기', min: 0, max: 2, step: 0.05, value: 0.8, dp: 2 },
    { key: 'R', label: '이웃 거리', min: 1, max: 8, step: 0.5, value: 3, dp: 1 },
  ], toggles: [{ key: 'global', label: '전체 무게중심 쓰기 (모든 새가 한 점을 봄)', value: false }] });
  const g = p.g, F = frame(440, 210, 20), fl = new Flock2D(60, 880 / 20, 420 / 20, 4);
  p.st.onReset = () => fl.reset(60);
  p.cv.addEventListener('pointerdown', () => fl.reset(60));
  let cen = [];
  const calc = () => {
    let gc = [0, 0, 0]; for (const b of fl.birds) gc = add(gc, b.pos); gc = mul(gc, 1 / fl.birds.length);
    cen = fl.birds.map(b => { if (p.val.global) return gc; const nb = fl.neighbors(b, p.val.R); if (!nb.length) return null; let c = [0, 0, 0]; for (const o of nb) c = add(c, o.pos); return mul(c, 1 / nb.length); });
  };
  loop(p, dt => {
    calc();
    fl.birds.forEach((b, i) => {
      let f = cen[i] ? mul(sub(cen[i], b.pos), p.val.w) : [0, 0, 0];
      for (const o of fl.neighbors(b, 0.9)) { const d = sub(b.pos, o.pos), d2 = dot(d, d); f = add(f, mul(d, 1.5 / d2)); }
      b.vel = limit(add(mul(b.vel, 0.85), mul(f, 0.5)), 4);
    });
    fl.move(dt, fl.birds.map(() => [0, 0, 0]), { free: true });
  }, () => {
    if (!cen.length) calc();
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    fl.birds.forEach((b, i) => drawBird(g, F.X(b.pos[0]), F.Y(b.pos[1]), b.vel[0] || 1, b.vel[1], 7, C.cyan));
    for (const i of [0, 12, 24, 36, 48]) { const c = cen[i]; if (!c) continue; const b = fl.birds[i], x = F.X(c[0]), y = F.Y(c[1]);
      g.strokeStyle = 'rgba(123,224,168,.5)'; g.beginPath(); g.moveTo(F.X(b.pos[0]), F.Y(b.pos[1])); g.lineTo(x, y); g.stroke();
      g.strokeStyle = C.coral; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 5, y - 5); g.lineTo(x + 5, y + 5); g.moveTo(x + 5, y - 5); g.lineTo(x - 5, y + 5); g.stroke(); g.lineWidth = 1; }
    const e = []; fl.birds.forEach((a, i) => fl.birds.forEach((b, j) => { if (i < j && len(fl.wrapD(sub(a.pos, b.pos))) < 1.6) e.push([i, j]); }));
    label(g, '분홍 × = 그 새가 보는 무게중심 · 캔버스를 누르면 다시 흩뜨림', 12, 410, C.text, 12);
    p.read.textContent = `무리 조각 ${groupCount(60, e)}개 (거리 1.6 이내로 이어진 새끼리 한 무리)\n모이기 세기 ${p.val.w.toFixed(2)} · ` + (p.val.global ? '전체 무게중심 — 모두 한 점으로' : `이웃 거리 ${p.val.R.toFixed(1)}의 무게중심`);
  });
}
