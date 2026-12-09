// Términos y condiciones del servicio (es/en). Misma forma que privacy.js (lo pinta PrivacyPage).
// Reglas confirmadas por el usuario (2026-12-08): anticipo 30% (sistemas web y apps se acuerdan
// aparte, p. ej. por módulos), dominio registrado en Cloudflare y se transfiere al cliente si se va
// (solo el dominio, no el diseño ni el código), 2 semanas para renovar después del vencimiento,
// se pide permiso antes de usar un proyecto en el portafolio.
// 2026-12-09: agenda = un solo sistema para todos (datos separados), mensualidad $349 MXN / $20 USD hasta 300 citas/mes (más = cotización),
// archivo en 10 días hábiles si deja de pagar/cancela, se borra 30 días después; blog es propio de cada cliente.
// Si cambias alguna regla, actualiza `updated`.

export const TERMS_PAGE = {
  es: {
    eyebrow: "Términos",
    h1: "Términos y",
    accent: "condiciones",
    metaTitle: "Términos y condiciones | Jumalancers",
    metaDesc:
      "Cómo trabajamos en Jumalancers: pagos, tiempos de entrega, revisiones, dominio, renovación anual, mantenimiento, agenda de citas, blog y cancelaciones.",
    updated: "Última actualización: 9 de diciembre de 2026",
    intro:
      "Estas son las reglas de cómo trabajamos, escritas para que se entiendan. Aplican a todos los proyectos que contratas con Jumalancers, junto con la propuesta por escrito que te mandamos.",
    sections: [
      {
        id: "propuesta",
        title: "La propuesta por escrito",
        p: [
          "Antes de empezar te mandamos una propuesta con el precio cerrado, lo que incluye tu proyecto y la forma de pago. Al pagar el anticipo aceptas la propuesta y estos términos.",
          "Lo que no esté en la propuesta (secciones, funciones o páginas nuevas) se cotiza aparte antes de hacerlo.",
        ],
      },
      {
        id: "pagos",
        title: "Pagos",
        list: [
          "Para empezar se paga un anticipo del 30% del total.",
          "El 70% restante se paga al entregarte la página, antes de publicarla, salvo que la propuesta diga otra cosa.",
          "En sistemas web y apps a la medida, la forma de pago se acuerda en la propuesta (por ejemplo, por módulos).",
          "Los precios están en pesos (MXN) o en dólares (USD) y se pagan por transferencia a una cuenta en México.",
          "Los precios no incluyen IVA. Si necesitas factura, se agrega el IVA.",
          "Si acordamos pagos en parcialidades y uno se atrasa más de 15 días, la página se desactiva hasta que te pongas al corriente. No se borra nada.",
        ],
      },
      {
        id: "tiempos",
        title: "Tiempos de entrega",
        list: [
          "Starter: de 7 a 10 días hábiles. Business: de 10 a 14. Premium: de 14 a 21. Los sistemas web y apps tienen su propio calendario en la propuesta.",
          "Los días cuentan desde que recibimos el anticipo y todo tu contenido (textos, fotos y logo).",
          "Si tardas más de 30 días en mandarnos tu contenido o en responder una revisión, el proyecto se pausa y se reprograma según nuestra disponibilidad.",
        ],
      },
      {
        id: "revisiones",
        title: "Revisiones",
        list: [
          "Starter incluye 2 rondas de revisión, Business 4 y Premium 6.",
          "Una ronda es una lista de cambios que nos mandas junta. Hacemos todos los cambios de esa lista y te mostramos el resultado.",
          "Las rondas extra, o los cambios que agregan algo que no estaba en la propuesta, se cotizan aparte.",
        ],
      },
      {
        id: "contenido",
        title: "Tu contenido",
        p: [
          "Tus textos, fotos, logo y datos siguen siendo tuyos. Tú eres responsable de tener permiso para usarlos y de que la información sea correcta (precios, horarios, direcciones). Si nos pides que usemos imágenes o textos de ejemplo, te lo decimos.",
        ],
      },
      {
        id: "dominio",
        title: "Dominio y página",
        list: [
          "Registramos y administramos tu dominio en Cloudflare.",
          "El dominio es tuyo: si decides dejar de trabajar con nosotros y estás al corriente con tus pagos, te lo transferimos para que lo uses con quien quieras.",
          "El diseño y el código de la página son de Jumalancers y no se entregan.",
        ],
      },
      {
        id: "renovacion",
        title: "Hosting y renovación anual",
        list: [
          "El primer año de dominio, hosting y certificado SSL viene incluido en los planes Starter, Business y Premium.",
          "Después se renueva cada año. El precio depende de tu plan y de lo que uses (por ejemplo, cuántos correos tienes), e incluye 2 cambios.",
          "Te avisamos antes de que llegue la fecha de renovación.",
          "Si no renuevas, tienes 2 semanas después de la fecha de vencimiento; después la página deja de verse en internet. Si pasa mucho más tiempo, el dominio puede perderse y no siempre se puede recuperar.",
        ],
      },
      {
        id: "mantenimiento",
        title: "Mantenimiento",
        list: [
          "El mantenimiento mensual es opcional, salvo en sistemas web y apps, que lo incluyen. El precio depende de tu página.",
          "Incluye revisar que todo funcione y que el SEO esté bien, y hacer cambios: un texto, fotos, precios, horarios o agregar trabajos a tu portafolio.",
          "Una sección o página nueva no cuenta como cambio; se cotiza aparte.",
          "Los cambios que no uses en un mes no se acumulan ni se cambian por dinero.",
        ],
      },
      {
        id: "agenda",
        title: "Agenda de citas",
        list: [
          "La agenda es un sistema de Jumalancers que usan varios negocios. Tu información y la de tus clientes se guarda separada: ningún otro negocio puede verla.",
          "Tú eres dueño de tus citas y de los datos de tus clientes; el sistema es de Jumalancers. Solo usamos esos datos para que tu agenda funcione: no los vendemos ni los compartimos.",
          "La agenda funciona mientras tengas tu mensualidad activa: $349 MXN o $20 USD al mes, hasta 300 citas al mes. Si tu negocio recibe más, te cotizamos. Va aparte del mantenimiento mensual.",
          "Si dejas de pagar o cancelas, la agenda se desactiva y tu página muestra un aviso para que tus clientes te contacten directamente.",
          "En ese caso te entregamos tus citas y los datos de tus clientes en un archivo (Excel) dentro de los 10 días hábiles siguientes.",
          "No nos hacemos responsables por citas perdidas o no registradas mientras la agenda esté desactivada o mientras preparamos tu archivo.",
          "Después de entregarte tu archivo, guardamos tu información 30 días y luego la borramos.",
        ],
      },
      {
        id: "blog",
        title: "Blog",
        list: [
          "Tu blog es solo de tu negocio y vive dentro de tu página; no se comparte con nadie.",
          "Tus publicaciones son tuyas. El diseño y el código del blog son de Jumalancers, como el resto de tu página.",
        ],
      },
      {
        id: "cancelacion",
        title: "Cancelaciones",
        p: [
          "Si cancelas antes de que empecemos a trabajar, te devolvemos el anticipo completo. Una vez que empezamos, el anticipo ya no es reembolsable. Si cancelas a la mitad, no se cobra el saldo, pero tampoco se entrega la página.",
        ],
      },
      {
        id: "portafolio",
        title: "Portafolio",
        p: ["Te pedimos permiso antes de mostrar tu proyecto en nuestro portafolio o en nuestras redes sociales."],
      },
      {
        id: "responsabilidad",
        title: "Lo que no podemos garantizar",
        list: [
          "Un lugar específico en Google ni un número de ventas o clientes: hacemos tu página con buenas prácticas de SEO, pero los resultados dependen de muchas cosas.",
          "Fallas de servicios de terceros que usa tu página, como Cloudflare, WhatsApp, Google o Meta.",
        ],
      },
      {
        id: "promociones",
        title: "Promociones",
        p: [
          "Las promociones, como el especial de temporada, tienen sus propias condiciones, que se suman a estos términos. Si algo no coincide, manda lo que diga la promoción.",
        ],
      },
      {
        id: "cambios",
        title: "Cambios a estos términos",
        p: [
          "Si cambiamos estos términos, publicamos la nueva versión aquí con su fecha. A los proyectos que ya contrataste les aplican los términos vigentes cuando pagaste el anticipo.",
          "¿Dudas? Escríbenos a contacto@jumalancers.com o por WhatsApp.",
        ],
      },
    ],
  },
  en: {
    eyebrow: "Terms",
    h1: "Terms of",
    accent: "service",
    metaTitle: "Terms of service | Jumalancers",
    metaDesc:
      "How we work at Jumalancers: payments, delivery times, revisions, domain, yearly renewal, maintenance, appointment booking, blog and cancellations.",
    updated: "Last updated: December 9, 2026",
    intro:
      "These are the rules for how we work, written to be easy to understand. They apply to every project you hire Jumalancers for, along with the written proposal we send you.",
    sections: [
      {
        id: "propuesta",
        title: "The written proposal",
        p: [
          "Before we start we send you a proposal with a fixed price, what your project includes and how you'll pay. By paying the deposit you accept the proposal and these terms.",
          "Anything not in the proposal (new sections, features or pages) is quoted separately before we do it.",
        ],
      },
      {
        id: "pagos",
        title: "Payments",
        list: [
          "To start, you pay a 30% deposit.",
          "The remaining 70% is paid when we deliver your website, before it goes live, unless the proposal says otherwise.",
          "For custom web systems and apps, payment terms are agreed in the proposal (for example, by module).",
          "Prices are in Mexican pesos (MXN) or US dollars (USD) and are paid by bank transfer to an account in Mexico.",
          "Prices don't include taxes. If you need a Mexican invoice (factura), IVA is added.",
          "If we agree on installments and a payment is more than 15 days late, the website is taken offline until you're caught up. Nothing is deleted.",
        ],
      },
      {
        id: "tiempos",
        title: "Delivery times",
        list: [
          "Starter: 7 to 10 business days. Business: 10 to 14. Premium: 14 to 21. Web systems and apps have their own schedule in the proposal.",
          "The days count from when we receive the deposit and all your content (texts, photos and logo).",
          "If it takes you more than 30 days to send your content or reply to a revision, the project is paused and rescheduled based on our availability.",
        ],
      },
      {
        id: "revisiones",
        title: "Revisions",
        list: [
          "Starter includes 2 revision rounds, Business 4 and Premium 6.",
          "A round is one list of changes you send us together. We make every change on that list and show you the result.",
          "Extra rounds, or changes that add something that wasn't in the proposal, are quoted separately.",
        ],
      },
      {
        id: "contenido",
        title: "Your content",
        p: [
          "Your texts, photos, logo and data remain yours. You're responsible for having permission to use them and for the information being correct (prices, hours, addresses). If you ask us to use sample images or texts, we'll tell you.",
        ],
      },
      {
        id: "dominio",
        title: "Domain and website",
        list: [
          "We register and manage your domain on Cloudflare.",
          "The domain is yours: if you decide to stop working with us and your payments are up to date, we transfer it to you so you can use it with anyone you like.",
          "The website's design and code belong to Jumalancers and are not handed over.",
        ],
      },
      {
        id: "renovacion",
        title: "Hosting and yearly renewal",
        list: [
          "The first year of domain, hosting and SSL certificate is included in the Starter, Business and Premium plans.",
          "After that it renews every year. The price depends on your plan and what you use (for example, how many email accounts you have), and includes 2 changes.",
          "We'll let you know before your renewal date.",
          "If you don't renew, you have 2 weeks after the expiration date; after that the website goes offline. If much more time passes, the domain may be lost and can't always be recovered.",
        ],
      },
      {
        id: "mantenimiento",
        title: "Maintenance",
        list: [
          "Monthly maintenance is optional, except for web systems and apps, which include it. The price depends on your website.",
          "It includes checking that everything works and that SEO is in good shape, plus changes: a text, photos, prices, hours or adding work to your portfolio.",
          "A new section or page doesn't count as a change; it's quoted separately.",
          "Changes you don't use in a month don't carry over and can't be exchanged for money.",
        ],
      },
      {
        id: "agenda",
        title: "Appointment booking",
        list: [
          "Booking is a Jumalancers system used by several businesses. Your information and your customers' is stored separately: no other business can see it.",
          "You own your appointments and your customers' data; the system belongs to Jumalancers. We only use that data to make your booking work: we don't sell or share it.",
          "Booking works while your monthly plan is active: $20 USD or $349 MXN a month, up to 300 appointments a month. If your business gets more, we'll quote you. It's separate from monthly maintenance.",
          "If you stop paying or cancel, booking is turned off and your website shows a notice so your customers contact you directly.",
          "In that case we send you your appointments and your customers' data in a file (Excel) within the next 10 business days.",
          "We're not responsible for appointments lost or not recorded while booking is turned off or while we prepare your file.",
          "After we send you your file, we keep your information for 30 days and then delete it.",
        ],
      },
      {
        id: "blog",
        title: "Blog",
        list: [
          "Your blog belongs only to your business and lives inside your website; it isn't shared with anyone.",
          "Your posts are yours. The blog's design and code belong to Jumalancers, like the rest of your website.",
        ],
      },
      {
        id: "cancelacion",
        title: "Cancellations",
        p: [
          "If you cancel before we start working, we refund your full deposit. Once we start, the deposit is non-refundable. If you cancel midway, the balance isn't charged, but the website isn't delivered either.",
        ],
      },
      {
        id: "portafolio",
        title: "Portfolio",
        p: ["We ask for your permission before showing your project in our portfolio or on our social media."],
      },
      {
        id: "responsabilidad",
        title: "What we can't guarantee",
        list: [
          "A specific spot on Google or a number of sales or customers: we build your website with good SEO practices, but results depend on many things.",
          "Outages of third-party services your website uses, such as Cloudflare, WhatsApp, Google or Meta.",
        ],
      },
      {
        id: "promociones",
        title: "Promotions",
        p: [
          "Promotions, like the holiday special, have their own terms, which add to these. If something doesn't match, the promotion's terms apply.",
        ],
      },
      {
        id: "cambios",
        title: "Changes to these terms",
        p: [
          "If we change these terms, we publish the new version here with its date. Projects you've already hired keep the terms in effect when you paid the deposit.",
          "Questions? Email us at contacto@jumalancers.com or message us on WhatsApp.",
        ],
      },
    ],
  },
};
