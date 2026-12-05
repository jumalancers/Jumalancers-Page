// Pruebas del bot sin tocar Instagram: se simula fetch y la KV.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import worker, { procesar, opcionPorTexto, comentarioActiva, firmaValida } from "../src/index.js";
import * as R from "../src/respuestas.js";

const CUENTA = "17841400000000000";
let llamadas;
let acciones;
let env;
let fallar; // (body) => true para simular un rechazo de Instagram

/** Texto de un mensaje enviado, sea texto normal o plantilla con enlaces. */
const textoDe = (l) => l.body.message.text ?? l.body.message.attachment?.payload?.text;

function kv() {
  const m = new Map();
  return { get: async (k) => m.get(k) ?? null, put: async (k, v) => void m.set(k, v), _m: m };
}

beforeEach(() => {
  llamadas = [];
  acciones = [];
  fallar = () => false;
  let n = 0;
  globalThis.fetch = async (url, init) => {
    const body = init?.body ? JSON.parse(init.body) : null;
    if (body?.sender_action) return acciones.push(body.sender_action), new Response("{}", { status: 200 });
    if (fallar(body)) return new Response(JSON.stringify({ error: { message: "rechazado" } }), { status: 400 });
    llamadas.push({ url: String(url), body });
    return new Response(JSON.stringify({ message_id: `bot-mid-${++n}`, id: `c-${n}` }), { status: 200 });
  };
  env = { BOT_KV: kv(), IG_USER_ID: CUENTA, IG_TOKEN: "tok", APP_SECRET: "secreto", VERIFY_TOKEN: "verifica" };
});

const dm = (texto, extra = {}) => ({
  object: "instagram",
  entry: [{ id: CUENTA, messaging: [{ sender: { id: "u1" }, recipient: { id: CUENTA }, message: { mid: `m-${Math.random()}`, text: texto, ...extra } }] }],
});
const comentario = (texto, from = "u2", id = "com1") => ({
  object: "instagram",
  entry: [{ id: CUENTA, changes: [{ field: "comments", value: { id, text: texto, from: { id: from, username: "x" } } }] }],
});

