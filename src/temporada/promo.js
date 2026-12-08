// Especial de temporada 2026–2027 (fuente única de fechas y precios).
// Precios aprobados por Carlos el 8 dic 2026: el descuento se aplica al paquete completo.
// El paquete trae: la página del plan + blog + agenda de citas + 3 meses de mantenimiento
// + la renovación de 2028. La renovación y el mantenimiento dependen del negocio
// (p. ej. número de correos), por eso los precios del paquete se anuncian "desde".
import { F } from "./reloj.js";

export const FECHAS = {
  inicio: F(2026, 12, 10),
  navidad: F(2026, 12, 25),
  nocheVieja: F(2026, 12, 31),
  anoNuevo: F(2027, 1, 1),
  finAnoNuevo: F(2027, 1, 2),
  reyes: F(2027, 1, 6),
  finInvierno: F(2027, 1, 7), // la nieve, los duendes y la esfera se van después de Reyes
  fin: F(2027, 2, 1), // todo se apaga solo el 1 de febrero
};

// Etapas del precio que sube. `hasta` es exclusivo.
export const ETAPAS = [
  { n: 1, desde: F(2026, 12, 10), hasta: F(2026, 12, 25), pct: 30, paquete: true, cuesta: false },
  { n: 2, desde: F(2026, 12, 25), hasta: F(2027, 1, 11), pct: 20, paquete: true, cuesta: true },
  { n: 3, desde: F(2027, 1, 11), hasta: F(2027, 2, 1), pct: 10, paquete: false, cuesta: true },
];

export const PLANES_PROMO = ["starter", "business", "premium"]; // Systems / App no entra

// Por idioma: es = MXN (precios del sitio), en = USD.
// paquete[i] = precio del paquete en la etapa i (solo etapas con paquete); plan10 = etapa 3 (solo la página).
export const PRECIOS = {
  es: {
    moneda: "MXN",
    extras: { blog: 4599, agenda: 6399, mantenimiento: 2097 },
    planes: {
      starter: { pagina: 10999, renovacion: 1799, valor: 25893, paquete: [18099, 20699], plan10: 9899 },
      business: { pagina: 21999, renovacion: 2699, valor: 37793, paquete: [26499, 30199], plan10: 19799 },
      premium: { pagina: 36999, renovacion: 3699, valor: 53793, paquete: [37699, 42999], plan10: 33299 },
    },
  },
  en: {
    moneda: "USD",
    extras: { blog: 250, agenda: 350, mantenimiento: 117 },
    planes: {
      starter: { pagina: 599, renovacion: 99, valor: 1415, paquete: [989, 1129], plan10: 539 },
      business: { pagina: 1199, renovacion: 149, valor: 2065, paquete: [1449, 1649], plan10: 1079 },
      premium: { pagina: 1999, renovacion: 199, valor: 2915, paquete: [2039, 2329], plan10: 1799 },
    },
  },
};

export const dinero = (n) => "$" + n.toLocaleString("en-US");

export function etapaDe(t) {
  return ETAPAS.find((e) => t >= e.desde && t < e.hasta) || null;
}

/** Lo que muestra la tarjeta de un plan en la etapa actual (null si no aplica). */
export function ofertaPlan(etapa, plan, lang) {
  if (!etapa || !PLANES_PROMO.includes(plan)) return null;
  const p = PRECIOS[lang === "en" ? "en" : "es"].planes[plan];
  if (etapa.paquete) {
    return { tipo: "paquete", precio: p.paquete[etapa.n - 1], antes: p.valor, pct: etapa.pct };
  }
  return { tipo: "plan", precio: p.plan10, antes: p.pagina, pct: etapa.pct };
}

/**
 * Estado de la temporada en un instante (hora de Tijuana).
 * clave: cambia solo cuando cambia algo visible (para no re-renderizar de más).
 */
export function estadoDe(t) {
  if (t < FECHAS.inicio || t >= FECHAS.fin) return { activa: false, clave: "fuera" };
  const etapa = etapaDe(t);
  const invierno = t < FECHAS.finInvierno;
  const nocheVieja = t >= FECHAS.nocheVieja && t < FECHAS.anoNuevo;
  const anoNuevo = t >= FECHAS.anoNuevo && t < FECHAS.finAnoNuevo;
  const reyes = t >= FECHAS.reyes && t < FECHAS.finInvierno;
  const propositos = t >= FECHAS.finInvierno;
  const clave = [etapa?.n, invierno, nocheVieja, anoNuevo, reyes, propositos].join("|");
  return { activa: true, clave, etapa, invierno, nocheVieja, anoNuevo, reyes, propositos };
}
