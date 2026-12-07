// Bot de Instagram y Facebook (Messenger) de Jumalancers: Worker de Cloudflare que recibe los webhooks de Meta
// y contesta con textos fijos (src/respuestas.js); Jev (Workers AI) solo elige el tema.
import * as R from "./respuestas.js";
import * as IG from "./instagram.js";
import * as PUB from "./publicar.js";
import { PANEL_HTML } from "./panel.js";

const DIA = 86400;
const enc = new TextEncoder();

/** minúsculas y sin acentos, para comparar palabras. */
export const normalizar = (t = "") => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const palabras = (t) => normalizar(t).split(/[^a-z0-9ñ]+/).filter(Boolean);

/** Qué opción pide un texto de DM, o null. Las claves pueden ser frases ("como funciona"). */
export function opcionPorTexto(texto) {
  const frase = ` ${palabras(texto).join(" ")} `;
  for (const { opcion, palabras: lista } of R.PALABRAS_DM) if (lista.some((p) => frase.includes(` ${p} `))) return opcion;
  return null;
}

/** ¿El comentario trae una palabra clave? */
export const comentarioActiva = (texto) => palabras(texto).some((w) => R.PALABRAS_COMENTARIO.includes(w));

/** Verifica la firma X-Hub-Signature-256 (HMAC-SHA256 del cuerpo con el App Secret). */
export async function firmaValida(cuerpo, cabecera, secreto) {
  if (!cabecera?.startsWith("sha256=") || !secreto) return false;
  const key = await crypto.subtle.importKey("raw", enc.encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(cuerpo)));
  const hex = [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
  const recibido = cabecera.slice(7);
  if (recibido.length !== hex.length) return false;
  let dif = 0;
  for (let i = 0; i < hex.length; i++) dif |= hex.charCodeAt(i) ^ recibido.charCodeAt(i);
  return dif === 0;
}

/** Jev (Workers AI) elige el tema del mensaje. Devuelve la opción, o null si duda, falla o no hay IA. */
export async function opcionPorIA(env, texto) {
  if (!env.AI || !texto?.trim()) return null;
  try {
    const consulta = env.AI.run("typesafe/jev", {
      state: { mensaje: texto.slice(0, 1000) },
      questions: { tema: { type: "choice", instructions: R.IA_INSTRUCCIONES, criteria: R.TEMAS_IA } },
    });
    const limite = new Promise((_, no) => setTimeout(() => no(new Error("tiempo agotado")), 3500));
    const crudo = await Promise.race([consulta, limite]);
    const r = (crudo?.result ?? crudo)?.answers?.tema; // Workers AI la envuelve en { state, result }
    const tema = r?.choice;
    console.log("IA", JSON.stringify({ texto: texto.slice(0, 80), tema, confianza: r?.confidence }));
    if (!tema || tema === "NINGUNO" || !R.OPCIONES[tema]) return null;
    if ((r.confidence ?? 0) < R.IA_CONFIANZA_MINIMA) return null;
    return tema;
  } catch (e) {
    console.error("IA", e.message); // si Jev falla, el bot sigue con el menú
    return null;
  }
}

/** Cuenta que contesta: Instagram (@jumalancers) o la página de Facebook (Messenger). Mismas respuestas en las dos. */
export async function canal(env, objeto) {
  if (objeto === "instagram") return { red: "instagram", id: env.IG_USER_ID, token: env.IG_TOKEN };
  if (objeto !== "page" || !env.FB_PAGE_ID) return null;
  const token = await tokenPagina(env);
  return token ? { red: "facebook", id: env.FB_PAGE_ID, token } : null;
}

/**
 * Token de la página de Facebook. Con FB_SYSTEM_TOKEN (usuario del sistema, no caduca) se lo pide a Meta
 * y lo guarda 12 h en la KV; si no hay o falla, usa FB_PAGE_TOKEN.
 */
