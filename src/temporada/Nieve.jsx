// Nieve que cae y se ACUMULA encima de los elementos marcados con data-nieve
// (la navegación y las tarjetas de planes). data-nieve="24" = radio de las esquinas en px,
// data-nieve="full" = píldora (radio = mitad del alto).
//  · El cursor derrite la nieve que tiene cerca.
//  · Un clic en la orilla de arriba de un elemento la tira (cae en pedacitos).
// Un solo <canvas> fijo con pointer-events: none; no se monta con prefers-reduced-motion.
import { useEffect, useRef } from "react";

const COL = 3; // ancho de cada columna de la pila (px)
const MAXH = 10; // alto máximo de la pila (px)

export default function Nieve() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0;
    let H = 0;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = Math.floor(W * dpr);
      cv.height = Math.floor(H * dpr);
      cv.style.width = `${W}px`;
      cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const nuevo = (inicial) => {
      const r = 0.8 + Math.random() * 2.2;
      return {
        x: Math.random() * W,
        y: inicial ? Math.random() * H : -6 - Math.random() * 40,
        py: 0,
        r,
        vy: 16 + r * 12 + Math.random() * 10,
        fase: Math.random() * 6.28,
        amp: 6 + Math.random() * 16,
        a: 0.35 + Math.random() * 0.5,
        pega: Math.random() < 0.55,
      };
    };
    const N = fino ? 120 : 50;
    const copos = Array.from({ length: N }, () => nuevo(true));

    // ---- superficies ----
    const pilas = new WeakMap();
    let elems = [];
    const buscar = () => {
      elems = Array.from(document.querySelectorAll("[data-nieve]"));
    };
    buscar();
    const idBuscar = setInterval(buscar, 1500);

    // Las esquinas redondeadas: la orilla baja y cabe menos nieve.
    const forma = (x, ancho, rad) => {
      const d = Math.min(x, ancho - x);
      if (rad <= 0 || d >= rad) return [0, 1];
      const k = rad - d;
      return [rad - Math.sqrt(Math.max(0, rad * rad - k * k)), Math.max(0, d / rad) ** 1.5];
    };

    const pilaDe = (el, ancho) => {
      const n = Math.ceil(ancho / COL) + 1;
      let p = pilas.get(el);
      if (!p || p.h.length !== n) {
        const h = new Float32Array(n);
        // Ya nevó un poco: arranca con una capa irregular.
        let ruido = Math.random();
        for (let i = 0; i < n; i++) {
          ruido += (Math.random() - 0.5) * 0.25;
          ruido = Math.min(1, Math.max(0, ruido));
          h[i] = MAXH * (0.28 + 0.3 * ruido);
        }
        p = { h, n };
        pilas.set(el, p);
      }
      return p;
    };

    const depositar = (p, i, cant, maxDe) => {
      for (let k = -5; k <= 5; k++) {
        const j = i + k;
        if (j < 0 || j >= p.n) continue;
        const w = 1 - Math.abs(k) / 6;
        p.h[j] = Math.min(maxDe(j), p.h[j] + cant * w * 0.5);
      }
      // derrumbe: suaviza escalones grandes
      for (let j = Math.max(1, i - 7); j < Math.min(p.n - 1, i + 7); j++) {
        const dif = p.h[j] - p.h[j + 1];
        if (Math.abs(dif) > 1.6) {
          p.h[j] -= dif * 0.25;
          p.h[j + 1] += dif * 0.25;
        }
      }
    };

    const trozos = [];
    const mouse = { x: -1e4, y: -1e4 };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -1e4;
    };
    let sup = [];
    const onDown = (e) => {
      for (const s of sup) {
        const { r, p } = s;
        if (e.clientX < r.left || e.clientX > r.right) continue;
        if (e.clientY < r.top - MAXH - 8 || e.clientY > r.top + 16) continue;
        for (let i = 0; i < p.n; i += 2) {
          const h = p.h[i];
          if (h < 0.6) continue;
          const [caida] = forma(i * COL, r.width, s.rad);
          trozos.push({
            x: r.left + i * COL,
            y: r.top + caida - h / 2,
            vx: (Math.random() - 0.5) * 90 + (r.left + i * COL - e.clientX) * 0.4,
            vy: -40 - Math.random() * 120,
            r: 0.8 + h * 0.22,
            vida: 1.6 + Math.random(),
          });
          p.h[i] = 0;
          if (i + 1 < p.n) p.h[i + 1] = 0;
        }
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });

    let raf = 0;
    let ultimo = performance.now();
    const cuadro = (ahora) => {
      raf = requestAnimationFrame(cuadro);
      const dt = Math.min(0.05, (ahora - ultimo) / 1000);
      ultimo = ahora;
      const viento = Math.sin(ahora / 6000) * 12;
      ctx.clearRect(0, 0, W, H);

      // superficies visibles en este cuadro
      sup = [];
      for (const el of elems) {
        if (!el.isConnected) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 40 || r.bottom < 0 || r.top > H || r.right < 0 || r.left > W) continue;
        const v = el.dataset.nieve;
        const rad = v === "full" ? r.height / 2 : Number(v) || 0;
        sup.push({ r, rad, p: pilaDe(el, r.width) });
      }

      // copos
      ctx.fillStyle = "#f4fbf8";
      for (let c = 0; c < copos.length; c++) {
        const f = copos[c];
        f.py = f.y;
        f.fase += dt * 1.3;
        f.y += f.vy * dt;
        f.x += (Math.sin(f.fase) * f.amp + viento) * dt;
        if (f.pega) {
          for (const s of sup) {
            const { r, p, rad } = s;
            if (f.x <= r.left || f.x >= r.right) continue;
            const i = Math.floor((f.x - r.left) / COL);
            const [caida, cap] = forma(i * COL, r.width, rad);
            const tope = r.top + caida - p.h[i];
            if (f.py < tope && f.y >= tope) {
              depositar(p, i, f.r * 1.4, (j) => MAXH * forma(j * COL, r.width, rad)[1]);
              if (cap > 0) {
                copos[c] = nuevo(false);
              }
              break;
            }
          }
        }
        if (f.y > H + 8) copos[c] = nuevo(false);
        if (f.x < -10) f.x = W + 8;
        else if (f.x > W + 10) f.x = -8;
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // pilas (y el cursor las derrite)
      for (const s of sup) {
        const { r, p, rad } = s;
        const cerca = fino && mouse.y > r.top - 50 && mouse.y < r.top + 40 && mouse.x > r.left - 40 && mouse.x < r.right + 40;
        if (cerca) {
          for (let i = 0; i < p.n; i++) {
            const dx = Math.abs(r.left + i * COL - mouse.x);
            if (dx < 46) p.h[i] = Math.max(0, p.h[i] - dt * 14 * (1 - dx / 46));
          }
        }
        const grad = ctx.createLinearGradient(0, r.top - MAXH, 0, r.top + 2);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(1, "#cfe3e8");
        ctx.fillStyle = grad;
        ctx.beginPath();
        let x0 = r.left;
        let [c0] = forma(0, r.width, rad);
        ctx.moveTo(x0, r.top + c0);
        for (let i = 0; i < p.n; i++) {
          const x = Math.min(r.right, r.left + i * COL);
          const [caida, cap] = forma(i * COL, r.width, rad);
          const h = Math.min(p.h[i], MAXH * cap);
          ctx.lineTo(x, r.top + caida - h);
        }
        for (let i = p.n - 1; i >= 0; i--) {
          const x = Math.min(r.right, r.left + i * COL);
          const [caida] = forma(i * COL, r.width, rad);
          ctx.lineTo(x, r.top + caida + 1.2);
        }
        ctx.closePath();
        ctx.shadowColor = "rgba(0,0,0,0.25)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 1;
        ctx.fill();
        ctx.shadowColor = "transparent";
      }

      // pedacitos que caen al sacudir
      if (trozos.length) {
        ctx.fillStyle = "#f4fbf8";
        for (let k = trozos.length - 1; k >= 0; k--) {
          const t = trozos[k];
          t.vy += 700 * dt;
          t.x += t.vx * dt;
          t.y += t.vy * dt;
          t.vida -= dt;
          if (t.vida <= 0 || t.y > H + 10) {
            trozos.splice(k, 1);
            continue;
          }
          ctx.globalAlpha = Math.min(1, t.vida);
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r, 0, 6.2832);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    };
    raf = requestAnimationFrame(cuadro);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(idBuscar);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="temporada-nieve pointer-events-none fixed inset-0 z-[56]" />;
}
