// 6장 실험: 질서 지표 — 이웃 평균 방향 + 흔들림 (빅섹 모형)
import { panel, loop, C, label } from '../chapter.js';
import { rng } from '../starling-core.js';
import { frame, drawBird, hueOf } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'eta', label: '흔들림 η (라디안)', min: 0, max: 6, step: 0.1, value: 1.5, dp: 1 },
    { key: 'R', label: '이웃 거리', min: 0.3, max: 2, step: 0.05, value: 1, dp: 2 },
  ] });
  const g = p.g, L = 9, W = 880, Hh = 330, S = Hh / L, N = 220;
  let th, x, y, R, hist;
  const reset = () => { R = rng(1); th = Array.from({ length: N }, () => (R() - 0.5) * 2 * Math.PI); x = th.map(() => R() * L * 2.6); y = th.map(() => R() * L); hist = []; };
  reset(); p.st.onReset = reset;
  const LX = L * 2.6;
  const phi = () => { let c = 0, s = 0; for (const t of th) { c += Math.cos(t); s += Math.sin(t); } return Math.hypot(c, s) / N; };
  let acc = 0;
  loop(p, dt => {
    acc += dt; if (acc < 1 / 15) return; acc = 0;              // 1초에 15걸음
    const r2 = p.val.R * p.val.R, nt = new Array(N);
    for (let i = 0; i < N; i++) {
      let c = 0, s = 0;
      for (let j = 0; j < N; j++) { let dx = x[j] - x[i], dy = y[j] - y[i]; dx -= LX * Math.round(dx / LX); dy -= L * Math.round(dy / L); if (dx * dx + dy * dy < r2) { c += Math.cos(th[j]); s += Math.sin(th[j]); } }
      nt[i] = Math.atan2(s, c) + p.val.eta * (R() - 0.5);
    }
    th = nt;
    for (let i = 0; i < N; i++) { x[i] = ((x[i] + 0.12 * Math.cos(th[i])) % LX + LX) % LX; y[i] = ((y[i] + 0.12 * Math.sin(th[i])) % L + L) % L; }
    hist.push(phi()); if (hist.length > 400) hist.shift();
  }, () => {
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    const sx = W / LX;
    for (let i = 0; i < N; i++) drawBird(g, x[i] * sx, Hh - y[i] * S, Math.cos(th[i]), Math.sin(th[i]), 7, hueOf(Math.cos(th[i]), Math.sin(th[i])));
    g.fillStyle = '#081620'; g.fillRect(0, Hh, 880, 90); g.strokeStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.moveTo(0, Hh + 8); g.lineTo(880, Hh + 8); g.moveTo(0, Hh + 80); g.lineTo(880, Hh + 80); g.stroke();
    g.strokeStyle = C.amber; g.lineWidth = 2; g.beginPath(); hist.forEach((v, i) => { const X = 10 + i * 860 / 400, Y = Hh + 80 - v * 72; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); g.lineWidth = 1;
    label(g, 'φ = 1', 840, Hh + 22, C.sub, 11); label(g, 'φ = 0', 840, Hh + 76, C.sub, 11);
    label(g, '질서 지표 φ (시간 →)', 12, Hh + 22, C.text, 12);
    const f = phi();
    p.read.textContent = `질서 지표 φ = ${f.toFixed(3)}  (마지막 100걸음 평균 ${(hist.slice(-100).reduce((a, b) => a + b, 0) / Math.max(1, Math.min(100, hist.length))).toFixed(2)})\n흔들림 η ${p.val.eta.toFixed(1)} · 이웃 거리 ${p.val.R.toFixed(2)} · ${N}마리`;
  });
}
