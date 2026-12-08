// Bloque del especial de temporada dentro de "Planes": la escalera de etapas con su cuenta
// regresiva, lo que trae el paquete (con sus precios reales tachados) y la cuesta de enero.
// Solo se ve en el cliente, cuando hay una etapa activa (ver promo.js).
import { useState } from "react";
import { ArrowRight, CalendarClock, Check, Gift, Lock, Wallet } from "lucide-react";
import { useLang } from "../i18n.jsx";
import Reveal from "../components/Reveal.jsx";
import { waLink } from "../data/site.js";
import { useAhora, useTemporada } from "./contexto.jsx";
import { cuenta } from "./reloj.js";
import { ETAPAS, PLANES_PROMO, PRECIOS, dinero, ofertaPlan } from "./promo.js";

const llenar = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

function Cuenta({ hasta, ultima, t }) {
  const t0 = useAhora(1000);
  return (
    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[hsl(45_85%_62%/0.14)] px-2.5 py-1 text-xs font-medium text-[hsl(45_85%_72%)] tabular-nums">
      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
      {t(ultima ? "temporada.promo.termina" : "temporada.promo.sube")} {cuenta(hasta - t0)}
    </p>
  );
}

// Frase grande de qué te toca hoy y qué cambia después.
function Resumen({ etapa, t }) {
  const sig = ETAPAS[etapa.n];
  const pierde = sig && etapa.paquete && !sig.paquete;
  return (
    <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-[hsl(45_70%_60%/0.35)] bg-[hsl(45_70%_50%/0.08)] px-5 py-4 text-center">
      <p className="text-base text-text-700 sm:text-lg">
        <span className="font-medium text-text-500">{t("temporada.claro.hoy")}</span>{" "}
        <strong className="font-semibold text-[hsl(45_90%_74%)]">{llenar(t("temporada.claro.con"), { pct: etapa.pct })}</strong>{" "}
        {etapa.paquete && <strong className="font-semibold text-text-900">{t("temporada.claro.masPaquete")}</strong>}{" "}
        {etapa.cuesta && <strong className="font-semibold text-text-900">{t("temporada.claro.masCuesta")}</strong>}
      </p>
      <p className="mt-1 text-sm text-text-300">
        {sig
          ? llenar(t("temporada.claro.siguiente"), {
              fecha: t("temporada.claro.fechasCambio")[etapa.n - 1],
              pct: sig.pct,
              pierde: pierde ? t("temporada.claro.pierdePaquete") : "",
            })
          : t("temporada.claro.fin")}
      </p>
    </div>
  );
}

