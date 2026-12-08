// Día de Reyes (6 de enero): un muñequito de rosca escondido en alguna sección.
// El lugar cambia en cada visita. Al encontrarlo sale confeti y un mensaje.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../i18n.jsx";

const LUGARES = ["#process", "#testimonials", "#faq", "#services", "#contact"];

function Muneco({ className = "" }) {
  // muñequito en pixel art (bebé blanco de porcelana)
  const filas = [
    "..WWW..",
    ".WWWWW.",
    ".WEWEW.",
    ".WWPWW.",
    "..WWW..",
    "WWWWWWW",
    ".WWWWW.",
    ".WWWWW.",
    ".WW.WW.",
  ];
  const col = { W: "#f6f1e7", E: "#1b1b24", P: "#e7a4a4" };
  return (
    <svg viewBox="0 0 7 9" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {filas.flatMap((f, y) => [...f].map((c, x) => (col[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={col[c]} /> : null)))}
    </svg>
  );
}

function Confeti() {
  const piezas = Array.from({ length: 60 }, (_, i) => i);
  return (
    <div className="pointer-events-none fixed inset-0 z-[91] overflow-hidden" aria-hidden="true">
      <style>{`@keyframes rosca-cae{to{transform:translate3d(var(--dx),110vh,0) rotate(720deg)}}`}</style>
      {piezas.map((i) => (
        <span
          key={i}
          className="absolute block h-2.5 w-1.5 rounded-sm"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${-12 - ((i * 29) % 140)}px`,
            background: ["#2fc39d", "#f5c542", "#ff5f6d", "#fbf2e5", "#6ab8ff"][i % 5],
            "--dx": `${((i * 53) % 120) - 60}px`,
            animation: `rosca-cae ${1.8 + ((i * 7) % 10) / 6}s ${((i * 13) % 17) / 18}s cubic-bezier(.3,.6,.6,1) forwards`,
          }}
        />
      ))}
    </div>
  );
}

export default function Rosca() {
  const { t } = useLang();
  const [lugar] = useState(() => {
    try {
      let v = sessionStorage.getItem("temporada-rosca");
      if (!v) {
        v = JSON.stringify({ sel: LUGARES[(Math.random() * LUGARES.length) | 0], x: 6 + Math.random() * 86, y: 15 + Math.random() * 70 });
        sessionStorage.setItem("temporada-rosca", v);
      }
      return JSON.parse(v);
    } catch {
      return { sel: "#faq", x: 90, y: 40 };
    }
  });
  const [destino, setDestino] = useState(null);
  const [hallado, setHallado] = useState(false);

  useEffect(() => {
    const buscar = () => setDestino(document.querySelector(lugar.sel) || document.querySelector("footer"));
    const id = setTimeout(buscar, 300);
    return () => clearTimeout(id);
  }, [lugar.sel]);

  useEffect(() => {
    if (!hallado) return;
    const onKey = (e) => e.key === "Escape" && setHallado(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hallado]);

  return (
    <>
      {destino &&
        !hallado &&
        createPortal(
          <button
            type="button"
            onClick={() => setHallado(true)}
            aria-label={t("temporada.rosca.alt")}
            title=""
            className="absolute z-10 h-6 w-5 opacity-70 transition hover:scale-125 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            style={{ left: `${lugar.x}%`, top: `${lugar.y}%` }}
          >
            <Muneco className="h-full w-full -rotate-12" />
          </button>,
          destino,
        )}
      {hallado && (
        <>
          <Confeti />
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="rosca-titulo">
            <button type="button" aria-label={t("temporada.rosca.ok")} onClick={() => setHallado(false)} className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm" />
            <div className="temporada-entrar relative w-full max-w-sm rounded-3xl border border-[hsl(45_70%_60%/0.3)] bg-[linear-gradient(180deg,hsl(167_45%_11%),hsl(167_47%_7%))] p-6 text-center shadow-2xl">
              <Muneco className="mx-auto h-16 w-12" />
              <h2 id="rosca-titulo" className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-text-900">
                {t("temporada.rosca.titulo")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-500">{t("temporada.rosca.texto")} 🫔</p>
              <button
                type="button"
                autoFocus
                onClick={() => setHallado(false)}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-primary-400 px-6 text-sm font-semibold text-[hsl(167,60%,6%)] hover:bg-primary-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t("temporada.rosca.ok")}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
