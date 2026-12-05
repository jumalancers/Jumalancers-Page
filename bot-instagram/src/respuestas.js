// Respuestas del bot de Instagram de Jumalancers.
// Este es el archivo para editar textos, temas de Jev, palabras clave y botones.
// Los datos salen de jumalancers.com (src/data/i18n/faq.js y plans.js): si cambias precios allá, cámbialos aquí.
// Límites de Instagram: mensaje de texto hasta 1000 bytes; con enlaces, 640 caracteres y 3 enlaces; 13 botones de 20 caracteres.

const SITIO = "https://jumalancers.com";
const WHATSAPP = "https://wa.me/526644257324";

// ───────────────────────── Comentarios en posts ─────────────────────────

// Palabras que activan la respuesta en COMENTARIOS (sin acentos y en minúsculas; palabra completa).
export const PALABRAS_COMENTARIO = ["pagina", "paginas", "precio", "precios", "info", "informacion", "cotizar", "cotizacion"];

// Respuesta pública al comentario. Se elige una al azar para que no se vea repetido.
export const RESPUESTAS_PUBLICAS = [
  "¡Listo! Te mandamos la info por mensaje directo 📩",
  "¡Gracias por comentar! Revisa tus mensajes, ahí va la info 💬",
  "Te escribimos por DM con los detalles 🙌",
];

// ───────────────────────── Enlaces (botones que se tocan) ─────────────────────────
// Instagram no vuelve clickeables los links escritos en mensajes del bot, así que van como botones.
// Máximo 3 por mensaje y 20 caracteres por título.
const L = {
  planes: { title: "Ver planes", url: `${SITIO}/#plans` },
  cotizador: { title: "Cotizar en 1 minuto", url: `${SITIO}/#quote` },
  portafolio: { title: "Ver portafolio", url: `${SITIO}/#portfolio` },
  jman: { title: "JM & AN Abogados", url: `${SITIO}/proyectos/jm-an-abogados/` },
  waldo: { title: "Waldo Distribuciones", url: `${SITIO}/proyectos/waldo-distribuciones/` },
  proceso: { title: "Ver el proceso", url: `${SITIO}/proceso/` },
  whatsapp: { title: "Abrir WhatsApp", url: WHATSAPP },
  sitio: { title: "Ir a jumalancers.com", url: SITIO },
};

// DM privado que recibe quien comentó (Instagram permite uno por comentario, dentro de 7 días).
export const DM_POR_COMENTARIO = {
  enlaces: [L.planes, L.cotizador, L.portafolio],
  texto: `¡Hola! Gracias por comentar 🙌

Somos Jumalancers: hacemos páginas web y sistemas para negocios en México y EE. UU.

💻 Starter · 1 página
$10,999 MXN

💻 Business · 2 a 3 páginas
$21,999 MXN

💻 Premium · 4 a 6 páginas
$36,999 MXN

Incluyen dominio, hosting y correos el primer año.

¿Dudas? Escríbenos aquí: tiempos, pagos, qué incluye…`,
};

// Se manda después de un mensaje con enlaces solo si Instagram no acepta botones y enlaces juntos.
export const MENSAJE_MAS = "¿Te ayudo con algo más? 👇";

// ───────────────────────── Menús de botones ─────────────────────────
// payload = la opción de OPCIONES que se responde al tocar el botón.

export const BOTONES = {
  menu: [
    { title: "Precios", payload: "PRECIOS" },
    { title: "Preguntas frecuentes", payload: "FAQ" },
    { title: "Ver proyectos", payload: "PROYECTOS" },
    { title: "Cotizar", payload: "COTIZAR" },
    { title: "Hablar con alguien", payload: "HUMANO" },
  ],
  faq: [
    { title: "Cómo funciona", payload: "PROCESO" },
    { title: "Tiempos de entrega", payload: "TIEMPOS" },
    { title: "Qué incluye", payload: "INCLUYE" },
    { title: "Formas de pago", payload: "PAGO" },
    { title: "Descuentos", payload: "DESCUENTOS" },
    { title: "Después de entregar", payload: "MANTENIMIENTO" },
    { title: "Google y SEO", payload: "SEO" },
    { title: "Inglés / bilingüe", payload: "IDIOMAS" },
    { title: "Sistemas y apps", payload: "SISTEMAS" },
    { title: "Hablar con alguien", payload: "HUMANO" },
  ],
  despuesDeRespuesta: [
    { title: "Otra pregunta", payload: "FAQ" },
    { title: "Cotizar", payload: "COTIZAR" },
    { title: "Hablar con alguien", payload: "HUMANO" },
  ],
};

