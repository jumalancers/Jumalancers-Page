# Revisión de la app de Meta (para que el bot conteste a todos)

Sin esto, el bot solo contesta a quien tiene rol en la app. Con mensajes de otras personas, Meta responde:
"Cannot message users who are not admins, developers or testers of the app until pages_messaging permission is reviewed".

## Orden de los pasos
1. **Verificación del negocio**: enviada el 2026-12-05 con la constancia de situación fiscal (Meta tarda ~2 días hábiles).
   Se revisa en business.facebook.com → Configuración → Centro de seguridad.
2. Cuando esté **verificada**: en developers.facebook.com → Jumalancers Bot, subir el **ícono** (`icono-1024.png`, en Configuración → Básica).
3. En **Casos de uso → Permisos y funciones**, en cada permiso de abajo: **Acciones → Agregar a la revisión de la app**.
   La primera vez Meta pide hacerte **proveedor de tecnología** (no se puede deshacer; solo agrega requisitos de seguridad de datos).
4. Grabar los 2 videos (guion abajo) y llenar cada permiso con su texto.
5. **Enviar a revisión**. Meta tarda de 1 a 7 días. Si rechaza, dice por qué; se corrige y se reenvía.

## Permisos que se piden

| Caso de uso | Permiso | Video |
|---|---|---|
| Instagram | `instagram_basic` | 1 |
| Instagram | `instagram_manage_messages` | 1 |
| Instagram | `instagram_manage_comments` | 1 |
| Messenger | `pages_messaging` | 2 |
| Messenger / Página | `pages_manage_metadata` | 2 |
| Messenger / Página | `pages_read_engagement` | 2 |
| Página | `pages_read_user_content` | 2 |
| Página | `pages_manage_engagement` | 2 |
| Messenger / Página | `pages_show_list` | 2 |

No pedir otros (business_management, ads, email…): cada permiso de más es una razón más para rechazar.

## Textos (en inglés) para "How will your app use this permission?"

Pega el texto de cada permiso tal cual.

**instagram_basic**
> Jumalancers is a web design studio. Our app is an automated assistant for our own Instagram business account (@jumalancers). We use instagram_basic to read our own account's ID and profile so the assistant can identify which account receives messages and comments. We only access our own business account; the app is not offered to other businesses.

**instagram_manage_messages**
> People who message our Instagram account (@jumalancers) get an instant reply from our automated assistant with pre-written answers about our web design services: prices, timelines, payment options, our portfolio and a quote form. Replies include quick-reply buttons and links to our website. If the person taps "Talk to someone" or our team replies manually, the assistant stops for 24 hours so a human can take over. We only reply to people who wrote to us first, within the 24-hour messaging window, and we never send promotional messages on our own.

**instagram_manage_comments**
> When someone comments a keyword such as "info", "precio" or "página" on one of our own Instagram posts or reels, the assistant replies publicly to that comment ("We sent you the info by DM") and sends one private reply to that person with our plans and a link to our quote form. We only read and reply to comments on our own account's media, only once per comment.

**pages_messaging**
> People who message our Facebook Page (Jumalancers) on Messenger get an instant reply from our automated assistant with pre-written answers about our web design services: prices, timelines, payment options, portfolio and a quote form, with quick-reply buttons and website links. When someone comments a keyword on our Page posts, we send them one private reply with the requested information. If the person asks for a human, or our team replies manually, the assistant pauses for 24 hours. We only message people who contacted us first, within the standard messaging window.

**pages_manage_metadata**
> We use pages_manage_metadata to subscribe our own Facebook Page (Jumalancers) to the webhooks our assistant needs: messages, message_echoes (to detect when our team replies manually and pause the assistant) and feed (to detect new comments on our posts).

**pages_read_engagement**
> We use pages_read_engagement to read our own Page's posts and the comments on them, so the assistant can see which post a comment belongs to and verify it is a new comment from a person (not from our own Page) before replying.

**pages_read_user_content**
> We use pages_read_user_content to read the text of comments people leave on our own Page's posts, so the assistant can detect keywords like "info" or "precio" and reply with the requested information.

