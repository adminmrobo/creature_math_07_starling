// 1장 실험: 이웃 찾기 — 거리 R 안이고 시야각 안이면 이웃
import { panel, loop, C, label } from '../chapter.js';
import { canSee, angleTo, len, sub, rng } from '../starling-core.js';
import { frame, drawBird } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'R', label: '이웃 거리 R', min: 1, max: 10, step: 0.5, value: 6, dp: 1 },
    { key: 'fov', label: '시야각 (도)', min: 60, max: 360, step: 10, value: 270, dp: 0 },
  ], toggles: [{ key: 'distOnly', label: '거리만 보기 (시야각 검사 빼기)', value: false }] });
  const g = p.g, F = frame(440, 210, 28);
  let me, birds;
  const reset = () => {
    const R = rng(11); me = { pos: [0, 0, 0], vel: [1, 0, 0] };
    birds = Array.from({ length: 70 }, () => { const a = R() * 6.283; return { pos: [(R() - 0.5) * 30, (R() - 0.5) * 14.4, 0], vel: [Math.cos(a), Math.sin(a), 0], ph: R() * 6.28 }; });
  };
  reset(); p.st.onReset = reset;
  let hold = false;
  const pos = e => { const r = p.cv.getBoundingClientRect(); return [F.ix((e.clientX - r.left) * 880 / r.width), F.iy((e.clientY - r.top) * 420 / r.height)]; };
  p.cv.style.touchAction = 'none';
  p.cv.addEventListener('pointerdown', e => { const [x, y] = pos(e); if (Math.hypot(x - me.pos[0], y - me.pos[1]) < 1.2) { hold = true; p.cv.setPointerCapture(e.pointerId); } else { const d = [x - me.pos[0], y - me.pos[1]], L = Math.hypot(...d); me.vel = [d[0] / L, d[1] / L, 0]; } });
  p.cv.addEventListener('pointermove', e => { if (!hold) return; const [x, y] = pos(e); me.pos = [Math.max(-14, Math.min(14, x)), Math.max(-7, Math.min(7, y)), 0]; });
  p.cv.addEventListener('pointerup', () => { hold = false; });
  loop(p, dt => { for (const b of birds) { b.ph += dt; b.pos[0] += Math.cos(b.ph * 0.7) * 0.15 * dt; b.pos[1] += Math.sin(b.ph * 0.5) * 0.15 * dt; } }, () => {
    const R = p.val.R, fov = p.val.distOnly ? 360 : p.val.fov;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    // 시야 부채꼴
    const h = Math.atan2(me.vel[1], me.vel[0]), cx = F.X(me.pos[0]), cy = F.Y(me.pos[1]), r = R * F.S;
    g.fillStyle = 'rgba(127,211,255,.13)'; g.strokeStyle = 'rgba(127,211,255,.6)';
    g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -h - fov / 2 * Math.PI / 180, -h + fov / 2 * Math.PI / 180); g.closePath(); g.fill(); g.stroke();
    if (fov < 360) { g.fillStyle = 'rgba(255,122,156,.08)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -h + fov / 2 * Math.PI / 180, -h - fov / 2 * Math.PI / 180 + 2 * Math.PI); g.closePath(); g.fill(); }
    let n = 0, blind = 0, near = null;
    for (const b of birds) {
      const seen = canSee(me, b, R, fov), d = len(sub(b.pos, me.pos));
      if (seen) { n++; if (!near || d < near.d) near = { d, a: angleTo(me, b) }; }
      else if (d < R) blind++;
      drawBird(g, F.X(b.pos[0]), F.Y(b.pos[1]), b.vel[0], b.vel[1], seen ? 8 : 6, seen ? C.cyan : 'rgba(142,166,184,.55)');
    }
    drawBird(g, cx, cy, me.vel[0], me.vel[1], 12, C.amber);
    label(g, '가운데 주황 새를 끌어 옮기기 · 빈 곳을 누르면 그쪽을 봄', 12, 410, C.text, 12);
    p.read.textContent = `이웃 ${n}마리 (거리 안이지만 뒤쪽이라 안 보이는 새 ${blind}마리)\n`
      + (near ? `가장 가까운 이웃: 거리 ${near.d.toFixed(2)}, 앞쪽과의 각 ${near.a.toFixed(1)}°` : '이웃이 없습니다')
      + ` · 시야각의 반 ${(fov / 2).toFixed(0)}° → cos ${Math.cos(fov / 2 * Math.PI / 180).toFixed(4)}`;
  });
}