export const MENSAJE_NO_ENTENDI = `No tengo esa respuesta todavía 😅

Puedo ayudarte con precios, tiempos, formas de pago, qué incluye, descuentos o cómo trabajamos.

Elige una opción 👇 o toca “Hablar con alguien” y te contesta el equipo.`;

// ───────────────────────── Respuestas ─────────────────────────
// texto: lo que se manda (con enlaces, máximo 640 caracteres).
// botones: "menu" | "faq" | "despuesDeRespuesta" | sin botones.
// enlaces: hasta 3 botones de link (de L, arriba).
// pausar: true → el bot deja de responderle a esa persona por 24 h (para que contestes tú).

export const OPCIONES = {
  MENU: {
    botones: "menu",
    texto: `¡Hola! 👋 Soy el asistente de Jumalancers.

Hacemos páginas web y sistemas para negocios.

¿Con qué te ayudo? 👇`,
  },

  FAQ: { botones: "faq", texto: "¿Qué te gustaría saber? 👇" },

  PRECIOS: {
    botones: "despuesDeRespuesta",
    enlaces: [L.planes, L.cotizador],
    texto: `💰 Planes con precio cerrado (pago único)

💻 Starter · 1 página
$10,999 MXN / $599 USD

💻 Business · 2 a 3 páginas
$21,999 MXN / $1,199 USD

💻 Premium · 4 a 6 páginas
$36,999 MXN / $1,999 USD

⚙️ Sistemas o 7+ páginas
Desde $54,999 MXN / $2,999 USD

✅ Incluyen diseño a tu medida, dominio, hosting, SSL y correos el primer año.`,
  },

  PROYECTOS: {
    botones: "despuesDeRespuesta",
    enlaces: [L.jman, L.waldo, L.portafolio],
    texto: `Algunos de nuestros proyectos 👇

⚖️ JM & AN Abogados
Sitio bilingüe para despacho

📦 Waldo Distribuciones
Catálogo y sistema de cotizaciones

🚚 Jaka Express
Sitio para empresa de logística`,
  },

  COTIZAR: {
    botones: "despuesDeRespuesta",
    enlaces: [L.cotizador, L.whatsapp],
    texto: `Tienes 2 opciones:

1️⃣ Usa nuestro cotizador, te da tu precio en 1 minuto.

2️⃣ Cuéntanos por aquí qué negocio tienes y qué necesitas, y te mandamos una propuesta.

También estamos en WhatsApp 📱`,
  },

  PROCESO: {
    botones: "despuesDeRespuesta",
    enlaces: [L.proceso],
    texto: `Así trabajamos (todo por WhatsApp o correo):

1️⃣ Conocemos tu negocio y a quién quieres atraer.

2️⃣ Definimos secciones y estilo con tu marca.

3️⃣ Construimos tu sitio y te damos un enlace privado para ver el avance.

4️⃣ Rondas de revisión y lo publicamos con dominio y SSL.

5️⃣ Seguimos contigo para cambios y mejoras.`,
  },

  TIEMPOS: {
    botones: "despuesDeRespuesta",
    texto: `⏱️ Tiempos de entrega (días hábiles)

💻 Starter: 7 a 10 días
2 rondas de revisión

💻 Business: 10 a 14 días
4 rondas de revisión

💻 Premium: 14 a 21 días
6 rondas de revisión

El tiempo corre desde que tenemos tu información (textos, logo, fotos). Funciones extra o más idiomas suman algunos días.`,
  },

  INCLUYE: {
    botones: "despuesDeRespuesta",
    texto: `✅ Starter, Business y Premium incluyen:

🎨 Diseño personalizado, adaptado a celular

🌐 Dominio, hosting y SSL el primer año

📧 1, 3 o 5 correos tipo tu-nombre@tu-negocio.com según el plan

🔎 Configuración SEO básica para Google

Correo extra: $349 MXN / $19 USD al año. Nosotros hacemos toda la configuración técnica.`,
  },

  PAGO: {
    botones: "despuesDeRespuesta",
    texto: `💳 Puedes pagar en pesos (MXN) o en dólares (USD), por transferencia a una cuenta en México.

📄 Te damos una propuesta con precio cerrado.

🤝 El esquema de pago (por ejemplo, anticipo para arrancar y el resto a la entrega) queda por escrito antes de empezar.`,
  },

  DESCUENTOS: {
    botones: "despuesDeRespuesta",
    texto: `Nuestros precios son cerrados y ya incluyen dominio, hosting, SSL y correos el primer año, sin costos escondidos ✅

Si tu presupuesto es otro, cuéntanos qué necesitas: muchas veces conviene arrancar con un plan más chico y crecer después.

Toca “Hablar con alguien” y lo vemos contigo 🙌`,
  },

  MANTENIMIENTO: {
    botones: "despuesDeRespuesta",
    texto: `Tu página no se entrega y se olvida 🙌

🔄 Renovación anual (desde el 2.º año)
$1,799 / $2,699 / $3,699 MXN según el plan
($99 / $149 / $199 USD)
Cubre dominio y hosting, con 2 cambios al año.

✏️ Cambio extra
$549 MXN / $29 USD

📅 Plan mensual
$699 MXN / $39 USD con 4 cambios al mes

Si cambias contenido cada semana, te conviene un panel para hacerlo tú mismo.`,
  },

  SEO: {
    botones: "despuesDeRespuesta",
    texto: `🔎 Todos los planes incluyen configuración SEO:

• Estructura, títulos y descripciones
• Velocidad de carga
• Diseño para celular
• Datos estructurados

Premium suma SEO avanzado y analítica.

Así tu sitio puede competir en búsquedas como “tu servicio + tu ciudad”. Nadie puede garantizarte honestamente el primer lugar, pero lo construimos para competir.`,
  },

  IDIOMAS: {
    botones: "despuesDeRespuesta",
    texto: `🌎 Sí: tu sitio puede estar en español, en inglés o ser bilingüe con selector de idioma (como jumalancers.com). También en otros idiomas como francés o portugués.

Cada plan incluye un idioma; los adicionales se cotizan aparte.

🇲🇽 🇺🇸 Atendemos negocios en México y EE. UU., con precios en USD, en la zona horaria de California.`,
  },

  SISTEMAS: {
    botones: "despuesDeRespuesta",
    enlaces: [L.waldo],
    texto: `⚙️ Sí, hacemos sistemas web a medida:

• Pedidos, citas y catálogos con cotizador
• Paneles administrativos y reportes
• Login de usuarios
• Integraciones de pagos o correo

💰 Desde $54,999 MXN / $2,999 USD
El hosting de la app va de $1,399 a $2,699 MXN al mes.

Mira un ejemplo 👇`,
  },

  UBICACION: {
    botones: "despuesDeRespuesta",
    texto: `📍 Estamos en Tijuana, B.C.

Trabajamos 100% en línea con negocios de México y Estados Unidos, por WhatsApp, correo o videollamada.

No necesitas venir a ningún lado 🙌`,
  },

  GRACIAS: { texto: "¡Con gusto! 🙌\n\nAquí estamos si necesitas algo más. Escribe “menú” cuando quieras ver las opciones." },

  HUMANO: {
    pausar: true,
    enlaces: [L.whatsapp],
    texto: `¡Va! 🙌 Ya le avisamos al equipo, te contestamos por aquí en cuanto podamos.

Si es urgente, escríbenos a WhatsApp 👇`,
  },
};

