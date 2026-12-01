// Artículos del blog. Cada uno existe en español e inglés con el mismo contenido.
// Bloques del cuerpo: { h2 }, { h3 }, { p }, { ul: [...] }, { table: { head: [...], rows: [[...]] } },
// { faq: [{ q, a }] } (también genera FAQPage en el JSON-LD), { cta: "service-key" } (tarjeta a un servicio).
// En p y ul se pueden poner enlaces: [texto](@clave-de-página), [texto](@quote) (cotizador) o [texto](https://…).
// Solo datos reales de Jumalancers (precios = i18n/plans.js). Nada de cifras inventadas de terceros.
export const POSTS = [
  {
    id: "costo-pagina-web",
    date: "2026-11-25",
    updated: "2026-12-01",
    service: "websites",
    es: {
      slug: "cuanto-cuesta-una-pagina-web",
      title: "¿Cuánto cuesta una página web para un negocio en 2026?",
      metaDesc:
        "Precios reales de una página web en pesos y dólares: qué mueve el costo, cuánto suman blog, citas o un segundo idioma, 3 ejemplos cotizados y cuánto pagas después del primer año.",
      excerpt:
        "Precios reales en pesos y dólares: qué mueve el costo, cuánto suman las funciones extra, 3 ejemplos cotizados y lo que pagas después del primer año.",
      body: [
        { p: "Respuesta corta: con nosotros, una página web para un negocio cuesta entre $10,999 y $36,999 MXN ($599 a $1,999 USD) por el proyecto, sin mensualidades, más una renovación anual desde el segundo año de $1,799 a $3,699 MXN. Si lo que necesitas es un sistema con base de datos, usuarios o pedidos, parte de $54,999 MXN ($2,999 USD)." },
        { p: "Abajo te explicamos de dónde sale cada número: qué cambia el precio, cuánto suma cada función extra, tres ejemplos de negocios reales cotizados con nuestro [cotizador](@quote) y cuánto pagas en los años siguientes. Así puedes comparar cualquier propuesta, sea nuestra o de alguien más." },

        { h2: "Precios de un vistazo" },
        { table: {
          head: ["Plan", "Precio del proyecto", "Páginas", "Entrega", "Renovación desde el 2.º año"],
          rows: [
            ["Starter", "$10,999 MXN ($599 USD)", "1", "7–10 días hábiles", "$1,799 MXN / año"],
            ["Business", "$21,999 MXN ($1,199 USD)", "2 a 3", "10–14 días hábiles", "$2,699 MXN / año"],
            ["Premium", "$36,999 MXN ($1,999 USD)", "4 a 6", "14–21 días hábiles", "$3,699 MXN / año"],
            ["Systems / App", "Desde $54,999 MXN ($2,999 USD)", "7+ o sistema", "Según el proyecto", "Hosting de la app: $1,399–2,699 MXN / mes"],
          ],
        } },
        { p: "Los tres primeros planes incluyen diseño a medida, adaptación a celular, configuración de SEO, dominio, hosting y certificado SSL del primer año, y correos con tu dominio (1, 3 o 5 cuentas según el plan). También incluyen rondas de revisión antes de publicar: 2 en Starter, 4 en Business y 6 en Premium." },

        { h2: "Los 5 factores que mueven el precio" },
        { h3: "1. Cuántas páginas necesitas" },
        { p: "Es lo que más pesa, y por eso nuestros planes se eligen por número de páginas. Una página es una dirección propia, como tunegocio.com/servicios o tunegocio.com/contacto. Una sección es un bloque dentro de esa página: el encabezado con tu propuesta, tus servicios, galería, reseñas o el mapa." },
        { p: "Una sola página con 5 o 6 secciones alcanza para que un negocio local se vea profesional y reciba mensajes. Conviene tener más páginas cuando quieres que cada servicio aparezca en Google por separado: si eres dentista, una página de “ortodoncia en Tijuana” tiene más posibilidades de aparecer para esa búsqueda que una sección dentro de tu página principal. Lo explicamos más a fondo en [SEO local](@seo)." },
        { h3: "2. Qué tan larga es cada página" },
        { p: "Cada plan contempla hasta 6 secciones por página. Si tus páginas son más extensas, el precio se ajusta: +10% con 7 a 9 secciones por página y +20% con 10 o más. No cambias de plan, solo hay más diseño y contenido que acomodar." },
        { h3: "3. Cuántos idiomas" },
        { p: "Cada plan incluye un idioma, español o inglés. Un sitio bilingüe es en la práctica dos sitios: cada texto existe dos veces y cada idioma se configura por separado para que Google muestre la versión correcta. El ajuste va de +12% a +25% según el tamaño del sitio. Para negocios de la frontera que atienden clientes en México y en EE. UU. suele valer la pena; lo explicamos en [sitios bilingües](@bilingual)." },
        { h3: "4. Funciones extra" },
        { p: "Estas son las funciones que más nos piden, con el precio y los días que agregan según nuestro cotizador:" },
        { table: {
          head: ["Función", "Precio", "Días hábiles extra"],
          rows: [
            ["Blog", "$4,599 MXN ($250 USD)", "2–4"],
            ["Agenda de citas", "$6,399 MXN ($350 USD)", "2–5"],
            ["Integraciones (CRM, APIs, automatizaciones)", "$7,299 MXN ($400 USD)", "3–6"],
            ["Pagos en línea", "$9,199 MXN ($500 USD)", "3–7"],
            ["Panel interno simple", "$12,999 MXN ($700 USD)", "4–8"],
            ["Sistema con roles, reportes y filtros", "Pasa a desarrollo a medida", "Según el proyecto"],
          ],
        } },
        { h3: "5. Quién escribe los textos" },
        { p: "No es lo mismo acomodar textos y fotos que ya tienes que crearlos desde cero. Si nos entregas todo listo, el precio es el del plan. Si necesitas que te ayudemos a ordenar y pulir tu contenido, suma 10%. Si quieres que escribamos todos los textos y definamos cómo presentar tu negocio, suma 20%. Tener tus textos y fotos listos desde el inicio también hace que el proyecto avance más rápido." },
        { p: "Y si tienes una fecha límite, la entrega acelerada suma 12%, siempre que el alcance lo permita." },

        { h2: "Tres ejemplos con números reales" },
        { p: "Estos son rangos que da nuestro cotizador para tres casos comunes. El precio final se confirma cuando revisamos tu proyecto." },
        { h3: "Un restaurante que quiere recibir pedidos por WhatsApp" },
        { p: "Una sola página con 5 secciones: platillos con fotos, menú, horario, ubicación con mapa y botón de WhatsApp. El dueño ya tiene fotos y textos. Plan Starter: de $10,999 a $12,999 MXN ($599 a $689 USD), entrega en 7 a 10 días hábiles." },
        { h3: "Un despacho o consultorio con clientes en los dos idiomas" },
        { p: "Tres páginas (inicio, servicios y contacto) en español e inglés, con agenda de citas, y con nuestra ayuda para ordenar los textos. Plan Business: de $36,999 a $41,999 MXN ($2,009 a $2,309 USD), entrega en 16 a 27 días hábiles. Es un caso parecido al de [JM & AN Abogados](@project-jmyan), un despacho de Tijuana que antes solo tenía un Linktree." },
        { h3: "Una empresa de servicios que quiere crecer en Google" },
        { p: "Cinco páginas (una por servicio, más inicio y contacto), un blog para publicar guías, y nosotros escribimos todos los textos. Plan Premium: de $49,999 a $56,999 MXN ($2,699 a $3,099 USD), entrega en 19 a 31 días hábiles." },
        { p: "Puedes armar tu propio caso en el [cotizador](@quote): eliges páginas, funciones e idiomas, y te da el rango y los tiempos al momento, con un PDF para descargar." },

        { h2: "Cuándo ya no es una página, sino un sistema" },
        { p: "Si hoy llevas tus pedidos, cotizaciones o inventario en hojas de cálculo y mensajes de WhatsApp, probablemente no necesitas solo una página. Necesitas un sistema: una aplicación con base de datos, usuarios con contraseña y paneles para tu equipo." },
        { p: "Por ejemplo, para [Waldo Distribuciones](@project-waldo) hicimos un catálogo en línea con 9 categorías desde donde sus clientes piden cotización y rastrean su pedido, y un sistema privado para manejar cotizaciones, pedidos, inventario, clientes, proveedores y gastos, con etiquetas de código de barras. Estos proyectos parten de $54,999 MXN ($2,999 USD) y el hosting de la aplicación va de $1,399 a $2,699 MXN al mes, porque usa servidor y base de datos. Más detalles en [sistemas web a medida](@systems)." },

        { h2: "Lo que debería venir incluido en cualquier precio" },
        { p: "Una página barata puede salir cara si después tienes que pagar aparte lo básico. Antes de comparar, revisa que cada propuesta incluya:" },
        { ul: [
          "Dominio (tunegocio.com), hosting y certificado SSL, al menos el primer año.",
          "Diseño adaptable a celular, que es donde la mayoría de tus clientes va a ver tu página.",
          "SEO básico: títulos y descripciones por página, sitemap y una estructura que Google entienda.",
          "Correos con tu dominio, como contacto@tunegocio.com.",
          "Formulario de contacto o botón de WhatsApp que lleguen a ti.",
          "Un número claro de rondas de revisión antes de publicar.",
        ] },

        { h2: "7 preguntas que debes hacer antes de contratar" },
        { p: "Sirven con nosotros o con cualquier otro proveedor. Si alguna respuesta no es clara, pídela por escrito:" },
        { ul: [
          "¿El precio es por el proyecto o hay una mensualidad? ¿Cómo se divide el pago?",
          "¿Cuánto cuesta la renovación a partir del segundo año?",
          "¿A nombre de quién queda registrado el dominio?",
          "¿Cuántas rondas de revisión incluye y cuánto cuesta un cambio después de publicar?",
          "¿Quién escribe los textos y quién consigue las fotos?",
          "¿En cuántos días se entrega y qué necesitan de mí para cumplir esa fecha?",
          "¿Qué pasa con mi sitio si un día quiero cambiar de proveedor?",
        ] },

        { h2: "Lo que pagas después del primer año" },
        { p: "Una página web tiene un costo anual porque el dominio y el hosting se renuevan. Siempre pregunta cuánto cuesta antes de contratar. Así funciona con nosotros:" },
        { table: {
          head: ["Plan", "Renovación anual", "Incluye"],
          rows: [
            ["Starter", "$1,799 MXN ($99 USD)", "Dominio, hosting, SSL y 2 cambios al año"],
            ["Business", "$2,699 MXN ($149 USD)", "Dominio, hosting, SSL y 2 cambios al año"],
            ["Premium", "$3,699 MXN ($199 USD)", "Dominio, hosting, SSL y 2 cambios al año"],
          ],
        } },
        { p: "Si necesitas más cambios, cada uno cuesta $549 MXN ($29 USD) e incluye hasta 10 imágenes o un bloque de texto. Si actualizas seguido, el plan mensual de $699 MXN ($39 USD) incluye 4 cambios al mes. Cada correo adicional cuesta $349 MXN ($19 USD) al año." },
        { p: "Para comparar bien, suma el costo de tres años. Con el plan Starter son $14,597 MXN ($10,999 + 2 renovaciones de $1,799); con Business, $27,397 MXN, y con Premium, $44,397 MXN. Es el número que debes poner junto a cualquier opción con mensualidad, como los constructores tipo Wix, que comparamos en [página a medida o Wix](@post-medida-vs-plantilla)." },

        { h2: "¿Cuál necesito?" },
        { ul: [
          "Estás empezando y quieres que te encuentren y te escriban: Starter, una página bien hecha.",
          "Tienes varios servicios y quieres que cada uno aparezca en Google: Business o Premium, con una página por servicio.",
          "Vas a pagar anuncios en Google o Meta: una [landing page](@landing) enfocada en un solo objetivo.",
          "Atiendes clientes en México y en EE. UU.: suma el segundo idioma.",
          "Llevas pedidos, cotizaciones o inventario a mano: un [sistema a medida](@systems).",
        ] },

        { faq: [
          { q: "¿Tengo que pagar una mensualidad por mi página web?", a: "No. En los planes Starter, Business y Premium pagas el proyecto, no una suscripción: te damos una propuesta con precio cerrado y el esquema de pago (por ejemplo, anticipo para arrancar y saldo a la entrega) queda por escrito antes de empezar. Desde el segundo año solo pagas la renovación anual de dominio, hosting y SSL ($1,799 a $3,699 MXN). Los sistemas a medida sí tienen un hosting mensual porque usan servidor y base de datos." },
          { q: "¿Cuánto tarda en estar lista una página web?", a: "De 7 a 10 días hábiles para una página (Starter), de 10 a 14 para 2 o 3 páginas (Business) y de 14 a 21 para 4 a 6 páginas (Premium). Las funciones extra, el segundo idioma o la redacción de textos agregan algunos días." },
          { q: "¿El precio incluye los textos y las fotos?", a: "El precio del plan supone que nos das tus textos y fotos. Si quieres ayuda para ordenarlos suma 10%, y si quieres que escribamos todo el contenido suma 20%." },
          { q: "¿Puedo pagar en pesos o en dólares?", a: "Sí. Nuestros precios están en pesos y en dólares, así que puedes pagar en la moneda que use tu negocio, en México o en Estados Unidos." },
          { q: "¿Qué pasa si necesito más de 6 secciones por página?", a: "No cambias de plan. El precio se ajusta +10% si tus páginas tienen de 7 a 9 secciones y +20% si tienen 10 o más." },
        ] },
        { cta: "websites" },
      ],
    },
    en: {
      slug: "how-much-does-a-website-cost",
      title: "How Much Does a Small Business Website Cost in 2026?",
      metaDesc:
        "Real website prices in USD and MXN: what drives the cost, how much a blog, booking or a second language adds, 3 quoted examples and what you pay after the first year.",
      excerpt:
        "Real prices in USD and MXN: what drives the cost, what extra features add, 3 quoted examples and what you pay after the first year.",
      body: [
        { p: "Short answer: with us, a small business website costs $599 to $1,999 USD ($10,999 to $36,999 MXN) for the project, with no monthly fees, plus a yearly renewal from the second year of $99 to $199 USD. If you need a web app with a database, user accounts or orders, it starts at $2,999 USD ($54,999 MXN)." },
        { p: "Below we break down where each number comes from: what changes the price, what each extra feature adds, three common businesses quoted with our [quote calculator](@quote) and what you pay in the following years. That way you can compare any proposal, ours or anyone else's." },

        { h2: "Prices at a glance" },
        { table: {
          head: ["Plan", "Project price", "Pages", "Delivery", "Renewal from year 2"],
          rows: [
            ["Starter", "$599 USD ($10,999 MXN)", "1", "7–10 business days", "$99 USD / year"],
            ["Business", "$1,199 USD ($21,999 MXN)", "2 to 3", "10–14 business days", "$149 USD / year"],
            ["Premium", "$1,999 USD ($36,999 MXN)", "4 to 6", "14–21 business days", "$199 USD / year"],
            ["Systems / App", "From $2,999 USD ($54,999 MXN)", "7+ or an app", "Depends on the project", "App hosting: $79–149 USD / month"],
          ],
        } },
        { p: "The first three plans include custom design, mobile-friendly layout, SEO setup, domain, hosting and SSL for the first year, and email on your domain (1, 3 or 5 accounts depending on the plan). They also include revision rounds before launch: 2 on Starter, 4 on Business and 6 on Premium." },

        { h2: "The 5 things that drive the price" },
        { h3: "1. How many pages you need" },
        { p: "This matters most, which is why our plans are based on the number of pages. A page has its own address, like yourbusiness.com/services or yourbusiness.com/contact. A section is a block inside a page: the header with your offer, your services, a gallery, reviews or the map." },
        { p: "A single page with 5 or 6 sections is enough for a local business to look professional and get messages. More pages make sense when you want each service to show up on Google on its own: if you're a dentist, a page for “orthodontics in San Diego” has a better chance of ranking for that search than a section on your homepage. We go deeper on this in [local SEO](@seo)." },
        { h3: "2. How long each page is" },
        { p: "Each plan covers up to 6 sections per page. If your pages are longer, the price adjusts: +10% for 7 to 9 sections per page and +20% for 10 or more. You stay on the same plan; there's just more design and content to fit." },
        { h3: "3. How many languages" },
        { p: "Each plan includes one language, English or Spanish. A bilingual site is in practice two sites: every piece of copy exists twice and each language is set up separately so Google shows the right version. The adjustment is +12% to +25% depending on site size. For businesses serving customers in both the US and Mexico it's usually worth it; see [bilingual websites](@bilingual)." },
        { h3: "4. Extra features" },
        { p: "These are the features we're asked for most, with the price and the days they add according to our quote calculator:" },
        { table: {
          head: ["Feature", "Price", "Extra business days"],
          rows: [
            ["Blog", "$250 USD ($4,599 MXN)", "2–4"],
            ["Appointment booking", "$350 USD ($6,399 MXN)", "2–5"],
            ["Integrations (CRM, APIs, automations)", "$400 USD ($7,299 MXN)", "3–6"],
            ["Online payments", "$500 USD ($9,199 MXN)", "3–7"],
            ["Simple internal dashboard", "$700 USD ($12,999 MXN)", "4–8"],
            ["System with roles, reports and filters", "Moves to a custom build", "Depends on the project"],
          ],
        } },
        { h3: "5. Who writes the copy" },
        { p: "Placing copy and photos you already have isn't the same as creating them from scratch. If you hand us everything ready, the price is the plan price. If you want help organizing and polishing your content, add 10%. If you want us to write all the copy and define how to present your business, add 20%. Having your copy and photos ready from day one also keeps the project moving faster." },
        { p: "And if you have a hard deadline, rush delivery adds 12%, as long as the scope allows it." },

        { h2: "Three examples with real numbers" },
        { p: "These are the ranges our quote calculator gives for three common cases. The final price is confirmed once we review your project." },
        { h3: "A restaurant that wants orders over WhatsApp or text" },
        { p: "A single page with 5 sections: dishes with photos, menu, hours, location with a map and a message button. The owner already has photos and copy. Starter plan: $599 to $689 USD ($10,999 to $12,999 MXN), delivered in 7 to 10 business days." },
        { h3: "A law office or clinic with clients in both languages" },
        { p: "Three pages (home, services and contact) in English and Spanish, with appointment booking, and our help organizing the copy. Business plan: $2,009 to $2,309 USD ($36,999 to $41,999 MXN), delivered in 16 to 27 business days. It's similar to [JM & AN Abogados](@project-jmyan), a Tijuana law firm that only had a Linktree before." },
        { h3: "A service company that wants to grow on Google" },
        { p: "Five pages (one per service, plus home and contact), a blog to publish guides, and we write all the copy. Premium plan: $2,699 to $3,099 USD ($49,999 to $56,999 MXN), delivered in 19 to 31 business days." },
        { p: "You can build your own case in the [quote calculator](@quote): pick pages, features and languages, and it gives you the range and timeline right away, with a downloadable PDF." },

        { h2: "When it's no longer a website, but an app" },
        { p: "If today you track orders, quotes or inventory in spreadsheets and text messages, you probably don't just need a website. You need a web app: an application with a database, user logins and dashboards for your team." },
        { p: "For example, for [Waldo Distribuciones](@project-waldo) we built an online catalog with 9 categories where customers request quotes and track their orders, plus a private system to manage quotes, orders, inventory, clients, suppliers and expenses, with barcode labels. These projects start at $2,999 USD ($54,999 MXN), and app hosting runs $79 to $149 USD a month because it uses a server and database. More in [custom web apps](@systems)." },

        { h2: "What any price should include" },
        { p: "A cheap website can end up expensive if you then have to pay separately for the basics. Before comparing, check that each proposal includes:" },
        { ul: [
          "Domain (yourbusiness.com), hosting and SSL certificate, at least for the first year.",
          "Mobile-friendly design, since that's where most of your customers will see your site.",
          "Basic SEO: titles and descriptions per page, a sitemap and a structure Google understands.",
          "Email on your domain, like contact@yourbusiness.com.",
          "A contact form or message button that actually reaches you.",
          "A clear number of revision rounds before launch.",
        ] },

        { h2: "7 questions to ask before you hire anyone" },
        { p: "They work with us or with any other provider. If an answer isn't clear, ask for it in writing:" },
        { ul: [
          "Is the price for the project or is there a monthly fee? How is payment split?",
          "How much is the renewal from the second year on?",
          "Whose name is the domain registered under?",
          "How many revision rounds are included, and how much is a change after launch?",
          "Who writes the copy and who gets the photos?",
          "How many days until delivery, and what do you need from me to hit that date?",
          "What happens to my site if I ever want to switch providers?",
        ] },

        { h2: "What you pay after the first year" },
        { p: "A website has a yearly cost because the domain and hosting renew. Always ask how much before you sign. Here's how it works with us:" },
        { table: {
          head: ["Plan", "Yearly renewal", "Includes"],
          rows: [
            ["Starter", "$99 USD ($1,799 MXN)", "Domain, hosting, SSL and 2 updates a year"],
            ["Business", "$149 USD ($2,699 MXN)", "Domain, hosting, SSL and 2 updates a year"],
            ["Premium", "$199 USD ($3,699 MXN)", "Domain, hosting, SSL and 2 updates a year"],
          ],
        } },
        { p: "If you need more changes, each one is $29 USD ($549 MXN) and covers up to 10 images or one block of text. If you update often, the $39 USD ($699 MXN) monthly plan includes 4 updates a month. Each additional email account is $19 USD ($349 MXN) a year." },
        { p: "To compare fairly, add up three years. With Starter it's $797 USD ($599 + 2 renewals of $99); with Business, $1,497 USD; and with Premium, $2,397 USD. That's the number to put next to any option with a monthly fee, like Wix-style builders, which we compare in [custom website vs. Wix](@post-medida-vs-plantilla)." },

        { h2: "Which one do I need?" },
        { ul: [
          "You're just starting and want people to find you and reach out: Starter, one well-built page.",
          "You offer several services and want each one to show up on Google: Business or Premium, with one page per service.",
          "You're going to run Google or Meta ads: a [landing page](@landing) focused on a single goal.",
          "You serve customers in both the US and Mexico: add the second language.",
          "You track orders, quotes or inventory by hand: a [custom web app](@systems).",
        ] },

        { faq: [
          { q: "Do I have to pay a monthly fee for my website?", a: "No. On the Starter, Business and Premium plans you pay for the project, not a subscription: you get a fixed-price proposal, and the payment schedule (for example, a deposit to start and the balance on delivery) is agreed in writing before we begin. From the second year you only pay the yearly renewal for domain, hosting and SSL ($99 to $199 USD). Custom web apps do have monthly hosting because they use a server and database." },
          { q: "How long does it take to build a website?", a: "7 to 10 business days for one page (Starter), 10 to 14 for 2 or 3 pages (Business) and 14 to 21 for 4 to 6 pages (Premium). Extra features, a second language or copywriting add a few days." },
          { q: "Does the price include copy and photos?", a: "The plan price assumes you provide your copy and photos. If you want help organizing them, add 10%; if you want us to write all the content, add 20%." },
          { q: "Can I pay in US dollars or Mexican pesos?", a: "Yes. Our prices are set in both USD and MXN, so you can pay in the currency your business uses, in the US or in Mexico." },
          { q: "What if I need more than 6 sections per page?", a: "You stay on the same plan. The price adjusts +10% if your pages have 7 to 9 sections and +20% if they have 10 or more." },
        ] },
        { cta: "websites" },
      ],
    },
  },
  {
    id: "facebook-vs-pagina",
    date: "2026-11-25",
    updated: "2026-12-01",
    service: "landing",
    es: {
      slug: "necesito-pagina-web-si-tengo-facebook",
      title: "¿Necesito una página web si ya tengo Facebook o Instagram?",
      metaDesc:
        "Redes sociales o página web: qué hace cada una, una comparación lado a lado, casos reales de negocios en Tijuana, qué poner en tu primera página y cómo hacer que trabajen juntas.",
      excerpt:
        "Qué hace una página que tus redes no pueden, casos reales de negocios en Tijuana, qué poner en tu primera página y cómo conectarla con tus redes.",
      body: [
        { p: "Respuesta corta: si tus clientes ya te conocen y te escriben por redes, puedes funcionar un tiempo sin página. Pero si quieres que te encuentren personas que todavía no te conocen, sobre todo en Google, sí la necesitas. Las redes sirven para que te sigan; la página sirve para que te encuentren y te contraten." },
        { p: "No se trata de elegir una u otra. En este artículo te explicamos qué hace cada una, cuándo ya vale la pena dar el paso, qué poner en tu primera página y cómo conectarla con tus redes para que se ayuden entre sí." },

        { h2: "Qué pasa cuando alguien te busca en Google" },
        { p: "Piensa en cómo busca un cliente nuevo: escribe “dentista en Tijuana”, “mudanzas en Chula Vista” o “abogado de marcas cerca de mí”. En esas búsquedas, Google muestra arriba un mapa con negocios (que salen de Google Business Profile) y debajo, páginas web. Tus publicaciones de Facebook o Instagram casi nunca aparecen ahí, aunque tengas miles de seguidores." },
        { p: "Además, para que Google te muestre por un servicio, necesita una página que hable de ese servicio: qué incluye, dónde lo das y cómo contratarlo. Una publicación de hace tres meses no cumple esa función. Por eso, la página y el perfil de Google Business son las dos piezas que te ponen frente a clientes nuevos. Te explicamos cómo configurar el perfil en [cómo aparecer en Google Maps](@post-google-maps)." },

        { h2: "Redes sociales y página web, lado a lado" },
        { table: {
          head: ["", "Redes sociales", "Página web"],
          rows: [
            ["Aparecer cuando buscan tu servicio en Google", "Casi nunca", "Sí, es para lo que se construye"],
            ["Publicar novedades todos los días", "Ideal", "No es su función"],
            ["Crear comunidad y conversación", "Ideal", "Limitado"],
            ["Explicar tus servicios, zonas y precios en orden", "Se pierde entre publicaciones", "Siempre en el mismo lugar"],
            ["Correo profesional (contacto@tunegocio.com)", "No", "Sí, con tu dominio"],
            ["Recibir cotizaciones con datos completos", "Por mensaje, a mano", "Con formulario o WhatsApp"],
            ["Destino para anuncios de Google", "No", "Sí"],
            ["Quién pone las reglas", "La plataforma", "Tú"],
            ["Costo", "Gratis (si no pagas anuncios)", "Desde $10,999 MXN, más renovación anual"],
          ],
        } },
        { p: "Las redes ganan en lo que tiene que ver con el día a día y la conversación. La página gana en lo que tiene que ver con que te encuentren, te entiendan y te contacten. Por eso funcionan mejor juntas." },

        { h2: "Lo que una página hace y tus redes no" },
        { h3: "Te pone frente a gente que todavía no te conoce" },
        { p: "En redes, tu contenido le llega sobre todo a quien ya te sigue o a quien le paga la publicidad. En Google llegan personas que en ese momento están buscando lo que vendes, y esas son las que más rápido se convierten en clientes." },
        { h3: "Ordena tu información" },
        { p: "Si tus clientes te preguntan una y otra vez lo mismo (qué servicios das, en qué zonas, cuánto cuesta, cuál es el horario), es señal de que esa información no está a la vista. En tu página está siempre en el mismo lugar, y puedes mandar el enlace en lugar de escribir la respuesta cada vez." },
        { h3: "Da confianza, sobre todo a empresas" },
        { p: "Un dominio propio y un correo como contacto@tunegocio.com se ven más serios que un perfil. Si le vendes a empresas, es común que antes de contratarte busquen tu sitio, y si no lo encuentran pueden pensar que tu negocio es más pequeño o menos formal de lo que es." },
        { h3: "Es tuya" },
        { p: "Las plataformas cambian sus reglas y cuánta gente ve tus publicaciones, y una cuenta puede bloquearse o perderse. Tu página y tu dominio te pertenecen, y nadie decide por ti quién los ve." },

        { h2: "Dos casos reales de Tijuana" },
        { p: "[JM & AN Abogados](@project-jmyan) es un despacho legal que antes de su sitio solo tenía un Linktree para reunir sus enlaces. Un Linktree junta tus redes en un solo lugar, pero no explica qué haces ni te posiciona en Google. Su página bilingüe ahora explica sus 5 áreas de práctica, cada una con sus servicios, y tiene botones para agendar consulta y llamar en todo el sitio." },
        { p: "[Jaka Express](@project-jaka), una empresa de importación y exportación fundada en 2011, no tenía página web. La suya explica el cruce Tijuana–California, sus 6 servicios, la cobertura en Tijuana, San Diego y California, y tiene un formulario de cotización que les llega por correo. En sus palabras: “la información es clara, el diseño es profesional y ahora el contacto con clientes es mucho más sencillo”." },
        { p: "En los dos casos, desde que tienen su página, más clientes los contactan directamente desde el sitio y por correo." },

        { h2: "Señales de que ya necesitas una página" },
        { ul: [
          "Contestas todos los días las mismas preguntas por mensaje: servicios, zonas, precios y horario.",
          "Tus clientes nuevos llegan casi solo por recomendación y quieres que también lleguen por Google.",
          "Vas a pagar anuncios en Google o Meta y necesitas una página a dónde mandar a la gente.",
          "Le vendes a empresas o a clientes en Estados Unidos que esperan ver un sitio y un correo profesional.",
          "Un competidor con menos experiencia aparece en Google y tú no.",
          "Quieres dejar de depender de lo que decida una plataforma.",
        ] },

        { h2: "Qué poner en tu primera página" },
        { p: "Si hoy solo tienes redes, no necesitas un sitio grande para empezar. Una sola página con 6 secciones cubre lo esencial, y mucho del material ya lo tienes en tus redes:" },
        { ul: [
          "Encabezado: qué haces, para quién y en qué ciudad, con un botón de WhatsApp a la vista.",
          "Servicios: una tarjeta por servicio con una descripción corta y, si puedes, un precio de referencia.",
          "Trabajos: tus mejores fotos. Usa las que ya publicaste en Instagram o Facebook, no imágenes de internet.",
          "Reseñas: lo que dicen tus clientes en Google o en Facebook, con su nombre si te dan permiso.",
          "Ubicación o zona de servicio, horario y mapa.",
          "Contacto: formulario, WhatsApp, teléfono y enlaces a tus redes.",
        ] },
        { p: "Eso es exactamente lo que incluye una [landing page](@landing) en nuestro plan Starter: $10,999 MXN ($599 USD), con dominio, hosting y SSL del primer año, lista en 7 a 10 días hábiles. Si quieres ver el desglose completo de precios, lo tenemos en [cuánto cuesta una página web](@post-costo-pagina-web)." },

        { h2: "Cómo hacer que tus redes y tu página trabajen juntas" },
        { ul: [
          "Pon tu página, no un Linktree, en la biografía de Instagram y en la información de Facebook.",
          "Fija una publicación que lleve a tu página, por ejemplo a tus servicios o a tu catálogo.",
          "Usa exactamente el mismo nombre, teléfono y dirección en tus redes, tu página y tu perfil de Google Business.",
          "Agrega el enlace de tu página en tu perfil de Google Business.",
          "Configura el botón de WhatsApp de tu página con un mensaje ya escrito, para saber que te llegaron desde ahí.",
          "Cuando pagues anuncios en Meta, manda a la gente a una página específica de ese servicio, no a tu perfil.",
          "Muestra tus redes en tu página para que quien te encuentre en Google también te pueda seguir.",
        ] },

        { faq: [
          { q: "Si ya tengo muchos seguidores, ¿igual necesito una página?", a: "Tus seguidores ya te conocen. La página sirve sobre todo para que te encuentren quienes todavía no te conocen, cuando buscan tu servicio en Google. Si hoy todos tus clientes llegan por redes y no quieres crecer por otro lado, puedes esperar; si quieres clientes nuevos, conviene tenerla." },
          { q: "¿Una landing page sirve como primera página?", a: "Sí. Una sola página con tus servicios, fotos, reseñas y contacto es suficiente para empezar. Si después quieres una página por servicio, puedes crecer al plan Business." },
          { q: "¿Tengo que dejar de publicar en redes?", a: "No. Sigue publicando: las redes mantienen el contacto con tus clientes y la página te ayuda a conseguir clientes nuevos. Lo ideal es que una lleve a la otra." },
          { q: "¿Los mensajes de la página me llegan a WhatsApp?", a: "Sí. La página lleva un botón de WhatsApp que abre una conversación contigo, y el formulario de contacto te llega por correo." },
          { q: "¿Cuánto tarda en estar lista?", a: "Una página de nuestro plan Starter se entrega en 7 a 10 días hábiles a partir de que tenemos tus textos, logo y fotos." },
        ] },
        { cta: "landing" },
      ],
    },
    en: {
      slug: "do-i-need-a-website-if-i-have-facebook",
      title: "Do I Need a Website If I Already Have Facebook or Instagram?",
      metaDesc:
        "Social media or a website: what each one does, a side-by-side comparison, real business examples, what to put on your first website and how to make them work together.",
      excerpt:
        "What a website does that social media can't, real business examples, what to put on your first website and how to connect it to your social profiles.",
      body: [
        { p: "Short answer: if your customers already know you and message you on social media, you can get by without a website for a while. But if you want people who don't know you yet to find you, especially on Google, you need one. Social media gets people to follow you; a website gets people to find you and hire you." },
        { p: "It's not one or the other. In this article we explain what each one does, when it's worth taking the step, what to put on your first website and how to connect it to your social profiles so they help each other." },

        { h2: "What happens when someone searches for you on Google" },
        { p: "Think about how a new customer searches: they type “dentist in San Diego”, “movers in Chula Vista” or “trademark lawyer near me”. For those searches, Google shows a map of businesses at the top (pulled from Google Business Profile) and websites below. Your Facebook or Instagram posts almost never show up there, even if you have thousands of followers." },
        { p: "And for Google to show you for a service, it needs a page about that service: what's included, where you offer it and how to hire you. A post from three months ago doesn't do that job. That's why your website and your Google Business Profile are the two pieces that put you in front of new customers. We explain how to set up the profile in [how to show up on Google Maps](@post-google-maps)." },

        { h2: "Social media vs. a website, side by side" },
        { table: {
          head: ["", "Social media", "Website"],
          rows: [
            ["Show up when people search for your service on Google", "Almost never", "Yes, that's what it's built for"],
            ["Post updates every day", "Ideal", "Not its job"],
            ["Build community and conversation", "Ideal", "Limited"],
            ["Explain your services, areas and prices clearly", "Lost between posts", "Always in the same place"],
            ["Professional email (contact@yourbusiness.com)", "No", "Yes, on your domain"],
            ["Get quote requests with complete details", "By message, by hand", "With a form or message button"],
            ["Landing spot for Google Ads", "No", "Yes"],
            ["Who sets the rules", "The platform", "You"],
            ["Cost", "Free (unless you run ads)", "From $599 USD, plus yearly renewal"],
          ],
        } },
        { p: "Social media wins at day-to-day updates and conversation. A website wins at getting you found, understood and contacted. That's why they work best together." },

        { h2: "What a website does that social media doesn't" },
        { h3: "It puts you in front of people who don't know you yet" },
        { p: "On social media, your content mostly reaches people who already follow you or people you pay to reach. On Google, you reach people who are searching for what you sell right now, and those are the ones who turn into customers fastest." },
        { h3: "It keeps your information organized" },
        { p: "If customers keep asking you the same things (what services you offer, which areas, how much, what hours), that information isn't easy to find. On your website it's always in the same place, and you can send the link instead of typing the answer every time." },
        { h3: "It builds trust, especially with companies" },
        { p: "Your own domain and an email like contact@yourbusiness.com look more professional than a profile. If you sell to companies, they'll often look up your website before hiring you, and if they can't find one they may assume your business is smaller or less established than it is." },
        { h3: "It belongs to you" },
        { p: "Platforms change their rules and how many people see your posts, and an account can get locked or lost. Your website and domain are yours, and nobody else decides who gets to see them." },

        { h2: "Two real examples from Tijuana" },
        { p: "[JM & AN Abogados](@project-jmyan) is a law firm that only had a Linktree before its website. A Linktree gathers your profiles in one place, but it doesn't explain what you do or help you rank on Google. Their bilingual site now explains their 5 practice areas, each with its services, with buttons to book a consultation and call throughout the site." },
        { p: "[Jaka Express](@project-jaka), an import/export company founded in 2011, didn't have a website. Theirs explains the Tijuana–California crossing, their 6 services and their coverage in Tijuana, San Diego and California, with a quote form that arrives by email. In their words: “the information is clear, the design feels professional, and contacting us is now much easier.”" },
        { p: "In both cases, since the website launched, more customers contact them directly through the site and by email." },

        { h2: "Signs you need a website now" },
        { ul: [
          "You answer the same questions by message every day: services, areas, prices and hours.",
          "New customers come almost only through referrals and you want them to come from Google too.",
          "You're going to run Google or Meta ads and need a page to send people to.",
          "You sell to companies, or to customers across the border, who expect a website and a professional email.",
          "A competitor with less experience shows up on Google and you don't.",
          "You want to stop depending on what a platform decides.",
        ] },

        { h2: "What to put on your first website" },
        { p: "If you only have social media today, you don't need a big site to start. A single page with 6 sections covers the essentials, and you already have a lot of the material on your profiles:" },
        { ul: [
          "Header: what you do, who it's for and in which city, with a message button in plain sight.",
          "Services: one card per service with a short description and, if you can, a starting price.",
          "Work: your best photos. Use the ones you already posted on Instagram or Facebook, not stock images.",
          "Reviews: what your customers say on Google or Facebook, with their name if they're okay with it.",
          "Location or service area, hours and a map.",
          "Contact: form, WhatsApp or text, phone and links to your social profiles.",
        ] },
        { p: "That's exactly what a [landing page](@landing) on our Starter plan includes: $599 USD ($10,999 MXN), with domain, hosting and SSL for the first year, ready in 7 to 10 business days. For the full price breakdown, see [how much a website costs](@post-costo-pagina-web)." },

        { h2: "How to make your social media and website work together" },
        { ul: [
          "Put your website, not a Linktree, in your Instagram bio and Facebook info.",
          "Pin a post that links to your website, for example to your services or catalog.",
          "Use exactly the same name, phone and address on your social profiles, your website and your Google Business Profile.",
          "Add your website link to your Google Business Profile.",
          "Set up your site's message button with a pre-written message, so you know who came from there.",
          "When you run Meta ads, send people to a page about that specific service, not to your profile.",
          "Show your social profiles on your website so people who find you on Google can follow you too.",
        ] },

        { faq: [
          { q: "If I already have a lot of followers, do I still need a website?", a: "Your followers already know you. A website is mainly for people who don't know you yet, when they search for your service on Google. If all your customers come from social media and you don't want to grow another way, you can wait; if you want new customers, it's worth having one." },
          { q: "Can a landing page be my first website?", a: "Yes. A single page with your services, photos, reviews and contact info is enough to start. If you later want one page per service, you can move up to the Business plan." },
          { q: "Do I have to stop posting on social media?", a: "No. Keep posting: social media keeps you in touch with your customers and your website helps you get new ones. Ideally each one points to the other." },
          { q: "Do website messages reach me on WhatsApp?", a: "Yes. The site has a WhatsApp button that opens a conversation with you, and the contact form arrives by email." },
          { q: "How long does it take?", a: "A Starter plan website is delivered in 7 to 10 business days once we have your copy, logo and photos." },
        ] },
        { cta: "landing" },
      ],
    },
  },
  {
    id: "medida-vs-plantilla",
    date: "2026-11-25",
    updated: "2026-12-01",
    service: "websites",
    es: {
      slug: "pagina-a-medida-o-wix",
      title: "Página web a medida o Wix y plantillas: ¿cuál te conviene?",
      metaDesc:
        "Comparación honesta entre Wix, plantillas y una página a medida: tabla lado a lado, cómo calcular el costo real a 3 años, cuándo conviene cada una y qué hacer si ya tienes Wix.",
      excerpt:
        "Wix, plantilla o a medida: tabla comparativa, cómo calcular el costo real a 3 años, cuándo conviene cada una y qué hacer si ya tienes Wix.",
      body: [
        { p: "Respuesta corta: si tienes tiempo, tu presupuesto es muy limitado y necesitas algo sencillo, un constructor como Wix o Squarespace te puede funcionar. Si tu página es una pieza importante para conseguir clientes (quieres aparecer en Google, vas a pagar anuncios o le vendes a empresas), te conviene hacerla a medida." },
        { p: "No queremos convencerte de que un constructor es mala opción, porque no lo es. Lo que sí queremos es que sepas qué ganas y qué pierdes con cada camino, y que hagas la cuenta completa antes de decidir." },

        { h2: "Los tres caminos" },
        { ul: [
          "Constructor (Wix, Squarespace y similares): eliges una plantilla, la editas tú mismo en el navegador y pagas una mensualidad o anualidad a la plataforma.",
          "Plantilla instalada por alguien: un proveedor toma un tema ya hecho, por ejemplo de WordPress, y lo llena con tu información. Es más barato que a medida, pero el diseño y la estructura vienen de la plantilla.",
          "A medida: el diseño y el código se hacen para tu negocio. Pagas el proyecto y después solo la renovación de dominio y hosting.",
        ] },

        { h2: "Comparación lado a lado" },
        { table: {
          head: ["", "Constructor (Wix, Squarespace)", "Plantilla instalada", "A medida"],
          rows: [
            ["Quién lo hace", "Tú", "Un proveedor", "Un proveedor"],
            ["Costo inicial", "Bajo o nada", "Medio", "Más alto"],
            ["Costo recurrente", "Mensualidad mientras exista el sitio", "Hosting y, a veces, licencias y mantenimiento", "Renovación anual de dominio y hosting"],
            ["Diseño", "El de la plantilla, ajustado por ti", "El de la plantilla, con tu información", "Hecho para tu marca"],
            ["Velocidad en celular", "Depende de la plataforma", "Depende del tema y sus extensiones", "Se construye ligero desde el inicio"],
            ["SEO técnico", "Básico, con lo que permite la plataforma", "Depende de quién lo configure", "Configurado a fondo desde el inicio"],
            ["Llevarte el sitio a otro lado", "En muchos casos no se puede", "Sí", "Sí"],
            ["Quién se encarga de lo técnico", "Tú", "Depende del acuerdo", "El proveedor"],
          ],
        } },

        { h2: "Cuándo un constructor te funciona" },
        { ul: [
          "Estás probando una idea y todavía no sabes si el negocio va a seguir en seis meses.",
          "Tienes tiempo y te gusta hacerlo: escribir, acomodar fotos, ajustar el diseño y aprender a usar la plataforma.",
          "Necesitas algo sencillo, la plantilla se parece mucho a lo que buscas y no necesitas aparecer en Google por varios servicios.",
          "Tu presupuesto inicial es muy limitado y prefieres pagar poco al mes.",
        ] },

        { h2: "Los límites que se notan con el tiempo" },
        { h3: "La mensualidad no se acaba" },
        { p: "Con un constructor pagas mientras tu sitio exista. Al principio parece barato, pero a los tres o cinco años la cuenta puede superar lo que habrías pagado por un sitio a medida. Más abajo te enseñamos a hacer esa cuenta." },
        { h3: "En muchos casos no te puedes llevar el sitio" },
        { p: "En varios constructores el diseño y la estructura solo funcionan dentro de la plataforma. Si un día quieres cambiarte, normalmente puedes llevarte tu dominio, tus textos y tus fotos, pero el sitio hay que rehacerlo." },
        { h3: "Te pareces a otros" },
        { p: "Las plantillas más populares se usan en miles de sitios. Si tu competencia usa la misma, tu negocio se ve igual que el suyo justo cuando el cliente está comparando." },
        { h3: "Velocidad y SEO" },
        { p: "Los constructores cargan herramientas para que cualquier persona pueda editar cualquier cosa, y eso puede hacer el sitio más pesado, sobre todo en celular. Además, el SEO técnico queda limitado a lo que la plataforma te deja configurar." },
        { h3: "Tu tiempo" },
        { p: "Escribir, diseñar, acomodar fotos y configurar el SEO toma horas. Vale la pena preguntarte cuánto vale una hora de tu trabajo y cuántas le vas a dedicar a tu sitio." },

        { h2: "Haz la cuenta a 3 años" },
        { p: "Para comparar en serio, no compares solo el precio inicial. Calcula cuánto pagas en total en tres años con cada opción:" },
        { ul: [
          "Constructor: busca el precio actual del plan que de verdad necesitas (con dominio propio, sin anuncios de la plataforma y con las funciones que usarías) y multiplícalo por 36 meses. Suma los correos con tu dominio si se cobran aparte.",
          "A medida: suma el precio del proyecto más dos renovaciones anuales.",
          "En los dos casos, suma también el valor de las horas que tú vas a dedicarle.",
        ] },
        { p: "Con nosotros, la cuenta a tres años queda así: Starter (1 página) $14,597 MXN, Business (2 a 3 páginas) $27,397 MXN y Premium (4 a 6 páginas) $44,397 MXN. Incluye dominio, hosting y SSL, correos con tu dominio y 2 cambios al año desde el segundo año. El desglose completo está en [cuánto cuesta una página web](@post-costo-pagina-web)." },

        { h2: "Qué ganas con una página a medida" },
        { ul: [
          "Un diseño hecho para tu marca y ordenado según lo que tu cliente necesita saber antes de escribirte.",
          "Un sitio ligero que carga rápido en el celular, medido con Lighthouse para cuidar los Core Web Vitals de Google.",
          "SEO técnico desde el inicio: títulos y descripciones por página, datos estructurados, sitemap y, en sitios bilingües, cada idioma configurado por separado.",
          "Funciones hechas para tu negocio cuando las necesitas, como un catálogo con cotizador o un panel para tu equipo.",
          "Alguien que se encarga del dominio, el hosting, los correos y los cambios.",
        ] },
        { p: "Un ejemplo de lo que una plantilla no te da: para [Waldo Distribuciones](@project-waldo) hicimos un catálogo en línea donde sus clientes piden cotización y rastrean su pedido, conectado a un sistema privado de cotizaciones, pedidos e inventario. Y este mismo sitio tiene un [cotizador](@quote) que calcula el precio de tu proyecto y te da un PDF; ningún constructor trae eso de fábrica." },

        { h2: "Preguntas para decidir" },
        { ul: [
          "¿Quiero aparecer en Google por cada uno de mis servicios o solo tener una tarjeta de presentación en línea?",
          "¿Voy a pagar anuncios? Si sí, la página tiene que cargar rápido y estar hecha para convertir.",
          "¿Cuántas horas al mes puedo dedicarle a mi sitio?",
          "¿Cuánto pago en total en tres años con cada opción?",
          "Si quiero cambiarme en el futuro, ¿qué me puedo llevar?",
          "¿Necesito algo que ninguna plantilla hace, como cotizaciones, pedidos o un sitio bilingüe bien configurado?",
        ] },

        { h2: "Si ya tienes Wix y quieres cambiarte" },
        { p: "Es más común de lo que parece, y se puede hacer sin perder lo que ya construiste. Estos son los pasos importantes:" },
        { ul: [
          "Confirma que el dominio está a tu nombre y que tienes acceso a la cuenta donde está registrado.",
          "Guarda tus textos, fotos y, si los tienes, los datos de tus formularios o clientes.",
          "Haz una lista de las direcciones de tu sitio actual que más visitas reciben.",
          "En el sitio nuevo, redirige cada dirección vieja a su equivalente nueva, para no perder lo que Google ya conoce de ti.",
          "Actualiza el enlace de tu página en Google Business Profile y en tus redes.",
          "Cancela el plan del constructor solo cuando el sitio nuevo ya esté publicado y funcionando.",
        ] },

        { h2: "Nuestra recomendación" },
        { p: "Si solo necesitas algo temporal mientras arrancas, un constructor puede servirte un tiempo. Si tu página es una pieza importante para conseguir clientes, conviene que esté hecha a medida: a mediano plazo suele costar lo mismo o menos, carga más rápido y la puedes hacer crecer. En cualquier caso, pregunta siempre a nombre de quién queda el dominio y qué te puedes llevar si un día te cambias." },

        { faq: [
          { q: "¿Puedo llevarme mi dominio de Wix a otro proveedor?", a: "Si el dominio está registrado a tu nombre, normalmente sí se puede transferir o apuntar a otro hosting. Lo que generalmente no puedes llevarte es el diseño del sitio, que solo funciona dentro de la plataforma." },
          { q: "¿Pierdo mi posicionamiento en Google si me cambio de Wix?", a: "Puede moverse un poco mientras Google revisa el sitio nuevo. Si rediriges cada dirección vieja a su equivalente nueva y mantienes el mismo dominio, conservas la mayor parte de lo que ya tenías, y un sitio más rápido y mejor estructurado puede mejorar con el tiempo." },
          { q: "¿Una plantilla de WordPress es lo mismo que una página a medida?", a: "No. Con una plantilla, el diseño y la estructura vienen del tema que se compró y se llenan con tu información. A medida, el diseño y la estructura se hacen para tu negocio desde el inicio." },
          { q: "Con una página a medida, ¿puedo hacer cambios yo mismo?", a: "Después del lanzamiento nos pides los cambios por WhatsApp o correo, y la renovación anual incluye 2. Si necesitas actualizar contenido seguido, como productos, precios o catálogo, se puede incluir un panel de administración como parte de un proyecto a medida." },
        ] },
        { cta: "websites" },
      ],
    },
    en: {
      slug: "custom-website-vs-wix",
      title: "Custom Website vs. Wix and Templates: Which Is Right for You?",
      metaDesc:
        "An honest comparison of Wix, templates and a custom website: side-by-side table, how to calculate the real 3-year cost, when each makes sense and what to do if you're already on Wix.",
      excerpt:
        "Wix, template or custom: comparison table, how to calculate the real 3-year cost, when each makes sense and what to do if you're already on Wix.",
      body: [
        { p: "Short answer: if you have time, a very tight budget and need something simple, a builder like Wix or Squarespace can work for you. If your website is an important part of how you get customers (you want to show up on Google, plan to run ads or sell to companies), it's worth having it custom built." },
        { p: "We're not going to tell you a builder is a bad choice, because it isn't. What we want is for you to know what you gain and what you give up with each path, and to do the full math before you decide." },

        { h2: "The three paths" },
        { ul: [
          "Builder (Wix, Squarespace and similar): you pick a template, edit it yourself in the browser and pay the platform monthly or yearly.",
          "Template installed by someone: a provider takes a ready-made theme, for example a WordPress theme, and fills it with your information. It's cheaper than custom, but the design and structure come from the template.",
          "Custom: the design and code are made for your business. You pay for the project and then just the domain and hosting renewal.",
        ] },

        { h2: "Side-by-side comparison" },
        { table: {
          head: ["", "Builder (Wix, Squarespace)", "Installed template", "Custom"],
          rows: [
            ["Who builds it", "You", "A provider", "A provider"],
            ["Upfront cost", "Low or none", "Medium", "Higher"],
            ["Ongoing cost", "Monthly fee for as long as the site exists", "Hosting and sometimes licenses and maintenance", "Yearly domain and hosting renewal"],
            ["Design", "The template's, tweaked by you", "The template's, with your information", "Made for your brand"],
            ["Speed on phones", "Depends on the platform", "Depends on the theme and its plugins", "Built lightweight from the start"],
            ["Technical SEO", "Basic, whatever the platform allows", "Depends on who sets it up", "Fully set up from the start"],
            ["Taking your site elsewhere", "Often not possible", "Yes", "Yes"],
            ["Who handles the technical side", "You", "Depends on the agreement", "The provider"],
          ],
        } },

        { h2: "When a builder works for you" },
        { ul: [
          "You're testing an idea and don't know yet if the business will still be around in six months.",
          "You have the time and enjoy it: writing, placing photos, adjusting the design and learning the platform.",
          "You need something simple, the template is very close to what you want and you don't need to rank on Google for several services.",
          "Your starting budget is very limited and you'd rather pay a little each month.",
        ] },

        { h2: "The limits you notice over time" },
        { h3: "The monthly fee never ends" },
        { p: "With a builder you pay for as long as your site exists. It looks cheap at first, but after three to five years the total can exceed what you'd have paid for a custom site. Below we show you how to do that math." },
        { h3: "Often you can't take your site with you" },
        { p: "On several builders, the design and structure only work inside the platform. If you ever want to switch, you can usually take your domain, copy and photos, but the site has to be rebuilt." },
        { h3: "You look like everyone else" },
        { p: "The most popular templates are used on thousands of sites. If your competitor uses the same one, your business looks just like theirs right when the customer is comparing." },
        { h3: "Speed and SEO" },
        { p: "Builders load tools so anyone can edit anything, which can make the site heavier, especially on phones. And technical SEO is limited to what the platform lets you configure." },
        { h3: "Your time" },
        { p: "Writing, designing, placing photos and setting up SEO takes hours. It's worth asking yourself what an hour of your work is worth and how many you'll spend on your site." },

        { h2: "Do the 3-year math" },
        { p: "To compare for real, don't just compare the upfront price. Add up what you'd pay in total over three years with each option:" },
        { ul: [
          "Builder: look up the current price of the plan you actually need (with your own domain, no platform ads and the features you'd use) and multiply by 36 months. Add email on your domain if it's billed separately.",
          "Custom: add the project price plus two yearly renewals.",
          "In both cases, also add the value of the hours you'll put into it.",
        ] },
        { p: "With us, the three-year total is: Starter (1 page) $797 USD, Business (2 to 3 pages) $1,497 USD and Premium (4 to 6 pages) $2,397 USD. That includes domain, hosting and SSL, email on your domain and 2 updates a year from the second year. The full breakdown is in [how much a website costs](@post-costo-pagina-web)." },

        { h2: "What you get with a custom website" },
        { ul: [
          "A design made for your brand and organized around what your customers need to know before reaching out.",
          "A lightweight site that loads fast on phones, measured with Lighthouse to keep Google's Core Web Vitals in check.",
          "Technical SEO from the start: titles and descriptions per page, structured data, a sitemap and, on bilingual sites, each language set up separately.",
          "Features built for your business when you need them, like a quoting catalog or a dashboard for your team.",
          "Someone who handles the domain, hosting, email and changes.",
        ] },
        { p: "An example of what a template won't give you: for [Waldo Distribuciones](@project-waldo) we built an online catalog where customers request quotes and track their orders, connected to a private system for quotes, orders and inventory. And this very site has a [quote calculator](@quote) that prices your project and gives you a PDF; no builder ships with that." },

        { h2: "Questions to help you decide" },
        { ul: [
          "Do I want to show up on Google for each of my services, or just have an online business card?",
          "Am I going to run ads? If so, the page has to load fast and be built to convert.",
          "How many hours a month can I spend on my site?",
          "How much will I pay in total over three years with each option?",
          "If I want to switch in the future, what can I take with me?",
          "Do I need something no template does, like quotes, orders or a properly set-up bilingual site?",
        ] },

        { h2: "If you're already on Wix and want to switch" },
        { p: "It's more common than you'd think, and you can do it without losing what you've built. These are the key steps:" },
        { ul: [
          "Make sure the domain is in your name and that you can access the account where it's registered.",
          "Save your copy, photos and, if you have them, your form submissions or customer data.",
          "List the addresses on your current site that get the most visits.",
          "On the new site, redirect each old address to its new equivalent so you don't lose what Google already knows about you.",
          "Update your website link on your Google Business Profile and social profiles.",
          "Cancel the builder plan only once the new site is live and working.",
        ] },

        { h2: "Our recommendation" },
        { p: "If you only need something temporary while you get started, a builder can work for a while. If your website is an important part of how you get customers, it's worth having it custom built: over the medium term it usually costs the same or less, loads faster and can grow with you. Either way, always ask whose name the domain is in and what you can take with you if you ever switch." },

        { faq: [
          { q: "Can I move my domain from Wix to another provider?", a: "If the domain is registered in your name, you can usually transfer it or point it to other hosting. What you generally can't take is the site design, which only works inside the platform." },
          { q: "Will I lose my Google rankings if I switch from Wix?", a: "They may shift a bit while Google reviews the new site. If you redirect each old address to its new equivalent and keep the same domain, you keep most of what you had, and a faster, better-structured site can improve over time." },
          { q: "Is a WordPress template the same as a custom website?", a: "No. With a template, the design and structure come from the theme that was bought and get filled with your information. With custom, the design and structure are made for your business from the start." },
          { q: "With a custom website, can I make changes myself?", a: "After launch you send us changes by WhatsApp or email, and the yearly renewal includes 2. If you need to update content often, like products, prices or a catalog, an admin panel can be included as part of a custom project." },
        ] },
        { cta: "websites" },
      ],
    },
  },
  {
    id: "google-maps",
    date: "2026-11-25",
    updated: "2026-12-01",
    service: "seo",
    es: {
      slug: "como-aparecer-en-google-maps",
      title: "Cómo aparecer en Google Maps: guía de Google Business Profile",
      metaDesc:
        "Guía paso a paso para aparecer en Google Maps con Google Business Profile: crear y verificar tu perfil, categorías, fotos, reseñas (con mensaje de ejemplo), errores que te pueden suspender y cómo conectarlo con tu página.",
      excerpt:
        "Paso a paso para aparecer en Google Maps: crear y verificar tu perfil, categorías, fotos, cómo pedir reseñas, errores que te pueden suspender y cómo conectarlo con tu página.",
      body: [
        { p: "Cuando alguien busca “plomero cerca de mí” o “diseño web en Tijuana”, Google muestra primero un mapa con unos cuantos negocios y, debajo, las páginas web. Los negocios del mapa salen de Google Business Profile, el perfil gratuito de Google para negocios. Si tu negocio no tiene uno, no aparece ahí, por bueno que sea." },
        { p: "Esta guía te lleva paso a paso: qué preparar, cómo crear y verificar tu perfil, cómo llenarlo para que Google lo entienda, cómo conseguir reseñas, qué errores evitar y cómo conectarlo con tu página web." },

        { h2: "Cómo decide Google a quién mostrar" },
        { p: "Google explica que sus resultados locales dependen de tres cosas:" },
        { ul: [
          "Relevancia: qué tan bien coincide tu perfil con lo que la persona buscó. Aquí pesan tu categoría, tus servicios y tu descripción.",
          "Distancia: qué tan cerca estás de quien busca o de la zona que mencionó. Esto no lo puedes cambiar.",
          "Prominencia: qué tan conocido es tu negocio. Aquí cuentan tus reseñas, tu página web y lo que se dice de ti en internet.",
        ] },
        { p: "Todo lo que sigue en esta guía sirve para mejorar la relevancia y la prominencia, que son las dos que sí dependen de ti." },

        { h2: "Antes de empezar, ten a la mano" },
        { ul: [
          "Una cuenta de Google del negocio, no tu cuenta personal, para que no dependa de una sola persona.",
          "El nombre real de tu negocio, tal como aparece en tu letrero, tus facturas o tu página.",
          "Tu dirección, o la lista de ciudades o zonas donde das servicio si vas a domicilio.",
          "Un teléfono que contesten, tu horario y el enlace a tu página web.",
          "Fotos reales: logo, fachada, interior, tu equipo y tus trabajos.",
        ] },

        { h2: "Paso 1. Crea o reclama tu perfil" },
        { p: "Entra a google.com/business con la cuenta del negocio y busca su nombre. Si ya existe un perfil (a veces Google lo crea solo con información de internet), reclámalo; si no, créalo." },
        { p: "Si atiendes a tus clientes en tu local, pon tu dirección. Si vas a domicilio, como un plomero, un fotógrafo o una empresa de limpieza, configúralo como negocio con zona de servicio: ocultas tu dirección y eliges las ciudades o zonas que cubres. Si haces las dos cosas, puedes poner dirección y zona de servicio." },

        { h2: "Paso 2. Verifica tu negocio" },
        { p: "Google te pide comprobar que el negocio existe y es tuyo. El método depende de tu caso: puede ser un video, una llamada o mensaje con un código, un correo o una carta. Mientras no lo verifiques, tu perfil no aparece completo en las búsquedas." },
        { p: "Si te toca verificar con video, ten listo lo que demuestre que el negocio es real: tu letrero o fachada, tus herramientas o tu vehículo rotulado, y algo que pruebe que tienes acceso (por ejemplo, abrir tu local o mostrar documentos del negocio). Graba en una sola toma, sin cortes." },

        { h2: "Paso 3. Llena todo con cuidado" },
        { h3: "Categoría principal" },
        { p: "Es de lo que más pesa en la relevancia. Elige la que describe lo que haces, no lo que te gustaría hacer. Un truco: busca en Google Maps tu servicio en tu ciudad, abre los primeros negocios y fíjate qué categoría usan; aparece justo debajo de su nombre. Después agrega categorías secundarias solo para servicios que de verdad ofreces." },
        { h3: "Descripción" },
        { p: "Tienes hasta 750 caracteres. Di qué haces, para quién, en qué zonas y qué te distingue, en lenguaje normal. No repitas palabras clave ni pongas enlaces o promociones." },
        { h3: "Servicios o productos" },
        { p: "Agrega cada servicio con una descripción corta y, si puedes, un precio de referencia. Esta información le ayuda a Google a mostrarte en búsquedas más específicas." },
        { h3: "Horario" },
        { p: "Pon tu horario real y agrega horarios especiales en días festivos. Un cliente que llega y encuentra cerrado deja una mala reseña." },
        { h3: "Fotos" },
        { p: "Sube tu logo, una foto de portada, tu fachada (para que te encuentren al llegar), el interior, tu equipo y, sobre todo, tus trabajos. Evita fotos de internet. Sube fotos nuevas de vez en cuando: un perfil activo se ve más confiable." },
        { p: "Y un detalle importante: usa exactamente el mismo nombre, dirección y teléfono en tu perfil, tu página web y tus redes. Que coincidan en todos lados le da confianza a Google." },

        { h2: "Paso 4. Consigue reseñas (con texto)" },
        { p: "Las reseñas son de lo que más ayuda a la prominencia y a que la gente te elija. Desde tu perfil puedes copiar un enlace directo para dejar reseña. Mándalo por WhatsApp a tus clientes contentos justo después de terminar el trabajo, que es cuando más dispuestos están." },
        { p: "Un mensaje como este funciona bien: “¡Gracias por confiar en nosotros, Laura! Si te gustó el servicio, nos ayudaría mucho una reseña en Google. Si puedes, cuenta qué te hicimos y en qué ciudad, porque eso ayuda a que otras personas nos encuentren. Aquí está el enlace: …”" },
        { p: "Pedirles que mencionen el servicio y la ciudad no es un truco: Google lee el texto de las reseñas y eso le ayuda a entender qué haces y dónde." },
        { ul: [
          "Contesta todas las reseñas, las buenas y las malas, en pocos días.",
          "En una reseña negativa, agradece, no discutas en público y ofrece resolverlo por mensaje.",
          "No ofrezcas descuentos ni regalos a cambio de reseñas: va contra las reglas de Google.",
          "No pidas reseñas a familiares ni escribas reseñas falsas. Google las detecta y las puede borrar o suspender tu perfil.",
        ] },

        { h2: "Paso 5. Mantén tu perfil activo" },
        { p: "Publica de vez en cuando desde tu perfil: un trabajo reciente, una promoción o una novedad. Actualiza tu horario cuando cambie, responde los mensajes si los activaste y sube fotos nuevas. No necesitas hacerlo todos los días; con algo al mes ya se nota que el negocio está activo." },

        { h2: "Paso 6. Conéctalo con una buena página web" },
        { p: "Tu perfil y tu página se refuerzan entre sí. Cuando Google ve una página rápida, con tus servicios bien explicados, tu ciudad y los mismos datos de contacto que tu perfil, entiende mejor qué haces y dónde. Esto es lo que más ayuda:" },
        { ul: [
          "Una página por cada servicio importante, que mencione la ciudad o zona donde lo das.",
          "Tu nombre, dirección y teléfono en el pie de página, iguales a los de tu perfil.",
          "Un mapa con tu ubicación en la página de contacto.",
          "Datos estructurados que le dicen a Google, en su propio lenguaje, qué tipo de negocio eres, dónde estás y tu horario.",
          "El enlace a tu página dentro de tu perfil de Google Business.",
        ] },
        { p: "Por eso, en nuestro servicio de [SEO local](@seo) configuramos tu perfil de Google Business junto con tu sitio. Un ejemplo de página enfocada en una ciudad es nuestra página de [diseño de páginas web en Tijuana](@tijuana)." },

        { h2: "Errores que te pueden costar el perfil" },
        { ul: [
          "Agregar palabras clave al nombre, como “Plomería López – Plomero urgente Tijuana 24 horas”. Es de las causas más comunes de suspensión.",
          "Usar una oficina virtual, un apartado postal o una dirección donde no atiendes.",
          "Tener perfiles duplicados del mismo negocio.",
          "Usar teléfonos distintos en tu perfil, tu página y tus redes.",
          "Cambiar el nombre, la dirección o la categoría muy seguido: puede volver a pedirte verificación.",
          "Reseñas falsas o compradas.",
        ] },
        { p: "Si tu perfil llega a suspenderse, revisa las reglas de Google para perfiles de negocio, corrige lo que no las cumpla y pide la revisión desde tu propio perfil. Ten a la mano pruebas de que el negocio es real, como fotos de tu letrero o documentos." },

        { h2: "¿Cuánto tarda?" },
        { p: "Aparecer en Maps puede tomar desde días hasta unas semanas después de verificar. Subir de posición depende de tu categoría, la distancia, tus reseñas y tu página, y es un proceso de meses, no de días. Nadie puede garantizarte el primer lugar; lo que sí puedes hacer es tener tu perfil completo, verificado y activo." },

        { h2: "Lista para revisar tu perfil" },
        { ul: [
          "Perfil verificado, con el nombre real del negocio y sin palabras clave agregadas.",
          "Categoría principal correcta y secundarias solo de servicios que sí das.",
          "Dirección o zona de servicio, horario (con días festivos), teléfono y página web.",
          "Descripción y lista de servicios completas.",
          "Al menos 10 fotos reales, incluyendo fachada y trabajos.",
          "Un enlace de reseñas listo para mandar por WhatsApp, y todas las reseñas contestadas.",
          "Los mismos datos de contacto en tu perfil, tu página y tus redes.",
        ] },

        { faq: [
          { q: "¿Necesito un local para aparecer en Google Maps?", a: "No. Si vas a domicilio, puedes configurar tu perfil como negocio con zona de servicio: ocultas tu dirección y eliges las ciudades o zonas que cubres." },
          { q: "¿Cuánto cuesta Google Business Profile?", a: "El perfil es gratis. Lo que puede tener costo es la ayuda para configurarlo y optimizarlo, o la página web que lo acompaña." },
          { q: "Si mi negocio está en Tijuana, ¿puedo aparecer en Maps en San Diego?", a: "Tu perfil representa el lugar donde de verdad está tu negocio, y no puedes poner una dirección donde no atiendes. Para clientes en Estados Unidos lo que más ayuda es tener tu página en inglés, con tus servicios bien explicados y las zonas que atiendes." },
          { q: "¿Puedo tener más de un perfil?", a: "Solo uno por ubicación real. Si tienes varias sucursales, cada una puede tener su perfil; si es el mismo negocio en el mismo lugar, tener perfiles duplicados puede causar una suspensión." },
          { q: "¿Cuánto tarda en aparecer mi negocio en Maps?", a: "Desde días hasta unas semanas después de verificar. Subir de posición toma meses y depende de tu categoría, la distancia, tus reseñas y tu página." },
        ] },
        { cta: "seo" },
      ],
    },
    en: {
      slug: "how-to-show-up-on-google-maps",
      title: "How to Show Up on Google Maps: A Google Business Profile Guide",
      metaDesc:
        "Step-by-step guide to showing up on Google Maps with Google Business Profile: create and verify your profile, categories, photos, reviews (with a sample message), mistakes that get you suspended and how to connect it to your website.",
      excerpt:
        "Step by step to show up on Google Maps: create and verify your profile, categories, photos, how to ask for reviews, mistakes that get you suspended and how to connect your website.",
      body: [
        { p: "When someone searches “plumber near me” or “web design in Tijuana”, Google first shows a map with a few businesses, and websites below it. The businesses on the map come from Google Business Profile, Google's free profile for businesses. If your business doesn't have one, it won't show up there, no matter how good it is." },
        { p: "This guide walks you through it: what to prepare, how to create and verify your profile, how to fill it out so Google understands it, how to get reviews, which mistakes to avoid and how to connect it to your website." },

        { h2: "How Google decides who to show" },
        { p: "Google says its local results depend on three things:" },
        { ul: [
          "Relevance: how well your profile matches what the person searched for. Your category, services and description matter here.",
          "Distance: how close you are to the person searching or the area they mentioned. You can't change this.",
          "Prominence: how well known your business is. Your reviews, your website and what's said about you online count here.",
        ] },
        { p: "Everything else in this guide improves relevance and prominence, the two that are actually up to you." },

        { h2: "Before you start, have ready" },
        { ul: [
          "A Google account for the business, not your personal one, so it doesn't depend on a single person.",
          "Your business's real name, exactly as it appears on your sign, invoices or website.",
          "Your address, or the list of cities or areas you serve if you go to customers.",
          "A phone number someone answers, your hours and your website link.",
          "Real photos: logo, storefront, interior, your team and your work.",
        ] },

        { h2: "Step 1. Create or claim your profile" },
        { p: "Go to google.com/business with the business account and search for its name. If a profile already exists (sometimes Google creates one automatically from information online), claim it; if not, create it." },
        { p: "If customers come to your location, add your address. If you go to them, like a plumber, photographer or cleaning company, set it up as a service-area business: you hide your address and choose the cities or areas you cover. If you do both, you can add an address and a service area." },

        { h2: "Step 2. Verify your business" },
        { p: "Google asks you to prove the business exists and is yours. The method depends on your case: it can be a video, a call or text with a code, an email or a postcard. Until you verify it, your profile won't fully show up in search." },
        { p: "If you get video verification, have proof the business is real ready to show: your sign or storefront, your tools or branded vehicle, and something that shows you have access (for example, unlocking your location or showing business documents). Record it in one continuous take." },

        { h2: "Step 3. Fill everything out carefully" },
        { h3: "Primary category" },
        { p: "It's one of the biggest relevance factors. Choose the one that describes what you do, not what you'd like to do. A tip: search Google Maps for your service in your city, open the top businesses and check which category they use; it's right under their name. Then add secondary categories only for services you actually offer." },
        { h3: "Description" },
        { p: "You get up to 750 characters. Say what you do, for whom, in which areas and what sets you apart, in plain language. Don't stuff keywords or add links or promotions." },
        { h3: "Services or products" },
        { p: "Add each service with a short description and, if you can, a starting price. This helps Google show you for more specific searches." },
        { h3: "Hours" },
        { p: "List your real hours and add special hours for holidays. A customer who shows up to a closed door leaves a bad review." },
        { h3: "Photos" },
        { p: "Upload your logo, a cover photo, your storefront (so people recognize it when they arrive), the interior, your team and, above all, your work. Avoid stock photos. Add new photos now and then: an active profile looks more trustworthy." },
        { p: "One important detail: use exactly the same name, address and phone number on your profile, your website and your social profiles. Consistency everywhere builds trust with Google." },

        { h2: "Step 4. Get reviews (with text)" },
        { p: "Reviews do more than almost anything for prominence and for getting people to choose you. From your profile you can copy a direct link to leave a review. Text it to happy customers right after you finish the job, when they're most willing." },
        { p: "A message like this works well: “Thanks for trusting us, Laura! If you liked the service, a Google review would help us a lot. If you can, mention what we did and the city, since that helps other people find us. Here's the link: …”" },
        { p: "Asking them to mention the service and city isn't a trick: Google reads review text, and it helps Google understand what you do and where." },
        { ul: [
          "Reply to every review, good and bad, within a few days.",
          "For a negative review, say thanks, don't argue in public and offer to sort it out by message.",
          "Don't offer discounts or gifts in exchange for reviews: it's against Google's rules.",
          "Don't ask family for reviews or write fake ones. Google detects them and can remove them or suspend your profile.",
        ] },

        { h2: "Step 5. Keep your profile active" },
        { p: "Post from your profile now and then: a recent job, an offer or some news. Update your hours when they change, reply to messages if you turned them on and add new photos. You don't need to do it every day; something once a month already shows the business is active." },

        { h2: "Step 6. Connect it to a good website" },
        { p: "Your profile and your website reinforce each other. When Google sees a fast site with your services clearly explained, your city and the same contact details as your profile, it better understands what you do and where. This is what helps most:" },
        { ul: [
          "One page for each main service, mentioning the city or area where you offer it.",
          "Your name, address and phone in the footer, matching your profile.",
          "A map with your location on the contact page.",
          "Structured data that tells Google, in its own language, what kind of business you are, where you are and your hours.",
          "Your website link inside your Google Business Profile.",
        ] },
        { p: "That's why, in our [local SEO](@seo) service, we set up your Google Business Profile together with your website. For an example of a page focused on one city, see our [web design in Tijuana](@tijuana) page." },

        { h2: "Mistakes that can cost you your profile" },
        { ul: [
          "Adding keywords to your name, like “Lopez Plumbing – Emergency Plumber San Diego 24/7”. It's one of the most common reasons for suspension.",
          "Using a virtual office, a PO box or an address where you don't serve customers.",
          "Having duplicate profiles for the same business.",
          "Using different phone numbers on your profile, website and social profiles.",
          "Changing your name, address or category too often: it can trigger re-verification.",
          "Fake or paid reviews.",
        ] },
        { p: "If your profile gets suspended, review Google's business profile guidelines, fix whatever doesn't comply and request a review from your profile. Have proof the business is real on hand, like photos of your sign or documents." },

        { h2: "How long does it take?" },
        { p: "Showing up on Maps can take anywhere from days to a few weeks after verification. Moving up depends on your category, distance, reviews and website, and it takes months, not days. Nobody can guarantee you the top spot; what you can do is keep your profile complete, verified and active." },

        { h2: "Checklist for your profile" },
        { ul: [
          "Verified profile, with your business's real name and no added keywords.",
          "Correct primary category, and secondary ones only for services you actually offer.",
          "Address or service area, hours (including holidays), phone and website.",
          "Complete description and services list.",
          "At least 10 real photos, including your storefront and your work.",
          "A review link ready to text, and every review answered.",
          "The same contact details on your profile, website and social profiles.",
        ] },

        { faq: [
          { q: "Do I need a physical location to show up on Google Maps?", a: "No. If you go to your customers, you can set up your profile as a service-area business: you hide your address and choose the cities or areas you cover." },
          { q: "How much does Google Business Profile cost?", a: "The profile is free. What can cost money is help setting it up and optimizing it, or the website that goes with it." },
          { q: "Can I show up on Maps in a city where I don't have a location?", a: "Your profile represents where your business actually is, and you can't list an address where you don't serve customers. To reach customers in other cities, what helps most is a website with pages for the services and areas you cover." },
          { q: "Can I have more than one profile?", a: "Only one per real location. If you have several branches, each can have its own profile; if it's the same business at the same place, duplicate profiles can get you suspended." },
          { q: "How long until my business shows up on Maps?", a: "Anywhere from days to a few weeks after verification. Moving up takes months and depends on your category, distance, reviews and website." },
        ] },
        { cta: "seo" },
      ],
    },
  },
];

