// Puntos de entrada del especial de temporada para App.jsx. Lo pesado se carga con lazy()
// solo cuando la fecha lo pide; en el prerender todo esto rinde null.
import { lazy, Suspense } from "react";
import { useTemporada } from "./contexto.jsx";
import { pruebasPermitidas } from "./reloj.js";

export { TemporadaProvider } from "./contexto.jsx";

const Temporada = lazy(() => import("./Temporada.jsx"));
const Seccion = lazy(() => import("./Seccion.jsx"));
const PanelPruebas = lazy(() => import("./PanelPruebas.jsx"));

/** Capa global: franja, nieve, terminal, fuegos, muñequito… (y el panel de pruebas en local). */
export function CapaTemporada() {
  const estado = useTemporada();
  if (!estado) return null;
  return (
    <Suspense fallback={null}>
      {estado.activa && <Temporada estado={estado} />}
      {pruebasPermitidas() && <PanelPruebas estado={estado} />}
    </Suspense>
  );
}

/** Sección «Tu negocio, en navidad» del inicio (10 dic – 6 ene). */
export function SeccionTemporada() {
  const estado = useTemporada();
  if (!estado?.invierno) return null;
  return (
    <Suspense fallback={null}>
      <Seccion />
    </Suspense>
  );
}