// ───────────────────────── Palabras clave en DM ─────────────────────────
// Se revisan EN ORDEN y gana la primera que coincide; por eso lo específico va antes que lo general
// (“¿cuánto tarda?” debe ir a TIEMPOS antes que “cuánto” a PRECIOS).
// Sin acentos y en minúsculas. Pueden ser frases de varias palabras ("como funciona").
export const PALABRAS_DM = [
  { opcion: "HUMANO", palabras: ["humano", "persona", "asesor", "alguien", "carlos", "agente", "llamada", "llamar", "llamame", "hablar con", "mis datos", "borrar datos", "eliminar datos", "delete my data"] },
  { opcion: "DESCUENTOS", palabras: ["descuento", "descuentos", "promocion", "promociones", "promo", "rebaja", "barato", "barata", "economico", "oferta", "ofertas", "buen fin"] },
  { opcion: "TIEMPOS", palabras: ["tarda", "tardan", "tardaria", "tiempo", "tiempos", "cuantos dias", "entrega", "entregan", "rapido", "urgente", "plazo"] },
  { opcion: "MANTENIMIENTO", palabras: ["mantenimiento", "renovacion", "renovar", "anualidad", "mensualidad", "mensual", "cambios", "actualizar", "actualizaciones", "soporte", "segundo ano"] },
  { opcion: "PAGO", palabras: ["pago", "pagos", "pagar", "anticipo", "transferencia", "tarjeta", "efectivo", "meses", "msi", "factura", "facturan"] },
  { opcion: "INCLUYE", palabras: ["incluye", "incluyen", "incluido", "dominio", "hosting", "correo", "correos", "ssl", "email"] },
  { opcion: "SEO", palabras: ["seo", "google", "posicionamiento", "posicionar", "aparecer", "buscador"] },
  { opcion: "IDIOMAS", palabras: ["ingles", "bilingue", "idioma", "idiomas", "english", "estados unidos", "eeuu", "california", "san diego"] },
  { opcion: "SISTEMAS", palabras: ["sistema", "sistemas", "app", "aplicacion", "pedidos", "citas", "dashboard", "inventario", "panel", "login"] },
  { opcion: "PROCESO", palabras: ["como funciona", "funciona", "como trabajan", "proceso", "pasos", "empezar", "iniciar", "que necesito", "que ocupan"] },
  { opcion: "PRECIOS", palabras: ["precio", "precios", "costo", "costos", "cuanto", "cuesta", "cobran", "planes", "plan", "inversion"] },
  { opcion: "COTIZAR", palabras: ["cotizar", "cotizacion", "presupuesto", "cotiza", "tienda", "landing"] },
  { opcion: "PROYECTOS", palabras: ["proyectos", "proyecto", "portafolio", "trabajos", "ejemplos", "clientes"] },
  { opcion: "UBICACION", palabras: ["donde estan", "ubicacion", "ubicados", "oficina", "direccion", "tijuana"] },
  { opcion: "FAQ", palabras: ["pregunta", "preguntas", "duda", "dudas", "faq"] },
  { opcion: "GRACIAS", palabras: ["gracias", "grax", "thanks"] },
  { opcion: "MENU", palabras: ["hola", "buenas", "buenos", "buen dia", "info", "informacion", "pagina", "paginas", "menu", "inicio", "opciones"] },
];

