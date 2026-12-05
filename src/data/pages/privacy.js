// Aviso de privacidad (es/en). Lo pide Meta para publicar la app del bot de Instagram/Facebook,
// y describe también el formulario de contacto, WhatsApp y Google Analytics del sitio.
// Si cambias qué datos se recogen o con quién se comparten, actualiza `updated`.

export const PRIVACY_PAGE = {
  es: {
    eyebrow: "Privacidad",
    h1: "Aviso de",
    accent: "privacidad",
    metaTitle: "Aviso de privacidad | Jumalancers",
    metaDesc:
      "Cómo Jumalancers recaba, usa y protege tus datos en jumalancers.com, en el formulario de contacto y en nuestros mensajes de Instagram, Facebook y WhatsApp.",
    updated: "Última actualización: 5 de diciembre de 2026",
    intro:
      "En Jumalancers cuidamos los datos que nos compartes. Aquí explicamos qué datos recabamos, para qué los usamos, con quién los compartimos y cómo puedes pedir que los corrijamos o los borremos.",
    sections: [
      {
        id: "responsable",
        title: "Quién es responsable de tus datos",
        p: [
          "Jumalancers, estudio de diseño y desarrollo web con domicilio en Tijuana, Baja California, México. Para cualquier tema de privacidad escríbenos a contacto@jumalancers.com.",
        ],
      },
      {
        id: "datos",
        title: "Qué datos recabamos",
        list: [
          "Formulario de contacto y cotizador: nombre, correo electrónico, empresa, tipo de proyecto, presupuesto aproximado y el mensaje que nos escribes.",
          "Instagram y Facebook: tu identificador y nombre de usuario en esa red, y el contenido de los mensajes directos y comentarios que envías a nuestras cuentas.",
          "WhatsApp y correo: tu número o correo y lo que nos escribes.",
          "Navegación en el sitio: datos de uso anónimos o agregados (páginas visitadas, tipo de dispositivo, país aproximado) mediante Google Analytics y cookies.",
        ],
        p: ["No pedimos datos sensibles ni datos bancarios por estos medios."],
      },
      {
        id: "uso",
        title: "Para qué los usamos",
        list: [
          "Responder tus preguntas y mandarte cotizaciones o propuestas.",
          "Dar el servicio que contrates y darle seguimiento.",
          "Mejorar el sitio y nuestro contenido, con estadísticas de uso.",
        ],
        p: ["No vendemos ni rentamos tus datos, y no los usamos para enviarte publicidad que no pediste."],
      },
      {
        id: "asistente",
        title: "Asistente automático de Instagram y Facebook",
        p: [
          "Cuando nos escribes por mensaje directo o comentas ciertas palabras (por ejemplo, «página» o «precio») en nuestras publicaciones, un asistente automático te contesta con respuestas preescritas sobre precios, tiempos, formas de pago y cómo trabajamos.",
          "Para elegir qué respuesta mandarte, el texto de tu mensaje se envía a un modelo de inteligencia artificial en Cloudflare Workers AI, que solo clasifica el tema de la pregunta; las respuestas no las escribe la IA. El asistente guarda por un máximo de 2 días tu identificador de Instagram o Facebook y el identificador del mensaje, para no contestarte dos veces y para dejar de responder cuando pides hablar con una persona. No guarda el contenido de tus mensajes; la conversación queda en tu bandeja y en la nuestra dentro de Instagram o Facebook.",
          "En cualquier momento puedes pedir hablar con una persona y el asistente deja de contestarte.",
        ],
      },
      {
        id: "terceros",
        title: "Con quién compartimos datos",
        p: ["Solo con los proveedores que necesitamos para operar, y cada uno los trata según su propio aviso de privacidad:"],
        list: [
          "Meta Platforms (Instagram, Facebook y WhatsApp), donde ocurren los mensajes.",
          "Cloudflare, que aloja el sitio y el asistente automático.",
          "EmailJS y Google (Gmail), que entregan los mensajes del formulario a nuestro correo.",
          "Google Analytics, para las estadísticas de uso del sitio.",
        ],
      },
      {
        id: "derechos",
        title: "Tus derechos (acceso, corrección, cancelación y oposición)",
        p: [
          "Puedes pedirnos saber qué datos tuyos tenemos, corregirlos, borrarlos u oponerte a que los usemos. Escribe a contacto@jumalancers.com con tu nombre, el medio por el que nos contactaste (formulario, Instagram, Facebook o WhatsApp) y tu solicitud. Te respondemos en un máximo de 20 días hábiles.",
        ],
      },
      {
        id: "eliminar-datos",
        title: "Cómo pedir que borremos tus datos",
        list: [
          "Escribe a contacto@jumalancers.com con el asunto «Borrar mis datos» e incluye tu usuario de Instagram o Facebook, o el correo con el que nos escribiste.",
          "También puedes mandarnos un mensaje directo en Instagram o Facebook diciendo «Borrar mis datos»; lo atiende una persona.",
          "Borramos los datos que tengamos en nuestros sistemas en un máximo de 30 días y te confirmamos cuando esté hecho. Los mensajes guardados dentro de Instagram o Facebook también los puedes borrar tú desde la app.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        p: [
          "El sitio usa cookies de Google Analytics para medir visitas. Puedes bloquearlas o borrarlas desde la configuración de tu navegador; el sitio sigue funcionando sin ellas.",
        ],
      },
      {
        id: "cambios",
        title: "Cambios a este aviso",
        p: ["Si cambiamos este aviso, publicamos la nueva versión en esta página con su fecha de actualización."],
      },
    ],
  },
  en: {
    eyebrow: "Privacy",
    h1: "Privacy",
    accent: "policy",
    metaTitle: "Privacy policy | Jumalancers",
    metaDesc:
      "How Jumalancers collects, uses and protects your data on jumalancers.com, in our contact form and in our Instagram, Facebook and WhatsApp messages.",
    updated: "Last updated: December 5, 2026",
    intro:
      "At Jumalancers we take care of the data you share with us. This page explains what we collect, why, who we share it with, and how you can ask us to correct or delete it.",
    sections: [
      {
        id: "controller",
        title: "Who is responsible for your data",
        p: [
          "Jumalancers, a web design and development studio based in Tijuana, Baja California, Mexico. For any privacy matter, email contacto@jumalancers.com.",
        ],
      },
      {
        id: "data",
        title: "What we collect",
        list: [
          "Contact form and quote tool: name, email, company, project type, approximate budget and your message.",
          "Instagram and Facebook: your ID and username on that network, and the content of the direct messages and comments you send to our accounts.",
          "WhatsApp and email: your number or email address and what you write to us.",
          "Site browsing: anonymous or aggregated usage data (pages visited, device type, approximate country) through Google Analytics and cookies.",
        ],
        p: ["We don't ask for sensitive or banking data through these channels."],
      },
      {
        id: "use",
        title: "How we use it",
        list: [
          "To answer your questions and send you quotes or proposals.",
          "To deliver and follow up on the service you hire.",
          "To improve the site and our content with usage statistics.",
        ],
        p: ["We don't sell or rent your data, and we don't use it to send you advertising you didn't ask for."],
      },
      {
        id: "assistant",
        title: "Automated assistant on Instagram and Facebook",
        p: [
          "When you message us or comment certain words (such as “página” or “precio”) on our posts, an automated assistant replies with pre-written answers about pricing, timelines, payments and how we work.",
          "To pick the right answer, your message text is sent to an AI model on Cloudflare Workers AI that only classifies the topic of the question; the answers are not written by AI. The assistant keeps your Instagram or Facebook ID and the message ID for up to 2 days, so it doesn't reply twice and so it stops replying when you ask for a person. It doesn't store the content of your messages; the conversation stays in your inbox and ours inside Instagram or Facebook.",
          "You can ask to talk to a person at any time, and the assistant stops replying to you.",
        ],
      },
      {
        id: "third-parties",
        title: "Who we share data with",
        p: ["Only the providers we need to operate, each under its own privacy policy:"],
        list: [
          "Meta Platforms (Instagram, Facebook and WhatsApp), where the conversations happen.",
          "Cloudflare, which hosts the site and the automated assistant.",
          "EmailJS and Google (Gmail), which deliver contact-form messages to our inbox.",
          "Google Analytics, for site usage statistics.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        p: [
          "You can ask what data we hold about you, correct it, delete it or object to its use. Email contacto@jumalancers.com with your name, how you contacted us (form, Instagram, Facebook or WhatsApp) and your request. We reply within 20 business days.",
        ],
      },
      {
        id: "data-deletion",
        title: "How to ask us to delete your data",
        list: [
          "Email contacto@jumalancers.com with the subject “Delete my data” and include your Instagram or Facebook username, or the email you wrote to us from.",
          "You can also send us a direct message on Instagram or Facebook saying “Delete my data”; a person handles it.",
          "We delete the data held in our systems within 30 days and confirm when it's done. You can also delete the messages stored inside Instagram or Facebook from the app.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        p: [
          "The site uses Google Analytics cookies to measure visits. You can block or clear them in your browser settings; the site still works without them.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        p: ["If we change this policy, we'll publish the new version on this page with its update date."],
      },
    ],
  },
};
