// 5장 실험: 세 힘의 합 — 무게를 곱해 더하고, 크기와 속력을 자른다
import { panel, loop, C, label } from '../chapter.js';
import { Flock2D, frame, drawBird, arrow, add, mul, len, limit, separation, alignment, cohesion } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'wS', label: '떨어지기 무게', min: 0, max: 4, step: 0.1, value: 1.5, dp: 1 },
    { key: 'wA', label: '맞추기 무게', min: 0, max: 3, step: 0.1, value: 1.0, dp: 1 },
    { key: 'wC', label: '모이기 무게', min: 0, max: 3, step: 0.1, value: 1.0, dp: 1 },
  ], toggles: [{ key: 'free', label: '크기·속력 제한 끄기', value: false }] });
  const g = p.g, F = frame(440, 210, 20), fl = new Flock2D(80, 880 / 20, 420 / 20, 5, { speed: 3.5 });
  p.st.onReset = () => fl.reset(80);
  let parts = [];
  const calc = () => parts = fl.birds.map(b => { const nb = fl.neighbors(b, 2.4, 270); const S = separation(b, nb, 0.9), A = alignment(b, nb), Cc = cohesion(b, nb);
    const raw = add(add(mul(S, p.val.wS), mul(A, p.val.wA)), mul(Cc, p.val.wC)); return { S, A, C: Cc, raw, a: p.val.free ? raw : limit(raw, 6) }; });
  loop(p, dt => { calc(); fl.move(dt, parts.map(q => q.a), { free: p.val.free, minSpeed: 2.5, maxSpeed: 5 }); }, () => {
    if (!parts.length) calc();
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    fl.birds.forEach((b, i) => { if (i) drawBird(g, F.X(b.pos[0]), F.Y(b.pos[1]), b.vel[0], b.vel[1], 7, C.cyan); });
    const b = fl.birds[0], q = parts[0], x = F.X(b.pos[0]), y = F.Y(b.pos[1]), k = 14;
    g.strokeStyle = 'rgba(242,177,85,.35)'; g.beginPath(); g.arc(x, y, 2.4 * F.S, 0, 7); g.stroke();
    arrow(g, x, y, x + q.S[0] * p.val.wS * k, y - q.S[1] * p.val.wS * k, C.coral, 2);
    arrow(g, x, y, x + q.A[0] * p.val.wA * k, y - q.A[1] * p.val.wA * k, C.cyan, 2);
    arrow(g, x, y, x + q.C[0] * p.val.wC * k, y - q.C[1] * p.val.wC * k, C.green, 2);
    arrow(g, x, y, x + q.a[0] * k, y - q.a[1] * k, C.amber, 3.5);
    drawBird(g, x, y, b.vel[0], b.vel[1], 11, C.amber);
    label(g, '주황 새: 분홍 떨어지기 · 파랑 맞추기 · 초록 모이기 → 주황 합', 12, 410, C.text, 12);
    const ms = fl.birds.reduce((s, b) => s + len(b.vel), 0) / fl.birds.length;
    p.read.textContent = `평균 속력 ${ms.toFixed(2)} · 질서 지표 ${fl.order().toFixed(3)}\n주황 새의 합 |a| = ${len(q.raw).toFixed(2)}` + (p.val.free ? ' (자르지 않음)' : ` → 잘라서 ${len(q.a).toFixed(2)} (최대 6), 속력 2.5~5`);
  });
}
