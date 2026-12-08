// Año Nuevo: a las 12:00 en punto (hora de Tijuana) salen fuegos artificiales con los colores
// de la marca y un «¡Feliz 2027!». El 1 de enero salen al entrar,
// una sola vez en este navegador. Duran unos segundos, el texto se va solo y se pueden cerrar.
// El comando «2027» de la terminal los lanza con el evento "temporada:fuegos".
// Clic durante los fuegos = un cohete más donde le diste.
import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n.jsx";
import { ahora } from "./reloj.js";
import { FECHAS } from "./promo.js";

const COLORES = ["#2fc39d", "#6ecfb6", "#fbf2e5", "#f5c542", "#ff5f6d", "#ffffff"];

function Fuegos({ segundos, conTexto, onFin }) {
  const { t } = useLang();
  const ref = useRef(null);
  const fin = useRef(onFin);
  useEffect(() => {
    fin.current = onFin;
  });

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const cohetes = [];
    const chispas = [];
    const lanzar = (x = W * (0.15 + Math.random() * 0.7), alto = H * (0.15 + Math.random() * 0.35)) => {
      cohetes.push({ x, y: H + 5, vx: (Math.random() - 0.5) * 40, vy: -Math.sqrt(2 * 520 * (H - alto)), c: COLORES[(Math.random() * COLORES.length) | 0] });
    };
    const estallar = (c) => {
      const n = 70 + ((Math.random() * 40) | 0);
      const forma = Math.random();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const v = forma < 0.3 ? 170 : 60 + Math.random() * 180; // anillo o esfera
        chispas.push({ x: c.x, y: c.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1.2 + Math.random() * 0.8, c: Math.random() < 0.2 ? "#ffffff" : c.c, px: c.x, py: c.y });
      }
    };
    let t0 = 0;
    const onClick = (e) => {
      if ((performance.now() - t0) / 1000 < segundos) lanzar(e.clientX, e.clientY);
    };
    window.addEventListener("pointerdown", onClick);

    t0 = performance.now();
    let ultimo = t0;
    let proximo = 0;
    let raf = 0;
    const cuadro = (now) => {
      const dt = Math.min(0.05, (now - ultimo) / 1000);
      ultimo = now;
      const tt = (now - t0) / 1000;
      if (tt < segundos && tt > proximo) {
        lanzar();
        if (Math.random() < 0.35) lanzar();
        proximo = tt + 0.35 + Math.random() * 0.6;
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (let i = cohetes.length - 1; i >= 0; i--) {
        const c = cohetes[i];
        c.vy += 520 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        ctx.fillStyle = "#fff2b0";
        ctx.fillRect(c.x - 1, c.y - 1, 2, 5);
        if (c.vy >= -20) {
          estallar(c);
          cohetes.splice(i, 1);
        }
      }
      for (let i = chispas.length - 1; i >= 0; i--) {
        const p = chispas[i];
        p.px = p.x;
        p.py = p.y;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 90 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vida -= dt;
        if (p.vida <= 0) {
          chispas.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.min(1, p.vida);
        ctx.strokeStyle = p.c;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (tt > segundos && !cohetes.length && !chispas.length) {
        fin.current?.();
        return;
      }
      raf = requestAnimationFrame(cuadro);
    };
    raf = requestAnimationFrame(cuadro);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [segundos]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[85]">
      <style>{`@keyframes temporada-salir{0%,75%{opacity:1}100%{opacity:0;visibility:hidden}}`}</style>
      <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <button
        type="button"
        onClick={() => fin.current?.()}
        className="pointer-events-auto absolute right-4 top-[calc(var(--temporada-barra,0px)+5rem)] rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-black/70"
      >
        ✕ {t("temporada.anoNuevo.cerrar")}
      </button>
      {conTexto && (
        <div style={{ animation: "temporada-salir 7s forwards" }} className="absolute inset-x-0 top-[18%] bg-[radial-gradient(50%_60%_at_50%_50%,rgba(4,14,12,0.85),transparent)] py-16 text-center" role="status">
          <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-text-900 drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)] sm:text-7xl">
            {t("temporada.anoNuevo.feliz")} <span className="font-serif font-normal italic text-[hsl(45_90%_72%)]">2027!</span>
          </p>
          <p className="mt-3 text-sm text-text-500 drop-shadow sm:text-base">{t("temporada.anoNuevo.deParte")}</p>
        </div>
      )}
    </div>
  );
}

export default function AnoNuevo() {
  // El 1 de enero: una vez por visita.
  const [fuegos, setFuegos] = useState(() => {
    const t = ahora();
    if (t < FECHAS.anoNuevo || t >= FECHAS.finAnoNuevo) return null;
    try {
      return localStorage.getItem("temporada-2027") ? null : { segundos: 6, texto: true };
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (fuegos) {
      try {
        localStorage.setItem("temporada-2027", "1");
      } catch {
        /* nada */
      }
    }
  }, [fuegos]);

  useEffect(() => {
    if (!fuegos) return;
    const onKey = (e) => e.key === "Escape" && setFuegos(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fuegos]);

  useEffect(() => {
    // A las 12 en punto, si la página está abierta.
    let antes = ahora();
    const id = setInterval(() => {
      const n = ahora();
      if (antes < FECHAS.anoNuevo && n >= FECHAS.anoNuevo) {
        setFuegos({ segundos: 15, texto: true });
      }
      antes = n;
    }, 250);
    const onEvento = (e) => setFuegos({ segundos: e.detail?.segundos || 7, texto: true });
    window.addEventListener("temporada:fuegos", onEvento);
    return () => {
      clearInterval(id);
      window.removeEventListener("temporada:fuegos", onEvento);
    };
  }, []);

  if (!fuegos) return null;
  return <Fuegos key={JSON.stringify(fuegos)} segundos={fuegos.segundos} conTexto={fuegos.texto} onFin={() => setFuegos(null)} />;
}
