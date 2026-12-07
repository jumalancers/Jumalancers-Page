// Publicaciones programadas: el panel las guarda en la KV y el cron (cada 5 min) las sube a Instagram y Facebook.
// Cada red avanza por pasos entre corridas del cron, porque Meta procesa los videos con calma:
//   pendiente → contenedor (Meta procesa) → publicado | error.
// El contenedor de Instagram se crea hasta ANTICIPO antes de la hora, para que a la hora en punto ya esté
// procesado y se publique en esa misma corrida (las horas del panel van de 5 en 5 min, igual que el cron).
// TikTok no se publica por API (sin app aprobada sale privado): queda como "aviso" para subirlo a mano.
import { API } from "./instagram.js";

export const PREFIJO = "pub:";
const ARCH = "arch:";
const DIA = 86400;
export const MAX_ARCHIVO = 25 * 1024 * 1024; // límite de un valor de KV
export const ANTICIPO = 20 * 60 * 1000;

const nuevoId = () => crypto.randomUUID().replace(/-/g, "");

/** Guarda un archivo subido desde el panel y devuelve su clave (también es su ruta pública /archivo/<clave>). */
export async function guardarArchivo(env, cuerpo, tipo) {
  if (cuerpo.byteLength > MAX_ARCHIVO) throw new Error("El archivo pasa de 25 MB");
  const clave = nuevoId();
  await env.BOT_KV.put(ARCH + clave, cuerpo, { metadata: { tipo }, expirationTtl: 60 * DIA });
  return clave;
}

/** Sirve un archivo; acepta Range (bytes=a-b) para que el video se pueda adelantar en el navegador. */
export async function servirArchivo(env, clave, rango) {
  if (!/^[a-f0-9]{32}$/.test(clave)) return new Response("No encontrado", { status: 404 });
  const { value, metadata } = await env.BOT_KV.getWithMetadata(ARCH + clave, { type: "arrayBuffer" });
  if (!value) return new Response("No encontrado", { status: 404 });
  const h = { "Content-Type": metadata?.tipo || "application/octet-stream", "Cache-Control": "public, max-age=3600", "Accept-Ranges": "bytes" };
  const total = value.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(rango || "");
  if (m && (m[1] || m[2])) {
    let ini = m[1] ? Number(m[1]) : total - Number(m[2]);
    let fin = m[1] && m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
    ini = Math.max(0, ini);
    if (ini >= total || ini > fin) return new Response(null, { status: 416, headers: { ...h, "Content-Range": `bytes */${total}` } });
    return new Response(value.slice(ini, fin + 1), { status: 206, headers: { ...h, "Content-Range": `bytes ${ini}-${fin}/${total}` } });
  }
  return new Response(value, { headers: h });
}

/** Valida y guarda una publicación nueva. */
export async function crear(env, datos) {
  const redes = (datos.redes || []).filter((r) => ["instagram", "facebook", "tiktok"].includes(r));
  const archivos = (datos.archivos || []).filter((a) => a?.clave && a?.tipo);
  const cuando = Number(datos.cuando);
  if (!redes.length) throw new Error("Elige al menos una red");
  if (!archivos.length) throw new Error("Falta el video o las imágenes");
  if (!Number.isFinite(cuando)) throw new Error("Falta la fecha y hora");
  const videos = archivos.filter((a) => a.tipo.startsWith("video/"));
  if (videos.length && archivos.length > 1) throw new Error("Un reel lleva un solo video, sin imágenes");
  if (archivos.length > 10) throw new Error("Un carrusel lleva máximo 10 imágenes");
  const portada = datos.portada?.clave && /^image\/jpeg$/.test(datos.portada.tipo || "") ? { clave: datos.portada.clave, tipo: "image/jpeg" } : null;
  const colaboradores = (datos.colaboradores || []).map((c) => String(c).trim().replace(/^@/, "")).filter(Boolean).slice(0, 3);
  const pub = {
    id: nuevoId(),
    titulo: String(datos.titulo || "").slice(0, 80) || "Sin título",
    descripcion: String(datos.descripcion || "").slice(0, 2200),
    tipo: videos.length ? "reel" : archivos.length > 1 ? "carrusel" : "foto",
    archivos,
    colaboradores,
    ...(videos.length && portada ? { portada } : {}),
    cuando,
    creada: Date.now(),
    redes: Object.fromEntries(redes.map((r) => [r, { estado: r === "tiktok" ? "aviso" : "pendiente" }])),
  };
  await guardar(env, pub);
  return pub;
}

