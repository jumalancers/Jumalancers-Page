// Pruebas del panel y de las publicaciones programadas, sin tocar Meta: se simula fetch y la KV.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import * as PUB from "../src/publicar.js";

const BASE = "https://bot.test";
let env, llamadas, estadoIG;

function kv() {
  const m = new Map();
  return {
    _m: m,
    get: async (k) => (m.has(k) ? m.get(k).v : null),
    getWithMetadata: async (k) => (m.has(k) ? { value: m.get(k).v, metadata: m.get(k).meta } : { value: null, metadata: null }),
    put: async (k, v, o) => void m.set(k, { v, meta: o?.metadata }),
    delete: async (k) => void m.delete(k),
    list: async ({ prefix }) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
  };
}

beforeEach(() => {
  llamadas = [];
  estadoIG = "FINISHED";
  env = { BOT_KV: kv(), IG_USER_ID: "IG1", FB_PAGE_ID: "PG1", PUBLICAR_TOKEN: "tok", PANEL_CLAVE: "secreta", PUBLICO_URL: BASE };
  let n = 0;
  globalThis.fetch = async (url, init = {}) => {
    const u = String(url);
    const body = typeof init.body === "string" ? JSON.parse(init.body) : null;
    llamadas.push({ u, method: init.method || "GET", body, headers: init.headers });
    const r = (d) => new Response(JSON.stringify(d), { status: 200 });
    if (u.includes("fields=access_token")) return r({ access_token: "tokpagina" });
    if (u.includes("fields=status_code")) return r({ status_code: estadoIG });
    if (u.includes("fields=permalink")) return r({ permalink: "https://www.instagram.com/reel/abc/" });
    if (u.endsWith("/IG1/media_publish")) return r({ id: "M1" });
    if (u.endsWith("/IG1/media")) return r({ id: `C${++n}` });
    if (u.includes("/video_reels") && body?.upload_phase === "start") return r({ video_id: "V1" });
    if (u.includes("/video_reels")) return r({ success: true });
    if (u.includes("rupload.facebook.com")) return r({ success: true });
    if (u.endsWith("/PG1/photos")) return r({ id: `F${++n}` });
    if (u.endsWith("/PG1/feed")) return r({ id: "PG1_99" });
    if (u.includes("business_discovery.username(jmyanabogados)")) return r({ business_discovery: { username: "jmyanabogados", name: "JM & AN Abogados", profile_picture_url: "https://x/f.jpg", followers_count: 120 } });
    if (u.includes("business_discovery")) return new Response(JSON.stringify({ error: { message: "no encontrada" } }), { status: 400 });
    if (u.includes("fields=username,name,profile_picture_url")) return r({ username: "jumalancers", name: "Jumalancers", profile_picture_url: "https://x/yo.jpg" });
    if (u.endsWith("/V1/thumbnails")) return r({ success: true });
    return new Response(JSON.stringify({ error: { message: "no esperado " + u } }), { status: 400 });
  };
});

const programar = (extra = {}) =>
  PUB.crear(env, { titulo: "Reel", descripcion: "Hola", colaboradores: ["@jmyanabogados"], cuando: Date.now() - 1000, redes: ["instagram", "facebook", "tiktok"], archivos: [{ clave: "a".repeat(32), tipo: "video/mp4" }], ...extra });

test("reel: Instagram con colaborador, Facebook reel y TikTok como aviso", async () => {
  const p = await programar();
  await PUB.avanzar(env, BASE, async () => null);
  const g = await PUB.leer(env, p.id);
  assert.equal(g.redes.instagram.estado, "publicado");
  assert.equal(g.redes.instagram.enlace, "https://www.instagram.com/reel/abc/");
  assert.equal(g.redes.facebook.estado, "publicado");
  assert.equal(g.redes.tiktok.estado, "aviso");
  const cont = llamadas.find((l) => l.u.endsWith("/IG1/media"));
  assert.deepEqual(cont.body.collaborators, ["jmyanabogados"]);
  assert.equal(cont.body.media_type, "REELS");
  assert.equal(cont.body.video_url, `${BASE}/archivo/${"a".repeat(32)}`);
  const rup = llamadas.find((l) => l.u.includes("rupload"));
  assert.equal(rup.headers.file_url, `${BASE}/archivo/${"a".repeat(32)}`);
});