**pages_manage_engagement**
> When someone comments a keyword on one of our Page's posts, the assistant replies publicly to that comment once ("We sent you the info by message") so the person knows to check Messenger. We only reply on our own Page's posts.

**pages_show_list**
> We use pages_show_list to get the list of Pages managed by our business so our assistant can obtain the access token of our own Page (Jumalancers) through our system user. We only use our own Page.

## Guion de los videos

Reglas de Meta: que se vea el flujo completo de principio a fin, que sea legible, sin cortes raros, y con **texto en inglés** en pantalla (los mensajes del bot están en español; basta con poner subtítulos cortos en inglés con CapCut o similar). No necesitas salir tú ni hablar. 1–3 minutos cada uno. Graba en la computadora (pantalla completa) o en el celular.

Para grabar, usa una cuenta que **tenga rol en la app** (la tuya personal), porque es la única a la que el bot puede contestar antes de la aprobación. Antes de grabar, no contestes tú a mano en esos chats (el bot se pausaría 24 h).

### Video 1: Instagram (`instagram_basic`, `instagram_manage_messages`, `instagram_manage_comments`)
| Paso | Qué haces | Subtítulo en inglés |
|---|---|---|
| 1 | Abre Instagram con tu cuenta personal y entra al perfil @jumalancers | "A customer visits our business account @jumalancers" |
| 2 | Toca **Enviar mensaje** y escribe `hola` | "The customer sends a message" |
| 3 | Espera la respuesta con el menú de botones | "Our assistant replies instantly with a menu (quick replies)" |
| 4 | Toca **Precios** | "The customer taps 'Prices'" |
| 5 | Muestra la respuesta con los botones de enlace y toca **Ver planes** (abre jumalancers.com) | "The reply includes links to our website" |
| 6 | Escribe `¿tienen descuentos?` | "Free-text questions get the matching pre-written answer" |
| 7 | Toca **Hablar con alguien** | "If the customer asks for a human, the assistant stops for 24 hours" |
| 8 | Ve a una publicación o reel de @jumalancers y comenta `info` | "A customer comments the keyword 'info' on our post" |
| 9 | Muestra la respuesta pública al comentario | "The assistant replies to the comment publicly" |
| 10 | Abre los mensajes y muestra el mensaje privado con los botones | "…and sends one private reply with our plans and quote form" |

### Video 2: Facebook (`pages_messaging`, `pages_manage_metadata`, `pages_read_engagement`, `pages_read_user_content`, `pages_manage_engagement`, `pages_show_list`)
| Paso | Qué haces | Subtítulo en inglés |
|---|---|---|
| 1 | Con tu perfil personal, abre la página **Jumalancers** en Facebook | "A customer visits our Facebook Page" |
| 2 | Toca **Enviar mensaje** y escribe `hola` | "The customer sends a Messenger message" |
| 3 | Muestra la respuesta con el menú | "Our assistant replies instantly with a menu" |
| 4 | Toca **Precios** y muestra los botones de enlace | "Replies include links to our website" |
| 5 | Escribe `¿cuánto tarda?` | "Free-text questions get the matching answer" |
| 6 | Ve a una publicación de la página y comenta `info` | "A customer comments 'info' on our Page post" |
| 7 | Muestra la respuesta pública al comentario | "The assistant replies to the comment (pages_manage_engagement)" |
| 8 | Abre Messenger y muestra el mensaje privado | "…and sends one private reply on Messenger (pages_messaging)" |
| 9 | (Opcional) Entra a la bandeja de Meta Business Suite de la página y muestra la conversación | "Our team sees every conversation in the Page inbox" |

## Datos de la app (ya están listos)
- Política de privacidad: https://jumalancers.com/privacidad/
- Eliminación de datos: misma página, sección "Cómo pedir que borremos tus datos".
- Categoría y dominio: ya configurados en Configuración → Básica.
- Ícono: `icono-1024.png` (falta subirlo).
