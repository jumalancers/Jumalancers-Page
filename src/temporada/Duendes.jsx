// Duendes en pixel art armando una página web, abajo del hero (solo escritorio).
// Dos duendes traen los bloques (barra, portada, imagen, tarjetas) y los avientan a su lugar;
// otro martilla cada pieza. Al terminar sale «¡Lista!», festejan y vuelve a empezar.
// Todo depende del tiempo (sin estado por cuadro); clic en un duende = brinca y dice algo.
import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n.jsx";

const GW = 136, GH = 46, ESC = 3;
const SUELO = 44;
const CICLO = 22;
const VEL = 3.8; // segundos para cruzar
const DESDE = -10, HASTA = 60;
const VIAJES = [0.5, 3.7, 6.9, 10.1];
const LISTA = VIAJES[3] + VEL + 0.6;

// Marco de la página (navegador) y sus 4 bloques
const MARCO = { x: 72, y: 6, w: 54, h: 37 };
const MX = MARCO.x + MARCO.w + 1; // duende del martillo, a la derecha del marco
const BLOQUES = [
  { x: 75, y: 13, w: 48, h: 4, c: "#2fc39d" }, // barra
  { x: 75, y: 19, w: 30, h: 10, c: "#fbf2e5" }, // portada
  { x: 107, y: 19, w: 16, h: 10, c: "#e2b64a" }, // imagen
  { x: 75, y: 31, w: 48, h: 9, c: "#ff5f6d", tarjetas: true }, // tarjetas
];

const PAL = {
  W: "#ffffff", H: "#1f9e7e", h: "#2fc39d", S: "#f2c8a0", E: "#1b1b24", T: "#d7263d", t: "#a51c30",
  Y: "#f5c542", L: "#167a61", F: "#2b1d16", C: "#0b0e18",
};
const CUERPO = [
  "....W...",
  "...hH...",
  "..hHHH..",
  ".HHHHHH.",
  "..SSSS..",
  "..ESSE..",
  "..SSSS..",
  ".TTTTTT.",
  ".tYYYYt.",
  "..TTTT..",
];
const PIERNAS = [
  [".L....L.", "FF....FF"],
  ["..L..L..", "..FFFF.."],
];

function pintarDuende(ctx, x, y, { voltear, paso, brazos }) {
  const px = (cx, cy, c) => {
    const xx = voltear ? x + 7 - cx : x + cx;
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(xx), Math.round(y + cy), 1, 1);
  };
  CUERPO.forEach((f, cy) => [...f].forEach((ch, cx) => PAL[ch] && px(cx, cy, PAL[ch])));
  PIERNAS[paso].forEach((f, k) => [...f].forEach((ch, cx) => PAL[ch] && px(cx, 10 + k, PAL[ch])));
  if (brazos === "arriba") {
    px(1, 3, PAL.S); px(6, 3, PAL.S); px(1, 4, PAL.T); px(6, 4, PAL.T);
  } else if (brazos === "martillo") {
    px(7, 7, PAL.S); px(8, 6, "#8a5a34"); px(9, 5, "#8a5a34"); px(9, 4, "#9aa3ad"); px(10, 4, "#9aa3ad"); px(8, 4, "#9aa3ad");
  } else if (brazos === "martillo2") {
    px(7, 7, PAL.S); px(8, 7, "#8a5a34"); px(9, 7, "#8a5a34"); px(10, 6, "#9aa3ad"); px(10, 7, "#9aa3ad"); px(10, 8, "#9aa3ad");
  } else {
    px(0, 7, PAL.S); px(7, 7, PAL.S);
  }
}

function pintarBloque(ctx, b, x, y, alfa = 1) {
  ctx.globalAlpha = alfa;
  if (b.tarjetas) {
    const w = (b.w - 4) / 3;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = b.c;
      ctx.fillRect(Math.round(x + i * (w + 2)), Math.round(y), Math.round(w), b.h);
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.fillRect(Math.round(x + i * (w + 2)) + 1, Math.round(y) + 1, Math.round(w) - 2, 1);
    }
  } else {
    ctx.fillStyle = b.c;
    ctx.fillRect(Math.round(x), Math.round(y), b.w, b.h);
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(Math.round(x) + 1, Math.round(y) + 1, b.w - 2, 1);
  }
  ctx.globalAlpha = 1;
}

