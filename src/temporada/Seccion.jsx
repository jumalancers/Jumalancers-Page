// Sección «Tu negocio, en navidad» (inicio, antes de Planes): esfera de nieve y horario de fin de año.
import { useState } from "react";
import { CalendarDays, Snowflake } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { Section, SectionHeader } from "../components/ui/index.jsx";
import Esfera from "./Esfera.jsx";
import Horario from "./Horario.jsx";
import Duendes from "./Duendes.jsx";
import { useMenosMovimiento } from "./contexto.jsx";

export default function Seccion() {
  const { t } = useLang();
  const [tab, setTab] = useState("esfera");
  const menos = useMenosMovimiento();
  const tabs = [
    { k: "esfera", icono: Snowflake, label: t("temporada.seccion.tabEsfera") },
    { k: "horario", icono: CalendarDays, label: t("temporada.seccion.tabHorario") },
  ];
  return (
    <Section id="temporada" className="isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-10 h-[460px] w-[760px] max-w-full -translate-x-1/2 rounded-full glow-orb text-[hsl(350_60%_40%/0.12)]" />
      </div>
      <SectionHeader eyebrow={t("temporada.seccion.eyebrow")} title={t("temporada.seccion.title")} accent={t("temporada.seccion.accent")} desc={t("temporada.seccion.desc")} />

      {!menos && (
        <div className="mx-auto mt-8 max-w-[408px]">
          <Duendes />
        </div>
      )}

      <div role="tablist" aria-label={t("temporada.seccion.eyebrow")} className="mx-auto mt-6 flex w-fit rounded-full border border-white/10 bg-white/[0.03] p-1">
        {tabs.map(({ k, icono, label }) => {
          const Icono = icono;
          return (
          <button
            key={k}
            type="button"
            role="tab"
            id={`tab-${k}`}
            aria-selected={tab === k}
            aria-controls={`panel-${k}`}
            onClick={() => setTab(k)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
              tab === k ? "bg-primary-400 text-[hsl(167,60%,6%)]" : "text-text-500 hover:text-text-900"
            }`}
          >
            <Icono className="h-4 w-4" aria-hidden="true" />
            {label}
          </button>
          );
        })}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="card mt-8 p-5 sm:p-8">
        {tab === "esfera" ? <Esfera /> : <Horario />}
      </div>
    </Section>
  );
}
