// Esfera de nieve con una mini página navideña del negocio que escribe el visitante.
// Se agita con el botón, arrastrándola con el mouse, tocándola o agitando el celular.
// El link para compartir abre la misma esfera (?esfera=Nombre&giro=comida#temporada).
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Download, Share2, Sparkles } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { waLink } from "../data/site.js";
import { POSTAL, dibujarPostal } from "./postal.js";

const GIROS = {
  comida: { fondo: "#2a0f0f", acento: "#ff6b4a", texto: "#fff4e6", tarjeta: "#3d1714", iconos: ["🌮", "🛵", "📍"] },
  cafe: { fondo: "#2a1d14", acento: "#e0a96d", texto: "#fbf2e5", tarjeta: "#3a2a1e", iconos: ["☕", "🥐", "🕒"] },
  belleza: { fondo: "#2b1222", acento: "#ff8fb8", texto: "#fff0f6", tarjeta: "#3d1a30", iconos: ["✂️", "📅", "📸"] },
  salud: { fondo: "#0d1c2e", acento: "#5fb6ff", texto: "#eef6ff", tarjeta: "#16293f", iconos: ["🩺", "📅", "📍"] },
  taller: { fondo: "#1c1a17", acento: "#ffa630", texto: "#fff6ea", tarjeta: "#2b2722", iconos: ["🔧", "🏗️", "📞"] },
  tienda: { fondo: "#1d1430", acento: "#b78cff", texto: "#f5efff", tarjeta: "#2a1f44", iconos: ["🛍️", "🏷️", "📦"] },
  oficina: { fondo: "#0f1626", acento: "#e2b64a", texto: "#f6f1e7", tarjeta: "#1a2338", iconos: ["💼", "🤝", "✉️"] },
};
const MAX = 40;

// Nieve dentro de la esfera (canvas recortado en círculo).
function useNieveEsfera(ref) {
  const agitar = useRef(() => {});
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let S = 0;
    const medir = () => {
      S = cv.clientWidth;
      cv.width = cv.height = Math.floor(S * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(cv);
    const copos = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: 0.55 + Math.random() * 0.4,
      vx: 0,
      vy: 0,
      r: 0.6 + Math.random() * 1.8,
    }));
    agitar.current = (fuerza = 1) => {
      for (const c of copos) {
        c.vx += (Math.random() - 0.5) * 1.6 * fuerza;
        c.vy -= (0.4 + Math.random() * 1.1) * fuerza;
      }
    };
    let raf = 0;
    let ultimo = performance.now();
    const cuadro = (now) => {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, (now - ultimo) / 1000);
      ultimo = now;
      ctx.clearRect(0, 0, S, S);
      ctx.fillStyle = "#ffffff";
      for (const c of copos) {
        c.vy += 0.09 * dt; // cae despacito (agua)
        c.vx *= 1 - 1.6 * dt;
        c.vy *= 1 - 1.6 * dt;
        c.vy = Math.min(c.vy, 0.06 + c.r * 0.012);
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        // dentro del círculo (radio 0.5 alrededor de 0.5,0.5)
        const dx = c.x - 0.5, dy = c.y - 0.5;
        const d = Math.hypot(dx, dy);
        if (d > 0.47) {
          c.x = 0.5 + (dx / d) * 0.47;
          c.y = 0.5 + (dy / d) * 0.47;
          c.vx *= -0.3;
          c.vy *= dy > 0 ? 0 : -0.3;
        }
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(c.x * S, c.y * S, c.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(cuadro);
    const id = setTimeout(() => agitar.current(1.2), 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(id);
      ro.disconnect();
    };
  }, [ref]);
  return agitar;
}

