# Bot de Instagram y Facebook de Jumalancers

Bot para @jumalancers en Instagram y la página Jumalancers en Facebook (Messenger y comentarios): respuestas fijas, y Jev (IA) solo para entender de qué tema le hablan. Corre como Worker de Cloudflare (gratis) y usa la API oficial de Instagram.

## Qué hace

| Pasa esto | El bot hace esto |
|---|---|
| Alguien comenta **PÁGINA**, *precio*, *info* o *cotizar* en un post | Contesta el comentario en público y le manda un DM privado con los planes y el cotizador (Instagram permite 1 por comentario, hasta 7 días después) |
| Alguien te escribe por DM (*hola*, *precios*, *proyectos*, *cotizar*…) | Responde con la opción y un menú de botones: Precios · Preguntas frecuentes · Ver proyectos · Cotizar · Hablar con alguien |
| Preguntan algo en sus palabras (*¿tienen descuentos?*, *¿cuánto tarda?*, *¿aceptan tarjeta?*, *¿cómo funciona?*) | Contesta la pregunta frecuente que corresponde: tiempos, qué incluye, pagos, descuentos, mantenimiento, SEO, idiomas, sistemas, proceso, ubicación |
| Tocan **Hablar con alguien** | Avisa que les contestas tú y **se calla 24 h** con esa persona |
| Tú contestas a mano en un chat | El bot lo detecta y **se calla 24 h** con esa persona |
| Escriben algo que no entiende | Manda el menú una vez; si siguen platicando, no vuelve a meterse en 12 h |

Los textos, los temas de Jev, las palabras clave y los botones están en **`src/respuestas.js`**. Cámbialos ahí, corre `pnpm test` y publica con `pnpm run deploy`.

## Cómo decide qué contestar
1. Si tocaron un botón, responde esa opción.
2. Si no, **Jev** (modelo de TypeSafe en Cloudflare Workers AI) elige el tema del mensaje entre los de `TEMAS_IA`. Jev solo elige el tema; la respuesta siempre es el texto fijo de `OPCIONES`, así que no inventa precios ni descuentos.
3. Si Jev duda (confianza menor a `IA_CONFIANZA_MINIMA`, 0.6), falla o no hay créditos, se usan las palabras clave de `PALABRAS_DM`.
4. Si nada coincide, manda el menú con "Hablar con alguien".

Jev se paga con créditos prepagados de AI Gateway (Cloudflare → AI → AI Gateway → *Credits*): unos 830 tokens por mensaje, alrededor de $0.00003 USD.

## Estado de la instalación (funcionando desde el 2026-12-05)
- Worker: `https://jumalancers-bot-instagram.jumalancers.workers.dev` (webhook en `/webhook`).
- App de Meta **Jumalancers Bot** (ID `1743969830409398`, portafolio Jumalancers), **publicada (modo Live)**. En modo desarrollo Facebook no manda los comentarios de la página.
- Ojo: en el portafolio hay **dos apps llamadas "Jumalancers Bot"**. La buena es la que ofrece los permisos `pages_*` e `instagram_*` al generar tokens; la otra es una app vieja.
- Instagram: cuenta `17841479979724915`, suscrita a `messages` y `comments`.
- Facebook: página `1034402563078691`, suscrita a `feed`, `messages` y `message_echoes`.

### Secretos (se cargan desde esta carpeta con `pnpm dlx wrangler secret put <NOMBRE>`)
| Secreto | Qué es |
|---|---|
| `VERIFY_TOKEN` | Palabra secreta del webhook (la misma que está en la app de Meta) |
| `APP_SECRET` | App Secret (Configuración → Básica) |
| `IG_TOKEN` | Token de usuario del sistema de "API setup with Unified login" (Instagram, no caduca) |
| `FB_SYSTEM_TOKEN` | Token del usuario del sistema **Bot Jumalancers** (business.facebook.com → Usuarios del sistema), sin caducidad, con `pages_show_list`, `pages_messaging`, `pages_manage_metadata`, `pages_read_engagement`, `pages_read_user_content`, `pages_manage_engagement`. El bot saca de él el token de la página y lo guarda 12 h en la KV |
| `FB_PAGE_TOKEN` | Respaldo. El botón "Generar" de Messenger solo da `pages_messaging`: sirve para DMs, **no para comentarios** |

### Revisar la conexión con Meta
```bash
curl -s https://jumalancers-bot-instagram.jumalancers.workers.dev/diagnostico -H "x-verify: <VERIFY_TOKEN>"
```
Dice qué permisos tiene el token de la página, a qué está suscrita la página y la cuenta de Instagram, y si puede leer comentarios. No muestra tokens. Con `?suscribir=1` vuelve a suscribir la página a `feed`, `messages` y `message_echoes`.

En los registros (`pnpm run logs`) cada comentario o cambio deja una línea como `cambio facebook feed comment add otra persona con palabra clave`, para ver qué llegó y por qué se contestó o no.

## Mantenimiento
- **Tokens:** los de usuario del sistema no caducan. Dejan de servir si quitas la app, revocas los tokens o mueves la cuenta o la página a otro portafolio; en ese caso genera otro y vuelve a cargar `IG_TOKEN` o `FB_SYSTEM_TOKEN`.
- **Pruebas:** `pnpm test` revisa la lógica sin tocar Instagram (palabras clave, Jev simulado, pausas, límites de 1000 bytes y 20 caracteres por botón, firma del webhook).
- **Publicar cambios:** `pnpm run deploy`.
- **Costo:** Workers y KV gratis para este volumen; Jev con créditos de AI Gateway; la API de Instagram no cobra.
