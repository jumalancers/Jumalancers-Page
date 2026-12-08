// Generador de «Horario de fin de año»: el negocio llena sus horarios del 24, 25, 31 y 1
// y descarga una imagen de 1080 × 1920 para historias (con «hecho con jumalancers.com»).
import { useEffect, useRef, useState } from "react";
import { Download, Share2 } from "lucide-react";
import { useLang } from "../i18n.jsx";

const W = 1080, H = 1920;
const ESTILOS = {
  menta: { a: "#081613", b: "#0e241f", brillo: "rgba(40,189,152,0.35)", acento: "#6ecfb6", texto: "#fbf2e5", tarjeta: "rgba(255,255,255,0.06)", pastilla: "#28bd98", pastillaTexto: "#081613" },
  rojo: { a: "#2a070d", b: "#6b1222", brillo: "rgba(255,95,109,0.35)", acento: "#f5c542", texto: "#fff4ec", tarjeta: "rgba(255,255,255,0.08)", pastilla: "#f5c542", pastillaTexto: "#2a070d" },
  dorado: { a: "#0f0c07", b: "#2b2213", brillo: "rgba(226,182,74,0.35)", acento: "#e2b64a", texto: "#f6f1e7", tarjeta: "rgba(255,255,255,0.06)", pastilla: "#e2b64a", pastillaTexto: "#0f0c07" },
};

function hora(h, lang) {
  if (!h) return "";
  const [hh, mm] = h.split(":").map(Number);
  const h12 = hh % 12 || 12;
  const suf = hh < 12 ? (lang === "es" ? "am" : "AM") : lang === "es" ? "pm" : "PM";
  return `${h12}${mm ? `:${String(mm).padStart(2, "0")}` : ""} ${suf}`;
}

