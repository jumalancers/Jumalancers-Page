// Pino ASCII para quien abra la consola del navegador (DevTools), una vez por carga.
// También deja navidad() en window para abrir la terminal escondida.
let mostrado = false;

export function saludoConsola(t, abrirTerminal) {
  if (mostrado || typeof console === "undefined") return;
  mostrado = true;
  const pino = [
    "        ★",
    "       /*\\",
    "      /*o*\\",
    "     /o*~*o\\",
    "    /*~o*o~*\\",
    "   /o*~*o*~*o\\",
    "  /*~o*~*o*~o*\\",
    "        ||",
  ].join("\n");
  const verde = "color:#2fc39d;font:bold 13px/1.25 ui-monospace,monospace";
  console.log(`%c${pino}`, verde);
  console.log("%cJumalancers", "color:#fbf2e5;font:600 18px Geist Variable,system-ui,sans-serif");
  console.log(`%c${t("temporada.consola.dev")}`, "color:#c5cbd5;font:13px system-ui,sans-serif");
  console.log(`%c${t("temporada.consola.psst")}  →  navidad()`, "color:#f5c542;font:13px ui-monospace,monospace");
  window.navidad = window.christmas = () => {
    abrirTerminal();
    return "🎄";
  };
}