test("los textos caben en los límites de Instagram y los botones en 20 caracteres", () => {
  const textos = [R.MENSAJE_NO_ENTENDI, R.MENSAJE_MAS, ...R.RESPUESTAS_PUBLICAS, ...Object.values(R.OPCIONES).map((o) => o.texto)];
  for (const t of textos) assert.ok(new TextEncoder().encode(t).length <= 1000, `muy largo: ${t.slice(0, 40)}`);
  for (const o of [R.DM_POR_COMENTARIO, ...Object.values(R.OPCIONES)].filter((o) => o.enlaces)) {
    assert.ok(o.texto.length <= 640, `con enlaces, máximo 640 caracteres: ${o.texto.slice(0, 40)} (${o.texto.length})`);
    assert.ok(o.enlaces.length <= 3, o.texto.slice(0, 40));
    for (const e of o.enlaces) assert.ok(e.title.length <= 20 && e.url.startsWith("https://"), e.title);
    assert.ok(!/https?:\/\//.test(o.texto), "los links van como botones, no en el texto");
  }
  for (const [nombre, lista] of Object.entries(R.BOTONES)) {
    assert.ok(lista.length <= 13, nombre);
    for (const b of lista) {
      assert.ok(b.title.length <= 20, b.title);
      assert.ok(R.OPCIONES[b.payload], `el botón ${b.title} apunta a una opción que no existe`);
    }
  }
  for (const o of Object.values(R.OPCIONES)) if (o.botones) assert.ok(R.BOTONES[o.botones], o.botones);
  for (const { opcion } of R.PALABRAS_DM) assert.ok(R.OPCIONES[opcion], opcion);
});

test("preguntas frecuentes por texto libre", () => {
  const casos = {
    "¿Tienen descuentos?": "DESCUENTOS",
    "hola, hay alguna promoción?": "DESCUENTOS",
    "¿Cómo funciona?": "PROCESO",
    "Cuánto tarda en estar lista?": "TIEMPOS",
    "cuánto cuesta el mantenimiento": "MANTENIMIENTO",
    "¿Aceptan tarjeta o es con anticipo?": "PAGO",
    "incluye el dominio?": "INCLUYE",
    "voy a salir en Google?": "SEO",
    "la pueden hacer en inglés?": "IDIOMAS",
    "hacen sistemas de citas?": "SISTEMAS",
    "¿Dónde están ubicados?": "UBICACION",
    "Precio de una página en Tijuana": "PRECIOS",
    "muchas gracias!": "GRACIAS",
    "buenos días": "MENU",
    "qué tecnología usa": null,
  };
  for (const [texto, esperado] of Object.entries(casos)) assert.equal(opcionPorTexto(texto), esperado, texto);
});

test("botón Preguntas frecuentes abre el segundo menú", async () => {
  await procesar(env, dm("Preguntas frecuentes", { quick_reply: { payload: "FAQ" } }));
  assert.equal(llamadas[0].body.message.quick_replies.length, R.BOTONES.faq.length);
});

test("palabras clave en DM, con y sin acentos", () => {
  assert.equal(opcionPorTexto("Hola, ¿cuánto cuesta una página?"), "PRECIOS");
  assert.equal(opcionPorTexto("quiero hablar con alguien"), "HUMANO");
  assert.equal(opcionPorTexto("Quiero borrar mis datos"), "HUMANO");
  assert.equal(opcionPorTexto("Me pasas tu PORTAFOLIO"), "PROYECTOS");
  assert.equal(opcionPorTexto("necesito una cotización"), "COTIZAR");
  assert.equal(opcionPorTexto("Buenas tardes"), "MENU");
  assert.equal(opcionPorTexto("jajaja ok"), null);
});

test("palabra clave en comentarios", () => {
  assert.ok(comentarioActiva("PÁGINA"));
  assert.ok(comentarioActiva("página 🙌"));
  assert.ok(comentarioActiva("Info porfa"));
  assert.ok(!comentarioActiva("qué bonito diseño"));
  assert.ok(!comentarioActiva("paginación")); // palabra completa, no parcial
});

test("comentario con PÁGINA: DM privado + respuesta pública, una sola vez", async () => {
  await procesar(env, comentario("PÁGINA"));
  assert.equal(llamadas.length, 2);
  const privada = llamadas.find((l) => l.body?.recipient?.comment_id);
  assert.equal(privada.body.recipient.comment_id, "com1");
  assert.equal(textoDe(privada), R.DM_POR_COMENTARIO.texto);
  assert.equal(privada.body.message.attachment.payload.buttons[0].type, "web_url");
  const publica = llamadas.find((l) => l.url.endsWith("/com1/replies"));
  assert.ok(R.RESPUESTAS_PUBLICAS.includes(publica.body.message));
  await procesar(env, comentario("PÁGINA")); // Meta reintenta el mismo webhook
  assert.equal(llamadas.length, 2);
});

test("formato de inicio de sesión unificado: el ID llega como comment_id", async () => {
  const p = { object: "instagram", entry: [{ id: CUENTA, changes: [{ field: "comments", value: { comment_id: "com9", text: "PÁGINA", from: { id: "u7", username: "x" }, media: { id: "m1" } } }] }] };
  await procesar(env, p);
  assert.equal(llamadas.length, 2);
  assert.ok(llamadas.every((l) => l.url.startsWith("https://graph.facebook.com/")));
  assert.ok(llamadas.some((l) => l.body?.recipient?.comment_id === "com9"));
  assert.ok(llamadas.some((l) => l.url.endsWith("/com9/replies")));
});

test("tus propias respuestas a comentarios no disparan el bot", async () => {
  await procesar(env, comentario("Te mandamos la info por DM", CUENTA, "com2"));
  assert.equal(llamadas.length, 0);
});

test("comentario sin palabra clave no hace nada", async () => {
  await procesar(env, comentario("Qué bonito quedó", "u3", "com3"));
  assert.equal(llamadas.length, 0);
});

test("DM 'hola' manda el menú con botones", async () => {
  await procesar(env, dm("hola"));
  assert.equal(llamadas.length, 1);
  assert.equal(llamadas[0].body.recipient.id, "u1");
  assert.equal(llamadas[0].body.message.quick_replies.length, R.BOTONES.menu.length);
});

test("tocar el botón Precios manda los precios", async () => {
  await procesar(env, dm("Precios", { quick_reply: { payload: "PRECIOS" } }));
  assert.equal(llamadas.length, 1);
  const msj = llamadas[0].body.message;
  assert.equal(msj.attachment.payload.template_type, "button");
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.PRECIOS.texto);
  assert.deepEqual(msj.attachment.payload.buttons.map((b) => b.url), R.OPCIONES.PRECIOS.enlaces.map((e) => e.url));
  assert.equal(msj.quick_replies.length, R.BOTONES.despuesDeRespuesta.length);
  assert.deepEqual(acciones, ["mark_seen", "typing_on"]);
});

