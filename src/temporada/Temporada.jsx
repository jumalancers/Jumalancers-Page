// Orquestador del especial de temporada. Se carga aparte (lazy) después de hidratar,
// así no pesa en la primera carga. Monta cada cosa según la fecha de Tijuana:
//   10 dic – 6 ene: nieve y terminal (la sección con esfera, horario y duendes va en App.jsx)
//   31 dic: cuenta regresiva y fuegos a las 12 · 1 ene: fuegos al entrar · 6 ene: muñequito
//   7 – 31 ene: tarjetita de propósitos 2027 (una vez por visita) · la promo corre del 10 dic al 31 ene · 1 feb: todo se apaga
import { useEffect, useState } from "react";
import { useLang } from "../i18n.jsx";
import { useMenosMovimiento, useNieve } from "./contexto.jsx";
import Barra from "./Barra.jsx";
import Nieve from "./Nieve.jsx";
import Terminal from "./Terminal.jsx";
import AnoNuevo from "./AnoNuevo.jsx";
import Rosca from "./Rosca.jsx";
import Propositos from "./Propositos.jsx";
import { saludoConsola } from "./consola.js";

const PALABRAS = ["navidad", "christmas", "xmas"];

function useTerminal() {
  const [abierta, setAbierta] = useState(false);
  useEffect(() => {
    let buf = "";
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      const el = e.target;
      if (el?.closest?.("input, textarea, select, [contenteditable='true']")) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      if (PALABRAS.some((p) => buf.endsWith(p))) {
        buf = "";
        setAbierta(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return [abierta, setAbierta];
}

export default function Temporada({ estado }) {
  const { t } = useLang();
  const [terminal, setTerminal] = useTerminal();
  const [nieve] = useNieve();
  const menos = useMenosMovimiento();

  useEffect(() => {
    saludoConsola(t, () => setTerminal(true));
  }, [t, setTerminal]);

  const { invierno, reyes, propositos } = estado;

  return (
    <>
      <Barra estado={estado} onTerminal={() => setTerminal(true)} />
      {/* con la terminal abierta la nieve se pausa (queda tapada y así todo va más fluido) */}
      {invierno && nieve && !menos && !terminal && <Nieve />}
      {propositos && <Propositos />}
      {!menos && <AnoNuevo />}
      {reyes && <Rosca />}
      {terminal && <Terminal onCerrar={() => setTerminal(false)} />}
    </>
  );
}
