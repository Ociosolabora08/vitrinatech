export const SITE = {
  name: "VitrinaTech",
  tagline: "Tecnología que vende para negocios que no tienen un departamento de sistemas",
  subheadline:
    "WhatsApp automatizado con IA, presencia en Google y capacitación para tu equipo — instalados y funcionando en 5 días, con precio cerrado. Sin agencias ni intermediarios.",
  whatsappNumber: "573000000000", // PENDIENTE USUARIO: reemplazar por el número real de Jhonier (ej. 573001234567)
  whatsappDefaultMessage:
    "Hola Jhonier, vi VitrinaTech y quiero agendar el diagnóstico gratuito de 30 minutos para mi negocio.",
  founder: "Jhonier Romero",
  founderRole:
    "Fundador de VitrinaTech · Administrador de empresas · Comercial retail · Técnico en cómputo",
  zones: "Atendemos negocios presenciales de tu ciudad. Escríbenos por WhatsApp y confirmamos cobertura hoy mismo.",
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
