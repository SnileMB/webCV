/**
 * <point-cloud src="pulldown" yaw="0.5"> draws a cloud of points on a 2D canvas.
 * Files live in public/clouds as little-endian Int16 x,y,z (value / 10000).
 * Moving clouds hold body frames first, then the first and last frame of the equipment.
 */
import { path } from '../data/path';

type Vec = [number, number, number];
interface Entry { points?: number; body?: number; gear?: number; frames?: number; joints?: Record<string, Vec>[] }

const RAMP = [[255, 244, 222], [255, 196, 112], [255, 122, 84], [232, 62, 112], [158, 44, 148], [96, 46, 156], [58, 32, 106]];
const LEVELS = 32;
const COLORS = Array.from({ length: LEVELS }, (_, i) => {
  const q = (i / (LEVELS - 1)) * (RAMP.length - 1), a = Math.min(RAMP.length - 2, Math.floor(q)), k = q - a;
  return `rgb(${RAMP[a].map((v, j) => Math.round(v + (RAMP[a + 1][j] - v) * k)).join(',')})`;
});
const BONES = [['neck', 'shoulderL', 'elbowL', 'wristL'], ['neck', 'shoulderR', 'elbowR', 'wristR'], ['head', 'neck', 'pelvis'], ['pelvis', 'hipL', 'kneeL', 'ankleL'], ['pelvis', 'hipR', 'kneeR', 'ankleR']];
const JOINTS = [...new Set(BONES.flat())];
/** Where to look and how close, for the moving clouds. Still clouds are centred and scaled already. */
const FRAMING: Record<string, { c: Vec; z: number }> = {
  pulldown: { c: [0, -0.3, 1.12], z: 0.36 }, bench: { c: [0, 0.1, 0.62], z: 0.5 }, pullup: { c: [0, 0, 1.28], z: 0.35 },
};

const manifest = () => (cache.manifest ??= fetch(path('/clouds/manifest.json')).then((r) => r.json()));
const cache: { manifest?: Promise<Record<string, Entry>>; files: Map<string, Promise<Int16Array>> } = { files: new Map() };
const file = (name: string) => {
  if (!cache.files.has(name)) cache.files.set(name, fetch(path(`/clouds/${name}.bin`)).then((r) => r.arrayBuffer()).then((b) => new Int16Array(b)));
  return cache.files.get(name)!;
};

export const still = () => document.documentElement.dataset.motion === 'off';

const live = new Set<PointCloud>();
let last = 0, raf = 0;
function tick(now: number) {
  raf = live.size ? requestAnimationFrame(tick) : 0;
  if (now - last < 30) return;
  const dt = Math.min(0.08, (now - last) / 1000);
  last = now;
  live.forEach((c) => c.step(dt));
}
const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

class PointCloud extends HTMLElement {
  private canvas = document.createElement('canvas');
  private data?: Int16Array; private entry?: Entry;
  private buf = new Float32Array(0); private scr = new Float32Array(0); private dust = new Float32Array(0); private zbuf = new Float32Array(0);
  private buckets = COLORS.map(() => [] as number[]);
  private turn = 0; private phase = Math.random() * 3; private form = 1; private dirty = true; private seen = false; private waiting = false;
  private io?: IntersectionObserver; private ro?: ResizeObserver;

  connectedCallback() {
    this.canvas.setAttribute('aria-hidden', 'true');
    this.append(this.canvas);
    this.io = new IntersectionObserver(([e]) => (e.isIntersecting ? this.enter() : live.delete(this)), { rootMargin: '120px' });
    this.io.observe(this);
    this.ro = new ResizeObserver(() => { this.dirty = true; });
    this.ro.observe(this);
    this.addEventListener('pointerdown', this.grab);
    this.addEventListener('keydown', this.key);
    document.addEventListener('motionchange', this.mark);
  }
  disconnectedCallback() { this.io?.disconnect(); this.ro?.disconnect(); live.delete(this); document.removeEventListener('motionchange', this.mark); }