test("candado: si ya se está trabajando la publicación, no la toca otra vez", async () => {
  const p = await programar({ redes: ["instagram"] });
  await env.BOT_KV.put(`candado:${p.id}`, "1");
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "pendiente");
  assert.equal(llamadas.filter((l) => l.u.endsWith("/IG1/media")).length, 0);
});

test("no publica antes de la hora", async () => {
  const p = await programar({ cuando: Date.now() + 3600e3 });
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "pendiente");
  assert.equal(llamadas.length, 0);
});

test("si Instagram sigue procesando, espera a la siguiente corrida sin duplicar el contenedor", async () => {
  estadoIG = "IN_PROGRESS";
  const p = await programar({ redes: ["instagram"] });
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "contenedor");
  estadoIG = "FINISHED";
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "publicado");
  assert.equal(llamadas.filter((l) => l.u.endsWith("/IG1/media")).length, 1);
});

test("carrusel: hijos sin colaborador, padre con colaborador; Facebook con varias fotos", async () => {
  const archivos = [1, 2, 3].map((i) => ({ clave: String(i).repeat(32), tipo: "image/jpeg" }));
  const p = await programar({ archivos });
  assert.equal(p.tipo, "carrusel");
  await PUB.avanzar(env, BASE, async () => null);
  const ig = llamadas.filter((l) => l.u.endsWith("/IG1/media"));
  assert.equal(ig.length, 4);
  assert.ok(ig.slice(0, 3).every((l) => l.body.is_carousel_item && !l.body.collaborators));
  assert.equal(ig[3].body.media_type, "CAROUSEL");
  assert.deepEqual(ig[3].body.collaborators, ["jmyanabogados"]);
  const feed = llamadas.find((l) => l.u.endsWith("/PG1/feed"));
  assert.equal(feed.body.attached_media.length, 3);
  assert.equal((await PUB.leer(env, p.id)).redes.facebook.estado, "publicado");
});

test("un error de Meta queda guardado y se puede reintentar", async () => {
  estadoIG = "ERROR";
  const p = await programar({ redes: ["instagram"] });
  await PUB.avanzar(env, BASE, async () => null);
  const g = await PUB.leer(env, p.id);
  assert.equal(g.redes.instagram.estado, "error");
  assert.match(g.redes.instagram.error, /no pudo procesar/);
  estadoIG = "FINISHED";
  await PUB.reintentar(env, p.id);
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "publicado");
});

test("validaciones al crear", async () => {
  await assert.rejects(programar({ redes: [] }), /al menos una red/);
  await assert.rejects(programar({ archivos: [] }), /Falta el video/);
  await assert.rejects(programar({ archivos: [{ clave: "a".repeat(32), tipo: "video/mp4" }, { clave: "b".repeat(32), tipo: "image/jpeg" }] }), /solo video/);
});

test("panel: sin clave no deja entrar; con clave sube archivo, lo sirve y lista", async () => {
  const pedir = (ruta, op = {}) => worker.fetch(new Request(BASE + ruta, op), env, { waitUntil() {} });
  assert.equal((await pedir("/panel")).status, 200);
  assert.equal((await pedir("/panel/api/lista")).status, 401);
  assert.equal((await pedir("/panel/api/lista", { headers: { "x-clave": "secretX" } })).status, 401);
  const sub = await pedir("/panel/api/archivo", { method: "POST", headers: { "x-clave": "secreta", "Content-Type": "image/jpeg" }, body: new Uint8Array([1, 2, 3]) });
  const { clave } = await sub.json();
  assert.match(clave, /^[a-f0-9]{32}$/);
  const arch = await pedir(`/archivo/${clave}`);
  assert.equal(arch.headers.get("content-type"), "image/jpeg");
  assert.deepEqual([...new Uint8Array(await arch.arrayBuffer())], [1, 2, 3]);
  const lista = await (await pedir("/panel/api/lista", { headers: { "x-clave": "secreta" } })).json();
  assert.deepEqual(lista.publicaciones, []);
  assert.equal((await pedir("/archivo/../pub:x")).status, 404);
});

