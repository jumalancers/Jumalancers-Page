// Del 7 al 31 de enero: tarjetita flotante de «Propósitos 2027» (abajo a la derecha),
// una vez por visita. Los primeros tres se quedan sin palomita (como siempre) y el último
// se palomea solo. Se va sola a los 14 s o con la ✕.
import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { useLang } from "../i18n.jsx";

const CLAVE = "temporada-propositos";

export default function Propositos() {
  const { t, homeHref } = useLang();
  const items = t("temporada.propositos.items");
  const [paso, setPaso] = useState(0);
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(CLAVE);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(CLAVE, "1");
    } catch {
      /* nada */
    }
    const id = setTimeout(() => setVisible(false), 16000);
    return () => clearTimeout(id);
  }, [visible]);

  useEffect(() => {
    if (!visible || paso >= items.length + 1) return;
    const id = setTimeout(() => setPaso((p) => p + 1), paso === 0 ? 2500 : 700);
    return () => clearTimeout(id);
  }, [paso, items.length, visible]);

  if (!visible || paso === 0) return null;

  return (
    <div className="temporada-entrar fixed bottom-4 right-4 z-[60] w-64 max-lg:bottom-24">
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label={t("temporada.barra.cerrar")}
        className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full text-text-300 hover:bg-white/10 hover:text-text-900"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
      <a
        href={homeHref("#plans")}
        onClick={() => setVisible(false)}
        className="block rotate-[-1.5deg] rounded-2xl border border-white/10 bg-[hsl(167_35%_9%)]/95 p-4 text-left shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur transition hover:rotate-0 hover:border-primary-400/40"
      >
        <p className="font-serif text-xl italic text-[hsl(45_85%_72%)]">{t("temporada.propositos.titulo")}</p>
        <ul className="mt-2 space-y-1.5 text-sm">
          {items.map((it, i) => {
            const ultimo = i === items.length - 1;
            const hecho = ultimo && paso > items.length;
            return (
              <li key={it} className={`flex items-center gap-2 transition-opacity duration-500 ${paso > i ? "opacity-100" : "opacity-0"}`}>
                <span
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition ${
                    hecho ? "border-primary-400 bg-primary-400 text-[hsl(167,60%,6%)]" : "border-white/25"
                  }`}
                >
                  {hecho && <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden="true" />}
                </span>
                <span className={ultimo ? "font-medium text-text-900" : "text-text-300"}>{it}</span>
              </li>
            );
          })}
        </ul>
        <p className={`mt-2 text-xs font-medium text-primary-300 transition-opacity duration-500 ${paso > items.length ? "opacity-100" : "opacity-0"}`}>
          ✓ {t("temporada.propositos.cumplido")}
        </p>
      </a>
    </div>
  );
}
