// 2장 실험: 떨어지기 — Σ (나 − 이웃) ÷ d²
import { panel, loop, C, label } from '../chapter.js';
import { Flock2D, frame, drawBird, arrow, add, sub, mul, dot, limit } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'w', label: '떨어지기 세기', min: 0, max: 3, step: 0.1, value: 1.5, dp: 1 },
    { key: 'sepR', label: '떨어지는 거리 sepR', min: 0.3, max: 3, step: 0.1, value: 1.5, dp: 1 },
  ], toggles: [{ key: 'flip', label: '부호 뒤집기 (이웃 − 나, AI가 자주 하는 실수)', value: false }, { key: 'flat', label: '1/d 빼기 (모두 같은 세기)', value: false }] });
  const g = p.g, F = frame(440, 210, 30), fl = new Flock2D(30, 880 / 30, 420 / 30, 2);
  const gather = (x = 0, y = 0) => fl.reset(30, { x, y, r: 0.6 });
  gather(); p.st.onReset = () => gather();
  p.cv.addEventListener('pointerdown', e => { const r = p.cv.getBoundingClientRect(); gather(F.ix((e.clientX - r.left) * 880 / r.width), F.iy((e.clientY - r.top) * 420 / r.height)); });
  let force = [];
  const calc = () => force = fl.birds.map(b => {
    let s = [0, 0, 0];
    for (const o of fl.neighbors(b, p.val.sepR)) { const d = sub(b.pos, o.pos), d2 = dot(d, d); s = add(s, mul(d, (p.val.flip ? -1 : 1) / (p.val.flat ? Math.sqrt(d2) : d2))); }
    return limit(mul(s, p.val.w), 6);
  });
  loop(p, dt => {
    calc();
    fl.birds.forEach((b, i) => { b.vel = add(mul(b.vel, 0.9), mul(force[i], 0.6)); b.vel = limit(b.vel, 4); b.pos = add(b.pos, mul(b.vel, dt)); });
    fl.move(0, fl.birds.map(() => [0, 0, 0]), { free: true });
  }, () => {
    if (!force.length) calc();
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    fl.birds.forEach((b, i) => {
      const x = F.X(b.pos[0]), y = F.Y(b.pos[1]);
      g.strokeStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.arc(x, y, p.val.sepR * F.S, 0, 7); g.stroke();
      arrow(g, x, y, x + force[i][0] * 10, y - force[i][1] * 10, C.coral, 2);
      drawBird(g, x, y, b.vel[0] || 1, b.vel[1], 7, C.cyan);
    });
    label(g, '분홍 화살표 = 떨어지기 힘 · 캔버스를 누르면 그 자리로 다시 모음', 12, 410, C.text, 12);
    const gap = fl.minGap();
    p.read.textContent = `가장 가까운 두 마리 사이 ${gap.toFixed(3)}` + (p.val.flip ? '  ← 부호가 뒤집혀 서로 끌어당김' : '') + `\n떨어지기 세기 ${p.val.w.toFixed(1)} · sepR ${p.val.sepR.toFixed(1)}` + (p.val.flat ? ' · 모든 이웃을 같은 세기로' : ' · 세기 1/d');
  });
}
