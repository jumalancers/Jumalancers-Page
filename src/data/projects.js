// Proyectos reales de clientes (fuente única). Capturas en /public/work/<id>-{desktop,desktop-720,mobile,long}.webp
// market: "mx" | "us". Campos base (id, name, url, market, industry, location, featured) no se renombran.
// Campos extra: kind ("site" | "system"), stack[], year, summary{es,en}, features{es[],en[]}, testimonial{es,en,author},
// before{es,en} (qué tenían antes), built{es[],en[]} (secciones reales del sitio), result{es,en} (lo que contó Carlos, sin cifras).
// Datos tomados de las fuentes de cada proyecto (meta, schema, estructura, git log). Sin métricas inventadas.
export const PROJECTS = [
  {
    id: "jmyan",
    name: "JM & AN Abogados",
    url: "https://jmyanabogados.com",
    market: "mx",
    industry: { es: "Despacho legal", en: "Law firm" },
    location: "Tijuana, BC",
    featured: true,
    kind: "site",
    stack: ["Astro", "React", "Tailwind CSS"],
    year: 2026,
    before: {
      es: "Antes de su sitio, el despacho solo tenía un Linktree para reunir sus enlaces.",
      en: "Before this website, the firm only had a Linktree to gather its links.",
    },
    challenge: {
      es: [
        "El despacho atiende a emprendedores y empresas en crecimiento: registro de marcas, contratos, constitución de sociedades y litigio. Un Linktree servía para compartir su WhatsApp y sus redes, pero no explicaba qué hacen, en qué se diferencian ni por qué confiarles un asunto legal.",
        "Necesitaban un sitio que transmitiera la seriedad de un despacho, que explicara cada área de práctica en lenguaje claro para alguien que no es abogado, que mostrara pruebas reales de su trabajo y que llevara al visitante a agendar una consulta sin vueltas, en español y en inglés.",
      ],
      en: [
        "The firm works with entrepreneurs and growing companies: trademark registration, contracts, incorporation and litigation. A Linktree was enough to share their WhatsApp and social media, but it didn't explain what they do, what sets them apart or why someone should trust them with a legal matter.",
        "They needed a website that conveyed the seriousness of a law firm, explained each practice area in plain language for non-lawyers, showed real proof of their work and led visitors to book a consultation without detours, in both Spanish and English.",
      ],
    },
    built: {
      es: [
        "Inicio con la propuesta del despacho para emprendedores y empresas en crecimiento: “No improvisamos. Construimos.”",
        "5 áreas de práctica, cada una con su propia página: litigio civil, mercantil y administrativo; derecho corporativo; propiedad intelectual; derecho contractual y formalización notarial y registral",
        "Programa de referidos “Aliados que suman”, con sus reglas, comisiones y un proceso en 4 pasos",
        "Empresas que han confiado en el despacho y galería de títulos de marca entregados",
        "Historia, visión y fundadores del despacho",
        "Blog del despacho",
        "Botones para agendar consulta, llamar y escribir por WhatsApp en todo el sitio",
      ],
      en: [
        "Homepage with the firm's offer for entrepreneurs and growing companies: “We don't improvise. We build.”",
        "5 practice areas, each with its own page: civil, commercial and administrative litigation; corporate law; intellectual property; contract law and notarial and registry services",
        "“Aliados que suman” referral program, with its rules, commissions and a 4-step process",
        "Companies that have trusted the firm and a gallery of delivered trademark certificates",
        "The firm's story, vision and founders",
        "The firm's blog",
        "Buttons to book a consultation, call and message on WhatsApp throughout the site",
      ],
    },
    approach: {
      es: [
        ["Un mensaje que se entiende en segundos", "El inicio abre con la frase del despacho, “No improvisamos. Construimos.”, y una línea que explica la propuesta: un negocio no necesita solo un abogado, necesita estructura, estrategia y respaldo. Debajo están los dos caminos principales: agendar consulta o ver servicios."],
        ["Diseño que transmite autoridad", "Usamos una paleta oscura con dorado, una tipografía serif clásica para los títulos y fotos reales del equipo en la oficina, con clientes y en campo. El objetivo era que el sitio se sintiera como un despacho serio y cercano, no como una plantilla genérica."],
        ["Confianza con pruebas reales", "En lugar de promesas, el sitio muestra los logos de empresas que han trabajado con el despacho y una galería de clientes recibiendo sus títulos de marca. También explica por qué trabajar con ellos: analizan antes de actuar, definen estrategia, explican riesgos y dan honorarios claros desde el inicio."],
        ["Una página por cada servicio", "Cada área de práctica tiene su propia página con los servicios que incluye. Así el visitante encuentra rápido lo que necesita y Google puede mostrar cada página cuando alguien busca ese servicio en Tijuana."],
        ["Contenido que explica el valor", "Una comparación entre un negocio improvisado y uno estructurado (marca sin registro contra marca protegida ante el IMPI, acuerdos sin contrato contra contratos claros) muestra en un vistazo por qué conviene tener respaldo legal. Las secciones de visión y fundadores le ponen cara al despacho."],
        ["Programa de aliados con reglas claras", "La sección “Aliados que suman” explica cómo funciona el programa de referidos en 4 pasos, el porcentaje de comisión, a qué servicios aplica y cuándo se paga, con sus términos en PDF."],
        ["Contacto sin fricción y en dos idiomas", "Agendar consulta, llamar o escribir por WhatsApp está a un clic desde cualquier página, en celular y en computadora. Todo el sitio está en español e inglés, con selector de idioma y SEO configurado para cada versión."],
      ],
      en: [
        ["A message you get in seconds", "The homepage opens with the firm's motto, “We don't improvise. We build.”, and a line that explains their offer: a business doesn't just need a lawyer, it needs structure, strategy and backing. Right below are the two main paths: book a consultation or see services."],
        ["A design that conveys authority", "We used a dark palette with gold accents, a classic serif typeface for headings and real photos of the team at the office, with clients and in the field. The goal was a site that feels like a serious yet approachable firm, not a generic template."],
        ["Trust built on real proof", "Instead of promises, the site shows the logos of companies that have worked with the firm and a gallery of clients receiving their trademark certificates. It also explains why to work with them: they analyze before acting, define a strategy, explain risks and quote clear fees from the start."],
        ["A page for each service", "Each practice area has its own page with the services it includes. Visitors quickly find what they need, and Google can show each page when someone searches for that service in Tijuana."],
        ["Content that explains the value", "A comparison between an improvised business and a structured one (unregistered trademark vs. a trademark protected with IMPI, handshake deals vs. clear contracts) shows at a glance why legal backing matters. The vision and founders sections put a face to the firm."],
        ["A referral program with clear rules", "The “Aliados que suman” section explains how the referral program works in 4 steps, the commission rate, which services it applies to and when it's paid, with its terms available as a PDF."],
        ["Frictionless contact in two languages", "Booking a consultation, calling or messaging on WhatsApp is one click away from any page, on mobile and desktop. The whole site is in Spanish and English, with a language switcher and SEO set up for each version."],
      ],
    },
    result: {
      es: "Desde que tienen su página, más clientes los contactan directamente desde el sitio y por correo.",
      en: "Since the website launched, more customers contact them directly through the site and by email.",
    },
    summary: {
      es: "Sitio bilingüe para un despacho legal de Tijuana enfocado en emprendedores: marcas, contratos, estructura corporativa y litigio, con un diseño oscuro y dorado que transmite autoridad.",
      en: "Bilingual website for a Tijuana law firm focused on entrepreneurs: trademarks, contracts, corporate structure and litigation, with a dark and gold design that conveys authority.",
    },
    features: {
      es: ["Sitio bilingüe español / inglés", "Una página por cada área legal", "Blog del despacho", "Agenda de consulta, llamada y WhatsApp", "SEO técnico con Astro"],
      en: ["Bilingual Spanish / English site", "A page for each practice area", "The firm's blog", "Consultation booking, click-to-call and WhatsApp", "Technical SEO built with Astro"],
    },
    testimonial: {
      es: "El servicio de Jumalancer’s ha sido excepcional. Ha cumplido y sobrepasado el alcance que pretendíamos para nuestro sitio web. Así mismo, la atención personalizada, puntual y constante de cada uno de sus miembros genera una experiencia muy cálida de servicio.",
      en: "Jumalancer’s service has been exceptional. They met and exceeded what we expected for our website. Their personalized, punctual, and consistent attention creates a very warm service experience.",
      author: "JM & AN Abogados",
    },
  },
  {
    id: "jaka",
    name: "Jaka Express",
    url: "https://www.jakaexpress.com",
    market: "mx",
    industry: { es: "Logística y comercio exterior", en: "Cross-border logistics" },
    location: "Tijuana, BC",
    featured: true,
    kind: "site",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "EmailJS"],
    year: 2022,
    before: {
      es: "No tenían página web.",
      en: "They didn't have a website.",
    },
    built: {
      es: [
        "Inicio que explica el cruce Tijuana ↔ California y lleva a pedir cotización",
        "6 servicios: gestión de importación y exportación, trámites aduanales, coordinación con agentes aduanales, transporte terrestre y asesoría documental",
        "Historia de la empresa, fundada en 2011",
        "Tipos de mercancía que manejan",
        "Cobertura: Tijuana, San Diego y California",
        "Preguntas frecuentes y formulario de cotización que llega por correo",
      ],
      en: [
        "Homepage that explains the Tijuana ↔ California crossing and leads to a quote request",
        "6 services: import and export management, customs paperwork, coordination with customs brokers, ground transportation and document guidance",
        "The company's story, founded in 2011",
        "Types of cargo they handle",
        "Coverage: Tijuana, San Diego and California",
        "FAQ and a quote form delivered by email",
      ],
    },
    result: {
      es: "Desde que tienen su página, más clientes los contactan directamente desde el sitio y por correo.",
      en: "Since the website launched, more customers contact them directly through the site and by email.",
    },
    summary: {
      es: "Sitio para una empresa de importación y exportación en Tijuana. Explica el cruce fronterizo Tijuana–California paso a paso y lleva al visitante a pedir su cotización.",
      en: "Website for an import/export company in Tijuana. It explains the Tijuana–California border crossing step by step and guides visitors to request a quote.",
    },
    features: {
      es: ["Servicios de importación, exportación y cruce", "Sección de cobertura y tipos de mercancía", "Formulario de cotización con envío por correo", "Preguntas frecuentes", "Diseño responsivo, móvil primero"],
      en: ["Import, export and border-crossing services", "Coverage and cargo-type sections", "Quote request form with email delivery", "FAQ section", "Responsive, mobile-first design"],
    },
    testimonial: {
      es: "Nuestra nueva página refleja mejor quiénes somos como empresa. La información es clara, el diseño es profesional y ahora el contacto con clientes es mucho más sencillo.",
      en: "Our new website reflects who we are as a company. The information is clear, the design feels professional, and contacting us is now much easier.",
      author: "Jaka Express",
    },
  },
  {
    id: "waldo",
    name: "Waldo Distribuciones",
    url: "https://waldodistribuciones.com",
    market: "mx",
    industry: { es: "Distribuidora + catálogo con cotizador", en: "Distributor + quoting catalog" },
    location: "Tijuana, BC",
    featured: true,
    kind: "system",
    stack: ["React", "Vite", "Supabase", "Tailwind CSS"],
    year: 2026,
    before: {
      es: "No tenían página web.",
      en: "They didn't have a website.",
    },
    built: {
      es: [
        "Catálogo en línea con 9 categorías: limpieza, lavandería, higiene, cocina, desechables, papelería, mascotas, alimentos y bebidas",
        "Solicitud de cotización desde el catálogo",
        "Rastreo de pedidos para sus clientes",
        "Sección “Cómo trabajamos” con el proceso de pedido en 4 pasos",
        "Sistema administrativo privado: cotizaciones, pedidos, inventario, clientes, proveedores y gastos",
        "Etiquetas con código de barras",
      ],
      en: [
        "Online catalog with 9 categories: cleaning, laundry, hygiene, kitchen, disposables, office supplies, pet, food and beverages",
        "Quote requests from the catalog",
        "Order tracking for their customers",
        "“How we work” section with the 4-step ordering process",
        "Private admin system: quotes, orders, inventory, clients, suppliers and expenses",
        "Barcode labels",
      ],
    },
    result: {
      es: "Desde que tienen su página, más clientes los contactan directamente desde el sitio y por correo.",
      en: "Since the website launched, more customers contact them directly through the site and by email.",
    },
    summary: {
      es: "Sitio, catálogo en línea y sistema administrativo a medida para una distribuidora de productos de limpieza, papelería, cafetería y desechables en Tijuana.",
      en: "Website, online catalog and custom admin system for a Tijuana distributor of cleaning, office, coffee-station and disposable supplies.",
    },
    features: {
      es: ["Catálogo de productos con categorías y búsqueda", "Panel administrativo con acceso protegido", "Cotizaciones, pedidos e inventario", "Clientes, proveedores y gastos", "Etiquetas con código de barras y rastreo de pedidos"],
      en: ["Product catalog with categories and search", "Protected admin dashboard", "Quotes, orders and inventory", "Clients, suppliers and expenses", "Barcode labels and order tracking"],
    },
  },

];

// /work/* se cachea 7 días en Cloudflare: al cambiar las capturas de un proyecto, sube su versión aquí.
const SHOT_VERSION = { jmyan: 2 };
export const shot = (id, variant = "desktop") => `/work/${id}-${variant}.webp${SHOT_VERSION[id] ? `?v=${SHOT_VERSION[id]}` : ""}`;
