// Panel para probar la temporada en local (nunca sale en el sitio publicado).
// Brinca a cualquier fecha clave; la página se recarga con esa hora de Tijuana.
import { useState } from "react";
import { useAhora } from "./contexto.jsx";
import { F, fechaLegible, simularFecha, simulando } from "./reloj.js";

const SALTOS = [
  ["Antes (9 dic)", F(2026, 12, 9, 12)],
  ["Etapa 1 (12 dic)", F(2026, 12, 12, 12)],
  ["24 dic 23:59:50", F(2026, 12, 24, 23, 59, 50)],
  ["Etapa 2 (26 dic)", F(2026, 12, 26, 12)],
  ["31 dic 23:59:45", F(2026, 12, 31, 23, 59, 45)],
  ["1 ene", F(2027, 1, 1, 10)],
  ["Reyes (6 ene)", F(2027, 1, 6, 12)],
  ["Etapa 3 (15 ene)", F(2027, 1, 15, 12)],
  ["31 ene 23:59:50", F(2027, 1, 31, 23, 59, 50)],
  ["Febrero", F(2027, 2, 2, 12)],
];

export default function PanelPruebas({ estado }) {
  const t = useAhora(1000);
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="fixed bottom-3 left-3 z-[95] font-mono text-[11px] text-text-700">
      {abierto ? (
        <div className="w-60 rounded-xl border border-white/15 bg-bg-50/95 p-3 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between">
            <strong className="text-text-900">Temporada · pruebas</strong>
            <button type="button" onClick={() => setAbierto(false)} className="px-1 text-text-300 hover:text-text-900">
              ✕
            </button>
          </div>
          <p className="mt-1 text-text-300">
            {simulando() ? "Simulando" : "Fecha real"}: {fechaLegible(t)}
          </p>
          <p className="text-text-300">Etapa: {estado.etapa ? `${estado.etapa.n} (${estado.etapa.pct}%)` : "—"}</p>
          <div className="mt-2 grid grid-cols-2 gap-1">
            {SALTOS.map(([n, f]) => (
              <button key={n} type="button" onClick={() => simularFecha(f)} className="rounded-md border border-white/10 px-1.5 py-1 text-left hover:border-primary-400/50 hover:text-text-900">
                {n}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => simularFecha(null)} className="mt-1 w-full rounded-md border border-white/10 px-1.5 py-1 hover:border-primary-400/50">
            Fecha real
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setAbierto(true)} className="rounded-full border border-white/15 bg-bg-50/90 px-3 py-1.5 shadow-lg backdrop-blur hover:text-text-900">
          🧪 {fechaLegible(t).replace(/,? \d{1,2}:\d{2}:\d{2}.*$/, "")}
        </button>
      )}
    </div>
  );
}
