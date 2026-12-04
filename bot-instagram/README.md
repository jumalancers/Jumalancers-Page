# Bot de Instagram de Jumalancers

Bot para la cuenta @jumalancers: respuestas fijas, y Jev (IA) solo para entender de qué tema le hablan. Corre como Worker de Cloudflare (gratis) y usa la API oficial de Instagram.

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

## Estado de la instalación
- Worker publicado: `https://jumalancers-bot-instagram.jumalancers.workers.dev` (webhook en `/webhook`).
- KV `BOT_KV` creada y el ID de Instagram (`17841479979724915`) ya están en `wrangler.toml`.

## Pasos que faltan

### 1. Instagram
- Configuración → Mensajes → Controles de mensajes → activa **Permitir acceso a los mensajes**.

### 2. App de Meta (developers.facebook.com)
Las apps nuevas usan la **API de Instagram con inicio de sesión unificado** (no la de "inicio de sesión con Instagram"): llamadas a `graph.facebook.com`, sin página de Facebook, con un token de usuario del sistema que no caduca.
1. Crear app con el caso de uso **"Administrar mensajes y contenido en Instagram"**, conectada desde el inicio al portafolio comercial **Jumalancers**.
2. Permisos: `instagram_basic`, `instagram_manage_messages`, `instagram_manage_comments`.
3. En **Roles**, invitar a @jumalancers como **evaluador de Instagram** y aceptar en instagram.com → Configuración → Permisos de sitios web → Apps y sitios web → Invitaciones de evaluador.
4. En **API setup with Unified login**: crear la configuración, **generar el token** (se muestra una sola vez) y copiar el **App Secret** de Configuración → Básica.

### 3. Secretos en Cloudflare (desde esta carpeta)
```bash
pnpm dlx wrangler secret put VERIFY_TOKEN   # una palabra secreta que inventas (la pides en el paso 4)
pnpm dlx wrangler secret put APP_SECRET     # App Secret de la app de Meta
pnpm dlx wrangler secret put IG_TOKEN       # token de usuario del sistema
```

### 4. Webhook (en la app de Meta)
- URL de devolución: `https://jumalancers-bot-instagram.jumalancers.workers.dev/webhook`
- Token de verificación: la palabra de `VERIFY_TOKEN`.
- Campos: **`messages`** y **`comments`**.
- Suscribir la cuenta: `POST https://graph.facebook.com/v27.0/17841479979724915/subscribed_apps?subscribed_fields=messages,comments&access_token=<IG_TOKEN>`.

### 5. Probar
Desde **otra** cuenta de Instagram: manda *hola*, *¿tienen descuentos?* y comenta **PÁGINA** en un post. Mira en vivo con `pnpm run logs`.

> Meta dice que los webhooks llegan a apps "publicadas o Live"; si en modo desarrollo no llegan, hay que publicar la app (pide una URL de política de privacidad).

## Mantenimiento
- **Token:** el de usuario del sistema no caduca. Deja de servir si quitas la app o mueves @jumalancers a otro portafolio; en ese caso genera otro y vuelve a cargar `IG_TOKEN`.
- **Pruebas:** `pnpm test` revisa la lógica sin tocar Instagram (palabras clave, Jev simulado, pausas, límites de 1000 bytes y 20 caracteres por botón, firma del webhook).
- **Publicar cambios:** `pnpm run deploy`.
- **Costo:** Workers y KV gratis para este volumen; Jev con créditos de AI Gateway; la API de Instagram no cobra.