test("si Instagram no acepta enlaces y botones juntos, los manda en dos mensajes y lo recuerda", async () => {
  fallar = (b) => b?.message?.attachment && b.message.quick_replies;
  await procesar(env, dm("Precios", { quick_reply: { payload: "PRECIOS" } }));
  assert.equal(llamadas.length, 2);
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.PRECIOS.texto);
  assert.equal(llamadas[1].body.message.text, R.MENSAJE_MAS);
  assert.ok(await env.BOT_KV.get("sin-botones-en-plantilla:instagram"));
});

test("si Instagram rechaza los enlaces, manda texto con los links escritos", async () => {
  fallar = (b) => Boolean(b?.message?.attachment);
  await procesar(env, dm("Precios", { quick_reply: { payload: "PRECIOS" } }));
  assert.equal(llamadas.length, 1);
  assert.ok(llamadas[0].body.message.text.includes("https://jumalancers.com/#plans"));
  assert.ok(llamadas[0].body.message.quick_replies.length);
});

test("mensajes cortos no esperan a la IA", async () => {
  let usada = false;
  env.AI = { run: async () => ((usada = true), { answers: { tema: { choice: "NINGUNO", confidence: 1 } } }) };
  await procesar(env, dm("hola"));
  assert.equal(usada, false);
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.MENU.texto);
});

test("'hablar con alguien' pausa el bot 24 h para esa persona", async () => {
  await procesar(env, dm("hablar con alguien"));
  assert.equal(llamadas.length, 1);
  await procesar(env, dm("precios"));
  assert.equal(llamadas.length, 1, "no debe responder mientras está en pausa");
});

test("si contestas tú a mano, el bot se calla con esa persona", async () => {
  const eco = { object: "instagram", entry: [{ id: CUENTA, messaging: [{ sender: { id: CUENTA }, recipient: { id: "u9" }, message: { mid: "manual-1", text: "Hola, soy Carlos", is_echo: true } }] }] };
  await procesar(env, eco);
  const msj = dm("precios");
  msj.entry[0].messaging[0].sender.id = "u9";
  await procesar(env, msj);
  assert.equal(llamadas.length, 0);
});

test("el eco de un mensaje del propio bot NO pausa", async () => {
  await procesar(env, dm("hola")); // el bot manda bot-mid-1 a u1
  const eco = { object: "instagram", entry: [{ id: CUENTA, messaging: [{ sender: { id: CUENTA }, recipient: { id: "u1" }, message: { mid: "bot-mid-1", text: R.OPCIONES.MENU.texto, is_echo: true } }] }] };
  await procesar(env, eco);
  await procesar(env, dm("precios"));
  assert.equal(llamadas.length, 2);
});

test("mensaje que no entiende: menú una vez, luego se queda callado", async () => {
  await procesar(env, dm("jajaja ok"));
  await procesar(env, dm("sale"));
  assert.equal(llamadas.length, 1);
  assert.equal(textoDe(llamadas[0]), R.MENSAJE_NO_ENTENDI);
});

test("webhook: verificación de Meta y firma", async () => {
  const ctx = { waitUntil: (p) => p };
  const ok = await worker.fetch(new Request("https://x/webhook?hub.mode=subscribe&hub.verify_token=verifica&hub.challenge=123"), env, ctx);
  assert.equal(await ok.text(), "123");
  const mal = await worker.fetch(new Request("https://x/webhook?hub.mode=subscribe&hub.verify_token=otro&hub.challenge=123"), env, ctx);
  assert.equal(mal.status, 403);

  const cuerpo = JSON.stringify(dm("hola"));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("secreto"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const firma = "sha256=" + [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(cuerpo)))].map((b) => b.toString(16).padStart(2, "0")).join("");
  assert.ok(await firmaValida(cuerpo, firma, "secreto"));
  const sinFirma = await worker.fetch(new Request("https://x/webhook", { method: "POST", body: cuerpo }), env, ctx);
  assert.equal(sinFirma.status, 401);
  let pendiente;
  const conFirma = await worker.fetch(new Request("https://x/webhook", { method: "POST", body: cuerpo, headers: { "x-hub-signature-256": firma } }), env, { waitUntil: (p) => (pendiente = p) });
  assert.equal(conFirma.status, 200);
  await pendiente;
  assert.equal(llamadas.length, 1);
});

