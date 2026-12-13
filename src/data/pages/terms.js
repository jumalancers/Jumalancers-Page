// Términos y condiciones del servicio (es/en). Misma forma que privacy.js (lo pinta PrivacyPage).
// Reglas confirmadas por el usuario (2026-12-08): anticipo 30% (sistemas web y apps se acuerdan
// aparte, p. ej. por módulos), dominio registrado en Cloudflare y se transfiere al cliente si se va
// (solo el dominio, no el diseño ni el código), 2 semanas para renovar después del vencimiento,
// se pide permiso antes de usar un proyecto en el portafolio.
// 2026-12-13: si el cliente se va con el proyecto pagado, se le entrega una copia del código de su página
// (licencia de uso para su negocio, sin reventa); Jumalancers sigue siendo dueño y puede reutilizarlo sin el
// contenido del cliente. La agenda no se entrega (es un sistema compartido). El proveedor nuevo del
// cliente tampoco puede revender ni reutilizar el código o el diseño en otros sitios.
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
    updated: "Última actualización: 13 de diciembre de 2026",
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
          "Los importes que mostramos y cotizamos son totales e incluyen el IVA que corresponda. Puedes solicitar tu factura (CFDI) por el mismo importe.",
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
        title: "Correcciones, cambios y solicitudes nuevas",
        p: [
          "Para clasificar una solicitud, revisamos la propuesta por escrito y los materiales y diseños que hayas aprobado.",
        ],
        list: [
          "Una corrección arregla un error de implementación o completa algo que ya estaba acordado. Por ejemplo, reparar un formulario incluido que no envía mensajes o corregir un teléfono que copiamos mal. Estas correcciones se hacen sin costo y no consumen rondas de revisión ni cambios incluidos.",
          "Un cambio modifica algo que ya forma parte del proyecto, dentro del alcance acordado. Por ejemplo, actualizar un horario que cambió, reemplazar una foto o ajustar el color de un botón. Durante el proyecto, estos ajustes se agrupan en rondas de revisión. Después de la entrega, se aplican los cambios incluidos en tu mantenimiento o renovación, cuando correspondan.",
          "Una solicitud nueva amplía el alcance acordado. Por ejemplo, crear una página adicional, agregar un idioma o integrar pagos en línea que no estaban contemplados en la propuesta. Te cotizamos el costo y el plazo antes de empezar y hacemos el trabajo cuando apruebas la cotización.",
          "Starter incluye 2 rondas de revisión, Business 4 y Premium 6. Cada ronda reúne en una sola lista los cambios que quieres que hagamos en esa revisión. Las rondas adicionales se cotizan por separado.",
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
          "Si dejas de trabajar con nosotros y tu proyecto está pagado, te entregamos una copia del código de tu página en un archivo ZIP para que la publiques con el proveedor que quieras. El ZIP incluye un documento con estas mismas condiciones de uso. La agenda de citas no se incluye, porque es un sistema compartido.",
          "El diseño y el código siguen siendo de Jumalancers. Te damos permiso de usarlos para tu negocio, pero no de venderlos ni de usarlos para otros sitios. Nosotros podemos reutilizarlos en otros proyectos, siempre sin tus textos, fotos ni logotipo.",
          "Estas reglas también aplican a quien contrates después: tu nuevo proveedor puede mantener y modificar tu página, pero no puede venderla ni usar su diseño o su código para otros sitios.",
        ],
      },
      {
        id: "renovacion",
        title: "Hosting y renovación anual",
        list: [
          "El primer año de dominio, hosting y certificado SSL viene incluido en los planes Starter, Business y Premium.",
          "Después se renueva cada año. El precio depende de tu plan y de lo que uses (por ejemplo, cuántos correos tienes), e incluye 2 cambios. Se cuentan por ajuste distinto, igual que en mantenimiento. Si actualizamos el mismo horario en varias partes del sitio, usamos uno de los dos cambios incluidos para ese año.",
          "Los dos cambios de la renovación vencen al terminar el periodo anual correspondiente. Los cambios sin usar de ese periodo no se trasladan al siguiente.",
          "Te avisamos antes de que llegue la fecha de renovación.",
          "Si no renuevas, tienes 2 semanas después de la fecha de vencimiento; después la página deja de verse en internet. Si pasa mucho más tiempo, el dominio puede perderse y no siempre se puede recuperar.",
        ],
      },
      {
        id: "mantenimiento",
        title: "Mantenimiento",
        list: [
          "El mantenimiento mensual es opcional, salvo en sistemas web y apps, que lo incluyen. El plan publicado para sitios web incluye hasta 4 cambios al mes. Para sistemas y apps, consulta tu propuesta.",
          "Incluye revisar que todo funcione y que el SEO esté bien, y hacer cambios: un texto, fotos, precios, horarios o agregar trabajos a tu portafolio.",
          "Cada ajuste distinto cuenta como un cambio, aunque nos pidas varios en el mismo mensaje. Actualizar el mismo horario en la página de inicio, la de contacto y el pie de página cuenta como un solo cambio. Actualizar el horario, reemplazar una foto y ajustar un precio cuenta como tres cambios.",
          "Si también tienes cambios de una renovación anual vigente, primero usamos los cambios disponibles de tu mantenimiento mensual. Cuando se agotan los del mes, usamos los cambios anuales que te queden. Si se agotan ambos, puedes contratar cambios adicionales.",
          "Si ya usaste todos tus cambios incluidos, puedes contratar un cambio adicional por $549 MXN o $29 USD. Por ejemplo, ese precio cubre sustituir hasta 10 imágenes o actualizar un bloque de texto. Antes de hacer el trabajo, te confirmamos cuántos cambios se cobrarían, el total a pagar y el plazo. Solo empezamos si apruebas el cargo.",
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
          "Tus publicaciones son tuyas. El diseño y el código del blog siguen las mismas reglas que el resto de tu página.",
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
    updated: "Last updated: December 13, 2026",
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
          "The prices we display and quote are totals that include applicable VAT. You can request a Mexican tax invoice (CFDI) for the same amount.",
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
        title: "Corrections, changes and new requests",
        p: [
          "To classify a request, we refer to the written proposal and the materials and designs you've approved.",
        ],
        list: [
          "A correction fixes an implementation error or completes work we already agreed to deliver. For example, we might fix an included form that doesn't send messages or correct a phone number we copied incorrectly. These corrections are free and don't count toward your revision rounds or included changes.",
          "A change adjusts something that's already part of the project within the agreed scope. Examples include updating your business hours, replacing a photo or adjusting a button color. During the project, we group these changes into revision rounds. After delivery, the changes included in your maintenance or renewal apply where applicable.",
          "A new request expands the agreed scope. Examples include creating an additional page, adding a language or integrating online payments that weren't covered by the proposal. We quote the price and timeline upfront and start once you approve the quote.",
          "Starter includes 2 revision rounds, Business 4 and Premium 6. In each round, you send us a single list of the changes you'd like us to make. Additional rounds are quoted separately.",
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
          "If you stop working with us and your project is paid in full, we hand over a copy of your website's code in a ZIP file so you can host it with any provider. The ZIP includes a document with these same terms of use. Appointment booking isn't included, because it's a shared system.",
          "The design and code still belong to Jumalancers. We give you permission to use them for your business, but not to sell them or use them for other sites. We may reuse them in other projects, always without your text, photos or logo.",
          "These rules also apply to whoever you hire next: your new provider can maintain and update your website, but can't sell it or use its design or code for other sites.",
        ],
      },
      {
        id: "renovacion",
        title: "Hosting and yearly renewal",
        list: [
          "The first year of domain, hosting and SSL certificate is included in the Starter, Business and Premium plans.",
          "After that it renews every year. The price depends on your plan and what you use (for example, how many email accounts you have), and includes 2 changes. As with maintenance, each distinct adjustment counts as one change. If we update the same business hours in multiple places on the site, that uses one of your two included changes for that year.",
          "Both changes included in the renewal expire at the end of that annual term. Unused changes do not carry over to the next term.",
          "We'll let you know before your renewal date.",
          "If you don't renew, you have 2 weeks after the expiration date; after that the website goes offline. If much more time passes, the domain may be lost and can't always be recovered.",
        ],
      },
      {
        id: "mantenimiento",
        title: "Maintenance",
        list: [
          "Monthly maintenance is optional, except for web systems and apps, which include it. The published website plan includes up to 4 changes per month. For custom systems and apps, refer to your proposal.",
          "It includes checking that everything works and that SEO is in good shape, plus changes: a text, photos, prices, hours or adding work to your portfolio.",
          "Each distinct adjustment counts as one change, even if you request several in the same message. Updating the same business hours on the home page, the contact page and the footer counts as one change. Updating the business hours, replacing a photo and adjusting a price counts as three changes.",
          "If you also have changes available under an active annual renewal, we use your available monthly maintenance changes first. Once you use all your changes for the month, we use any remaining annual changes. Once both are used up, you can purchase extra changes.",
          "If you have used all your included changes, you can purchase an extra change for $29 USD or $549 MXN. For example, this price covers replacing up to 10 images or updating one block of text. Before starting, we confirm the number of billable changes, the total price and the timeline. We begin only after you approve the charge.",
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
          "Your posts are yours. The blog's design and code follow the same rules as the rest of your website.",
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