function Escalera({ etapa, t }) {
  const fechas = t("temporada.promo.fechas");
  return (
    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {ETAPAS.map((e, i) => {
        const actual = e.n === etapa.n;
        const paso = e.n < etapa.n;
        return (
          <li
            key={e.n}
            aria-current={actual ? "step" : undefined}
            className={`relative rounded-2xl border p-4 transition sm:p-5 ${
              actual
                ? "border-[hsl(45_85%_62%/0.55)] bg-[linear-gradient(180deg,hsl(45_60%_40%/0.16),hsl(167_45%_10%/0.4))] shadow-[0_20px_50px_-25px_hsl(45_85%_55%/0.5)]"
                : "border-white/8 bg-white/[0.02]"
            } ${paso ? "opacity-45" : ""}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-text-300">{fechas[i]}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  actual
                    ? "bg-[hsl(45_85%_62%)] text-[hsl(167,60%,6%)]"
                    : paso
                      ? "bg-white/8 text-text-300"
                      : "bg-white/5 text-text-500"
                }`}
              >
                {t(
                  actual
                    ? "temporada.claro.hoyEtiqueta"
                    : paso
                      ? "temporada.claro.paso"
                      : e.n === ETAPAS.length
                        ? "temporada.claro.ultima"
                        : "temporada.claro.proxima",
                )}
              </span>
            </div>
            <p className={`mt-2 font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums ${paso ? "line-through decoration-2" : ""} ${actual ? "text-[hsl(45_90%_74%)]" : "text-text-900"}`}>
              {e.pct}%
              <span className="ml-1.5 align-middle text-sm font-medium tracking-normal text-text-300">{t("temporada.promo.descuento")}</span>
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {[
                ["paquete", e.paquete],
                ["cuesta", e.cuesta],
              ].map(([k, si]) => (
                <li key={k} className={`flex items-center gap-2 ${si ? "text-text-700" : "text-text-100"}`}>
                  {si ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-primary-300" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {t(`temporada.claro.${si ? "con" : "sin"}${k === "paquete" ? "Paquete" : "Cuesta"}`)}
                </li>
              ))}
            </ul>
            {actual && <Cuenta hasta={e.hasta} ultima={e.n === ETAPAS.length} t={t} />}
          </li>
        );
      })}
    </ol>
  );
}

function Paquete({ etapa, t, lang }) {
  const [plan, setPlan] = useState("business");
  const precios = PRECIOS[lang === "en" ? "en" : "es"];
  const p = precios.planes[plan];
  const nombre = t(`plans.cards.${plan}.name`);
  const oferta = ofertaPlan(etapa, plan, lang);
  const moneda = precios.moneda;

  const filas = etapa.paquete
    ? [
        [llenar(t("temporada.promo.items.pagina"), { plan: nombre }), p.pagina],
        [t("temporada.promo.items.blog"), precios.extras.blog],
        [t("temporada.promo.items.agenda"), precios.extras.agenda],
        [t("temporada.promo.items.mantenimiento"), precios.extras.mantenimiento, true],
        [t("temporada.promo.items.renovacion"), p.renovacion, true],
      ]
    : [[llenar(t("temporada.promo.paginaSola"), { plan: nombre }), p.pagina]];

  const wa = llenar(t(etapa.paquete ? "temporada.promo.wa" : "temporada.promo.waPlan"), {
    plan: nombre,
    pct: etapa.pct,
    precio: dinero(oferta.precio),
  });

  return (
    <div className="card flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.02em] text-text-900">
          <Gift className="h-5 w-5 text-[hsl(45_85%_65%)]" aria-hidden="true" />
          {t(etapa.paquete ? "temporada.promo.paqueteTitulo" : "temporada.promo.agotado")}
        </h3>
        <div role="tablist" aria-label={t("plans.badge")} className="flex rounded-full border border-white/10 bg-white/[0.03] p-0.5">
          {PLANES_PROMO.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={plan === k}
              onClick={() => setPlan(k)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
                plan === k ? "bg-primary-400 text-[hsl(167,60%,6%)]" : "text-text-500 hover:text-text-900"
              }`}
            >
              {t(`plans.cards.${k}.name`)}
            </button>
          ))}
        </div>
      </div>
      {!etapa.paquete && <p className="mt-2 text-sm text-text-500">{t("temporada.promo.agotadoDesc")}</p>}

      <ul className="mt-5 divide-y divide-white/6 text-sm">
        {filas.map(([nom, precio, desde]) => (
          <li key={nom} className="flex items-baseline justify-between gap-4 py-2.5">
            <span className="flex items-center gap-2 text-text-700">
              <Check className="h-3.5 w-3.5 shrink-0 text-primary-300" strokeWidth={3} aria-hidden="true" />
              {nom}
            </span>
            <span className="shrink-0 text-text-300 tabular-nums">
              {desde && <span className="mr-1 text-xs">{t("temporada.promo.desde")}</span>}
              {dinero(precio)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-white/8 pt-5">
          <div>
            <p className="text-sm text-text-300">
              {t("temporada.promo.vale")}{" "}
              <span className="line-through decoration-[hsl(350_70%_60%)] decoration-2 tabular-nums">{dinero(oferta.antes)}</span>
            </p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-xs text-text-300">{t("temporada.promo.hoy")}</span>
              <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-[hsl(45_90%_74%)] tabular-nums">
                {dinero(oferta.precio)}
              </span>
              <span className="text-sm text-text-300">{moneda}</span>
            </p>
          </div>
          <p className="rounded-full bg-primary-500/15 px-3 py-1 text-sm font-semibold text-primary-200 tabular-nums">
            {t("temporada.promo.ahorras")} {dinero(oferta.antes - oferta.precio)}
          </p>
        </div>
        <a
          href={waLink(wa)}
          target="_blank"
          rel="noopener"
          className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[hsl(45_85%_62%)] px-5 text-sm font-semibold text-[hsl(167,60%,6%)] shadow-[0_10px_30px_-10px_hsl(45_85%_55%/0.7)] transition hover:bg-[hsl(45_90%_72%)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.98]"
        >
          {llenar(t(etapa.paquete ? "temporada.promo.cta" : "temporada.promo.ctaPlan"), { plan: nombre, pct: etapa.pct })}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function Cuesta({ etapa, t }) {
  return (
    <div
      className={`card flex flex-col p-5 sm:p-6 ${etapa.cuesta ? "" : "opacity-70"}`}
    >
      <div className="flex items-center justify-between gap-2">
        <Wallet className="h-6 w-6 text-primary-300" aria-hidden="true" />
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
            etapa.cuesta ? "bg-primary-400 text-[hsl(167,60%,6%)]" : "bg-white/8 text-text-300"
          }`}
        >
          {t(etapa.cuesta ? "temporada.claro.cuestaHoy" : "temporada.claro.cuestaNo")}
        </span>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-text-900">
        {t("temporada.promo.cuestaTitulo")}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-text-500">{t("temporada.promo.cuestaDesc")}</p>
      <div className="mt-5 grid grid-cols-4 gap-1.5" aria-hidden="true">
        {["A", "1", "2", "3"].map((x, i) => (
          <div
            key={x}
            className={`rounded-lg border px-2 py-2 text-center text-xs font-semibold ${
              i === 0 ? "border-primary-400/40 bg-primary-500/15 text-primary-200" : "border-white/10 bg-white/[0.03] text-text-500"
            }`}
          >
            {i === 0 ? "✓" : `${x}/3`}
          </div>
        ))}
      </div>
      <p className={`mt-auto pt-5 text-sm font-medium ${etapa.cuesta ? "text-primary-300" : "text-text-300"}`}>
        {t(etapa.cuesta ? "temporada.promo.cuestaFechas" : "temporada.promo.cuestaPronto")}
      </p>
    </div>
  );
}

export default function PromoPlanes() {
  const estado = useTemporada();
  const { t, lang, pageHref } = useLang();
  if (!estado?.etapa) return null;
  const { etapa } = estado;

  return (
    <Reveal className="mt-12">
      <div
        id="promo"
        className="relative overflow-hidden rounded-[1.75rem] border border-[hsl(45_70%_60%/0.22)] bg-[radial-gradient(120%_80%_at_50%_0%,hsl(350_45%_22%/0.35),transparent_60%),linear-gradient(180deg,hsl(167_45%_9%),hsl(167_47%_7%))] p-5 sm:p-8"
      >
        <div aria-hidden="true" className="temporada-guirnalda pointer-events-none absolute inset-x-0 top-0 h-3" />
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(45_70%_60%/0.3)] bg-[hsl(45_70%_50%/0.1)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[hsl(45_85%_72%)]">
            🎄 {t("temporada.promo.eyebrow")}
          </span>
          <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-text-900 text-balance sm:text-4xl">
            {t("temporada.promo.title")}{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-[hsl(45_85%_72%)]">{t("temporada.promo.accent")}</span>
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-500 sm:text-base">{t("temporada.promo.desc")}</p>
        </div>

        <Resumen etapa={etapa} t={t} />

        <div className="mt-8">
          <Escalera etapa={etapa} t={t} />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Paquete etapa={etapa} t={t} lang={lang} />
          <Cuesta etapa={etapa} t={t} />
        </div>

        <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-text-300">
          {t("temporada.promo.letras")}{" "}
          <a href={`${pageHref("temporada")}#condiciones`} className="underline underline-offset-2 hover:text-text-700">
            {t("temporada.pagina.condicionesVer")}
          </a>
        </p>
        <div className="mt-4 flex justify-center">
          <a
            href={pageHref("temporada")}
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm font-medium text-text-700 transition hover:border-[hsl(45_70%_60%/0.5)] hover:text-text-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
          >
            {t("temporada.claro.comoFunciona")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
