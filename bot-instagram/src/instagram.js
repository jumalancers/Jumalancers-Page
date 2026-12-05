// Llamadas a la API de Instagram con "inicio de sesión unificado" (graph.facebook.com).
// Siempre se usa el ID de la cuenta de Instagram en la ruta (no /me) y el token de usuario del sistema del portafolio.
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
  return post(`${API}/${igUserId}/messages`, token, { recipient: { id: destinatario }, message: armarMensaje(contenido) });
}

/** "Visto" y "escribiendo…" mientras el bot decide qué contestar. */
export function accion({ token, igUserId, destinatario, accion }) {
  return post(`${API}/${igUserId}/messages`, token, { recipient: { id: destinatario }, sender_action: accion });
}

/** DM privado a quien comentó (uno por comentario, dentro de 7 días). */
export function respuestaPrivada({ token, igUserId, comentarioId, ...contenido }) {
  return post(`${API}/${igUserId}/messages`, token, { recipient: { comment_id: comentarioId }, message: armarMensaje(contenido) });
}

/** Respuesta pública a un comentario. */
export function responderComentario({ token, comentarioId, texto }) {
  return post(`${API}/${comentarioId}/replies`, token, { message: texto });
}