export const guardar = (env, pub) => env.BOT_KV.put(PREFIJO + pub.id, JSON.stringify(pub));
export async function leer(env, id) {
  const t = await env.BOT_KV.get(PREFIJO + id);
  return t ? JSON.parse(t) : null;
}
export async function listar(env) {
  const out = [];
  let cursor;
  do {
    const r = await env.BOT_KV.list({ prefix: PREFIJO, cursor });
    for (const k of r.keys) {
      const p = await leer(env, k.name.slice(PREFIJO.length));
      if (p) out.push(p);
    }
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  return out.sort((a, b) => a.cuando - b.cuando);
}
/** Edita una publicación que aún no sale: descripción, colaboradores, hora, redes y portada del reel. */
export async function editar(env, id, datos, ahora = Date.now()) {
  const p = await leer(env, id);
  if (!p) throw new Error("No existe");
  const hecha = Object.entries(p.redes).find(([, r]) => r.estado === "publicado" && !r.aMano);
  if (hecha) throw new Error("Ya se publicó en " + ({ instagram: "Instagram", facebook: "Facebook" })[hecha[0]] + "; ya no se puede editar");
  if (p.cuando <= ahora && Object.values(p.redes).some((r) => r.estado === "contenedor")) throw new Error("Se está publicando ahora mismo; espera unos minutos");
  if ("descripcion" in datos) p.descripcion = String(datos.descripcion || "").slice(0, 2200);
  if ("colaboradores" in datos) p.colaboradores = (datos.colaboradores || []).map((c) => String(c).trim().replace(/^@/, "")).filter(Boolean).slice(0, 3);
  if ("cuando" in datos) {
    const c = Number(datos.cuando);
    if (!Number.isFinite(c)) throw new Error("Falta la fecha y hora");
    if (c < ahora - 60 * 1000) throw new Error("Esa hora ya pasó");
    p.cuando = c;
  }
  if ("redes" in datos) {
    const redes = (datos.redes || []).filter((r) => ["instagram", "facebook", "tiktok"].includes(r));
    if (!redes.length) throw new Error("Elige al menos una red");
    p.redes = Object.fromEntries(redes.map((r) => [r, p.redes[r] || { estado: r === "tiktok" ? "aviso" : "pendiente" }]));
  }
  if ("portada" in datos && p.tipo === "reel") {
    const po = datos.portada;
    if (po === null) delete p.portada;
    else if (po?.clave && /^image\/jpeg$/.test(po.tipo || "")) p.portada = { clave: po.clave, tipo: "image/jpeg" };
  }
  // si Instagram ya tenía el contenedor listo, se rehace con los datos nuevos
  const ig = p.redes.instagram;
  if (ig && ig.estado === "contenedor") { ig.estado = "pendiente"; delete ig.contenedor; delete ig.desde; }
  for (const r of Object.values(p.redes)) if (r.estado === "error") { r.estado = "pendiente"; delete r.error; }
  delete p.avisado;
  await guardar(env, p);
  return p;
}

export async function borrar(env, id) {
  const p = await leer(env, id);
  if (!p) return;
  // un contenedor creado antes de la hora no publica nada si se borra; solo estorba borrar a media publicación
  if (p.cuando <= Date.now() && Object.values(p.redes).some((r) => r.estado === "contenedor")) throw new Error("Se está publicando ahora mismo; espera unos minutos");
  await env.BOT_KV.delete(PREFIJO + id);
}

// ---------- llamadas a Meta ----------
async function graph(ruta, token, { method = "GET", body } = {}) {
  const res = await fetch(`${API}/${ruta}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) throw new Error(data.error?.error_user_msg || data.error?.message || `Meta ${res.status}`);
  return data;
}

const urlDe = (base, a) => `${base}/archivo/${a.clave}`;

/** Instagram: crea el contenedor (y los hijos del carrusel). */
async function igContenedor(env, token, pub, base) {
  const ig = env.IG_USER_ID;
  const colab = pub.colaboradores.length ? { collaborators: pub.colaboradores } : {};
  if (pub.tipo === "reel") {
    const r = await graph(`${ig}/media`, token, { method: "POST", body: { media_type: "REELS", video_url: urlDe(base, pub.archivos[0]), caption: pub.descripcion, share_to_feed: true, ...(pub.portada ? { cover_url: urlDe(base, pub.portada) } : {}), ...colab } });
    return r.id;
  }
  if (pub.tipo === "foto") {
    const r = await graph(`${ig}/media`, token, { method: "POST", body: { image_url: urlDe(base, pub.archivos[0]), caption: pub.descripcion, ...colab } });
    return r.id;
  }
  const hijos = [];
  for (const a of pub.archivos) hijos.push((await graph(`${ig}/media`, token, { method: "POST", body: { image_url: urlDe(base, a), is_carousel_item: true } })).id);
  const r = await graph(`${ig}/media`, token, { method: "POST", body: { media_type: "CAROUSEL", children: hijos, caption: pub.descripcion, ...colab } });
  return r.id;
}

/** Instagram: si Meta terminó de procesar, publica. Devuelve el enlace o null si sigue procesando. */
async function igPublicar(env, token, contenedor) {
  const s = await graph(`${contenedor}?fields=status_code,status`, token);
  if (s.status_code === "ERROR" || s.status_code === "EXPIRED") throw new Error(`Instagram no pudo procesar el archivo: ${s.status || s.status_code}`);
  if (s.status_code !== "FINISHED") return null;
  const r = await graph(`${env.IG_USER_ID}/media_publish`, token, { method: "POST", body: { creation_id: contenedor } });
  const m = await graph(`${r.id}?fields=permalink`, token).catch(() => ({}));
  return m.permalink || `https://www.instagram.com/`;
}

/** Facebook: publica de una vez (Meta procesa el video por su lado). Devuelve el enlace. */
async function fbPublicar(env, token, pub, base) {
  const pg = env.FB_PAGE_ID;
  if (pub.tipo === "reel") {
    const ini = await graph(`${pg}/video_reels`, token, { method: "POST", body: { upload_phase: "start" } });
    const sub = await fetch(`https://rupload.facebook.com/video-upload/v27.0/${ini.video_id}`, {
      method: "POST",
      headers: { Authorization: `OAuth ${token}`, file_url: urlDe(base, pub.archivos[0]) },
    });
    const sd = await sub.json().catch(() => ({}));
    if (!sub.ok || sd.success === false) throw new Error(`Facebook no recibió el video: ${JSON.stringify(sd).slice(0, 200)}`);
    await graph(`${pg}/video_reels`, token, { method: "POST", body: { upload_phase: "finish", video_id: ini.video_id, video_state: "PUBLISHED", description: pub.descripcion } });
    if (pub.portada) await fbPortada(env, token, ini.video_id, pub.portada).catch((e) => console.error("portada fb", e.message));
    return `https://www.facebook.com/reel/${ini.video_id}`;
  }
  if (pub.tipo === "foto") {
    const r = await graph(`${pg}/photos`, token, { method: "POST", body: { url: urlDe(base, pub.archivos[0]), message: pub.descripcion } });
    return `https://www.facebook.com/${r.post_id || r.id}`;
  }
  const fotos = [];
  for (const a of pub.archivos) fotos.push((await graph(`${pg}/photos`, token, { method: "POST", body: { url: urlDe(base, a), published: false } })).id);
  const r = await graph(`${pg}/feed`, token, { method: "POST", body: { message: pub.descripcion, attached_media: fotos.map((id) => ({ media_fbid: id })) } });
  return `https://www.facebook.com/${r.id}`;
}

/** Facebook: pone la portada elegida al reel (si falla, el reel ya quedó publicado con la de Facebook). */
async function fbPortada(env, token, videoId, portada) {
  const img = await env.BOT_KV.get(ARCH + portada.clave, { type: "arrayBuffer" });
  if (!img) return;
  const f = new FormData();
  f.append("source", new Blob([img], { type: "image/jpeg" }), "portada.jpg");
  f.append("is_preferred", "true");
  const r = await fetch(`${API}/${videoId}/thumbnails`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: f });
  if (!r.ok) throw new Error(`Meta ${r.status}`);
}

/** Tokens con permiso de publicar: PUBLICAR_TOKEN (usuario del sistema) o, si no hay, los del bot. */
export async function tokens(env, tokenPagina) {
  const ig = env.PUBLICAR_TOKEN || env.IG_TOKEN;
  let fb = null;
  if (env.PUBLICAR_TOKEN && env.FB_PAGE_ID) {
    const d = await graph(`${env.FB_PAGE_ID}?fields=access_token`, env.PUBLICAR_TOKEN).catch(() => ({}));
    fb = d.access_token || null;
  }
  return { ig, fb: fb || (await tokenPagina(env)) };
}

/** Revisa que los tokens de publicar sirvan: permisos, cuenta de IG, página y cupo diario de IG. No muestra tokens. */
export async function revisar(env, tokenPagina) {
  const r = { usa: env.PUBLICAR_TOKEN ? "PUBLICAR_TOKEN" : "tokens del bot (falta PUBLICAR_TOKEN)" };
  const tk = await tokens(env, tokenPagina);
  const probar = async (nombre, f) => { try { r[nombre] = await f(); } catch (e) { r[nombre] = { error: e.message }; } };
  if (env.PUBLICAR_TOKEN) {
    await probar("permisos", async () => {
      const d = await graph(`debug_token?input_token=${encodeURIComponent(env.PUBLICAR_TOKEN)}`, env.PUBLICAR_TOKEN);
      const faltan = ["instagram_basic", "instagram_content_publish", "pages_manage_posts"].filter((x) => !(d.data?.scopes || []).includes(x));
      return { valido: d.data?.is_valid, caduca: d.data?.expires_at ? new Date(d.data.expires_at * 1000).toISOString() : "nunca", faltan };
    });
  }
  await probar("instagram", () => graph(`${env.IG_USER_ID}?fields=username`, tk.ig));
  await probar("cupoInstagram", () => graph(`${env.IG_USER_ID}/content_publishing_limit?fields=quota_usage,config`, tk.ig));
  await probar("facebook", () => graph(`${env.FB_PAGE_ID}?fields=name`, tk.fb));
  r.facebookConTokenDePublicar = !!(env.PUBLICAR_TOKEN && tk.fb);
  return r;
}

/** Foto y nombre de la cuenta de Instagram para el panel (se guarda 6 h; las URLs de foto de Meta caducan). */
export async function perfil(env, tokenPagina) {
  const guardado = await env.BOT_KV.get("panel:perfil");
  if (guardado) return JSON.parse(guardado);
  const tk = await tokens(env, tokenPagina);
  const d = await graph(`${env.IG_USER_ID}?fields=username,name,profile_picture_url`, tk.ig);
  const p = { username: d.username, nombre: d.name || "", foto: d.profile_picture_url || "" };
  await env.BOT_KV.put("panel:perfil", JSON.stringify(p), { expirationTtl: 6 * 3600 });
  return p;
}

/**
 * Busca una cuenta por usuario exacto (Business Discovery). Meta solo deja ver cuentas de empresa o creador;
 * una personal no aparece, pero igual se le puede invitar como colaboradora si es pública.
 */
export async function buscarCuenta(env, tokenPagina, usuario) {
  const u = String(usuario || "").trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9._]{1,30}$/.test(u)) return { encontrada: false };
  const tk = await tokens(env, tokenPagina);
  try {
    const d = await graph(`${env.IG_USER_ID}?fields=business_discovery.username(${u}){username,name,profile_picture_url,followers_count}`, tk.ig);
    const b = d.business_discovery || {};
    return { encontrada: true, username: b.username || u, nombre: b.name || "", foto: b.profile_picture_url || "", seguidores: b.followers_count ?? null };
  } catch (e) {
    return { encontrada: false, username: u, motivo: e.message };
  }
}