// Portada de cada artículo: public/covers/<id>-<lang>.{webp,jpg} (scripts/blog-covers.mjs).
export const blogCover = (id, lang, ext = "webp") => `/covers/${id}-${lang}.${ext}`;

export const BLOG_UI = {
  es: {
    eyebrow: "Blog",
    h1: "Ideas claras para tu",
    accent: "negocio en línea",
    intro: "Respuestas honestas a las preguntas que más nos hacen sobre páginas web, Google y cómo conseguir clientes en línea.",
    metaTitle: "Blog sobre páginas web y SEO para negocios | Jumalancers",
    metaDesc:
      "Guías claras sobre cuánto cuesta una página web, cómo aparecer en Google Maps y cómo elegir entre una página a medida o una plantilla.",
    read: "Leer artículo",
    published: "Publicado el",
    by: "Por Jumalancers",
    more: "Más artículos",
    back: "Todos los artículos",
    ctaTitle: "¿Quieres ayuda con tu página?",
    ctaDesc: "Cuéntanos de tu negocio por WhatsApp o correo y te decimos qué te conviene, con precio y tiempos claros.",
    serviceLink: "Ver el servicio",
    faqTitle: "Preguntas frecuentes",
  },
  en: {
    eyebrow: "Blog",
    h1: "Clear ideas for your",
    accent: "business online",
    intro: "Honest answers to the questions we hear most about websites, Google and getting customers online.",
    metaTitle: "Blog on Websites & SEO for Small Businesses | Jumalancers",
    metaDesc:
      "Clear guides on how much a website costs, how to show up on Google Maps and how to choose between a custom website and a template.",
    read: "Read article",
    published: "Published",
    by: "By Jumalancers",
    more: "More articles",
    back: "All articles",
    ctaTitle: "Want help with your website?",
    ctaDesc: "Tell us about your business over WhatsApp or email and we'll tell you what makes sense, with a clear price and timeline.",
    serviceLink: "See the service",
    faqTitle: "Frequently asked questions",
  },
};