export async function tokenPagina(env) {
  if (!env.FB_SYSTEM_TOKEN) return env.FB_PAGE_TOKEN || null;
  const k = "token-pagina";
  const guardado = await env.BOT_KV.get(k);
  if (guardado) return guardado;
  try {
    const r = await fetch(`${IG.API}/${env.FB_PAGE_ID}?fields=access_token&access_token=${encodeURIComponent(env.FB_SYSTEM_TOKEN)}`);
    const d = await r.json();
    if (d.access_token) {
      await env.BOT_KV.put(k, d.access_token, { expirationTtl: DIA / 2 });
      return d.access_token;
    }
    console.error("token de página", d.error?.message);
  } catch (e) {
    console.error("token de página", e.message);
  }
  return env.FB_PAGE_TOKEN || null;
}

/** Marca un id como procesado; devuelve false si ya se había visto (Meta reintenta webhooks). */
async function primeraVez(env, id) {
  const k = `visto:${id}`;
  if (await env.BOT_KV.get(k)) return false;
  await env.BOT_KV.put(k, "1", { expirationTtl: 2 * DIA });
  return true;
}

/** Texto con los links escritos al final (respaldo si Instagram rechaza los botones de link). */
const conLinks = (texto, enlaces) => `${texto}\n\n${enlaces.map((e) => `${e.title}: ${e.url}`).join("\n")}`;

async function mandar(env, c, destinatario, { texto, botones, enlaces }) {
  await env.BOT_KV.put(`envio:${destinatario}`, String(Date.now()), { expirationTtl: 3600 });
  const base = { token: c.token, igUserId: c.id, destinatario };
  const registrar = async (r) => r?.message_id && env.BOT_KV.put(`bot:${r.message_id}`, "1", { expirationTtl: 3600 });

  const intentos = [];
  if (!enlaces?.length) intentos.push(() => IG.enviarMensaje({ ...base, texto, botones }));
  else {
    // 1) links y botones en un solo mensaje (se salta si Instagram ya lo rechazó antes)
    if (!(await env.BOT_KV.get(`sin-botones-en-plantilla:${c.red}`))) intentos.push(() => IG.enviarMensaje({ ...base, texto, botones, enlaces }));
    // 2) links en un mensaje y los botones en otro corto
    intentos.push(async () => {
      const r = await IG.enviarMensaje({ ...base, texto, enlaces });
      if (botones?.length) await IG.enviarMensaje({ ...base, texto: R.MENSAJE_MAS, botones }).then(registrar, (e) => console.error("botones", e.message));
      return r;
    });
    // 3) texto normal con los links escritos
    intentos.push(() => IG.enviarMensaje({ ...base, texto: conLinks(texto, enlaces), botones }));
  }

  let error;
  for (const [i, intento] of intentos.entries()) {
    try {
      const r = await intento();
      await registrar(r);
      return r;
    } catch (e) {
      error = e;
      console.error("envio", i, e.message);
      if (i === 0 && enlaces?.length && botones?.length) await env.BOT_KV.put(`sin-botones-en-plantilla:${c.red}`, "1", { expirationTtl: 30 * DIA });
    }
  }
  throw error;
}

async function responderOpcion(env, c, usuario, opcion) {
  const o = R.OPCIONES[opcion] || R.OPCIONES.MENU;
  if (o.pausar) await env.BOT_KV.put(`pausa:${usuario}`, "1", { expirationTtl: DIA });
  return mandar(env, c, usuario, { texto: o.texto, enlaces: o.enlaces, botones: o.botones ? R.BOTONES[o.botones] : undefined });
}

