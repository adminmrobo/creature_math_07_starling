// starling-render.js — 엔진이 계산한 점들을 글자로 그리기 (Three.js)
// 새 한 마리 = 몸(숫자: 지금 보고 있는 이웃 수) + 머리(모음) + 날개 끝 둘(자음 ㅅ). 노을 하늘과 빛 번짐이 여기 들어 있다.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GLYPHS } from './starling-core.js';

const COLS = 8, ROWS = 4, CELL = 64;

function glyphAtlas() {
  const c = document.createElement('canvas');
  c.width = COLS * CELL; c.height = ROWS * CELL;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = "700 50px 'Noto Sans KR','Noto Sans CJK KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  [...GLYPHS].forEach((ch, i) => g.fillText(ch, (i % COLS + 0.5) * CELL, (Math.floor(i / COLS) + 0.54) * CELL));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function skyDome() {                       // 노을 하늘: 위는 짙은 남보라, 지평선은 주황, 아래는 어두운 땅빛
  const geo = new THREE.SphereGeometry(300, 32, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying float vY; void main(){
      vec3 top = vec3(0.04,0.05,0.16), mid = vec3(0.17,0.13,0.33), dusk = vec3(0.55,0.25,0.38), hor = vec3(0.93,0.55,0.32), low = vec3(0.05,0.04,0.09);
      vec3 c = vY > 0.0 ? mix(hor, dusk, smoothstep(0.0, 0.12, vY)) : mix(hor, low, smoothstep(0.0, 0.08, -vY));
      if (vY > 0.12) c = mix(dusk, mid, smoothstep(0.12, 0.35, vY));
      if (vY > 0.35) c = mix(mid, top, smoothstep(0.35, 0.9, vY));
      gl_FragColor = vec4(c * 0.42, 1.0); }`,
  });
  const m = new THREE.Mesh(geo, mat); m.renderOrder = -1; m.frustumCulled = false;
  return m;
}

const VERT = /* glsl */`
attribute vec3 aColor; attribute float aSize; attribute float aGlyph; attribute float aKind;
uniform float uScale;
varying vec3 vColor; varying float vGlyph;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float b = 1.0;
  if (aKind > 0.5 && aKind < 1.5) b = 0.8;      // 날개
  if (aKind > 1.5 && aKind < 2.5) b = 1.2;      // 머리(부리)
  if (aKind > 2.5) b = 1.8;                     // 매
  float dist = -mv.z;
  float haze = clamp(1.3 - dist / 90.0, 0.45, 1.0);
  vColor = aColor * b * haze * 0.75;
  vGlyph = aGlyph;
  gl_PointSize = max(2.0, aSize * uScale / dist);
  vColor *= min(1.0, aSize * uScale / dist / 2.0) * 0.6 + 0.4;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */`
uniform sampler2D uAtlas;
varying vec3 vColor; varying float vGlyph;
void main(){
  float col = mod(vGlyph, ${COLS}.0), row = floor(vGlyph / ${COLS}.0);
  vec2 uv = vec2((col + gl_PointCoord.x) / ${COLS}.0, 1.0 - (row + gl_PointCoord.y) / ${ROWS}.0);
  float a = texture2D(uAtlas, uv).r;
  if (a < 0.02) discard;
  gl_FragColor = vec4(vColor, a);
}`;

export function createView(container, flock, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: !!opt.capture });
  renderer.setPixelRatio(opt.pixelRatio ?? Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.add(skyDome());
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 800);
  camera.position.set(0, -5, 30);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 0, 0);
  controls.minDistance = 1.5; controls.maxDistance = 120;

  const uniforms = { uAtlas: { value: glyphAtlas() }, uScale: { value: 500 } };
  new THREE.TextureLoader().load(new URL('../img/glyph_atlas.png', import.meta.url).href, t => {
    t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    uniforms.uAtlas.value = t;            // 한글 글꼴이 없는 기기에서도 자모가 깨지지 않게
  }, undefined, () => {});
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });

  const geo = new THREE.BufferGeometry();
  const A = (arr, n) => new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', A(flock.position, 3));
  geo.setAttribute('aColor', A(flock.color, 3));
  geo.setAttribute('aSize', A(flock.size, 1));
  geo.setAttribute('aGlyph', A(flock.glyph, 1));
  geo.setAttribute('aKind', A(flock.kind, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  // 먼 별과 아래쪽 땅 그림자
  const SN = 400, stars = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) { const a = Math.random() * 6.283, e = Math.random() * 1.2 + 0.15; stars[i * 3] = Math.cos(a) * Math.cos(e) * 150; stars[i * 3 + 1] = Math.sin(e) * 150; stars[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 150; }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(stars, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x8f9ad8, size: 0.6, transparent: true, opacity: 0.5, depthWrite: false })));


  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), flock.p.glow, 0.5, 0.42);
  composer.addPass(bloom);

  let fitted = false;
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!fitted && !opt.capture && w / h < 0.8) {
      const k = Math.pow(0.8 / (w / h), 0.85);
      camera.position.sub(controls.target).multiplyScalar(k).add(controls.target);
    }
    fitted = true;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    uniforms.uScale.value = renderer.getDrawingBufferSize(new THREE.Vector2()).y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  }
  resize();

  let follow = true, watch = null;
  function render() {
    for (const k of ['position', 'aColor', 'aSize', 'aGlyph', 'aKind']) { const a = geo.attributes[k]; a.needsUpdate = true; a.clearUpdateRanges?.(); }
    geo.setDrawRange(0, flock.count);
    bloom.strength = flock.p.glow;
    if (follow && flock.birds.length) {                  // 카메라가 무리 가운데(또는 고른 한 마리)를 부드럽게 따라감
      let m = [0, 0, 0];
      if (watch) m = watch.pos; else { for (const b of flock.birds) { m[0] += b.pos[0]; m[1] += b.pos[1]; m[2] += b.pos[2]; } m = m.map(x => x / flock.birds.length); }
      const tg = controls.target, d = [(m[0] - tg.x) * 0.05, (m[1] - tg.y) * 0.05, (m[2] - tg.z) * 0.05];
      tg.x += d[0]; tg.y += d[1]; tg.z += d[2]; camera.position.x += d[0]; camera.position.y += d[1]; camera.position.z += d[2];
    }
    controls.update();
    composer.render();
  }

  return {
    renderer, scene, camera, controls, bloom, composer, resize, render, uniforms, geo,
    setFollow(v) { follow = v; },
    watchBird(b) { watch = b; },
    zoomTo(dist) {
      const dir = camera.position.clone().sub(controls.target).normalize();
      camera.position.copy(controls.target).addScaledVector(dir, dist);
    },
  };
}
