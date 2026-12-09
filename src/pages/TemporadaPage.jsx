// /especial-de-temporada/ · /en/holiday-special/ — explica el especial de temporada en
// lenguaje simple: cómo va bajando el descuento (con la etapa de hoy marcada), cuánto
// pagarías en tu plan, qué es el paquete, qué es pagar en 3 meses y cómo apartarlo.
// El contenido sale en el prerender; lo que depende de la fecha se marca en el cliente.
import { useState } from "react";
import { CalendarClock, Check, Gift, Wallet } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { PAGE_UI } from "../data/pages/services.js";
import { waLink } from "../data/site.js";
import { Button } from "../components/ui/index.jsx";
import { PageHero } from "./shared.jsx";
import { useAhora, useTemporada } from "../temporada/contexto.jsx";
import { ahora, cuenta } from "../temporada/reloj.js";
import { ETAPAS, FECHAS, PLANES_PROMO, PRECIOS, dinero } from "../temporada/promo.js";

function Cuenta({ hasta, t }) {
  const t0 = useAhora(1000);
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-[hsl(45_85%_72%)] tabular-nums">
      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
      {t("temporada.promo.sube")} {cuenta(hasta - t0)}
    </span>
  );
}

// Reparte un total en anticipo (30%) y el resto, en 1 pago o en 3 (el último absorbe el redondeo).
function pagosDe(total, enTres) {
  const anticipo = Math.round(total * 0.3);
  const resto = total - anticipo;
  if (!enTres) return [["anticipo", anticipo], ["entrega", resto]];
  const uno = Math.round(resto / 3);
  return [["anticipo", anticipo], ["entrega", uno], ["d30", uno], ["d60", resto - uno * 2]];
}

