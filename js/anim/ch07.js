// 7장 실험: 거리 이웃 대 가장 가까운 k마리 — 퍼져도 이어져 있나?
import { panel, loop, C, label } from '../chapter.js';
import { rng } from '../starling-core.js';
import { drawBird, groupCount } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 's', label: '퍼짐 배율', min: 1, max: 3, step: 0.05, value: 1, dp: 2 },
    { key: 'k', label: '가장 가까운 k마리', min: 1, max: 10, step: 1, value: 7, dp: 0 },
    { key: 'R', label: '거리 기준 R', min: 0.5, max: 3, step: 0.1, value: 1.5, dp: 1 },
  ], toggles: [{ key: 'topo', label: '가장 가까운 k마리 기준 (끄면 거리 R 기준)', value: false }] });
  const g = p.g, N = 200, S = 13;
  let base;
  const reset = () => { const R = rng(7); base = Array.from({ length: N }, () => [(R() - 0.5) * 10, (R() - 0.5) * 10, R() * 6.28]); };
  reset(); p.st.onReset = reset;
  let t = 0;
  loop(p, dt => { t += dt; }, () => {
    const s = p.val.s, P = base.map(([x, y, ph]) => [x * s + Math.cos(t * 0.8 + ph) * 0.08, y * s + Math.sin(t * 0.6 + ph) * 0.08]);
    const d2 = (i, j) => (P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2;
    const edges = [], deg = new Array(N).fill(0);
    if (p.val.topo) {
      for (let i = 0; i < N; i++) { const o = []; for (let j = 0; j < N; j++) if (j !== i) o.push([d2(i, j), j]); o.sort((a, b) => a[0] - b[0]); for (const [, j] of o.slice(0, p.val.k)) { edges.push([i, j]); deg[i]++; } }
    } else {
      const r2 = p.val.R ** 2;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (d2(i, j) < r2) { edges.push([i, j]); deg[i]++; deg[j]++; }
    }
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    const X = x => 440 + x * S, Y = y => 210 - y * S;
    g.strokeStyle = 'rgba(127,211,255,.35)'; g.beginPath(); for (const [i, j] of edges) { g.moveTo(X(P[i][0]), Y(P[i][1])); g.lineTo(X(P[j][0]), Y(P[j][1])); } g.stroke();
    for (let i = 0; i < N; i++) drawBird(g, X(P[i][0]), Y(P[i][1]), 1, 0.2, 5, deg[i] ? C.cyan : C.coral);
    const gc = groupCount(N, edges), avg = deg.reduce((a, b) => a + b, 0) / N;
    label(g, '분홍 = 이웃이 하나도 없는 새', 12, 410, C.text, 12);
    p.read.textContent = `무리 조각 ${gc}개 · 새마다 이웃 평균 ${avg.toFixed(1)}마리` + (p.val.topo ? ` (k = ${p.val.k})` : ` (거리 R = ${p.val.R.toFixed(1)})`)
      + `\n모두 비교하면 쌍 ${(N * (N - 1) / 2).toLocaleString()}개 · ${p.val.k}마리씩만 보면 ${(N * p.val.k).toLocaleString()}번`;
  });
}