/**
 * Avanza las publicaciones que ya tocan (o todas las de `soloId`). Se llama desde el cron y desde "Publicar ahora".
 * base = origen público del Worker, para que Meta descargue los archivos.
 */
export async function avanzar(env, base, tokenPagina, { soloId, ahora = Date.now() } = {}) {
  const lista = soloId ? [await leer(env, soloId)].filter(Boolean) : await listar(env);
  const activa = (p) => Object.values(p.redes).some((r) => r.estado === "pendiente" || r.estado === "contenedor");
  const toca = lista.filter((p) => (activa(p) && (soloId || p.cuando <= ahora || (p.redes.instagram?.estado === "pendiente" && p.cuando - ahora <= ANTICIPO))) || faltaCorreo(p, ahora));
  if (!toca.length) return [];
  const tk = await tokens(env, tokenPagina);
  for (const pub of toca) {
    // candado: el cron y "Publicar ahora" no deben trabajar la misma publicación a la vez (doble post)
    const candado = `candado:${pub.id}`;
    if (await env.BOT_KV.get(candado)) continue;
    await env.BOT_KV.put(candado, "1", { expirationTtl: 120 });
    const yaEsHora = soloId || pub.cuando <= ahora;
    const ig = pub.redes.instagram;
    if (ig && (ig.estado === "pendiente" || ig.estado === "contenedor")) {
      try {
        if (ig.estado === "pendiente") Object.assign(ig, { estado: "contenedor", contenedor: await igContenedor(env, tk.ig, pub, base), desde: Date.now() });
        // antes de la hora solo se prepara: Meta procesa el video y a la hora se publica sin esperar
        const enlace = yaEsHora ? await igPublicar(env, tk.ig, ig.contenedor) : null;
        if (enlace) Object.assign(ig, { estado: "publicado", enlace, en: Date.now() });
        else if (yaEsHora && Date.now() - Math.max(ig.desde, pub.cuando) > 60 * 60 * 1000) throw new Error("Instagram tardó más de 1 hora en procesar el archivo");
      } catch (e) {
        Object.assign(ig, { estado: "error", error: e.message });
      }
    }
    const fb = pub.redes.facebook;
    if (yaEsHora && fb && fb.estado === "pendiente") {
      try {
        if (!tk.fb) throw new Error("No hay token de la página de Facebook");
        Object.assign(fb, { estado: "publicado", enlace: await fbPublicar(env, tk.fb, pub, base), en: Date.now() });
      } catch (e) {
        Object.assign(fb, { estado: "error", error: e.message });
      }
    }
    // ya terminó: te llega un correo con el resultado y, si toca, lo que tienes que subir a TikTok
    if (yaEsHora && !activa(pub) && !pub.avisado) {
      pub.avisado = Date.now();
      try {
        if (await avisarCorreo(env, pub, base)) pub.correo = "enviado";
      } catch (e) {
        pub.correo = "error: " + e.message;
      }
    }
    await guardar(env, pub);
    await env.BOT_KV.delete(candado);
  }
  return toca;
}