function MiniPagina({ nombre, giro, t }) {
  const g = GIROS[giro];
  const secciones = t(`temporada.esfera.secciones.${giro}`);
  const inicial = (nombre.trim()[0] || "J").toUpperCase();
  return (
    <div className="absolute left-1/2 top-[47%] w-[60%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.5)]" style={{ background: g.fondo, color: g.texto }}>
      <div className="flex h-3 items-center gap-[3px] bg-black/30 px-1.5" aria-hidden="true">
        <span className="h-1 w-1 rounded-full bg-[#ff5f57]" />
        <span className="h-1 w-1 rounded-full bg-[#febc2e]" />
        <span className="h-1 w-1 rounded-full bg-[#28c840]" />
      </div>
      <div className="flex items-center gap-1.5 px-2 py-1.5">
        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8px] font-bold" style={{ background: g.acento, color: g.fondo }}>
          {inicial}
        </span>
        <span className="truncate text-[8px] font-semibold">{nombre}</span>
        <span className="ml-auto hidden gap-1.5 text-[6px] opacity-70 min-[380px]:flex">
          {secciones.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </span>
      </div>
      {/* guirnalda */}
      <div className="flex justify-around px-1" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="h-1 w-1 rounded-full" style={{ background: ["#ff5f6d", "#f5c542", "#2fc39d"][i % 3], boxShadow: `0 0 4px ${["#ff5f6d", "#f5c542", "#2fc39d"][i % 3]}` }} />
        ))}
      </div>
      <div className="px-2.5 pb-2 pt-2 text-center">
        <p className="font-serif text-[17px] italic leading-none" style={{ color: g.acento }}>
          {t("temporada.esfera.felices")}
        </p>
        <p className="mt-1 text-[7px] leading-tight opacity-80">
          {t("temporada.esfera.teDesea")} <strong>{nombre}</strong>
        </p>
        <span className="mt-1.5 inline-block rounded-full px-2 py-[3px] text-[7px] font-semibold" style={{ background: g.acento, color: g.fondo }}>
          {t(`temporada.esfera.boton.${giro}`)}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1 px-2 pb-2">
        {secciones.map((s, i) => (
          <div key={s} className="rounded-md px-1 py-1 text-center" style={{ background: g.tarjeta }}>
            <div className="text-[9px] leading-none">{g.iconos[i]}</div>
            <div className="mt-0.5 truncate text-[6px] opacity-80">{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Esfera() {
  const { t } = useLang();
  const [nombre, setNombre] = useState("");
  const [giro, setGiro] = useState("comida");
  const vidrioRef = useRef(null);
  const [copiado, setCopiado] = useState(false);
  const [inclina, setInclina] = useState(0);
  const nieveRef = useRef(null);
  const agitar = useNieveEsfera(nieveRef);
  const arrastre = useRef(null);
  const tactil = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  const nombreFinal = nombre.trim() || t("temporada.esfera.placeholder");

  // Link compartido: ?esfera=...&giro=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get("esfera");
    if (!n) return;
    const g = q.get("giro");
    const id = setTimeout(() => {
      setNombre(n.slice(0, MAX));
      if (g && GIROS[g]) setGiro(g);
      document.getElementById("temporada")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => clearTimeout(id);
  }, []);

  // Reinicia la animación de agitar sin volver a montar la esfera
  // (si se vuelve a montar, el canvas de la nieve se pierde).
  const sacudir = useCallback(
    (fuerza = 1) => {
      agitar.current(fuerza);
      const el = vidrioRef.current;
      if (!el) return;
      el.classList.remove("temporada-agitar");
      void el.offsetWidth;
      el.classList.add("temporada-agitar");
    },
    [agitar],
  );

  // Agitar el celular
  useEffect(() => {
    let ultimo = 0;
    const onMotion = (e) => {
      const a = e.accelerationIncludingGravity || e.acceleration;
      if (!a) return;
      const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
      const now = Date.now();
      if (m > 22 && now - ultimo > 500) {
        ultimo = now;
        sacudir(1.3);
      }
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [sacudir]);

  const pedirPermisoMovimiento = () => {
    const DM = window.DeviceMotionEvent;
    if (DM && typeof DM.requestPermission === "function") DM.requestPermission().catch(() => {});
  };

  const onDown = (e) => {
    pedirPermisoMovimiento();
    arrastre.current = { x: e.clientX, y: e.clientY, t: performance.now(), acum: 0, mov: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    const a = arrastre.current;
    if (!a) return;
    const dx = e.clientX - a.x;
    a.acum += Math.abs(dx) + Math.abs(e.clientY - a.y);
    a.x = e.clientX;
    a.y = e.clientY;
    setInclina((v) => Math.max(-14, Math.min(14, v + dx * 0.4)));
    if (a.acum > 120) {
      a.acum = 0;
      a.mov = true;
      agitar.current(0.7);
    }
  };
  const onUp = () => {
    const a = arrastre.current;
    arrastre.current = null;
    setInclina(0);
    if (a && !a.mov) sacudir(1);
  };

  // La esfera como imagen (PNG 1080×1350) para mandarla por WhatsApp o subirla a redes.
  const crearImagen = async () => {
    await Promise.all([
      document.fonts.load('italic 400 100px "Instrument Serif"'),
      document.fonts.load('600 100px "Geist Variable"'),
    ]).catch(() => {});
    const cv = document.createElement("canvas");
    cv.width = POSTAL.W;
    cv.height = POSTAL.H;
    dibujarPostal(cv.getContext("2d"), {
      nombre: nombreFinal,
      g: GIROS[giro],
      txt: {
        titulo: t("temporada.esfera.postalTitulo"),
        firma: t("temporada.esfera.postalFirma").replace("{nombre}", nombreFinal),
        pie: t("temporada.esfera.postalPie"),
        felices: t("temporada.esfera.felices"),
        teDesea: t("temporada.esfera.teDesea"),
        boton: t(`temporada.esfera.boton.${giro}`),
        secciones: t(`temporada.esfera.secciones.${giro}`),
      },
    });
    const blob = await new Promise((res) => cv.toBlob(res, "image/png"));
    const limpio = nombreFinal.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
    return new File([blob], `${t("temporada.esfera.archivo")}-${limpio || "jumalancers"}.png`, { type: "image/png" });
  };
  const [bajando, setBajando] = useState(false);
  const descargar = async () => {
    setBajando(true);
    try {
      const f = await crearImagen();
      const url = URL.createObjectURL(f);
      const a = document.createElement("a");
      a.href = url;
      a.download = f.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } finally {
      setBajando(false);
    }
  };

  const compartir = async () => {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("esfera", nombreFinal);
    url.searchParams.set("giro", giro);
    url.hash = "temporada";
    const texto = t("temporada.esfera.compartirTexto").replace("{nombre}", nombreFinal);
    try {
      // en el celular se comparte la imagen (WhatsApp, Instagram…) con el link en el texto
      const f = navigator.canShare ? await crearImagen() : null;
      if (f && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f], text: `${texto} ${url}` });
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: texto, text: texto, url: url.toString() });
        return;
      }
      await navigator.clipboard.writeText(url.toString());
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* cancelado */
    }
  };

  return (
    <>
    <div className="mb-8 border-b border-white/8 pb-6 text-center">
      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-text-900 sm:text-2xl">{t("temporada.esfera.introTitulo")}</h3>
      <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-text-500 sm:text-base">{t("temporada.esfera.introDesc")}</p>
      <ol className="mt-4 flex flex-wrap justify-center gap-2">
        {t("temporada.esfera.pasos").map((p, i) => (
          <li key={p} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-3 text-sm text-text-700">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-400 text-xs font-bold text-[hsl(167,60%,6%)]">{i + 1}</span>
            {p}
          </li>
        ))}
      </ol>
    </div>
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
      {/* esfera */}
      <div className="flex flex-col items-center">
        <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[hsl(45_70%_50%/0.12)] px-3 py-1 text-xs font-semibold text-[hsl(45_85%_72%)]">
          ✨ {t("temporada.esfera.etiqueta")}
        </p>
        <div
          ref={vidrioRef}
          className="relative w-full max-w-[380px] select-none"
          style={{ transform: inclina ? `rotate(${inclina}deg)` : undefined, transition: inclina ? "none" : "transform .4s cubic-bezier(.3,1.6,.5,1)", transformOrigin: "50% 85%" }}
        >
          <div
            role="button"
            tabIndex={0}
            aria-label={t("temporada.esfera.agitar")}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), sacudir(1))}
            className="relative mx-auto aspect-square w-[88%] cursor-grab touch-none overflow-hidden rounded-full active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            style={{
              background: "radial-gradient(circle at 50% 40%, hsl(190 40% 22% / .55), hsl(167 50% 8% / .9) 70%)",
              boxShadow: "inset 0 0 40px rgba(180,230,255,.18), inset -18px -24px 50px rgba(0,0,0,.45), 0 30px 60px -20px rgba(0,0,0,.8)",
            }}
          >
            {/* piso nevado dentro */}
            <div className="absolute inset-x-0 bottom-0 h-[24%] rounded-b-full bg-[radial-gradient(120%_100%_at_50%_100%,#f4fbf8_40%,#cfe3e8_70%,transparent_72%)]" aria-hidden="true" />
            {/* pinitos */}
            <div className="absolute bottom-[14%] left-[9%] text-[28px] drop-shadow" aria-hidden="true">🌲</div>
            <div className="absolute bottom-[13%] right-[9%] text-[22px] drop-shadow" aria-hidden="true">🌲</div>
            <MiniPagina nombre={nombreFinal} giro={giro} t={t} />
            <canvas ref={nieveRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
            {/* brillo del vidrio */}
            <div className="pointer-events-none absolute left-[14%] top-[9%] h-[30%] w-[22%] -rotate-[30deg] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,.35),transparent)] blur-[2px]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" aria-hidden="true" />
          </div>
          {/* base */}
          <div className="relative mx-auto -mt-[7%] h-16 w-[70%]" aria-hidden="true">
            <div className="absolute inset-x-[6%] top-0 h-4 rounded-[50%] bg-[hsl(167_40%_14%)]" />
            <div className="absolute inset-x-0 top-2 bottom-0 bg-[linear-gradient(180deg,hsl(167_45%_16%),hsl(167_50%_8%))] [clip-path:polygon(6%_0,94%_0,100%_100%,0_100%)]" />
            <div className="absolute inset-x-[22%] top-6 rounded border border-[hsl(45_70%_60%/0.5)] bg-[linear-gradient(180deg,hsl(45_60%_45%),hsl(40_60%_30%))] px-2 py-0.5 text-center">
              <p className="truncate text-[10px] font-semibold text-[hsl(45_100%_92%)]">{nombreFinal}</p>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-text-300">{t(tactil ? "temporada.esfera.agitarCel" : "temporada.esfera.agitarPc")}</p>
      </div>

      {/* formulario */}
      <div>
        <div className="space-y-4">
          <div>
            <label htmlFor="esfera-nombre" className="text-sm font-medium text-text-700">
              {t("temporada.esfera.nombre")}
            </label>
            <input
              id="esfera-nombre"
              value={nombre}
              maxLength={MAX}
              onChange={(e) => setNombre(e.target.value)}
              placeholder={t("temporada.esfera.placeholder")}
              className="mt-1.5 h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-text-900 placeholder:text-text-100 focus:border-primary-400/60 focus:outline-none focus:ring-2 focus:ring-primary-400/30"
            />
          </div>
          <fieldset>
            <legend className="text-sm font-medium text-text-700">{t("temporada.esfera.giro")}</legend>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {Object.keys(GIROS).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={giro === k}
                  onClick={() => {
                    setGiro(k);
                    sacudir(0.6);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
                    giro === k ? "border-primary-400/60 bg-primary-500/15 text-text-900" : "border-white/10 text-text-500 hover:border-white/20 hover:text-text-900"
                  }`}
                >
                  <span aria-hidden="true">{GIROS[k].iconos[0]}</span>
                  {t(`temporada.esfera.giros.${k}`)}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => sacudir(1.3)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-text-900 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
          >
            <Sparkles className="h-4 w-4 text-[hsl(45_85%_65%)]" aria-hidden="true" />
            {t("temporada.esfera.agitar")}
          </button>
          <button
            type="button"
            onClick={compartir}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-text-900 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
          >
            {copiado ? <Check className="h-4 w-4 text-primary-300" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
            {t(copiado ? "temporada.esfera.copiado" : "temporada.esfera.compartir")}
          </button>
          <button
            type="button"
            onClick={descargar}
            disabled={bajando}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-text-900 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t("temporada.esfera.descargar")}
          </button>
        </div>

        <a
          href={waLink(t("temporada.esfera.wa").replace("{nombre}", nombreFinal))}
          target="_blank"
          rel="noopener"
          className="group mt-6 flex items-center justify-between gap-3 rounded-2xl border border-[hsl(45_70%_60%/0.3)] bg-[hsl(45_70%_50%/0.08)] p-4 transition hover:bg-[hsl(45_70%_50%/0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
        >
          <span className="font-semibold text-text-900">{t("temporada.esfera.cta")}</span>
          <ArrowRight className="h-5 w-5 shrink-0 text-[hsl(45_85%_65%)] transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
        <p className="mt-3 text-xs text-text-300">{t("temporada.esfera.ejemplo")}</p>
      </div>
    </div>
    </>
  );
}
