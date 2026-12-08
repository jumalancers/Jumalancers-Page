// Terminal escondida: se abre al escribir «navidad» (o «christmas» / «xmas») en cualquier
// parte de la página, o con navidad() en la consola. Escribe un comando, arma el logo en
// ASCII 3D girando y deja una línea de comandos con algunos comandos.
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { waLink } from "../data/site.js";
import { cargarLogo, dibujarLogo } from "./logoAscii.js";
import { ahora, cuenta } from "./reloj.js";
import { etapaDe } from "./promo.js";
import { guardarNieve, leerNieve } from "./contexto.jsx";

const COLS = 64;
const ROWS = 28;

function Logo() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    let raf = 0;
    let vivo = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const medir = () => {
      const W = cv.clientWidth;
      const fuente = Math.max(7, Math.floor(W / COLS / 0.62));
      const H = Math.round(ROWS * fuente * 1.02);
      cv.style.height = `${H}px`;
      cv.width = Math.floor(W * dpr);
      cv.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { W, H, cols: COLS, rows: ROWS, fuente, dpr };
    };
    let dims = medir();
    const onResize = () => (dims = medir());
    window.addEventListener("resize", onResize);
    cargarLogo().then((logo) => {
      if (!vivo) return;
      const t0 = performance.now();
      let ultimo = 0;
      const cuadro = (now) => {
        raf = requestAnimationFrame(cuadro);
        if (now - ultimo < 32) return; // ~30 cuadros por segundo es suficiente para el ASCII
        ultimo = now;
        dibujarLogo(ctx, logo, (now - t0) / 1000, dims);
      };
      raf = requestAnimationFrame(cuadro);
    });
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="block w-full" />;
}

function Escribe({ texto, alTerminar, vel = 28 }) {
  const [n, setN] = useState(0);
  const fin = useRef(alTerminar);
  useEffect(() => {
    fin.current = alTerminar;
  });
  useEffect(() => {
    if (n >= texto.length) {
      const id = setTimeout(() => fin.current?.(), 250);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setN((x) => x + 1), vel);
    return () => clearTimeout(id);
  }, [n, texto, vel]);
  return (
    <>
      {texto.slice(0, n)}
      {n < texto.length && <span className="animate-pulse">▌</span>}
    </>
  );
}

