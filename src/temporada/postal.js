// Dibuja la esfera de nieve como imagen (1080×1350, vertical 4:5) para mandarla por
// WhatsApp o subirla a redes: la esfera con la mini página del negocio, nieve, base
// con el nombre y un mensaje arriba. Lo mismo que se ve en pantalla, pero en un PNG.

const W = 1080;
const H = 1350;
const SERIF = (tam) => `italic 400 ${tam}px "Instrument Serif", Georgia, serif`;
const GEIST = (peso, tam) => `${peso} ${tam}px "Geist Variable", system-ui, sans-serif`;
const EMOJI = (tam) => `${tam}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;

function azar(semilla) {
  let s = semilla;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function semillaDe(texto) {
  let h = 7;
  for (const c of texto) h = (h * 31 + c.charCodeAt(0)) % 2147483646;
  return h + 1;
}

function caja(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

// recorta el texto con "…" si no cabe
function recortar(ctx, texto, maxW) {
  if (ctx.measureText(texto).width <= maxW) return texto;
  let t = texto;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > maxW) t = t.slice(0, -1);
  return `${t}…`;
}

function ajustar(ctx, texto, maxW, tam, fuente) {
  let t = tam;
  ctx.font = fuente(t);
  while (ctx.measureText(texto).width > maxW && t > 20) {
    t -= 2;
    ctx.font = fuente(t);
  }
}

function miniPagina(ctx, cx, cy, ancho, { nombre, g, txt }) {
  const k = ancho / 200; // la mini página en pantalla mide ~200 px
  const x = cx - ancho / 2;
  const alto = 152 * k;
  const y = cy - alto / 2;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 30 * k;
  ctx.shadowOffsetY = 10 * k;
  caja(ctx, x, y, ancho, alto, 10 * k);
  ctx.fillStyle = g.fondo;
  ctx.fill();
  ctx.restore();

  ctx.save();
  caja(ctx, x, y, ancho, alto, 10 * k);
  ctx.clip();
  // barra del navegador
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.fillRect(x, y, ancho, 12 * k);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x + (8 + i * 7) * k, y + 6 * k, 2 * k, 0, Math.PI * 2);
    ctx.fill();
  });

  // encabezado: inicial + nombre + secciones
  let yy = y + 12 * k + 14 * k;
  ctx.fillStyle = g.acento;
  ctx.beginPath();
  ctx.arc(x + 16 * k, yy, 8 * k, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = g.fondo;
  ctx.font = GEIST(700, 8 * k);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText((nombre.trim()[0] || "J").toUpperCase(), x + 16 * k, yy + 0.5 * k);

  ctx.textAlign = "right";
  ctx.font = GEIST(500, 6 * k);
  ctx.fillStyle = g.texto;
  ctx.globalAlpha = 0.7;
  let xs = x + ancho - 8 * k;
  for (const s of [...txt.secciones].reverse()) {
    ctx.fillText(s, xs, yy);
    xs -= ctx.measureText(s).width + 6 * k;
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  ctx.font = GEIST(600, 8 * k);
  ctx.fillText(recortar(ctx, nombre, xs - (x + 28 * k) - 4 * k), x + 28 * k, yy);

  // guirnalda
  yy += 14 * k;
  const colores = ["#ff5f6d", "#f5c542", "#2fc39d"];
  for (let i = 0; i < 9; i++) {
    const c = colores[i % 3];
    ctx.save();
    ctx.shadowColor = c;
    ctx.shadowBlur = 4 * k;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x + ancho * ((i + 0.5) / 9), yy, 2 * k, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // saludo
  ctx.textAlign = "center";
  yy += 22 * k;
  ctx.fillStyle = g.acento;
  ajustar(ctx, txt.felices, ancho - 20 * k, 17 * k, SERIF);
  ctx.fillText(txt.felices, cx, yy);
  yy += 15 * k;
  ctx.fillStyle = g.texto;
  ctx.globalAlpha = 0.8;
  ctx.font = GEIST(500, 7 * k);
  ctx.fillText(recortar(ctx, `${txt.teDesea} ${nombre}`, ancho - 16 * k), cx, yy);
  ctx.globalAlpha = 1;

  // botón
  yy += 14 * k;
  ctx.font = GEIST(600, 7 * k);
  const bw = ctx.measureText(txt.boton).width + 16 * k;
  caja(ctx, cx - bw / 2, yy - 7 * k, bw, 14 * k, 7 * k);
  ctx.fillStyle = g.acento;
  ctx.fill();
  ctx.fillStyle = g.fondo;
  ctx.fillText(txt.boton, cx, yy + 0.5 * k);

  // tarjetas
  yy += 14 * k;
  const gap = 4 * k;
  const tw = (ancho - 16 * k - gap * 2) / 3;
  txt.secciones.forEach((s, i) => {
    const tx = x + 8 * k + i * (tw + gap);
    caja(ctx, tx, yy, tw, 26 * k, 6 * k);
    ctx.fillStyle = g.tarjeta;
    ctx.fill();
    ctx.font = EMOJI(9 * k);
    ctx.fillStyle = g.texto;
    ctx.fillText(g.iconos[i], tx + tw / 2, yy + 9 * k);
    ctx.font = GEIST(500, 6 * k);
    ctx.globalAlpha = 0.8;
    ctx.fillText(recortar(ctx, s, tw - 4 * k), tx + tw / 2, yy + 19 * k);
    ctx.globalAlpha = 1;
  });
  ctx.restore();
}

export function dibujarPostal(ctx, { nombre, g, txt }) {
  const rnd = azar(semillaDe(nombre + g.acento));
  ctx.save();
  ctx.clearRect(0, 0, W, H);

  // fondo
  const fondo = ctx.createRadialGradient(W / 2, H * 0.45, 80, W / 2, H * 0.5, H * 0.8);
  fondo.addColorStop(0, "hsl(167 45% 12%)");
  fondo.addColorStop(1, "hsl(167 60% 4%)");
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.25 + rnd() * 0.5;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 1 + rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // mensaje de arriba
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "hsl(45 90% 76%)";
  ajustar(ctx, txt.titulo, W - 140, 92, SERIF);
  ctx.fillText(txt.titulo, W / 2, 140);
  ctx.fillStyle = "rgba(240,248,245,.82)";
  ajustar(ctx, txt.firma, W - 160, 38, (t) => GEIST(500, t));
  ctx.fillText(txt.firma, W / 2, 200);

  // esfera
  const cx = W / 2;
  const cy = 640;
  const R = 360;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.7)";
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 30;
  const vidrio = ctx.createRadialGradient(cx, cy - R * 0.2, R * 0.1, cx, cy, R);
  vidrio.addColorStop(0, "hsla(190, 40%, 22%, .75)");
  vidrio.addColorStop(0.7, "hsla(167, 50%, 8%, .95)");
  vidrio.addColorStop(1, "hsl(167 50% 7%)");
  ctx.fillStyle = vidrio;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  // piso nevado
  ctx.save();
  ctx.translate(cx, cy + R * 1.02);
  ctx.scale(1.5, 1);
  const piso = ctx.createRadialGradient(0, 0, 10, 0, 0, R * 0.5);
  piso.addColorStop(0, "#f4fbf8");
  piso.addColorStop(0.7, "#f4fbf8");
  piso.addColorStop(0.96, "#cfe3e8");
  piso.addColorStop(1, "rgba(207,227,232,0)");
  ctx.fillStyle = piso;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // pinitos
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = EMOJI(64);
  ctx.fillText("🌲", cx - R * 0.6, cy + R * 0.7);
  ctx.font = EMOJI(50);
  ctx.fillText("🌲", cx + R * 0.62, cy + R * 0.72);
  // mini página
  miniPagina(ctx, cx, cy - R * 0.06, R * 1.2, { nombre, g, txt });
  // nieve adentro
  ctx.fillStyle = "#fff";
  for (let i = 0; i < 120; i++) {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * R * 0.95;
    ctx.globalAlpha = 0.55 + rnd() * 0.4;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.5 + rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // sombra interior y brillo del vidrio
  const interior = ctx.createRadialGradient(cx + R * 0.15, cy + R * 0.2, R * 0.6, cx, cy, R);
  interior.addColorStop(0, "rgba(0,0,0,0)");
  interior.addColorStop(1, "rgba(0,0,0,.4)");
  ctx.fillStyle = interior;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.save();
  ctx.translate(cx - R * 0.5, cy - R * 0.55);
  ctx.rotate(-0.52);
  const brillo = ctx.createLinearGradient(0, -R * 0.3, 0, R * 0.3);
  brillo.addColorStop(0, "rgba(255,255,255,.38)");
  brillo.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = brillo;
  ctx.beginPath();
  ctx.ellipse(0, 0, R * 0.2, R * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,.28)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 1.5, 0, Math.PI * 2);
  ctx.stroke();

  // base con el nombre
  const bt = cy + R - 30;
  const bw = R * 1.6;
  ctx.fillStyle = "hsl(167 40% 14%)";
  ctx.beginPath();
  ctx.ellipse(cx, bt + 10, bw * 0.44, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  const base = ctx.createLinearGradient(0, bt + 10, 0, bt + 160);
  base.addColorStop(0, "hsl(167 45% 16%)");
  base.addColorStop(1, "hsl(167 50% 8%)");
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.moveTo(cx - bw * 0.44, bt + 10);
  ctx.lineTo(cx + bw * 0.44, bt + 10);
  ctx.lineTo(cx + bw / 2, bt + 160);
  ctx.lineTo(cx - bw / 2, bt + 160);
  ctx.closePath();
  ctx.fill();
  const pw = bw * 0.56;
  const placa = ctx.createLinearGradient(0, bt + 60, 0, bt + 120);
  placa.addColorStop(0, "hsl(45 60% 45%)");
  placa.addColorStop(1, "hsl(40 60% 30%)");
  caja(ctx, cx - pw / 2, bt + 62, pw, 58, 10);
  ctx.fillStyle = placa;
  ctx.fill();
  ctx.strokeStyle = "hsla(45, 70%, 60%, .5)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "hsl(45 100% 92%)";
  ctx.textBaseline = "middle";
  ajustar(ctx, nombre, pw - 30, 32, (t) => GEIST(600, t));
  ctx.fillText(nombre, cx, bt + 92);

  // pie
  ctx.textBaseline = "alphabetic";
  ctx.font = GEIST(500, 24);
  ctx.fillStyle = "rgba(240,248,245,.45)";
  ctx.fillText(txt.pie, cx, H - 44);
  ctx.restore();
}

export const POSTAL = { W, H };
