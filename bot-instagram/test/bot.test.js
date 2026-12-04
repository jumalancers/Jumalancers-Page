// Pruebas del bot sin tocar Instagram: se simula fetch y la KV.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import worker, { procesar, opcionPorTexto, comentarioActiva, firmaValida } from "../src/index.js";
import * as R from "../src/respuestas.js";

const CUENTA = "17841400000000000";
let llamadas;
let env;

function kv() {
  const m = new Map();
  return { get: async (k) => m.get(k) ?? null, put: async (k, v) => void m.set(k, v), _m: m };
}

beforeEach(() => {
  llamadas = [];
  let n = 0;
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), body: init?.body ? JSON.parse(init.body) : null });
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

test("los textos caben en el límite de 1000 bytes y los botones en 20 caracteres", () => {
  const textos = [R.DM_POR_COMENTARIO, R.MENSAJE_NO_ENTENDI, ...R.RESPUESTAS_PUBLICAS, ...Object.values(R.OPCIONES).map((o) => o.texto)];
  for (const t of textos) assert.ok(new TextEncoder().encode(t).length <= 1000, `muy largo: ${t.slice(0, 40)}`);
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
  assert.equal(privada.body.message.text, R.DM_POR_COMENTARIO);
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
  assert.equal(llamadas[0].body.message.text, R.OPCIONES.PRECIOS.texto);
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
  assert.equal(llamadas[0].body.message.text, R.MENSAJE_NO_ENTENDI);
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
  assert.equal(llamadas[0].body.message.text, R.OPCIONES.DESCUENTOS.texto);
});

test("IA: acepta la respuesta envuelta en result (formato real de Workers AI)", async () => {
  env.AI = { run: async () => ({ state: "Completed", result: { answers: { tema: { type: "choice", choice: "TIEMPOS", confidence: 0.9 } } } }) };
  await procesar(env, dm("¿en cuánto me la tienen?"));
  assert.equal(llamadas[0].body.message.text, R.OPCIONES.TIEMPOS.texto);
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
    assert.equal(llamadas[0].body.message.text, R.MENSAJE_NO_ENTENDI);
  }
});

test("IA: Jev decide antes que las palabras clave", async () => {
  env.AI = { run: async () => ({ result: { answers: { tema: { choice: "SEO", confidence: 1 } } } }) };
  await procesar(env, dm("¿mi página saldría cuando busquen dentista en Tijuana?")); // la palabra clave diría UBICACION
  assert.equal(llamadas[0].body.message.text, R.OPCIONES.SEO.texto);
});

test("IA: si Jev falla, se usan las palabras clave", async () => {
  env.AI = { run: async () => { throw new Error("sin créditos"); } };
  await procesar(env, dm("¿cuánto tarda?"));
  assert.equal(llamadas[0].body.message.text, R.OPCIONES.TIEMPOS.texto);
});

test("cada tema de la IA existe como respuesta", () => {
  for (const t of Object.keys(R.TEMAS_IA)) if (t !== "NINGUNO") assert.ok(R.OPCIONES[t], t);
});