  private mark = () => { this.dirty = true; };
  private async enter() {
    live.add(this); wake();
    if (this.seen) return;
    this.seen = true;
    const name = this.getAttribute('src')!;
    if (this.hasAttribute('hero')) {
      // The moving file is big. Show its first frame from a small one, and start moving when the rest is here.
      const [m, f] = await Promise.all([manifest(), file(`${name}-first`)]), e = m[name], b = f.subarray(0, e.body! * 3), h = f.subarray(e.body! * 3), d = new Int16Array(f.length * 2);
      d.set(b, 0); d.set(b, b.length); d.set(h, b.length * 2); d.set(h, b.length * 2 + h.length);
      this.waiting = true; this.phase = 0; this.start({ ...e, frames: 2, joints: [e.joints![0], e.joints![0]] }, d);
      this.data = await file(name); this.entry = e; this.waiting = false; this.dirty = true;
      return;
    }
    const [m, d] = await Promise.all([manifest(), file(name)]);
    this.start(m[name], d);
  }
  private start(entry: Entry, data: Int16Array) {
    this.entry = entry; this.data = data;
    const n = this.count();
    this.buf = new Float32Array(n * 3); this.scr = new Float32Array(n * 3);
    this.dust = Float32Array.from({ length: n * 3 }, () => (Math.random() - 0.5) * 3);
    this.form = still() ? 1 : 0; this.dirty = true;
  }
  private count() { const e = this.entry!; return e.points ?? e.body! + e.gear!; }
  private grab = (e: PointerEvent) => {
    const x0 = e.clientX, t0 = this.turn;
    this.setPointerCapture(e.pointerId);
    const move = (q: PointerEvent) => { this.turn = t0 + (q.clientX - x0) * 0.009; this.dirty = true; };
    const up = () => { this.removeEventListener('pointermove', move); this.removeEventListener('pointerup', up); this.removeEventListener('pointercancel', up); };
    this.addEventListener('pointermove', move); this.addEventListener('pointerup', up); this.addEventListener('pointercancel', up);
  };
  private key = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); this.turn += e.key === 'ArrowLeft' ? -0.2 : 0.2; this.dirty = true;
  };

  step(dt: number) {
    if (!this.data || !this.entry) return;
    if (still()) { if (!this.dirty && this.form === 1) return; this.form = 1; }
    else { if (!this.waiting) this.phase += dt; this.form = Math.min(1, this.form + dt / 1.3); }
    this.dirty = false;
    this.draw();
  }

  private draw() {
    const W = this.clientWidth, H = this.clientHeight;
    if (!W || !H) return;
    const dpr = Math.min(1.5, devicePixelRatio || 1), cv = this.canvas;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const g = cv.getContext('2d')!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);

    const e = this.entry!, d = this.data!, B = this.buf, n = this.count(), name = this.getAttribute('src')!;
    let joint: ((m: string) => Vec) | null = null;
    if (e.frames) {
      const p = still() ? 0.8 : 0.5 - 0.5 * Math.cos(this.phase * 1.35), q = p * (e.frames - 1);
      const a = Math.min(e.frames - 2, Math.floor(q)), f = q - a, m = e.body! * 3, h = e.gear! * 3, g0 = e.frames * m;
      for (let i = 0; i < m; i++) { const u = d[a * m + i]; B[i] = (u + (d[(a + 1) * m + i] - u) * f) / 10000; }
      for (let i = 0; i < h; i++) { const u = d[g0 + i]; B[m + i] = (u + (d[g0 + h + i] - u) * p) / 10000; }
      const j0 = e.joints![a], j1 = e.joints![a + 1];
      joint = (k) => j0[k].map((v, i) => v + (j1[k][i] - v) * f) as Vec;
    } else for (let i = 0; i < n * 3; i++) B[i] = d[i] / 10000;
    if (this.form < 1) { const w = (1 - this.form) ** 3; for (let i = 0; i < n * 3; i++) B[i] += this.dust[i] * w; }

    const hero = this.hasAttribute('hero'), narrow = W < 760;
    const fr = FRAMING[name] ?? { c: [0, 0, 0] as Vec, z: 0.44 };
    const zoom = hero && e.frames ? (narrow ? 0.35 : 0.47) : fr.z;
    const C: Vec = hero && e.frames ? [0, -0.32, narrow ? 1.12 : 1.06] : fr.c;
    const ox = W * (hero && !narrow ? 0.7 : 0.5), oy = H * (hero && narrow ? 0.295 : 0.5);
    const yaw = Number(this.getAttribute('yaw') ?? 0) + this.turn + (still() ? 0 : Math.sin(this.phase * 0.32) * 0.28);
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(e.frames ? 0.13 : 0.3), sp = Math.sin(e.frames ? 0.13 : 0.3), D = 6;
    const F = Math.min(H, hero && !narrow ? W * 0.62 : W * 0.95) * zoom * D;
    const project = (x: number, y: number, z: number, out: number[]) => {
      x -= C[0]; y -= C[1]; z -= C[2];
      const X = x * cy - y * sy, Y = x * sy + y * cy, Y2 = Y * cp - z * sp, Z2 = Y * sp + z * cp, w = F / (D + Y2);
      out[0] = ox + X * w; out[1] = oy - Z2 * w; out[2] = Y2;
    };

    // A coarse depth grid hides points that sit behind nearer ones.
    const S = this.scr, t = [0, 0, 0], cell = hero ? 8 : 6, gw = Math.ceil(W / cell) + 1, gh = Math.ceil(H / cell) + 1;
    if (this.zbuf.length < gw * gh) this.zbuf = new Float32Array(gw * gh);
    const Z = this.zbuf; Z.fill(99, 0, gw * gh);
    const step = !hero && W < 420 ? 6 : 3;
    for (let j = 0; j < n * 3; j += step) {
      project(B[j], B[j + 1], B[j + 2], t); S[j] = t[0]; S[j + 1] = t[1]; S[j + 2] = t[2];
      if (t[0] >= 0 && t[1] >= 0 && t[0] < W && t[1] < H) { const q = ((t[1] / cell) | 0) * gw + ((t[0] / cell) | 0); if (t[2] < Z[q]) Z[q] = t[2]; }
    }
    this.buckets.forEach((b) => { b.length = 0; });
    for (let j = 0; j < n * 3; j += step) {
      const a = S[j], b = S[j + 1];
      if (!(a >= 0 && b >= 0 && a < W && b < H)) continue;
      if (this.form > 0.9 && S[j + 2] > Z[((b / cell) | 0) * gw + ((a / cell) | 0)] + 0.13) continue;
      this.buckets[Math.max(0, Math.min(LEVELS - 1, Math.round(((S[j + 2] + 0.9) / 2) * (LEVELS - 1))))].push(j);
    }
    const size = hero ? (narrow ? 2.8 : 4.2) : Math.max(1.7, Math.min(3, W / 190));
    for (let q = LEVELS - 1; q >= 0; q--) {
      g.fillStyle = COLORS[q]; const w = size * (1.18 - (q / (LEVELS - 1)) * 0.5);
      for (const j of this.buckets[q]) g.fillRect(S[j] - w / 2, S[j + 1] - w / 2, w, w);
    }

    if (joint && this.form > 0.95) {
      const at = (m: string) => { const u = joint!(m), o = [0, 0, 0]; project(u[0], u[1], u[2], o); return o; };
      g.strokeStyle = g.fillStyle = '#7CF3FF'; g.lineWidth = hero ? 3 : 2.4; g.lineCap = g.lineJoin = 'round';
      for (const b of BONES) { g.beginPath(); b.forEach((m, i) => { const p = at(m); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); }
      for (const m of JOINTS) { const p = at(m); g.beginPath(); g.arc(p[0], p[1], hero ? 6 : 4.4, 0, 7); g.fill(); }
    }
  }
}
if (!customElements.get('point-cloud')) customElements.define('point-cloud', PointCloud);