// Regalito que cargan los duendes (se vuelve el bloque al llegar).
function pintarRegalo(ctx, x, y, c, w = 9, h = 7) {
  x = Math.round(x);
  y = Math.round(y);
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(x, y + h - 2, w, 2);
  ctx.fillStyle = "#fbf2e5";
  ctx.fillRect(x + Math.floor(w / 2), y, 1, h);
  ctx.fillRect(x, y + Math.floor(h / 2) - 1, w, 1);
  ctx.fillRect(x + Math.floor(w / 2) - 1, y - 1, 1, 1);
  ctx.fillRect(x + Math.floor(w / 2) + 1, y - 1, 1, 1);
}

// Dónde está cada duende en el instante t (segundos dentro del ciclo).
function escena(t) {
  const duendes = [];
  VIAJES.forEach((ini, k) => {
    const p = t - ini;
    if (p < 0 || p > VEL * 2 + 0.6) return;
    const id = k % 2;
    if (p < VEL) duendes.push({ id, k, x: DESDE + (HASTA - DESDE) * (p / VEL), carga: k, voltear: false, anda: true });
    else if (p < VEL + 0.6) duendes.push({ id, k, x: HASTA, carga: -1, voltear: false, anda: false, lanza: p - VEL });
    else duendes.push({ id, k, x: HASTA - (HASTA - DESDE) * ((p - VEL - 0.6) / VEL), carga: -1, voltear: true, anda: true });
  });
  return duendes;
}