export default function Terminal({ onCerrar }) {
  const { t, lang } = useLang();
  const [paso, setPaso] = useState(0); // 0 comando · 1 cargando · 2 logo + saludo · 3 línea de comandos
  const [historial, setHistorial] = useState([]);
  const [entrada, setEntrada] = useState("");
  const inputRef = useRef(null);
  const cuerpoRef = useRef(null);
  const ventanaRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onCerrar();
    };
    window.addEventListener("keydown", onKey);
    const antes = document.activeElement;
    ventanaRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      antes?.focus?.();
    };
  }, [onCerrar]);

  useEffect(() => {
    if (paso === 1) {
      const id = setTimeout(() => setPaso(2), 900);
      return () => clearTimeout(id);
    }
    if (paso === 3) inputRef.current?.focus();
  }, [paso]);

  useEffect(() => {
    const el = cuerpoRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [historial, paso]);

  const ejecutar = (cmd) => {
    const c = cmd.trim().toLowerCase();
    const salida = [];
    if (!c) return;
    if (["salir", "exit", "q"].includes(c)) return onCerrar();
    if (["limpiar", "clear", "cls"].includes(c)) return setHistorial([]);
    if (["ayuda", "help", "?"].includes(c)) salida.push(t("temporada.terminal.ayuda"));
    else if (c === "promo") {
      const e = etapaDe(ahora());
      salida.push(
        e
          ? t(e.n === 3 ? "temporada.terminal.promoUltima" : "temporada.terminal.promo")
              .replace("{n}", e.n)
              .replace("{pct}", e.pct)
              .replace("{cuenta}", cuenta(e.hasta - ahora()))
          : t("temporada.terminal.sinPromo"),
      );
    } else if (["nieve", "snow"].includes(c)) {
      const v = !leerNieve();
      guardarNieve(v);
      salida.push(t(v ? "temporada.terminal.nieveOn" : "temporada.terminal.nieveOff"));
    } else if (c === "whatsapp" || c === "wa") {
      salida.push(t("temporada.terminal.abriendo"));
      window.open(waLink(lang === "es" ? "Hola Jumalancers, vengo de la terminal navideña 🎄" : "Hi Jumalancers, I found the holiday terminal 🎄"), "_blank", "noopener");
    } else if (c === "2027") {
      window.dispatchEvent(new CustomEvent("temporada:fuegos", { detail: { segundos: 7 } }));
      salida.push("🎆");
    } else if (c.startsWith("sudo")) {
      salida.push(lang === "es" ? "buen intento 😄" : "nice try 😄");
    } else if (c === "ls") {
      salida.push("regalos/  esfera-de-nieve.html  horario-fin-de-ano.png  carta-a-santa.txt");
    } else if (c.startsWith("cat")) {
      salida.push(lang === "es" ? "Querido Santa: este año quiero más clientes. Atte., todos los negocios." : "Dear Santa: this year I want more customers. Love, every small business.");
    } else salida.push(`${t("temporada.terminal.noExiste")} ${c}`);
    setHistorial((h) => [...h, { cmd, salida }]);
  };

  const prompt = (
    <span className="text-primary-300">
      jumalancers<span className="text-text-300">@</span>
      <span className="text-[hsl(350_75%_65%)]">{lang === "es" ? "navidad" : "xmas"}</span>
      <span className="text-text-300">:~$</span>
    </span>
  );

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={t("temporada.terminal.titulo")}>
      <button type="button" aria-label={t("temporada.terminal.cerrar")} onClick={onCerrar} className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm" />
      <div
        ref={ventanaRef}
        tabIndex={-1}
        className="temporada-entrar relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[hsl(167_40%_5%)] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] outline-none"
      >
        <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </span>
          <p className="mx-auto font-mono text-xs text-text-300">{t("temporada.terminal.titulo")}</p>
          <button type="button" onClick={onCerrar} aria-label={t("temporada.terminal.cerrar")} className="grid h-7 w-7 place-items-center rounded-md text-text-300 hover:bg-white/10 hover:text-text-900">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={cuerpoRef} className="overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed text-text-700 sm:px-5" onClick={() => paso === 3 && inputRef.current?.focus()}>
          <p>
            {prompt}{" "}
            {paso === 0 ? <Escribe texto={t("temporada.terminal.comando")} alTerminar={() => setPaso(1)} /> : t("temporada.terminal.comando")}
          </p>
          {paso >= 1 && (
            <p className="text-text-300">
              {t("temporada.terminal.cargando")}
              {paso === 1 ? <span className="animate-pulse">…</span> : " ✓"}
            </p>
          )}
          {paso >= 2 && (
            <>
              <div className="mx-auto my-2 w-full max-w-[560px]">
                <Logo />
              </div>
              <p className="text-center text-[hsl(45_85%_72%)]">
                {paso === 2 ? <Escribe texto={`🎄 ${t("temporada.terminal.saludo")}`} alTerminar={() => setPaso(3)} vel={35} /> : `🎄 ${t("temporada.terminal.saludo")}`}
              </p>
            </>
          )}
          {paso >= 3 && (
            <>
              <p className="mt-3 text-text-300">{t("temporada.terminal.ayuda")}</p>
              {historial.map((h, i) => (
                <div key={i} className="mt-1">
                  <p>
                    {prompt} {h.cmd}
                  </p>
                  {h.salida.map((s, k) => (
                    <p key={k} className="text-text-500">
                      {s}
                    </p>
                  ))}
                </div>
              ))}
              <form
                className="mt-1 flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  ejecutar(entrada);
                  setEntrada("");
                }}
              >
                <label htmlFor="temporada-cmd" className="shrink-0">
                  {prompt}
                </label>
                <input
                  id="temporada-cmd"
                  ref={inputRef}
                  value={entrada}
                  onChange={(e) => setEntrada(e.target.value)}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck="false"
                  className="min-w-0 flex-1 bg-transparent text-text-900 caret-primary-300 outline-none"
                />
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