test("se prepara en Instagram antes de la hora y se publica en punto; Facebook espera a la hora", async () => {
  const hora = Date.now() + 10 * 60e3;
  const p = await programar({ cuando: hora });
  await PUB.avanzar(env, BASE, async () => null);
  let g = await PUB.leer(env, p.id);
  assert.equal(g.redes.instagram.estado, "contenedor");
  assert.equal(g.redes.facebook.estado, "pendiente");
  assert.equal(llamadas.filter((l) => l.u.includes("media_publish") || l.u.includes("video_reels")).length, 0);
  await PUB.avanzar(env, BASE, async () => null, { ahora: hora });
  g = await PUB.leer(env, p.id);
  assert.equal(g.redes.instagram.estado, "publicado");
  assert.equal(g.redes.facebook.estado, "publicado");
  assert.equal(llamadas.filter((l) => l.u.endsWith("/IG1/media")).length, 1);
});

test("más de 20 min antes no toca nada", async () => {
  await programar({ cuando: Date.now() + 25 * 60e3 });
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal(llamadas.length, 0);
});

test("portada del reel: cover_url en Instagram y miniatura en Facebook", async () => {
  const portada = { clave: "c".repeat(32), tipo: "image/jpeg" };
  await env.BOT_KV.put("arch:" + portada.clave, new Uint8Array([9, 9]).buffer);
  const p = await programar({ portada });
  assert.deepEqual(p.portada, portada);
  await PUB.avanzar(env, BASE, async () => null);
  const cont = llamadas.find((l) => l.u.endsWith("/IG1/media"));
  assert.equal(cont.body.cover_url, `${BASE}/archivo/${"c".repeat(32)}`);
  assert.ok(llamadas.some((l) => l.u.endsWith("/V1/thumbnails") && l.method === "POST"));
  const sinPortada = await programar({ portada: { clave: "d".repeat(32), tipo: "image/png" } });
  assert.equal(sinPortada.portada, undefined);
});

test("se puede borrar una programada aunque Instagram ya la esté preparando", async () => {
  const p = await programar({ cuando: Date.now() + 10 * 60e3, redes: ["instagram"] });
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "contenedor");
  await PUB.borrar(env, p.id);
  assert.equal(await PUB.leer(env, p.id), null);
});

test("perfil y búsqueda de colaboradores", async () => {
  const p = await PUB.perfil(env, async () => null);
  assert.equal(p.foto, "https://x/yo.jpg");
  await PUB.perfil(env, async () => null);
  assert.equal(llamadas.filter((l) => l.u.includes("profile_picture_url") && !l.u.includes("business")).length, 1);
  const c = await PUB.buscarCuenta(env, async () => null, "@JMyanAbogados");
  assert.equal(c.encontrada, true);
  assert.equal(c.nombre, "JM & AN Abogados");
  assert.equal((await PUB.buscarCuenta(env, async () => null, "personal.x")).encontrada, false);
  assert.equal((await PUB.buscarCuenta(env, async () => null, "mal){x}")).encontrada, false);
});

