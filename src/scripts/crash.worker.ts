/** Simulates correlated index falls and counts how often at least K of N drop past the threshold together. */
const N = 15, K = 5, RHO = 0.6, X = -0.02, MU = 0.0003, SD = 0.011;
onmessage = (e: MessageEvent<{ trials: number; seed: number }>) => {
  let { trials, seed } = e.data, s = seed >>> 0 || 1, hits = 0;
  const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s + 0.5) / 4294967296; };
  const normal = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283185307179586 * rnd());
  const a = Math.sqrt(RHO), b = Math.sqrt(1 - RHO);
  for (let t = 0; t < trials; t++) {
    const market = a * normal(); let down = 0;
    for (let i = 0; i < N; i++) if (MU + SD * (market + b * normal()) < X) down++;
    if (down >= K) hits++;
  }
  postMessage(hits);
};
