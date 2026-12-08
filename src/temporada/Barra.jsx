// Franja fija arriba del navbar: etapa actual de la promo + cuenta regresiva al siguiente cambio.
// Mientras se ve, deja --temporada-barra en <html> para que el navbar baje.
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Snowflake, X } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { useAhora, useNieve } from "./contexto.jsx";
import { cuenta } from "./reloj.js";
import { FECHAS } from "./promo.js";

const CLAVE_OCULTA = "temporada-barra-oculta";

export default function Barra({ estado, onTerminal }) {
  const { t, pageHref } = useLang();
  const t0 = useAhora(1000);
  const [nieve, setNieve] = useNieve();
  // Se guarda qué estado se ocultó: si cambia la etapa, la franja vuelve a salir.
  const [ocultaEn, setOcultaEn] = useState(() => {
    try {
      return sessionStorage.getItem(CLAVE_OCULTA);
    } catch {
      return null;
    }
  });
  const oculta = ocultaEn === estado.clave;
  const ref = useRef(null);
  const { etapa, nocheVieja, anoNuevo, reyes } = estado;
  const visible = !oculta && (etapa || nocheVieja || anoNuevo);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.removeProperty("--temporada-barra");
      return;
    }
    const fijar = () => root.style.setProperty("--temporada-barra", `${ref.current?.offsetHeight || 0}px`);
    fijar();
    const ro = new ResizeObserver(fijar);
    if (ref.current) ro.observe(ref.current);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--temporada-barra");
    };
  }, [visible]);

  if (!visible) return null;

  const ultima = etapa?.n === 3;
  const falta = etapa ? etapa.hasta - t0 : 0;
  const href = pageHref("temporada");

  const cerrar = () => {
    try {
      sessionStorage.setItem(CLAVE_OCULTA, estado.clave);
    } catch {
      /* nada */
    }
    setOcultaEn(estado.clave);
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label={t("temporada.promo.eyebrow")}
      className="fixed inset-x-0 top-0 z-[55] border-b border-[hsl(45_70%_60%/0.25)] bg-[linear-gradient(90deg,hsl(167_55%_9%),hsl(160_50%_13%)_40%,hsl(350_45%_16%)_75%,hsl(167_55%_9%))] text-[13px] text-text-900"
    >
      <div className="mx-auto flex h-9 max-w-6xl items-center gap-2 px-3 sm:gap-3 sm:px-4">
        {/* Easter egg: el arbolito abre la terminal (en celular no hay teclado para escribir «navidad») */}
        <button
          type="button"
          onClick={onTerminal}
          title="🎄"
          aria-label={t("temporada.terminal.titulo")}
          className="temporada-foco grid h-7 w-7 shrink-0 place-items-center rounded-full text-[15px] transition hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {anoNuevo || nocheVieja ? "🎆" : reyes ? "👑" : "🎄"}
        </button>

        <p className="flex min-w-0 flex-1 items-center gap-2 truncate">
          {anoNuevo ? (
            <strong className="font-semibold text-[hsl(45_85%_70%)]">{t("temporada.barra.anoNuevo")}</strong>
          ) : nocheVieja ? (
            <span className="shrink-0 font-semibold text-[hsl(45_85%_70%)] tabular-nums">
              {t("temporada.barra.nocheVieja")} {cuenta(FECHAS.anoNuevo - t0)}
            </span>
          ) : null}
          {etapa && (
            <>
              {(nocheVieja || anoNuevo) && <span aria-hidden="true" className="text-white/25">·</span>}
              <span className="hidden truncate font-medium md:inline">{t(`temporada.barra.etapa${etapa.n}`)}</span>
              <span className="truncate font-medium md:hidden">{t(`temporada.barra.corto${etapa.n}`)}</span>
              {!nocheVieja && (
                <span className="hidden shrink-0 text-text-300 tabular-nums sm:inline">
                  · {t(ultima ? "temporada.barra.termina" : "temporada.barra.sube")}{" "}
                  <span className="font-semibold text-[hsl(45_85%_70%)]">{cuenta(falta)}</span>
                </span>
              )}
            </>
          )}
          {reyes && (
            <span className="hidden truncate text-text-300 lg:inline">· {t("temporada.barra.reyes")} 👀</span>
          )}
        </p>

        {etapa && (
          <a
            href={href}
            className="group inline-flex shrink-0 items-center gap-1 rounded-full bg-[hsl(45_85%_62%)] px-3 py-1 text-xs font-semibold text-[hsl(167,60%,6%)] transition hover:bg-[hsl(45_90%_72%)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {t("temporada.barra.ver")}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        )}

        {estado.invierno && (
          <button
            type="button"
            onClick={() => setNieve(!nieve)}
            aria-label={t(nieve ? "temporada.barra.nieveOn" : "temporada.barra.nieveOff")}
            aria-pressed={nieve}
            title={t(nieve ? "temporada.barra.nieveOn" : "temporada.barra.nieveOff")}
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              nieve ? "text-white" : "text-white/35"
            }`}
          >
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={cerrar}
          aria-label={t("temporada.barra.cerrar")}
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