export default function Duendes() {
  const { t } = useLang();
  const ref = useRef(null);
  const brincos = useRef({});
  const [globo, setGlobo] = useState(null);
  const [lista, setLista] = useState(false);
  const t0 = useRef(0);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    t0.current = performance.now();
    let raf = 0;
    let listaAntes = false;

    const cuadro = (now) => {
      raf = requestAnimationFrame(cuadro);
      const tt = ((now - t0.current) / 1000) % CICLO;
      const s = now / 1000;
      ctx.clearRect(0, 0, GW, GH);

      // suelo nevado
      ctx.fillStyle = "rgba(244,251,248,0.9)";
      ctx.fillRect(0, SUELO, GW, 2);
      ctx.fillStyle = "rgba(244,251,248,0.5)";
      for (let x = 0; x < GW; x += 7) ctx.fillRect(x + ((x * 13) % 5), SUELO - 1, 3, 1);

      // marco del navegador
      const desvanece = tt > CICLO - 2 ? Math.max(0, (CICLO - 0.6 - tt) / 1.4) : 1;
      ctx.fillStyle = "rgba(14,36,31,0.92)";
      ctx.fillRect(MARCO.x, MARCO.y, MARCO.w, MARCO.h);
      ctx.fillStyle = "#6ecfb6";
      ctx.fillRect(MARCO.x, MARCO.y, MARCO.w, 1);
      ctx.fillRect(MARCO.x, MARCO.y + MARCO.h - 1, MARCO.w, 1);
      ctx.fillRect(MARCO.x, MARCO.y, 1, MARCO.h);
      ctx.fillRect(MARCO.x + MARCO.w - 1, MARCO.y, 1, MARCO.h);
      ctx.fillRect(MARCO.x, MARCO.y + 4, MARCO.w, 1);
      ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fillRect(MARCO.x + 2 + i * 3, MARCO.y + 2, 2, 1);
      });

      // bloques ya puestos y los que van volando
      BLOQUES.forEach((b, k) => {
        const llega = VIAJES[k] + VEL + 0.6;
        if (tt >= llega) {
          const rebote = tt - llega < 0.25 ? Math.sin(((tt - llega) / 0.25) * Math.PI) * -1.5 : 0;
          pintarBloque(ctx, b, b.x, b.y + rebote, desvanece);
        } else if (tt >= VIAJES[k] + VEL) {
          const q = (tt - VIAJES[k] - VEL) / 0.6;
          const ox = HASTA, oy = SUELO - 20;
          const x = ox + (b.x - ox) * q;
          const y = oy + (b.y - oy) * q - Math.sin(q * Math.PI) * 14;
          if (q < 0.6) pintarRegalo(ctx, x, y, b.c);
          else pintarBloque(ctx, { ...b, w: Math.round(9 + (b.w - 9) * ((q - 0.6) / 0.4)), h: Math.round(7 + (b.h - 7) * ((q - 0.6) / 0.4)) }, x, y);
        }
      });

      // duendes cargadores
      for (const d of escena(tt)) {
        const br = brincos.current[d.id];
        const dy = br && s - br < 0.45 ? -Math.sin(((s - br) / 0.45) * Math.PI) * 6 : 0;
        const paso = d.anda ? Math.floor(tt * 8) % 2 : 0;
        const y = SUELO - 12 + dy + (d.anda && paso ? -0.5 : 0);
        pintarDuende(ctx, d.x, y, { voltear: d.voltear, paso, brazos: d.carga >= 0 ? "arriba" : "normal" });
        if (d.carga >= 0) {
          pintarRegalo(ctx, d.x, y - 7, BLOQUES[d.carga].c);
        }
      }

      // duende del martillo (a la derecha del marco, viendo hacia él) y festejo final
      const fin = tt >= LISTA && tt < CICLO - 1.5;
      const brM = brincos.current[2];
      let dyM = brM && s - brM < 0.45 ? -Math.sin(((s - brM) / 0.45) * Math.PI) * 6 : 0;
      if (fin) dyM = -Math.abs(Math.sin((tt - LISTA) * 6)) * 5;
      const golpe = VIAJES.some((ini) => {
        const p = tt - (ini + VEL + 0.6);
        return p > 0 && p < 0.8;
      });
      const brazos = golpe ? (Math.floor(tt * 10) % 2 ? "martillo" : "martillo2") : fin ? "arriba" : "martillo";
      pintarDuende(ctx, MX, SUELO - 12 + dyM, { voltear: true, paso: 0, brazos });
      if (golpe && Math.floor(tt * 10) % 2 === 0) {
        ctx.fillStyle = "#fff2b0";
        ctx.fillRect(MX - 2, SUELO - 7, 1, 1);
        ctx.fillRect(MX - 3, SUELO - 9, 1, 1);
      }

      // confeti del festejo
      if (fin) {
        const q = tt - LISTA;
        for (let i = 0; i < 26; i++) {
          const cx = MARCO.x + ((i * 37) % MARCO.w);
          const cy = MARCO.y - 2 + ((q * (14 + (i % 5) * 4) + i * 7) % 40);
          ctx.fillStyle = ["#2fc39d", "#f5c542", "#ff5f6d", "#fbf2e5"][i % 4];
          ctx.fillRect(cx, cy, 1, 1);
        }
      }
      if (fin !== listaAntes) {
        listaAntes = fin;
        setLista(fin);
      }
    };
    raf = requestAnimationFrame(cuadro);
    return () => cancelAnimationFrame(raf);
  }, []);

  const clic = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * GW;
    const tt = ((performance.now() - t0.current) / 1000) % CICLO;
    const cand = escena(tt).map((d) => ({ id: d.id, x: d.x }));
    cand.push({ id: 2, x: MX });
    const d = cand.find((c) => x >= c.x - 2 && x <= c.x + 10);
    if (!d) return;
    brincos.current[d.id] = performance.now() / 1000;
    const frases = t("temporada.duendes.frases");
    setGlobo({ x: d.x, texto: frases[Math.floor(Math.random() * frases.length)], k: Date.now() });
  };

  useEffect(() => {
    if (!globo) return;
    const id = setTimeout(() => setGlobo(null), 1800);
    return () => clearTimeout(id);
  }, [globo]);

  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: GW * ESC, aspectRatio: `${GW} / ${GH}` }}>
      <canvas
        ref={ref}
        width={GW}
        height={GH}
        onClick={clic}
        role="img"
        aria-label={t("temporada.duendes.aria")}
        className="pointer-events-auto block h-full w-full cursor-pointer [image-rendering:pixelated]"
      />
      {lista && (
        <span
          className="temporada-entrar absolute rounded-md bg-[hsl(45_85%_62%)] px-2 py-0.5 font-mono text-xs font-bold text-[hsl(167,60%,6%)] shadow-lg"
          style={{ left: `${((MARCO.x + MARCO.w / 2) / GW) * 100}%`, top: -6, transform: "translateX(-50%)" }}
        >
          {t("temporada.duendes.lista")}
        </span>
      )}
      {globo && (
        <span
          key={globo.k}
          className="temporada-entrar absolute whitespace-nowrap rounded-lg border border-white/15 bg-bg-50/95 px-2 py-1 font-mono text-[11px] text-text-900 shadow-lg"
          style={{ left: `${((globo.x + 4) / GW) * 100}%`, top: `${((SUELO - 26) / GH) * 100}%`, transform: "translateX(-50%)" }}
        >
          {globo.texto}
        </span>
      )}
    </div>
  );
}