test("archivos: rangos para adelantar el video", async () => {
  const k = "e".repeat(32);
  await env.BOT_KV.put("arch:" + k, new Uint8Array([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).buffer, { metadata: { tipo: "video/mp4" } });
  const r = await PUB.servirArchivo(env, k, "bytes=2-4");
  assert.equal(r.status, 206);
  assert.equal(r.headers.get("content-range"), "bytes 2-4/10");
  assert.deepEqual([...new Uint8Array(await r.arrayBuffer())], [2, 3, 4]);
  assert.deepEqual([...new Uint8Array(await (await PUB.servirArchivo(env, k, "bytes=7-")).arrayBuffer())], [7, 8, 9]);
  assert.deepEqual([...new Uint8Array(await (await PUB.servirArchivo(env, k, "bytes=-2")).arrayBuffer())], [8, 9]);
  assert.equal((await PUB.servirArchivo(env, k, "bytes=20-")).status, 416);
  const todo = await PUB.servirArchivo(env, k);
  assert.equal(todo.status, 200);
  assert.equal(todo.headers.get("accept-ranges"), "bytes");
});

// ---- aviso por correo ----
const emailjs = () => llamadas.filter((l) => l.u.includes("api.emailjs.com"));
function conCorreo() {
  Object.assign(env, { EMAILJS_SERVICIO: "s", EMAILJS_PLANTILLA: "t", EMAILJS_PUBLICA: "p", EMAILJS_PRIVADA: "k" });
  const f = globalThis.fetch;
  globalThis.fetch = async (url, init) => (String(url).includes("api.emailjs.com") ? (await f(url, init), new Response("OK")) : f(url, init));
}

test("correo: al terminar llega un solo aviso con TikTok, descargas y descripción", async () => {
  conCorreo();
  const p = await programar({ descripcion: "Hola <b>" });
  await PUB.avanzar(env, BASE, async () => null);
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal(emailjs().length, 1);
  const { body } = emailjs()[0];
  assert.equal(body.accessToken, "k");
  assert.match(body.template_params.asunto, /TikTok/);
  assert.match(body.template_params.html, new RegExp(BASE + "/archivo/" + "a".repeat(32)));
  assert.match(body.template_params.html, /Hola &lt;b&gt;/);
  assert.equal((await PUB.leer(env, p.id)).correo, "enviado");
});

test("correo: carrusel solo con aviso de TikTok también avisa", async () => {
  conCorreo();
  await PUB.crear(env, { titulo: "C", descripcion: "x", cuando: Date.now() - 1000, redes: ["tiktok"], archivos: [{ clave: "b".repeat(32), tipo: "image/jpeg" }, { clave: "c".repeat(32), tipo: "image/jpeg" }] });
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal(emailjs().length, 1);
  assert.match(emailjs()[0].body.template_params.html, /Descargar 2/);
});

test("correo: nada por publicaciones viejas, nada sin configurar, y asunto de falla", async () => {
  const p = await programar();
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal(emailjs().length, 0);
  assert.equal((await PUB.leer(env, p.id)).correo, undefined);
  conCorreo();
  await PUB.crear(env, { titulo: "Vieja", descripcion: "", cuando: Date.now() - 3 * 3600e3, redes: ["tiktok"], archivos: [{ clave: "d".repeat(32), tipo: "image/jpeg" }] });
  await PUB.avanzar(env, BASE, async () => null);
  assert.equal(emailjs().length, 0);
  const g = await PUB.leer(env, p.id);
  assert.equal(PUB.correoDe({ ...g, redes: { facebook: { estado: "error", error: "x" } } }, BASE).asunto, "Falló Facebook: Reel");
});

// ---- editar ----
test("editar: cambia descripción, hora, redes y portada; rehace el contenedor de Instagram", async () => {
  const p = await programar({ cuando: Date.now() + 10 * 60 * 1000, redes: ["instagram", "facebook"] });
  await PUB.avanzar(env, BASE, async () => null); // dentro de los 20 min: prepara el contenedor
  assert.equal((await PUB.leer(env, p.id)).redes.instagram.estado, "contenedor");
  const nueva = Date.now() + 2 * 3600e3;
  const e = await PUB.editar(env, p.id, { descripcion: "Nueva", cuando: nueva, redes: ["instagram", "tiktok"], colaboradores: ["@otra"], portada: { clave: "f".repeat(32), tipo: "image/jpeg" } });
  assert.equal(e.descripcion, "Nueva");
  assert.equal(e.cuando, nueva);
  assert.deepEqual(Object.keys(e.redes), ["instagram", "tiktok"]);
  assert.equal(e.redes.instagram.estado, "pendiente");
  assert.equal(e.redes.instagram.contenedor, undefined);
  assert.equal(e.redes.tiktok.estado, "aviso");
  assert.deepEqual(e.colaboradores, ["otra"]);
  assert.equal(e.portada.clave, "f".repeat(32));
  assert.equal((await PUB.editar(env, p.id, { portada: null })).portada, undefined);
});

test("editar: no deja si ya se publicó o si la hora ya pasó", async () => {
  const p = await programar();
  await PUB.avanzar(env, BASE, async () => null);
  await assert.rejects(PUB.editar(env, p.id, { descripcion: "x" }), /Ya se publicó/);
  const q = await programar({ cuando: Date.now() + 3600e3 });
  await assert.rejects(PUB.editar(env, q.id, { cuando: Date.now() - 3600e3 }), /ya pasó/);
  await assert.rejects(PUB.editar(env, q.id, { redes: [] }), /al menos una red/);
});
