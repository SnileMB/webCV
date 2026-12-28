// Turns a list of 3D points into a cloud the site can draw.
// Usage: node scripts/add-cloud.mjs <name> <points.txt>
// The file has one point per line: "x y z" (or commas). z is up. Any scale works.
import { readFileSync, writeFileSync } from 'node:fs';

const [name, input] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(name ?? '') || !input) {
  console.error('Usage: node scripts/add-cloud.mjs <name> <points.txt>');
  process.exit(1);
}
const COUNT = 9000;
const pts = readFileSync(input, 'utf8').trim().split(/\r?\n/).map((l) => l.trim().split(/[\s,]+/).slice(0, 3).map(Number));
if (!pts.length || pts.some((p) => p.length < 3 || p.some((v) => !Number.isFinite(v)))) {
  console.error('Every line needs three numbers.');
  process.exit(1);
}
const manifestPath = new URL('../public/clouds/manifest.json', import.meta.url);
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
if (manifest[name]?.frames) {
  console.error(`"${name}" is an animated cloud. Pick another name.`);
  process.exit(1);
}
const lo = [0, 1, 2].map((k) => pts.reduce((m, p) => Math.min(m, p[k]), Infinity));
const hi = [0, 1, 2].map((k) => pts.reduce((m, p) => Math.max(m, p[k]), -Infinity));
const half = Math.max(...hi.map((h, k) => (h - lo[k]) / 2)) || 1;
// Shuffle, because small screens draw only every other point.
for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
const out = Buffer.alloc(COUNT * 6);
for (let i = 0; i < COUNT; i++) for (let k = 0; k < 3; k++) {
  out.writeInt16LE(Math.round(((pts[i % pts.length][k] - (lo[k] + hi[k]) / 2) / half) * 10000), i * 6 + k * 2);
}
writeFileSync(new URL(`../public/clouds/${name}.bin`, import.meta.url), out);
manifest[name] = { points: COUNT };
writeFileSync(manifestPath, JSON.stringify(manifest));
console.log(`Saved public/clouds/${name}.bin from ${pts.length} points. Use cloud: '${name}' in src/data/projects.ts.`);