test("IA: si no hay palabra clave, Jev elige el tema y se manda el texto fijo", async () => {
  let pedido;
  env.AI = { run: async (modelo, input) => ((pedido = { modelo, input }), { answers: { tema: { type: "choice", choice: "DESCUENTOS", confidence: 0.82 } } }) };
  await procesar(env, dm("¿me lo dejan en menos si lo apartamos hoy?"));
  assert.equal(pedido.modelo, "typesafe/jev");
  assert.ok(pedido.input.questions.tema.criteria.NINGUNO);
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.DESCUENTOS.texto);
});

test("IA: acepta la respuesta envuelta en result (formato real de Workers AI)", async () => {
  env.AI = { run: async () => ({ state: "Completed", result: { answers: { tema: { type: "choice", choice: "TIEMPOS", confidence: 0.9 } } } }) };
  await procesar(env, dm("¿en cuánto me la tienen?"));
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.TIEMPOS.texto);
});

test("IA: con poca confianza, NINGUNO o error, se manda el menú normal", async () => {
  for (const respuesta of [
    async () => ({ answers: { tema: { choice: "PRECIOS", confidence: 0.3 } } }),
    async () => ({ answers: { tema: { choice: "NINGUNO", confidence: 0.95 } } }),
    async () => { throw new Error("caído"); },
  ]) {
    llamadas = [];
    env.BOT_KV = kv();
    env.AI = { run: respuesta };
    await procesar(env, dm("me hacen un logo?"));
    assert.equal(textoDe(llamadas[0]), R.MENSAJE_NO_ENTENDI);
  }
});

test("IA: Jev decide antes que las palabras clave", async () => {
  env.AI = { run: async () => ({ result: { answers: { tema: { choice: "SEO", confidence: 1 } } } }) };
  await procesar(env, dm("¿mi página saldría cuando busquen dentista en Tijuana?")); // la palabra clave diría UBICACION
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.SEO.texto);
});

test("IA: si Jev falla, se usan las palabras clave", async () => {
  env.AI = { run: async () => { throw new Error("sin créditos"); } };
  await procesar(env, dm("¿cuánto tarda?"));
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.TIEMPOS.texto);
});

test("cada tema de la IA existe como respuesta", () => {
  for (const t of Object.keys(R.TEMAS_IA)) if (t !== "NINGUNO") assert.ok(R.OPCIONES[t], t);
});

// ───────── Facebook (Messenger y comentarios de la página) ─────────
const PAGINA = "1034402563078691";
const fbEnv = () => Object.assign(env, { FB_PAGE_ID: PAGINA, FB_PAGE_TOKEN: "tok-fb" });

test("Facebook: un DM en Messenger contesta desde la página", async () => {
  fbEnv();
  const p = { object: "page", entry: [{ id: PAGINA, messaging: [{ sender: { id: "psid1" }, recipient: { id: PAGINA }, message: { mid: "fb-1", text: "hola" } }] }] };
  await procesar(env, p);
  assert.equal(llamadas.length, 1);
  assert.ok(llamadas[0].url.includes(`/${PAGINA}/messages`));
  assert.equal(llamadas[0].body.recipient.id, "psid1");
  assert.equal(llamadas[0].body.messaging_type, "RESPONSE");
  assert.equal(textoDe(llamadas[0]), R.OPCIONES.MENU.texto);
});

test("Facebook: comentario con PÁGINA en un post → DM privado + respuesta pública en /comments", async () => {
  fbEnv();
  const p = { object: "page", entry: [{ id: PAGINA, changes: [{ field: "feed", value: { item: "comment", verb: "add", comment_id: "111_222", post_id: "111", message: "Página porfa", from: { id: "persona", name: "X" } } }] }] };
  await procesar(env, p);
  assert.equal(llamadas.length, 2);
  assert.ok(llamadas.some((l) => l.url.endsWith(`/${PAGINA}/messages`) && l.body.recipient.comment_id === "111_222"));
  assert.ok(llamadas.some((l) => l.url.endsWith("/111_222/comments")));
});