// ───────────────────────── IA (Jev, en Cloudflare Workers AI) ─────────────────────────
// Jev decide primero; si duda o falla, se usan las palabras clave de PALABRAS_DM. Jev NO escribe respuestas: elige uno de estos temas
// y el bot manda el texto fijo de OPCIONES. Si no está seguro, elige NINGUNO y el bot manda el menú.
export const IA_CONFIANZA_MINIMA = 0.6;

export const IA_INSTRUCCIONES =
  "Mensaje directo de Instagram (normalmente en español de México) enviado a Jumalancers, una agencia que hace páginas web y sistemas para negocios. Elige el tema que mejor describe lo que la persona pregunta o pide.";

export const TEMAS_IA = {
  PRECIOS: "Pregunta cuánto cuesta una página o sitio web, los planes o el precio en general",
  DESCUENTOS: "Pide descuento, promoción, rebaja, algo más barato o negociar el precio",
  TIEMPOS: "Pregunta cuánto tarda, cuándo estaría lista o fechas de entrega",
  PAGO: "Pregunta cómo pagar, anticipo, tarjeta, meses sin intereses, factura o moneda",
  INCLUYE: "Pregunta qué incluye: dominio, hosting, correos corporativos, SSL",
  MANTENIMIENTO: "Pregunta qué pasa después de entregar: renovación, cambios, actualizaciones, soporte, costos anuales o mensuales",
  SEO: "Pregunta por Google, aparecer en búsquedas, posicionamiento o SEO",
  IDIOMAS: "Pregunta por sitios en inglés, bilingües, otros idiomas o clientes en Estados Unidos",
  SISTEMAS: "Pide un sistema o app a medida: pedidos, citas, inventario, panel administrativo, login",
  PROCESO: "Pregunta cómo trabajan, los pasos, cómo empezar o qué necesita entregar",
  PROYECTOS: "Quiere ver ejemplos, trabajos anteriores, portafolio o clientes",
  COTIZAR: "Quiere una cotización o describe su negocio y lo que necesita",
  UBICACION: "Pregunta dónde están ubicados o si pueden verse en persona",
  HUMANO: "Pide hablar con una persona, una llamada, que borren sus datos, o tiene una queja o un tema delicado",
  GRACIAS: "Solo agradece o se despide",
  NINGUNO: "Otra cosa que no encaja en ningún tema anterior (por ejemplo logos, redes sociales, empleo, spam o un saludo sin pregunta)",
};
