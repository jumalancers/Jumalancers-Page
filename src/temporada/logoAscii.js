// Logo de Jumalancers en 3D hecho con caracteres ASCII (al estilo de donut.c).
// Se lee /Logodark.png, el disco menta se extruye como una moneda y el monograma blanco
// queda en relieve. Cada cuadro: rotar puntos y normales, proyectar con perspectiva,
// z-buffer por celda y un carácter según la luz. Al inicio los puntos "vuelan" a su lugar.

const RAMPA = " .,-~:;=!*#$@";

export async function cargarLogo(src = "/Logodark.png", N = 72) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const cv = document.createElement("canvas");
  cv.width = cv.height = N;
  const c = cv.getContext("2d", { willReadFrequently: true });
  c.drawImage(img, 0, 0, N, N);
  const d = c.getImageData(0, 0, N, N).data;
  // En el PNG el monograma y el anillo son huecos transparentes dentro del disco menta:
  // lo transparente que queda dentro del borde exterior del disco es el relieve (crema).
  const m = new Uint8Array(N * N);
  const fila = Math.floor(N / 2);
  let x0 = 0;
  while (x0 < N / 2 && d[(fila * N + x0) * 4 + 3] < 110) x0++;
  const R = N / 2 - x0 - 0.5;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const k = j * N + i;
      if (d[k * 4 + 3] >= 110) m[k] = 1;
      else if (Math.hypot(i + 0.5 - N / 2, j + 0.5 - N / 2) < R) m[k] = 2;
    }
  }
  return crearPuntos(m, N);
}

function crearPuntos(m, N) {
  const P = []; // [x, y, z, nx, ny, nz, tipo]  tipo: 1 menta, 2 crema, 3 canto
  const D = 0.16; // medio grosor de la moneda
  const E = 0.07; // relieve del monograma
  const en = (i, j) => i >= 0 && j >= 0 && i < N && j < N && m[j * N + i] > 0;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const v = m[j * N + i];
      if (!v) continue;
      const x = (i - N / 2) / (N / 2);
      const y = (j - N / 2) / (N / 2);
      if (v === 2) {
        P.push([x, y, -D - E, 0, 0, -1, 2]);
        // paredes del relieve
        if (!(m[j * N + i + 1] === 2 && m[j * N + i - 1] === 2 && m[(j + 1) * N + i] === 2 && m[(j - 1) * N + i] === 2)) {
          P.push([x, y, -D - E / 2, 0, -0.6, -0.8, 2]);
        }
      } else {
        P.push([x, y, -D, 0, 0, -1, 1]);
      }
      P.push([x, y, D, 0, 0, 1, 1]); // cara de atrás
      if (!en(i + 1, j) || !en(i - 1, j) || !en(i, j + 1) || !en(i, j - 1)) {
        const l = Math.hypot(x, y) || 1;
        for (let k = 0; k <= 4; k++) P.push([x, y, -D + (2 * D * k) / 4, x / l, y / l, 0, 3]);
      }
    }
  }
  // Para el armado: cada punto sale de un lugar al azar y con un retraso.
  const inicio = P.map(() => {
    const a = Math.random() * Math.PI * 2;
    const r = 2 + Math.random() * 2.5;
    return [Math.cos(a) * r, Math.sin(a) * r - 1.2, (Math.random() - 0.5) * 4, Math.random() * 0.9];
  });
  return { P, inicio };
}

const suave = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));

/**
 * Dibuja un cuadro en el canvas.
 * t: segundos desde que empezó; cols/rows: tamaño de la rejilla de caracteres.
 */
// Rendimiento: cada (tipo, nivel de luz) da un carácter y un color fijos, así que se
// dibujan una vez en un "atlas" y cada cuadro solo copia imágenes (drawImage es mucho
// más rápido que ~1,500 fillText por cuadro). Los búferes se reusan entre cuadros.
const NIV = 12;

function colorDe(ty, L) {
  return ty === 2
    ? `hsl(40 85% ${62 + L * 34}%)`
    : ty === 3
      ? `hsl(165 50% ${14 + L * 30}%)`
      : ty === 4
        ? `hsl(45 90% ${55 + L * 30}%)`
        : `hsl(165 58% ${22 + L * 44}%)`;
}

