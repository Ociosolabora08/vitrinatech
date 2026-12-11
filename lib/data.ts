export const SITE = {
  name: "VitrinaTech",
  tagline: "Tecnología que vende: aplicaciones, automatización e IA",
  subheadline:
    "Soy Jhonier Romero. Construyo aplicaciones web, automatización de WhatsApp con IA y agentes que resuelven problemas reales de negocio. Aquí puedes ver lo que ya está en producción.",
  whatsappNumber: "573015474268", // WhatsApp personal de Jhonier (formato internacional, sin + ni espacios)
  whatsappDefaultMessage:
    "Hola Jhonier, vi tu portafolio en VitrinaTech y me gustaría hablar contigo.",
  founder: "Jhonier Romero",
  founderRole:
    "Fundador de VitrinaTech · Desarrollador de aplicaciones e IA · Administrador de empresas · Técnico en cómputo",
  zones: "Atiendo negocios y procesos de selección en Colombia. Escríbeme por WhatsApp y coordinamos.",
  url: "https://vitrinatech.vercel.app",
} as const;

export const OFFERS = [
  {
    id: "soporte",
    icon: "wrench",
    name: "Soporte Técnico",
    price: "Desde COP $60.000",
    priceNote: "por servicio, según el equipo",
    delivery: "Mismo día o al siguiente",
    description:
      "Tu computador funcionando como nuevo: formateo, optimización, redes, impresoras y recuperación de datos. La puerta de entrada de VitrinaTech.",
    features: [
      "Formateo e instalación de programas",
      "Optimización y limpieza del equipo",
      "Redes, WiFi e impresoras",
      "Recuperación de datos",
    ],
    highlight: false,
  },
  {
    id: "paquete",
    icon: "store",
    name: "Tu Negocio Digital en 5 días",
    price: "COP $900.000 – $1.500.000",
    priceNote: "pago único, según el tamaño del negocio",
    delivery: "5 días · precio cerrado · garantía de ajustes",
    description:
      "Tu negocio vendiendo mientras duermes: que te encuentren en Google y que tu WhatsApp responda solo, con IA, a cualquier hora. Y tú aprendes a manejarlo todo.",
    features: [
      "Página web one-page profesional",
      "Google Business: que te encuentren en Google",
      "WhatsApp Business automatizado con IA (respuestas, catálogo, citas)",
      "Capacitación de 1 hora al dueño",
      "Garantía: ajustes sin costo si algo no queda funcionando",
    ],
    highlight: true,
  },
  {
    id: "taller",
    icon: "users",
    name: "Taller: IA para tu negocio",
    price: "COP $50.000 – $80.000",
    priceNote: "por persona · tarifa por grupo disponible",
    delivery: "Una sesión de 2-3 horas",
    description:
      "Tú y tu equipo usando inteligencia artificial desde mañana: atender clientes, organizar inventario y crear publicidad sin depender de terceros.",
    features: [
      "ChatGPT y Claude aplicados a TU negocio",
      "Plantillas listas para usar el mismo día",
      "Ejercicios con casos reales del grupo",
      "Material de apoyo para llevar",
    ],
    highlight: false,
  },
] as const;

export type Project = {
  id: string;
  name: string;
  category: "Aplicación web" | "Automatización" | "Agente de IA";
  status: "Terminado" | "En desarrollo";
  summary: string;
  problem: string;
  solution: string;
  stack: readonly string[];
  role: string;
  result: string;
  url?: string;
  image?: string;
};

export const PROJECTS: readonly Project[] = [
  {
    id: "pura-esencia",
    name: "Pura Esencia",
    category: "Aplicación web",
    status: "Terminado",
    summary:
      "Catálogo digital de velas artesanales con panel administrativo y pedidos por WhatsApp.",
    problem:
      "La marca vendía solo por chat y no tenía un lugar central donde mostrar productos, precios y disponibilidad.",
    solution:
      "Aplicación Next.js 16 con catálogo público, panel protegido, imágenes optimizadas y cierre de pedido por WhatsApp.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Turso / libSQL", "Sharp"],
    role: "Diseño, desarrollo full-stack, seguridad y despliegue.",
    result:
      "Sitio en producción con productos, precios y pedidos directos por WhatsApp.",
    url: "https://puraesencia.netlify.app/",
    image: "/proyectos/pura-esencia.webp",
  },
  {
    id: "vitrinatech",
    name: "VitrinaTech",
    category: "Aplicación web",
    status: "Terminado",
    summary:
      "Mi vitrina profesional: proyectos, servicios y contacto en un solo lugar.",
    problem:
      "Necesitaba un espacio propio para mostrar lo que construyo y que un reclutador o cliente lo entienda en minutos.",
    solution:
      "Sitio estático en Next.js con contenido centralizado, SEO, accesibilidad AA y pruebas automatizadas.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Vitest"],
    role: "Diseño, desarrollo y contenido.",
    result: "Sitio ligero, accesible y con 12 pruebas automatizadas.",
    image: "/proyectos/vitrinatech.webp",
  },
  {
    id: "automatizacion-n8n",
    name: "Automatización de publicaciones",
    category: "Automatización",
    status: "En desarrollo",
    summary:
      "Flujo en n8n para publicar y registrar contenido sin trabajo manual.",
    problem:
      "Publicar a mano consume tiempo y se vuelve inconsistente cuando hay varias tareas.",
    solution:
      "n8n como orquestador, Telegram como primer canal y una hoja de cálculo como registro.",
    stack: ["n8n", "Telegram Bot API", "Google Sheets"],
    role: "Diseño del flujo, operación y documentación.",
    result: "Primer flujo funcional en construcción (Fase C del plan).",
  },
  {
    id: "agente-ventas",
    name: "Agente de ventas con IA",
    category: "Agente de IA",
    status: "En desarrollo",
    summary:
      "Asistente que responde dudas de producto, califica y escala a una persona.",
    problem:
      "Responder siempre las mismas preguntas limita el tiempo para vender y atender bien.",
    solution:
      "Bot en Telegram con LLM, una FAQ única como fuente de verdad y escalado a humano.",
    stack: ["n8n", "LLM", "Telegram", "FAQ única"],
    role: "Arquitectura, prompts y reglas de escalado.",
    result: "Prototipo en construcción con la arquitectura ya definida.",
  },
];

export const DEMOS: readonly {
  title: string;
  description: string;
  src?: string;
  poster?: string;
}[] = [];
// Tras la primera semana: agregar aquí { title, description, src: "/demos/...", poster: "/demos/..." }

export const TESTIMONIALS: readonly {
  name: string;
  business: string;
  quote: string;
  video?: string;
}[] = [];
// Tras las primeras ventas: { name, business, quote, video }

export const STORY: readonly string[] = [
  "Soy Jhonier Romero, administrador de empresas, y pasé años vendiendo en retail y administrando puntos de venta en grandes superficies y centros comerciales.",
  "Antes de eso fui técnico en reparación de equipos de cómputo — y sigo arreglando y optimizando computadores como pasatiempo profesional.",
  "Hoy estudio técnico en electrónica para reparar cualquier dispositivo que se cruce: celulares, televisores, lo que sea.",
  "Me formé por mi cuenta en inteligencia artificial y automatización: modelos agénticos, herramientas open source, agentes de código.",
  "VitrinaTech nace de juntar esas tres vidas: vendedor, técnico y constructor de IA — al servicio de los negocios de barrio.",
];

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
