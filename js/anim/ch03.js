// 3장 실험: 맞추기 — 이웃 속도의 벡터 평균으로 방향 맞추기
import { panel, loop, C, label } from '../chapter.js';
import { Flock2D, frame, drawBird, hueOf } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'w', label: '맞추기 세기', min: 0, max: 2, step: 0.05, value: 1, dp: 2 },
    { key: 'R', label: '이웃 거리', min: 0.5, max: 6, step: 0.1, value: 2.5, dp: 1 },
  ], toggles: [{ key: 'naive', label: '각도를 그냥 평균 (AI가 자주 하는 실수)', value: false }] });
  const g = p.g, F = frame(440, 210, 30), fl = new Flock2D(50, 880 / 30, 420 / 30, 3);
  p.st.onReset = () => fl.reset(50);
  const hist = [];
  loop(p, dt => {
    const want = fl.birds.map(b => {
      const nb = fl.neighbors(b, p.val.R); if (!nb.length) return null;
      if (p.val.naive) { let s = Math.atan2(b.vel[1], b.vel[0]) * 180 / Math.PI; s = (s + 360) % 360; let t = s; for (const o of nb) t += (Math.atan2(o.vel[1], o.vel[0]) * 180 / Math.PI + 360) % 360; return t / (nb.length + 1) * Math.PI / 180; }
      let x = b.vel[0], y = b.vel[1]; for (const o of nb) { x += o.vel[0]; y += o.vel[1]; } return Math.atan2(y, x);
    });
    fl.birds.forEach((b, i) => {
      if (want[i] === null) return;
      const h = Math.atan2(b.vel[1], b.vel[0]); let d = want[i] - h; d = Math.atan2(Math.sin(d), Math.cos(d));
      const nh = h + d * Math.min(1, p.val.w * 3 * dt), s = 3; b.vel = [Math.cos(nh) * s, Math.sin(nh) * s, 0];
    });
    fl.move(dt, fl.birds.map(() => [0, 0, 0]), { minSpeed: 3, maxSpeed: 3 });
    hist.push(fl.order()); if (hist.length > 300) hist.shift();
  }, () => {
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    for (const b of fl.birds) drawBird(g, F.X(b.pos[0]), F.Y(b.pos[1]), b.vel[0], b.vel[1], 8, hueOf(b.vel[0], b.vel[1]));
    g.fillStyle = 'rgba(11,29,43,.8)'; g.fillRect(620, 300, 250, 100); g.strokeStyle = 'rgba(255,255,255,.2)'; g.strokeRect(620, 300, 250, 100);
    g.strokeStyle = C.amber; g.beginPath(); hist.forEach((v, i) => { const x = 625 + i * 240 / 300, y = 395 - v * 88; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
    label(g, '질서 지표 (위 = 1)', 628, 316, C.sub, 11);
    label(g, '새 색 = 나는 방향 · 같은 색이 늘수록 같은 쪽', 12, 410, C.text, 12);
    p.read.textContent = `질서 지표 ${fl.order().toFixed(3)} (1이면 모두 같은 쪽)\n맞추기 세기 ${p.val.w.toFixed(2)} · 이웃 거리 ${p.val.R.toFixed(1)}` + (p.val.naive ? ' · 각도 숫자 평균 — 0°/360° 경계에서 휙 뒤돎' : ' · 벡터 평균');
  });
}