// números pseudoaleatorios fijos (la nieve no cambia en cada tecla)
function azar(semilla) {
  let s = semilla;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function ajustar(ctx, texto, maxW, tam, fuente) {
  let t = tam;
  ctx.font = fuente(t);
  while (ctx.measureText(texto).width > maxW && t > 24) {
    t -= 2;
    ctx.font = fuente(t);
  }
  return t;
}

function lineas(ctx, texto, maxW) {
  const palabras = texto.split(/\s+/);
  const out = [];
  let l = "";
  for (const p of palabras) {
    const prueba = l ? `${l} ${p}` : p;
    if (ctx.measureText(prueba).width > maxW && l) {
      out.push(l);
      l = p;
    } else l = prueba;
  }
  if (l) out.push(l);
  return out.slice(0, 3);
}

function caja(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function dibujarHorario(ctx, d, t, lang) {
  const e = ESTILOS[d.estilo];
  const GEIST = (peso) => (tam) => `${peso} ${tam}px "Geist Variable", system-ui, sans-serif`;
  const SERIF = (tam) => `italic 400 ${tam}px "Instrument Serif", Georgia, serif`;

  // fondo
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, e.a);
  g.addColorStop(1, e.b);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rg = ctx.createRadialGradient(W * 0.5, 420, 0, W * 0.5, 420, 700);
  rg.addColorStop(0, e.brillo);
  rg.addColorStop(1, "transparent");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);

  // nieve
  const r = azar(7);
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 140; i++) {
    ctx.globalAlpha = 0.15 + r() * 0.5;
    ctx.beginPath();
    ctx.arc(r() * W, r() * H, 1.5 + r() * 4.5, 0, 6.2832);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // guirnalda de foquitos
  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = -20; x <= W + 20; x += 10) {
    const y = 70 + Math.sin((x / W) * Math.PI * 3) * 26 + 20;
    if (x === -20) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const focos = ["#ff5f6d", "#f5c542", "#2fc39d", "#6ab8ff", "#fbf2e5"];
  for (let i = 0; i < 16; i++) {
    const x = 30 + i * ((W - 60) / 15);
    const y = 70 + Math.sin((x / W) * Math.PI * 3) * 26 + 34;
    const c = focos[i % focos.length];
    const halo = ctx.createRadialGradient(x, y, 0, x, y, 34);
    halo.addColorStop(0, c + "aa");
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.fillRect(x - 34, y - 34, 68, 68);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, 11, 16, 0, 0, 6.2832);
    ctx.fill();
  }

  // nombre del negocio
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = e.texto;
  const nombre = (d.negocio || t("temporada.horario.placeholder")).toUpperCase();
  ajustar(ctx, nombre, W - 160, 52, GEIST(600));
  ctx.globalAlpha = 0.85;
  ctx.fillText(nombre, W / 2, 270);
  ctx.globalAlpha = 1;

  // título
  ctx.font = GEIST(600)(104);
  ctx.fillText(t("temporada.horario.titulo1"), W / 2, 420);
  ctx.fillStyle = e.acento;
  ctx.font = SERIF(190);
  ctx.fillText(t("temporada.horario.titulo2"), W / 2, 580);

  // días
  const dias = t("temporada.horario.dias");
  const x0 = 90, ancho = W - 180, alto = 190, gap = 34;
  let y = 690;
  dias.forEach((dia) => {
    const v = d.dias[dia.id];
    ctx.fillStyle = e.tarjeta;
    caja(ctx, x0, y, ancho, alto, 36);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = e.texto;
    ctx.globalAlpha = 0.6;
    ctx.font = GEIST(500)(34);
    ctx.fillText(dia.corto.toUpperCase(), x0 + 48, y + 74);
    ctx.globalAlpha = 1;
    ctx.font = GEIST(600)(54);
    ctx.fillText(dia.nombre, x0 + 48, y + 140);

    ctx.textAlign = "right";
    if (v.abierto) {
      ctx.fillStyle = e.texto;
      const txt = `${hora(v.de, lang)} – ${hora(v.a, lang)}`;
      ajustar(ctx, txt, 420, 50, GEIST(600));
      ctx.fillText(txt, x0 + ancho - 48, y + 112);
    } else {
      const txt = t("temporada.horario.cerrado");
      ctx.font = GEIST(700)(40);
      const tw = ctx.measureText(txt).width + 60;
      ctx.fillStyle = e.pastilla;
      caja(ctx, x0 + ancho - 48 - tw, y + 62, tw, 70, 35);
      ctx.fill();
      ctx.fillStyle = e.pastillaTexto;
      ctx.textAlign = "center";
      ctx.fillText(txt, x0 + ancho - 48 - tw / 2, y + 111);
    }
    y += alto + gap;
  });

  // mensaje
  if (d.mensaje.trim()) {
    ctx.textAlign = "center";
    ctx.fillStyle = e.texto;
    ctx.font = SERIF(66);
    const ls = lineas(ctx, d.mensaje.trim(), W - 200);
    ls.forEach((l, i) => ctx.fillText(l, W / 2, y + 70 + i * 74));
  }

  // firma
  ctx.textAlign = "center";
  ctx.fillStyle = e.texto;
  ctx.globalAlpha = 0.45;
  ctx.font = GEIST(500)(28);
  ctx.fillText(t("temporada.horario.firma"), W / 2, H - 70);
  ctx.globalAlpha = 1;
}