// solo publicaciones recientes: al estrenar esto no deben llegar correos de todo lo viejo
const faltaCorreo = (p, ahora) => !p.avisado && p.cuando <= ahora && ahora - p.cuando < 2 * 60 * 60 * 1000;

const escHtml = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const NOMBRE = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" };

/** Arma el correo de aviso: asunto y HTML. */
export function correoDe(pub, base) {
  const tt = pub.redes.tiktok?.estado === "aviso";
  const fallas = Object.entries(pub.redes).filter(([, r]) => r.estado === "error");
  const asunto = fallas.length
    ? `Falló ${fallas.map(([r]) => NOMBRE[r]).join(" y ")}: ${pub.titulo}`
    : tt ? `Súbelo a TikTok: ${pub.titulo}` : `Publicado: ${pub.titulo}`;
  const filas = Object.entries(pub.redes).map(([r, d]) => {
    const txt = d.estado === "publicado" ? (d.enlace ? `<a href="${escHtml(d.enlace)}">Publicado ✓</a>` : "Publicado ✓")
      : d.estado === "error" ? `<b style="color:#b4232a">Falló:</b> ${escHtml(d.error || "")}`
      : d.estado === "aviso" ? "<b>Te toca subirlo a ti</b>" : escHtml(d.estado);
    return `<tr><td style="padding:6px 12px 6px 0"><b>${NOMBRE[r]}</b></td><td style="padding:6px 0">${txt}</td></tr>`;
  }).join("");
  const descargas = pub.archivos.map((a, i) => `<a href="${base}/archivo/${a.clave}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;border-radius:8px;background:#1f8f7a;color:#fff;text-decoration:none;font-weight:600">Descargar${pub.archivos.length > 1 ? " " + (i + 1) : ""}</a>`).join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1c2420;max-width:560px">
<h2 style="margin:0 0 12px">${escHtml(pub.titulo)}</h2>
<table style="border-collapse:collapse;margin-bottom:16px">${filas}</table>
${tt ? `<h3 style="margin:16px 0 8px">Para TikTok</h3><p style="margin:0 0 8px">Descarga ${pub.archivos.length > 1 ? "las imágenes (súbelas en modo foto, en este orden)" : "el archivo"} y copia la descripción:</p>${descargas}` : ""}
${tt || fallas.length ? `<pre style="white-space:pre-wrap;font-family:Arial,sans-serif;background:#f4efe7;border-radius:8px;padding:12px">${escHtml(pub.descripcion)}</pre>` : ""}
<p><a href="${base}/panel">Abrir el panel</a>${tt ? " · cuando lo subas, márcalo como «Ya lo subí»" : ""}</p></div>`;
  return { asunto, html };
}

/** Manda el aviso por EmailJS (servicio de Gmail). Sin configurar, no hace nada. */
export async function avisarCorreo(env, pub, base) {
  if (!env.EMAILJS_SERVICIO || !env.EMAILJS_PLANTILLA || !env.EMAILJS_PUBLICA || !env.EMAILJS_PRIVADA) return false;
  const { asunto, html } = correoDe(pub, base);
  const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ service_id: env.EMAILJS_SERVICIO, template_id: env.EMAILJS_PLANTILLA, user_id: env.EMAILJS_PUBLICA, accessToken: env.EMAILJS_PRIVADA, template_params: { asunto, html } }),
  });
  if (!r.ok) throw new Error(`EmailJS ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return true;
}

/** Vuelve a dejar en "pendiente" las redes que fallaron, para reintentar. */
export async function reintentar(env, id) {
  const pub = await leer(env, id);
  if (!pub) throw new Error("No existe");
  for (const r of Object.values(pub.redes)) if (r.estado === "error") { r.estado = "pendiente"; delete r.error; delete r.contenedor; }
  await guardar(env, pub);
  return pub;
}

/** Marca TikTok como subido a mano. */
export async function tiktokListo(env, id) {
  const pub = await leer(env, id);
  if (pub?.redes.tiktok) { pub.redes.tiktok = { estado: "publicado", en: Date.now(), aMano: true }; await guardar(env, pub); }
  return pub;
}