/** Un evento de entry[].messaging (DM). */
export async function procesarMensaje(env, c, ev, cuentaId) {
  const m = ev.message;
  if (!m || m.is_deleted || m.is_unsupported) return;

  // Mensaje que salió de tu cuenta: si no lo mandó el bot, lo escribiste tú → el bot se calla 24 h con esa persona.
  if (m.is_echo) {
    const usuario = ev.recipient?.id;
    const delBot = (m.app_id && env.META_APP_ID && String(m.app_id) === String(env.META_APP_ID)) ||
      (m.mid && (await env.BOT_KV.get(`bot:${m.mid}`))) ||
      Date.now() - Number((await env.BOT_KV.get(`envio:${usuario}`)) || 0) < 20000;
    if (!delBot && usuario) await env.BOT_KV.put(`pausa:${usuario}`, "1", { expirationTtl: DIA });
    return;
  }

  const usuario = ev.sender?.id;
  if (!usuario || usuario === cuentaId) return;
  if (m.mid && !(await primeraVez(env, m.mid))) return;
  if (await env.BOT_KV.get(`pausa:${usuario}`)) return;

  // "Visto" y "escribiendo…" de inmediato, para que se note que ya se está contestando.
  for (const accion of ["mark_seen", "typing_on"]) {
    IG.accion({ token: c.token, igUserId: c.id, destinatario: usuario, accion }).catch((e) => console.error("accion", e.message));
  }

  // Orden: botón tocado → mensajes cortos ("hola", "precios") por palabra clave, sin esperar a la IA
  // → Jev (entiende mejor las preguntas) → palabras clave (respaldo si Jev falla o duda).
  const texto = m.text || "";
  const corto = palabras(texto).length <= 2;
  const opcion = m.quick_reply?.payload || (corto && opcionPorTexto(texto)) || (await opcionPorIA(env, texto)) || opcionPorTexto(texto);
  if (opcion) return responderOpcion(env, c, usuario, opcion);

  // No entendió: manda el menú como máximo una vez cada 12 h, para no estorbar si la plática sigue contigo.
  const k = `nolo:${usuario}`;
  if (await env.BOT_KV.get(k)) return;
  await env.BOT_KV.put(k, "1", { expirationTtl: DIA / 2 });
  return mandar(env, c, usuario, { texto: R.MENSAJE_NO_ENTENDI, botones: R.BOTONES.menu });
}

/** Un comentario nuevo: { id, text, from } (Instagram "comments" o Facebook "feed"). */
export async function procesarComentario(env, c, v, cuentaId) {
  const id = v?.comment_id || v?.id; // inicio de sesión unificado manda "comment_id"
  if (!id || !v.text) return;
  if (v.from?.id === cuentaId || v.from?.id === c.id) return; // tus propias respuestas no disparan el bot
  if (!comentarioActiva(v.text)) return;
  if (!(await primeraVez(env, `c:${id}`))) return;
  const t = c.token;
  const publica = R.RESPUESTAS_PUBLICAS[Math.floor(Math.random() * R.RESPUESTAS_PUBLICAS.length)];
  const dm = R.DM_POR_COMENTARIO;
  const privada = () =>
    IG.respuestaPrivada({ token: t, igUserId: c.id, comentarioId: id, texto: dm.texto, enlaces: dm.enlaces }).catch((e) => {
      console.error("privada con enlaces", e.message);
      return IG.respuestaPrivada({ token: t, igUserId: c.id, comentarioId: id, texto: conLinks(dm.texto, dm.enlaces) });
    });
  const resultados = await Promise.allSettled([
    // El mensaje privado regresa como "eco": se anota como del bot para que no parezca que lo escribiste tú (eso pausaría 24 h).
    privada().then(async (r) => {
      if (r?.message_id) await env.BOT_KV.put(`bot:${r.message_id}`, "1", { expirationTtl: 3600 });
      if (r?.recipient_id) await env.BOT_KV.put(`envio:${r.recipient_id}`, String(Date.now()), { expirationTtl: 3600 });
      return r;
    }),
    IG.responderComentario({ token: t, comentarioId: id, texto: publica, facebook: c.red === "facebook" }),
  ]);
  for (const r of resultados) if (r.status === "rejected") console.error("comentario", id, r.reason?.message);
}

