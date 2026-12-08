// Reloj de temporada: todo se decide con la hora de Tijuana (America/Tijuana),
// sin importar la zona del visitante.
//
// Las fechas se manejan como "hora de pared" de Tijuana codificada en milisegundos UTC:
// F(2026, 12, 25) = 25 dic 2026 00:00 en Tijuana. Así las comparaciones y las cuentas
// regresivas son restas simples (en dic/ene no hay cambio de horario).
//
// Para probar: en local (dev, localhost o 127.0.0.1) se puede simular la fecha con
//   ?fecha=2026-12-24T23:59:50   (o solo ?fecha=2026-12-24)
// y el reloj sigue corriendo desde ahí. ?fecha=real vuelve a la fecha real.
// En el sitio publicado ?fecha se ignora.

const TZ = "America/Tijuana";
const CLAVE = "temporada-desfase";

/** Fecha de pared de Tijuana (mes 1–12). */
export const F = (y, m, d, h = 0, mi = 0, s = 0) => Date.UTC(y, m - 1, d, h, mi, s);

let fmt = null;
function muroDe(ms) {
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
  }
  const p = {};
  for (const x of fmt.formatToParts(new Date(ms))) p[x.type] = x.value;
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) + (ms % 1000);
}

let desfase = 0;
let listo = false;

export function pruebasPermitidas() {
  if (typeof window === "undefined") return false;
  if (import.meta.env.DEV) return true;
  return ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
}

function leerFecha(txt) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(txt || "");
  if (!m) return null;
  return F(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
}

/** Solo en el cliente. Lee ?fecha (si se permite) y fija el desfase. */
export function iniciarReloj() {
  if (listo || typeof window === "undefined") return;
  listo = true;
  if (!pruebasPermitidas()) return;
  try {
    const q = new URLSearchParams(window.location.search).get("fecha");
    if (q === "real" || q === "off") {
      localStorage.removeItem(CLAVE);
    } else if (q) {
      const meta = leerFecha(q);
      if (meta != null) localStorage.setItem(CLAVE, String(meta - muroDe(Date.now())));
    }
    desfase = Number(localStorage.getItem(CLAVE)) || 0;
  } catch {
    desfase = 0;
  }
}

/** Cambia la fecha simulada y recarga (panel de pruebas). null = fecha real. */
export function simularFecha(meta) {
  try {
    localStorage.removeItem("temporada-2027"); // para volver a ver los fuegos del 1 de enero
    if (meta == null) localStorage.removeItem(CLAVE);
    else localStorage.setItem(CLAVE, String(meta - muroDe(Date.now())));
  } catch {
    /* sin almacenamiento */
  }
  const url = new URL(window.location.href);
  url.searchParams.delete("fecha");
  window.location.replace(url.toString());
}

/** Hora actual de Tijuana (pared, en ms). */
export const ahora = () => muroDe(Date.now()) + desfase;
export const simulando = () => desfase !== 0;

/** "3d 04:12:09" / "04:12:09" */
export function cuenta(ms, { dias = "d" } = {}) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const hh = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return d > 0 ? `${d}${dias} ${hh}:${mm}:${ss}` : `${hh}:${mm}:${ss}`;
}

/** "20 dic 2026, 10:00" para el panel de pruebas. */
export function fechaLegible(t, lang = "es") {
  return new Intl.DateTimeFormat(lang === "es" ? "es-MX" : "en-US", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(t));
}