export default function Horario() {
  const { t, lang } = useLang();
  const dias = t("temporada.horario.dias");
  const [d, setD] = useState(() => ({
    negocio: "",
    estilo: "menta",
    mensaje: t("temporada.horario.mensajeDefault"),
    dias: {
      d24: { abierto: true, de: "09:00", a: "16:00" },
      d25: { abierto: false, de: "09:00", a: "18:00" },
      d31: { abierto: true, de: "09:00", a: "16:00" },
      d01: { abierto: false, de: "09:00", a: "18:00" },
    },
  }));
  const [fuentes, setFuentes] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    let vivo = true;
    Promise.all([
      document.fonts.load('italic 400 100px "Instrument Serif"'),
      document.fonts.load('600 100px "Geist Variable"'),
    ])
      .catch(() => {})
      .finally(() => vivo && setFuentes(true));
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    dibujarHorario(ctx, d, t, lang);
  }, [d, t, lang, fuentes]);

  const setDia = (id, cambio) => setD((x) => ({ ...x, dias: { ...x.dias, [id]: { ...x.dias[id], ...cambio } } }));

  const blob = () => new Promise((res) => ref.current.toBlob(res, "image/png"));
  const archivo = `${t("temporada.horario.archivo")}.png`;
  const descargar = async () => {
    const b = await blob();
    const url = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = url;
    a.download = archivo;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  const [puedeCompartir] = useState(() => {
    try {
      return !!navigator.canShare?.({ files: [new File([""], "x.png", { type: "image/png" })] });
    } catch {
      return false;
    }
  });
  const compartir = async () => {
    const b = await blob();
    try {
      await navigator.share({ files: [new File([b], archivo, { type: "image/png" })] });
    } catch {
      /* cancelado */
    }
  };

  const campo =
    "h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-text-900 placeholder:text-text-100 focus:border-primary-400/60 focus:outline-none focus:ring-2 focus:ring-primary-400/30 [color-scheme:dark]";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
      <div className="space-y-5">
        <div>
          <label htmlFor="horario-negocio" className="text-sm font-medium text-text-700">
            {t("temporada.horario.negocio")}
          </label>
          <input
            id="horario-negocio"
            value={d.negocio}
            maxLength={40}
            onChange={(e) => setD({ ...d, negocio: e.target.value })}
            placeholder={t("temporada.horario.placeholder")}
            className={`mt-1.5 ${campo}`}
          />
        </div>

        <ul className="space-y-2.5">
          {dias.map((dia) => {
            const v = d.dias[dia.id];
            return (
              <li key={dia.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-white/8 bg-white/[0.02] p-3">
                <div className="min-w-[8.5rem] flex-1">
                  <p className="text-xs text-text-300">{dia.corto}</p>
                  <p className="text-sm font-semibold text-text-900">{dia.nombre}</p>
                </div>
                <div className="flex rounded-full border border-white/10 p-0.5 text-xs font-semibold" role="group" aria-label={dia.nombre}>
                  {[true, false].map((ab) => (
                    <button
                      key={String(ab)}
                      type="button"
                      aria-pressed={v.abierto === ab}
                      onClick={() => setDia(dia.id, { abierto: ab })}
                      className={`rounded-full px-3 py-1.5 transition ${v.abierto === ab ? (ab ? "bg-primary-400 text-[hsl(167,60%,6%)]" : "bg-white/15 text-text-900") : "text-text-300 hover:text-text-900"}`}
                    >
                      {t(ab ? "temporada.horario.abierto" : "temporada.horario.cerrado")}
                    </button>
                  ))}
                </div>
                {v.abierto && (
                  <div className="flex items-center gap-1.5 text-xs text-text-300">
                    <input type="time" aria-label={`${dia.nombre} ${t("temporada.horario.de")}`} value={v.de} onChange={(e) => setDia(dia.id, { de: e.target.value })} className={`${campo} h-9! w-[6.6rem] px-2!`} />
                    {t("temporada.horario.a")}
                    <input type="time" aria-label={`${dia.nombre} ${t("temporada.horario.a")}`} value={v.a} onChange={(e) => setDia(dia.id, { a: e.target.value })} className={`${campo} h-9! w-[6.6rem] px-2!`} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div>
          <label htmlFor="horario-mensaje" className="text-sm font-medium text-text-700">
            {t("temporada.horario.mensaje")}
          </label>
          <input id="horario-mensaje" value={d.mensaje} maxLength={70} onChange={(e) => setD({ ...d, mensaje: e.target.value })} className={`mt-1.5 ${campo}`} />
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-text-700">{t("temporada.horario.estilo")}</legend>
          <div className="mt-1.5 flex gap-2">
            {Object.keys(ESTILOS).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={d.estilo === k}
                onClick={() => setD({ ...d, estilo: k })}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${d.estilo === k ? "border-primary-400/60 bg-primary-500/15 text-text-900" : "border-white/10 text-text-500 hover:text-text-900"}`}
              >
                <span className="h-3.5 w-3.5 rounded-full ring-1 ring-white/20" style={{ background: `linear-gradient(135deg, ${ESTILOS[k].b}, ${ESTILOS[k].acento})` }} />
                {t(`temporada.horario.estilos.${k}`)}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col items-center">
        <canvas ref={ref} width={W} height={H} className="aspect-[9/16] w-full max-w-[300px] rounded-2xl border border-white/10 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9)]" role="img" aria-label={`${t("temporada.horario.titulo1")} ${t("temporada.horario.titulo2")}`} />
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={descargar}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary-400 px-5 text-sm font-semibold text-[hsl(167,60%,6%)] shadow-[0_8px_30px_-8px] shadow-primary-400/50 transition hover:bg-primary-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t("temporada.horario.descargar")}
          </button>
          {puedeCompartir && (
            <button
              type="button"
              onClick={compartir}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-text-900 hover:bg-white/10"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              {t("temporada.horario.compartir")}
            </button>
          )}
        </div>
        <p className="mt-3 max-w-[300px] text-center text-xs text-text-300">{t("temporada.horario.nota")}</p>
      </div>
    </div>
  );
}