/** Comentario de Facebook (campo "feed") en el mismo formato que los de Instagram; null si no es un comentario nuevo. */
const comentarioFacebook = (v) =>
  v?.item === "comment" && v.verb === "add" ? { comment_id: v.comment_id, text: v.message, from: v.from } : null;

export async function procesar(env, payload) {
  const c = await canal(env, payload?.object);
  if (!c) return;
  for (const entry of payload.entry || []) {
    const cuentaId = entry.id;
    for (const ev of entry.messaging || []) {
      try { await procesarMensaje(env, c, ev, cuentaId); } catch (e) { console.error("mensaje", c.red, e.message); }
    }
    for (const ch of entry.changes || []) {
      // Registro breve (sin el texto) para saber qué llega y por qué se ignora; se ve con `pnpm run logs`.
      const cv = ch.value || {};
      const de = cv.from?.id === cuentaId || cv.from?.id === c.id ? "la cuenta" : cv.from ? "otra persona" : "sin autor";
      console.log("cambio", c.red, ch.field, cv.item || "-", cv.verb || "-", de, comentarioActiva(cv.message ?? cv.text) ? "con palabra clave" : "sin palabra clave");
      const v =c.red === "facebook" ? (ch.field === "feed" ? comentarioFacebook(ch.value) : null) : ch.field === "comments" ? ch.value : null;
      if (!v) continue;
      try { await procesarComentario(env, c, v, cuentaId); } catch (e) { console.error("comentario", c.red, e.message); }
    }
  }
}

/**
 * Revisión (GET /diagnostico con cabecera x-verify = VERIFY_TOKEN): qué ve Meta con los tokens. No muestra tokens.
 * Con ?suscribir=1 vuelve a suscribir la página a feed, messages y message_echoes.
 */
async function diagnostico(env, suscribir) {
  const llamar = async (ruta, token, method = "GET") => {
    try {
      const r = await fetch(`${IG.API}/${ruta}${ruta.includes("?") ? "&" : "?"}access_token=${encodeURIComponent(token)}`, { method });
      return await r.json();
    } catch (e) { return { error: e.message }; }
  };
  const fb = await tokenPagina(env);
  const salida = { tokenDePagina: env.FB_SYSTEM_TOKEN ? "desde FB_SYSTEM_TOKEN" : env.FB_PAGE_TOKEN ? "FB_PAGE_TOKEN" : "ninguno" };
  if (env.FB_SYSTEM_TOKEN) salida.permisosSistemaFacebook = await llamar("me/permissions", env.FB_SYSTEM_TOKEN);
  if (fb) {
    if (suscribir) salida.suscribir = await llamar(`${env.FB_PAGE_ID}/subscribed_apps?subscribed_fields=feed,messages,message_echoes`, fb, "POST");
    const dbg = await llamar(`debug_token?input_token=${encodeURIComponent(fb)}`, fb);
    const d = dbg.data || {};
    salida.tokenInfo = dbg.error || { tipo: d.type, valido: d.is_valid, caduca: d.expires_at, permisos: d.scopes, detalle: d.granular_scopes };
    salida.pagina = await llamar(`${env.FB_PAGE_ID}?fields=id,name`, fb);
    salida.suscripcionPagina = await llamar(`${env.FB_PAGE_ID}/subscribed_apps`, fb);
    salida.leerComentarios = await llamar(`${env.FB_PAGE_ID}/feed?limit=2&fields=id,comments.limit(3).summary(true){id,created_time}`, fb);
  }
  salida.suscripcionInstagram = await llamar(`${env.IG_USER_ID}/subscribed_apps`, env.IG_TOKEN);
  return Response.json(salida);
}

/** Compara la clave del panel sin cortar en el primer carácter distinto. */
function claveValida(dada, buena) {
  if (!buena || !dada || dada.length !== buena.length) return false;
  let d = 0;
  for (let i = 0; i < buena.length; i++) d |= dada.charCodeAt(i) ^ buena.charCodeAt(i);
  return d === 0;
}