function PlanTabs({ plan, setPlan, label, t }) {
  return (
    <div role="tablist" aria-label={label} className="mt-4 flex w-fit rounded-full border border-white/10 bg-white/[0.03] p-1">
      {PLANES_PROMO.map((k) => (
        <button
          key={k}
          type="button"
          role="tab"
          aria-selected={plan === k}
          onClick={() => setPlan(k)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
            plan === k ? "bg-primary-400 text-[hsl(167,60%,6%)]" : "text-text-500 hover:text-text-900"
          }`}
        >
          {t(`plans.cards.${k}.name`)}
        </button>
      ))}
    </div>
  );
}

function Titulo({ children }) {
  return <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-text-900 sm:text-3xl">{children}</h2>;
}

export default function TemporadaPage() {
  const { t, lang, homeHref } = useLang();
  const estado = useTemporada();
  const [plan, setPlan] = useState("business");
  const c = (k) => t(`temporada.pagina.${k}`);
  const terminada = estado && !estado.activa && ahora() >= FECHAS.fin;
  // 0, 1, 2 = etapas · 3 = febrero (precio normal) · null = aún no se sabe (prerender) o antes del 10 dic
  const hoy = estado?.etapa ? estado.etapa.n - 1 : terminada ? 3 : null;
  const precios = PRECIOS[lang === "en" ? "en" : "es"];
  const p = precios.planes[plan];
  const fechasCortas = t("temporada.promo.fechas");

  const filas = [
    { precio: p.paquete[0], antes: p.valor, desde: true },
    { precio: p.paquete[1], antes: p.valor, desde: true },
    { precio: p.plan10, antes: p.pagina, desde: false },
    { precio: p.pagina, antes: null, desde: false },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: PAGE_UI[lang].home, href: homeHref("") }, { label: c("eyebrow") }]}
        eyebrow={`🎄 ${c("eyebrow")}`}
        h1={c("h1")}
        accent={c("accent")}
        intro={c("intro")}
      >
        {terminada && <p className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-text-500">{c("terminada")}</p>}
        <div className="flex flex-col gap-3 min-[460px]:flex-row">
          <Button href={waLink(c("wa"))} target="_blank" rel="noopener" size="lg" arrow>
            {c("cta")}
          </Button>
          <Button href={homeHref("#plans")} variant="secondary" size="lg">
            {c("verPlanes")}
          </Button>
        </div>
      </PageHero>

      {/* Cómo va bajando: línea de tiempo con la etapa de hoy marcada */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x max-w-4xl!">
          <Titulo>{c("calendarioTitulo")}</Titulo>
          <ol className="relative mt-8 space-y-4 border-l-2 border-white/10 pl-6 sm:pl-8">
            {t("temporada.pagina.etapas").map((e, i) => {
              const actual = hoy === i;
              const paso = hoy != null && i < hoy;
              return (
                <li key={e.fechas} className={`relative ${paso ? "opacity-45" : ""}`}>
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-5 h-4 w-4 rounded-full border-2 sm:-left-[41px] ${
                      actual ? "border-[hsl(45_85%_62%)] bg-[hsl(45_85%_62%)] shadow-[0_0_0_6px_hsl(45_85%_62%/0.2)]" : "border-white/25 bg-bg-50"
                    }`}
                  />
                  <div
                    className={`rounded-2xl border p-5 ${
                      actual ? "border-[hsl(45_85%_62%/0.55)] bg-[hsl(45_60%_40%/0.12)]" : "border-white/8 bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-text-300">{e.fechas}</p>
                      {actual && (
                        <span className="rounded-full bg-[hsl(45_85%_62%)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[hsl(167,60%,6%)]">{c("hoy")}</span>
                      )}
                      {paso && <span className="rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-text-300">{c("ya")}</span>}
                      {actual && ETAPAS[i] && i < 2 && <Cuenta hasta={ETAPAS[i].hasta} t={t} />}
                    </div>
                    <h3 className={`mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] ${actual ? "text-[hsl(45_90%_76%)]" : "text-text-900"}`}>{e.titulo}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-500">{e.texto}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Cuánto pagarías */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x max-w-4xl!">
          <Titulo>{c("calculaTitulo")}</Titulo>
          <p className="mt-3 text-base text-text-500">{c("calculaDesc")}</p>
          <PlanTabs plan={plan} setPlan={setPlan} label={c("calculaTitulo")} t={t} />
          <ul className="card mt-5 divide-y divide-white/8 p-0!">
            {filas.map((f, i) => {
              const actual = hoy === i;
              const paso = hoy != null && i < hoy;
              return (
                <li key={i} className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4 ${actual ? "bg-[hsl(45_60%_40%/0.12)]" : ""} ${paso ? "opacity-45" : ""}`}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-text-700">{i < 3 ? fechasCortas[i] : t("temporada.pagina.etapas")[3].fechas}</span>
                      {actual && (
                        <span className="rounded-full bg-[hsl(45_85%_62%)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[hsl(167,60%,6%)]">{c("hoy")}</span>
                      )}
                    </div>
                    <p className={`mt-1 max-w-xs text-xs leading-snug ${i < 2 ? "text-primary-300" : "text-text-300"}`}>{i < 2 ? c("incluyePaquete") : c("incluyePagina")}</p>
                  </div>
                  <div className="text-right tabular-nums">
                    {f.desde && <span className="mr-1 text-xs text-text-300">{c("desde")}</span>}
                    <strong className={`font-display text-2xl font-semibold ${actual ? "text-[hsl(45_90%_76%)]" : "text-text-900"}`}>{dinero(f.precio)}</strong>
                    <span className="ml-1 text-xs text-text-300">{precios.moneda}</span>
                    <span className="block text-xs text-text-300">
                      {f.antes ? (
                        <>
                          {c("enVez")} <span className="line-through">{dinero(f.antes)}</span> · {c("ahorras")} {dinero(f.antes - f.precio)}
                        </>
                      ) : (
                        c("normal")
                      )}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-text-300">{c("nota")}</p>
        </div>
      </section>

      {/* Cómo se paga: tabla con los pagos reales del plan elegido, etapa por etapa */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x max-w-4xl!">
          <Titulo>{c("pagosTitulo")}</Titulo>
          <p className="mt-3 text-base text-text-500">{c("pagosDesc")}</p>
          <PlanTabs plan={plan} setPlan={setPlan} label={c("pagosTitulo")} t={t} />
          <div className="card mt-5 overflow-x-auto p-0!">
            <table className="w-full min-w-[680px] text-sm tabular-nums">
              <thead>
                <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-text-300">
                  <th className="px-4 py-3 font-semibold">{c("colEtapa")}</th>
                  <th className="px-3 py-3 text-right font-semibold">{t("temporada.pagina.pagosPasos").anticipo}</th>
                  <th className="px-3 py-3 text-right font-semibold">{t("temporada.pagina.pagosPasos").entrega}</th>
                  <th className="px-3 py-3 text-right font-semibold">{t("temporada.pagina.pagosPasos").d30}</th>
                  <th className="px-3 py-3 text-right font-semibold">{t("temporada.pagina.pagosPasos").d60}</th>
                  <th className="px-4 py-3 text-right font-semibold">{c("pagosTotal")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {filas.map((f, i) => {
                  const actual = hoy === i;
                  const paso = hoy != null && i < hoy;
                  const pagos = Object.fromEntries(pagosDe(f.precio, i === 1 || i === 2));
                  const celda = (k) => (pagos[k] != null ? dinero(pagos[k]) : <span className="text-text-300">—</span>);
                  return (
                    <tr key={i} className={`${actual ? "bg-[hsl(45_60%_40%/0.12)]" : ""} ${paso ? "opacity-45" : ""}`}>
                      <td className="px-4 py-3 align-top">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-text-900">{i < 3 ? fechasCortas[i] : t("temporada.pagina.etapas")[3].fechas}</span>
                          {actual && (
                            <span className="rounded-full bg-[hsl(45_85%_62%)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[hsl(167,60%,6%)]">{c("hoy")}</span>
                          )}
                        </div>
                        <p className={`mt-0.5 text-xs ${i < 2 ? "text-primary-300" : "text-text-300"}`}>
                          {i < 3 ? `−${ETAPAS[i].pct}% · ` : ""}
                          {i < 2 ? c("incluyePaquete") : c("incluyePagina")}
                        </p>
                      </td>
                      <td className="px-3 py-3 text-right align-top text-text-700">{celda("anticipo")}</td>
                      <td className="px-3 py-3 text-right align-top text-text-700">{celda("entrega")}</td>
                      <td className="px-3 py-3 text-right align-top text-text-700">{celda("d30")}</td>
                      <td className="px-3 py-3 text-right align-top text-text-700">{celda("d60")}</td>
                      <td className="px-4 py-3 text-right align-top">
                        {f.desde && <span className="mr-1 text-xs text-text-300">{c("desde")}</span>}
                        <strong className={`font-display text-base font-semibold ${actual ? "text-[hsl(45_90%_76%)]" : "text-text-900"}`}>{dinero(f.precio)}</strong>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-text-300">{c("montoEn")} {precios.moneda}</p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-text-500">
            <li>· {c("despuesPaqueteCorto")}</li>
            <li>· {c("despuesPaginaCorto")}</li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-text-300">{c("pagosNota")}</p>
        </div>
      </section>

      {/* Paquete y pagos en 3 meses */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x grid max-w-4xl! grid-cols-1 gap-5 md:grid-cols-2">
          <div className="card p-6">
            <Gift className="h-6 w-6 text-[hsl(45_85%_65%)]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-text-900">{c("paqueteTitulo")}</h2>
            <ul className="mt-4 space-y-2.5">
              {t("temporada.pagina.paqueteItems").map(([n, d]) => (
                <li key={n} className="flex gap-3 text-sm leading-relaxed text-text-500">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" strokeWidth={3} aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-text-900">{n}:</strong> {d}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <Wallet className="h-6 w-6 text-primary-300" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-text-900">{c("cuestaTitulo")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-500">{c("cuestaDesc")}</p>
          </div>
        </div>
      </section>

      {/* Cómo apartarlo */}
      <section className="pb-14 sm:pb-20">
        <div className="container-x max-w-4xl!">
          <Titulo>{c("pasosTitulo")}</Titulo>
          <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {t("temporada.pagina.pasos").map(([n, d], i) => (
              <li key={n} className="card p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-400 font-display text-lg font-bold text-[hsl(167,60%,6%)]">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-text-900">{n}</h3>
                <p className="mt-1 text-sm leading-relaxed text-text-500">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Preguntas */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x max-w-4xl!">
          <Titulo>{c("faqTitulo")}</Titulo>
          <dl className="card mt-6 divide-y divide-white/8 p-0!">
            {t("temporada.pagina.faq").map(([q, a]) => (
              <div key={q} className="p-5">
                <dt className="font-medium text-text-900">{q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-text-500">{a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex justify-center">
            <Button href={waLink(c("wa"))} target="_blank" rel="noopener" size="lg" arrow>
              {c("cta")}
            </Button>
          </div>
        </div>
      </section>

      {/* Condiciones de la promoción */}
      <section id="condiciones" className="scroll-mt-28 pb-16 sm:pb-24">
        <div className="container-x max-w-4xl!">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-text-900">{c("condicionesTitulo")}</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-text-500">
            {t("temporada.pagina.condiciones").map(([n, d], i) => (
              <li key={n} className="flex gap-3">
                <span className="w-5 shrink-0 text-right tabular-nums text-text-300">{i + 1}.</span>
                <span>
                  <strong className="font-semibold text-text-700">{n}.</strong> {d}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