function atlasDe(logo, cw, ch, fuente, dpr) {
  const k = `${cw}|${ch}|${fuente}|${dpr}`;
  if (logo.atlas?.k === k) return logo.atlas;
  const tiles = [];
  for (let ty = 1; ty <= 4; ty++) {
    for (let n = 0; n < NIV; n++) {
      const L = (n + 0.5) / NIV;
      const c = RAMPA[Math.max(1, Math.round(L * (RAMPA.length - 1)))];
      const cv = document.createElement("canvas");
      cv.width = Math.ceil(cw * dpr) + 2;
      cv.height = Math.ceil(ch * dpr) + 2;
      const x = cv.getContext("2d");
      x.scale(dpr, dpr);
      x.font = `${fuente}px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`;
      x.textBaseline = "top";
      x.fillStyle = colorDe(ty, L);
      x.fillText(c, 0, 0);
      tiles[(ty - 1) * NIV + n] = cv;
    }
  }
  logo.atlas = { k, tiles, w: (Math.ceil(cw * dpr) + 2) / dpr, h: (Math.ceil(ch * dpr) + 2) / dpr };
  return logo.atlas;
}

export function dibujarLogo(ctx, logo, t, { W, H, cols, rows, fuente, dpr = 1 }) {
  const cw = W / cols;
  const ch = H / rows;
  const tam = cols * rows;
  if (!logo.buf || logo.buf.tam !== tam) {
    logo.buf = { tam, zbuf: new Float32Array(tam), lum: new Float32Array(tam), tipo: new Uint8Array(tam) };
  }
  const { zbuf, lum, tipo } = logo.buf;
  zbuf.fill(0);
  const A = t * 0.9;
  const B = Math.sin(t * 0.7) * 0.35;
  const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);
  const K = 3.4;
  const S = Math.min(W, H) * 1.18;
  const lx = -0.5, ly = -0.6, lz = -0.62; // luz (arriba a la izquierda, al frente)
  const { P, inicio } = logo;

  for (let k = 0; k < P.length; k++) {
    const p = P[k];
    let x = p[0], y = p[1], z = p[2];
    const q = suave((t - inicio[k][3]) / 1.4);
    if (q < 1) {
      x = inicio[k][0] + (x - inicio[k][0]) * q;
      y = inicio[k][1] + (y - inicio[k][1]) * q;
      z = inicio[k][2] + (z - inicio[k][2]) * q;
    }
    // rotación Y (A) y luego X (B)
    const x1 = x * cA + z * sA;
    const z1 = -x * sA + z * cA;
    const y2 = y * cB - z1 * sB;
    const z2 = y * sB + z1 * cB;
    const nx1 = p[3] * cA + p[5] * sA;
    const nz1 = -p[3] * sA + p[5] * cA;
    const ny2 = p[4] * cB - nz1 * sB;
    const nz2 = p[4] * sB + nz1 * cB;
    const zc = z2 + K;
    const iz = 1 / zc;
    const col = Math.floor((W / 2 + (x1 * S * iz)) / cw);
    const row = Math.floor((H / 2 + (y2 * S * iz)) / ch);
    if (col < 0 || row < 0 || col >= cols || row >= rows) continue;
    const idx = row * cols + col;
    if (iz <= zbuf[idx]) continue;
    zbuf[idx] = iz;
    let L = nx1 * lx + ny2 * ly + nz2 * lz;
    // brillo que pasa por la moneda
    L += Math.max(0, Math.cos(A * 2 - x1 * 2)) * 0.15;
    lum[idx] = L;
    tipo[idx] = q < 1 ? 4 : p[6];
  }

  ctx.clearRect(0, 0, W, H);
  const atlas = atlasDe(logo, cw, ch, fuente, dpr);
  for (let idx = 0; idx < tam; idx++) {
    if (!zbuf[idx]) continue;
    const ty = tipo[idx];
    // el monograma (crema) va más brillante que el disco para que se lea
    const L = Math.max(0, Math.min(0.999, (ty === 2 ? 0.35 : 0.12) + lum[idx] * 0.75));
    const tile = atlas.tiles[(ty - 1) * NIV + Math.floor(L * NIV)];
    ctx.drawImage(tile, (idx % cols) * cw, Math.floor(idx / cols) * ch, atlas.w, atlas.h);
  }
}
