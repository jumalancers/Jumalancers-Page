// Llamadas a la API de Meta (graph.facebook.com) para Instagram ("inicio de sesión unificado") y Messenger.
// En la ruta va el ID de la cuenta que contesta: la de Instagram (token de usuario del sistema)
// o la página de Facebook (token de la página). Los mensajes tienen la misma forma en las dos.
export const API = "https://graph.facebook.com/v27.0";

async function post(url, token, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Instagram ${res.status}: ${JSON.stringify(data)}`);
  return data;
}

/** Arma el mensaje: texto normal, o plantilla con botones de link si hay enlaces. botones = respuestas rápidas. */
export function armarMensaje({ texto, botones, enlaces }) {
  const message = enlaces?.length
    ? { attachment: { type: "template", payload: { template_type: "button", text: texto, buttons: enlaces.map((e) => ({ type: "web_url", url: e.url, title: e.title })) } } }
    : { text: texto };
  if (botones?.length) message.quick_replies = botones.map((b) => ({ content_type: "text", title: b.title, payload: b.payload }));
  return message;
}

/** DM a un usuario (dentro de la ventana de 24 h). */
export function enviarMensaje({ token, igUserId, destinatario, ...contenido }) {
  return post(`${API}/${igUserId}/messages`, token, { recipient: { id: destinatario }, messaging_type: "RESPONSE", message: armarMensaje(contenido) });
}

/** "Visto" y "escribiendo…" mientras el bot decide qué contestar. */
export function accion({ token, igUserId, destinatario, accion }) {
  return post(`${API}/${igUserId}/messages`, token, { recipient: { id: destinatario }, sender_action: accion });
}

/** DM privado a quien comentó (uno por comentario, dentro de 7 días). */
export function respuestaPrivada({ token, igUserId, comentarioId, ...contenido }) {
  return post(`${API}/${igUserId}/messages`, token, { recipient: { comment_id: comentarioId }, message: armarMensaje(contenido) });
}

/** Respuesta pública a un comentario (Instagram: /replies; Facebook: /comments). */
export function responderComentario({ token, comentarioId, texto, facebook = false }) {
  return post(`${API}/${comentarioId}/${facebook ? "comments" : "replies"}`, token, { message: texto });
}
