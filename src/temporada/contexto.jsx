/* eslint-disable react-refresh/only-export-components */
// Estado de la temporada para toda la app.
// En el servidor (prerender) y en el primer render del cliente vale null: así el HTML
// prerenderizado y la hidratación coinciden, y lo de temporada aparece justo después.
import { createContext, useContext, useEffect, useState } from "react";
import { ahora, iniciarReloj } from "./reloj.js";
import { estadoDe } from "./promo.js";

const Ctx = createContext(null);

export function TemporadaProvider({ children }) {
  const [estado, setEstado] = useState(null);

  useEffect(() => {
    iniciarReloj();
    let clave = "";
    const revisar = () => {
      const e = estadoDe(ahora());
      if (e.clave !== clave) {
        clave = e.clave;
        setEstado(e);
      }
    };
    revisar();
    const id = setInterval(revisar, 1000);
    return () => clearInterval(id);
  }, []);

  return <Ctx.Provider value={estado}>{children}</Ctx.Provider>;
}

/** null mientras no se conoce la fecha; si no, { activa, etapa, invierno, ... }. */
export const useTemporada = () => useContext(Ctx);

/** Hora de Tijuana que se actualiza cada `cada` ms (para cuentas regresivas). */
export function useAhora(cada = 1000) {
  const [t, setT] = useState(ahora);
  useEffect(() => {
    const id = setInterval(() => setT(ahora()), cada);
    return () => clearInterval(id);
  }, [cada]);
  return t;
}

/** El usuario apagó la nieve y las animaciones de temporada (se recuerda en el navegador). */
const CLAVE_NIEVE = "temporada-nieve";
const oyentes = new Set();
export function leerNieve() {
  try {
    return localStorage.getItem(CLAVE_NIEVE) !== "off";
  } catch {
    return true;
  }
}
export function guardarNieve(v) {
  try {
    localStorage.setItem(CLAVE_NIEVE, v ? "on" : "off");
  } catch {
    /* nada */
  }
  oyentes.forEach((f) => f(v));
}
export function useNieve() {
  const [v, setV] = useState(leerNieve);
  useEffect(() => {
    oyentes.add(setV);
    return () => oyentes.delete(setV);
  }, []);
  return [v, guardarNieve];
}

/** prefers-reduced-motion */
export function useMenosMovimiento() {
  const [v, setV] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setV(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return v;
}