/** Panel de publicaciones programadas (/panel) y su API (/panel/api/*), protegidos con PANEL_CLAVE. */
async function panel(request, env, url) {
  if (url.pathname === "/panel") return new Response(PANEL_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
  if (!claveValida(request.headers.get("x-clave"), env.PANEL_CLAVE)) return Response.json({ error: "Clave incorrecta" }, { status: 401 });
  const accion = url.pathname.slice("/panel/api/".length);
  const id = url.searchParams.get("id");
  try {
    if (accion === "lista" && request.method === "GET") return Response.json({ publicaciones: await PUB.listar(env) });
    if (accion === "perfil" && request.method === "GET") return Response.json(await PUB.perfil(env, tokenPagina));
    if (accion === "cuenta" && request.method === "GET") return Response.json(await PUB.buscarCuenta(env, tokenPagina, url.searchParams.get("u")));
    if (accion === "revisar" && request.method === "GET") return Response.json(await PUB.revisar(env, tokenPagina));
    if (request.method !== "POST") return Response.json({ error: "Método no permitido" }, { status: 405 });
    if (accion === "archivo") {
      const clave = await PUB.guardarArchivo(env, await request.arrayBuffer(), request.headers.get("content-type") || "application/octet-stream");
      return Response.json({ clave });
    }
    if (accion === "crear") return Response.json(await PUB.crear(env, await request.json()));
    if (accion === "editar") return Response.json(await PUB.editar(env, id, await request.json()));
    if (accion === "borrar") return await PUB.borrar(env, id), Response.json({ ok: true });
    if (accion === "reintentar") return Response.json(await PUB.reintentar(env, id));
    if (accion === "tiktok") return Response.json(await PUB.tiktokListo(env, id));
    if (accion === "ahora") return Response.json(await PUB.avanzar(env, url.origin, tokenPagina, { soloId: id }));
    return Response.json({ error: "No encontrado" }, { status: 404 });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 400 });
  }
}

export default {
  /** Cron cada 5 min: sube lo que ya toca y sigue lo que Meta estaba procesando. */
  async scheduled(evento, env, ctx) {
    if (!env.PUBLICO_URL) return console.error("Falta PUBLICO_URL en wrangler.toml");
    ctx.waitUntil(PUB.avanzar(env, env.PUBLICO_URL, tokenPagina).catch((e) => console.error("publicar", e.message)));
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/") return new Response("Bot de Instagram de Jumalancers: activo", { status: 200 });
    if (url.pathname.startsWith("/archivo/")) return PUB.servirArchivo(env, url.pathname.slice("/archivo/".length), request.headers.get("range"));
    if (url.pathname === "/panel" || url.pathname.startsWith("/panel/api/")) return panel(request, env, url);
    if (url.pathname === "/diagnostico" && env.VERIFY_TOKEN && request.headers.get("x-verify") === env.VERIFY_TOKEN) return diagnostico(env, url.searchParams.has("suscribir"));
    if (url.pathname !== "/webhook") return new Response("No encontrado", { status: 404 });

    // Verificación que hace Meta al registrar el webhook.
    if (request.method === "GET") {
      const ok = url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === env.VERIFY_TOKEN;
      return ok ? new Response(url.searchParams.get("hub.challenge") || "", { status: 200 }) : new Response("Token inválido", { status: 403 });
    }
    if (request.method !== "POST") return new Response("Método no permitido", { status: 405 });

    const cuerpo = await request.text();
    if (!(await firmaValida(cuerpo, request.headers.get("x-hub-signature-256"), env.APP_SECRET))) {
      return new Response("Firma inválida", { status: 401 });
    }
    let payload;
    try { payload = JSON.parse(cuerpo); } catch { return new Response("JSON inválido", { status: 400 }); }
    ctx.waitUntil(procesar(env, payload)); // contestar 200 rápido; Meta reintenta si tardamos
    return new Response("OK", { status: 200 });
  },
};
