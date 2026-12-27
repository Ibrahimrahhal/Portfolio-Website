// The Corgea fox breaks into squares that fly over and form the portrait.
// One 2D canvas, drawn only when the scroll position changes; no work at rest.
const load = async (src, bg) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data, dots = [];
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3] / 255;
    // Alpha is mixed into the page colour here, so drawing needs no transparency.
    if (a) dots.push({ x: (i / 4) % c.width, y: Math.floor(i / 4 / c.width), c: `rgb(${[0, 1, 2].map((k) => Math.round(d[i + k] * a + bg[k] * (1 - a))).join()})` });
  }
  return { w: c.width, h: c.height, dots };
};

// bg is the page colour as [r, g, b].
export async function morph(canvas, target, logoSrc, faceSrc, bg) {
  const [logo, face] = await Promise.all([load(logoSrc, bg), load(faceSrc, bg)]);
  // Each logo square is four small ones, so both pictures have about as many pieces.
  const small = logo.dots.flatMap((p) => [0, 1, 2, 3].map((k) => ({ x: p.x * 2 + k % 2, y: p.y * 2 + (k >> 1), c: p.c })));
  // Pieces pair up by height, then side: the ears become the hair, the chest becomes the shirt.
  const order = (h) => (a, b) => Math.floor(a.y / h * 14) - Math.floor(b.y / h * 14) || a.x - b.x;
  small.sort(order(logo.h * 2)); face.dots.sort(order(face.h));
  const n = Math.max(small.length, face.dots.length);
  const lx = new Float32Array(n), ly = new Float32Array(n), fx = new Float32Array(n), fy = new Float32Array(n), wait = new Float32Array(n), sx = new Float32Array(n), sy = new Float32Array(n);
  const from = new Map(), to = new Map(), add = (m, c, i) => (m.get(c) || m.set(c, []).get(c)).push(i);
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const a = small[Math.floor(i * small.length / n)], b = face.dots[Math.floor(i * face.dots.length / n)];
    lx[i] = a.x; ly[i] = a.y; fx[i] = b.x; fy[i] = b.y; add(from, a.c, i); add(to, b.c, i);
    // The right side leaves first, towards the portrait.
    wait[i] = .22 * (1 - a.x / (logo.w * 2)) + .2 * rnd();
    const r = rnd() * 6.283, d = rnd(); sx[i] = Math.cos(r) * d; sy[i] = Math.sin(r) * d;
  }
  const ctx = canvas.getContext('2d');
  let box = null, last = -1;
  const e = new Float32Array(n), DUR = .58;

  const measure = () => {
    const k = Math.min(devicePixelRatio || 1, 2), W = canvas.clientWidth, H = canvas.clientHeight;
    canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
    const s = Math.min(H * .56, W * .62) * k / (logo.h * 2), c = target.offsetWidth * k / face.w;
    box = { s, c, ox: (canvas.width - logo.w * 2 * s) / 2, oy: (canvas.height - logo.h * 2 * s) / 2, px: target.offsetLeft * k + 1e-6, py: target.offsetTop * k + 1e-6, far: Math.min(W, H) * .2 * k };
    last = -1;
  };
  const draw = (t) => {
    if (!box) measure();
    if (t === last) return;
    last = t;
    const { s, c, ox, oy, px, py, far } = box;
    for (let i = 0; i < n; i++) { const u = Math.min(1, Math.max(0, (t - wait[i]) / DUR)); e[i] = u < .5 ? 4 * u * u * u : 1 - (2 - 2 * u) ** 3 / 2; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const pass = (groups, first) => {
      for (const [colour, list] of groups) {
        ctx.fillStyle = colour;
        for (let j = 0; j < list.length; j++) {
          const i = list[j], u = e[i];
          if (first ? u >= .5 : u < .5) continue;
          const out = 4 * u * (1 - u) * far, g = s + (c - s) * u;
          const x = (ox + lx[i] * s) * (1 - u) + (px + fx[i] * c) * u + sx[i] * out, y = (oy + ly[i] * s) * (1 - u) + (py + fy[i] * c) * u + sy[i] * out;
          // Shared rounded edges keep neighbouring squares seamless.
          const l = Math.round(x), p = Math.round(y);
          ctx.fillRect(l, p, Math.round(x + g) - l, Math.round(y + g) - p);
        }
      }
    };
    if (t < 1) pass(from, true);
    if (t > 0) pass(to, false);
  };
  return { draw, measure: () => { const t = last; measure(); if (t >= 0) draw(t); }, count: n };
}