test("Facebook: comentarios de la propia página, ediciones o reacciones no disparan el bot", async () => {
  fbEnv();
  const cambios = [
    { field: "feed", value: { item: "comment", verb: "add", comment_id: "1_1", message: "info", from: { id: PAGINA } } },
    { field: "feed", value: { item: "comment", verb: "edited", comment_id: "1_2", message: "info", from: { id: "p" } } },
    { field: "feed", value: { item: "reaction", verb: "add", from: { id: "p" } } },
  ];
  await procesar(env, { object: "page", entry: [{ id: PAGINA, changes: cambios }] });
  assert.equal(llamadas.length, 0);
});

test("Facebook: sin token de la página, se ignora", async () => {
  const p = { object: "page", entry: [{ id: PAGINA, messaging: [{ sender: { id: "psid1" }, recipient: { id: PAGINA }, message: { mid: "fb-2", text: "hola" } }] }] };
  await procesar(env, p);
  assert.equal(llamadas.length, 0);
});

test("Facebook: con FB_SYSTEM_TOKEN pide el token de la página una vez y lo reutiliza", async () => {
  Object.assign(env, { FB_PAGE_ID: PAGINA, FB_SYSTEM_TOKEN: "tok-sistema" });
  const original = globalThis.fetch;
  let pedidos = 0;
  const autorizaciones = [];
  globalThis.fetch = async (url, init) => {
    if (init?.headers?.Authorization) autorizaciones.push(init.headers.Authorization);
    if (String(url).includes("fields=access_token")) {
      pedidos++;
      assert.ok(String(url).includes("tok-sistema"));
      return new Response(JSON.stringify({ access_token: "tok-pagina", id: PAGINA }), { status: 200 });
    }
    return original(url, init);
  };
  const p = (mid) => ({ object: "page", entry: [{ id: PAGINA, messaging: [{ sender: { id: "psid1" }, recipient: { id: PAGINA }, message: { mid, text: "precios" } }] }] });
  await procesar(env, p("fb-s1"));
  await procesar(env, p("fb-s2"));
  assert.equal(pedidos, 1);
  assert.ok(llamadas.length >= 2);
  assert.ok(autorizaciones.length >= 2 && autorizaciones.every((a) => a === "Bearer tok-pagina"));
});

test("el DM privado por un comentario NO pausa al bot cuando regresa como eco", async () => {
  fbEnv();
  const original = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    const body = init?.body ? JSON.parse(init.body) : null;
    if (body?.recipient?.comment_id) {
      llamadas.push({ url: String(url), body });
      return new Response(JSON.stringify({ recipient_id: "psid-comenta", message_id: "mid-privado" }), { status: 200 });
    }
    return original(url, init);
  };
  const com = { object: "page", entry: [{ id: PAGINA, changes: [{ field: "feed", value: { item: "comment", verb: "add", comment_id: "9_9", message: "info", from: { id: "persona" } } }] }] };
  await procesar(env, com);
  const eco = { object: "page", entry: [{ id: PAGINA, messaging: [{ sender: { id: PAGINA }, recipient: { id: "psid-comenta" }, message: { mid: "mid-privado", is_echo: true, text: "..." } }] }] };
  await procesar(env, eco);
  assert.equal(await env.BOT_KV.get("pausa:psid-comenta"), null);
  llamadas = [];
  await procesar(env, { object: "page", entry: [{ id: PAGINA, messaging: [{ sender: { id: "psid-comenta" }, recipient: { id: PAGINA }, message: { mid: "fb-despues", text: "hola" } }] }] });
  assert.equal(llamadas.length, 1, "después del comentario, el bot sigue contestando");
});

test("eco con el app_id del bot no pausa; eco de otra app (tú a mano en Business Suite) sí pausa", async () => {
  fbEnv();
  env.META_APP_ID = "1743969830409398";
  env.BOT_KV._m.set("envio:psid-a", "0");
  const eco = (mid, app_id, a) => ({ object: "page", entry: [{ id: PAGINA, messaging: [{ sender: { id: PAGINA }, recipient: { id: a }, message: { mid, is_echo: true, app_id, text: "x" } }] }] });
  await procesar(env, eco("e1", 1743969830409398, "psid-a"));
  assert.equal(await env.BOT_KV.get("pausa:psid-a"), null);
  await procesar(env, eco("e2", 263902037430900, "psid-b"));
  assert.equal(await env.BOT_KV.get("pausa:psid-b"), "1");
});
