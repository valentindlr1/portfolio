import type { Reason } from "./lib/shouldNotify.ts";

export type Lang = "en" | "es";
export type SeenKey = "open" | "recent" | "never";
export type NotifiedKey = "never" | "recent" | "old";

type Link = [text: string, href: string];
type Row = [step: string, usdt: string, price: string, ars: string];

export interface LedgerText {
  caption: string;
  head: Row;
  rows: Row[];
  total: [label: string, amount: string];
}

export interface SimulatorText {
  legend: string;
  seen: string;
  seenOptions: Record<SeenKey, string>;
  notified: string;
  notifiedOptions: Record<NotifiedKey, string>;
  yes: string;
  no: string;
  reasons: Record<Reason, string>;
}

export interface CaseText {
  name: string;
  period: string;
  role: string;
  links: Link[];
  summary: string;
  hardTitle: string;
  hard: string[];
  stack: string;
}

export interface ContactText {
  title: string;
  text: string;
  time: (time: string) => string;
  diff: { same: string; ahead: (hours: string) => string; behind: (hours: string) => string };
  hour: string;
  hours: string;
}

// Los dos idiomas cumplen esta forma: si falta un texto en uno, el proyecto no compila.
export interface SiteText {
  cvFile: string;
  skip: string;
  nav: { work: string; contact: string };
  hero: { title: string; intro: string; email: string; cv: string; facts: string[] };
  arbitrack: CaseText & { ledger: LedgerText; builtTitle: string; built: string[]; note: string };
  muebles: CaseText & {
    imageAlt: string;
    caption: string;
    sim: SimulatorText;
    moreTitle: string;
    more: [title: string, text: string][];
  };
  stackLabel: string;
  contactSection: ContactText;
}

// Todos los textos del sitio. Para cambiar algo, se edita acá en los dos idiomas.
export const contact = {
  email: "valeherreradelarua@gmail.com",
  linkedin: "https://www.linkedin.com/in/valentinhr/",
  github: "https://github.com/valentindlr1",
};

const stacks = {
  arbitrack: "Next.js, Redux, Tailwind CSS, Node.js, Express, MongoDB, Flutter, Firebase, Binance API, WhatsApp, Mercado Pago, OpenAI",
  muebles: "React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, Prisma, Cloudinary",
};

export const content: Record<Lang, SiteText> = {
  en: {
    cvFile: "/cv/valentin-herrera-cv-en.pdf",
    skip: "Skip to content",
    nav: { work: "Work", contact: "Contact" },
    hero: {
      title: "I build software that handles real money and real orders.",
      intro:
        "I'm Valentín, a full stack web and mobile developer. For more than three years I've built and maintained products that people use to run their business, with React, Next.js, Node.js and Flutter.",
      email: "Email me",
      cv: "Download CV (PDF)",
      facts: ["Santiago del Estero, Argentina", "Available for remote work", "English C2, native Spanish"],
    },
    arbitrack: {
      name: "ArbiTrack",
      period: "2023 to now",
      role: "Lead developer",
      links: [
        ["arbitrack.com.ar", "https://arbitrack.com.ar"],
        ["Android app", "https://play.google.com/store/apps/details?id=com.arbitrack.ArbiTrack"],
      ],
      summary: "An accounting platform for people who buy and sell crypto across markets and need every trade on record.",
      ledger: {
        caption: "What it keeps track of: one round trip, with example figures",
        head: ["Step", "USDT", "Price", "ARS"],
        rows: [
          ["Buy", "500", "1,450", "−725,000"],
          ["Sell", "500", "1,480", "+740,000"],
          ["Fee, 0.2%", "", "", "−1,480"],
        ],
        total: ["Profit", "+13,520"],
      },
      builtTitle: "What I built",
      built: [
        "The web platform, front and back: trade records, profit calculations, a simulator, receipts and Excel reports for accountants.",
        "The mobile app in Flutter. It's on Google Play, and the iOS version is built and waiting to be published.",
        "Trading bots for P2P, Spot and Futures that run on the Binance API and message users on WhatsApp when they open a trade.",
      ],
      note: "I joined a team of three and now lead development.",
      hardTitle: "The hard part: errors that aren't in the docs",
      hard: [
        "While connecting the bots to Binance, I kept getting errors that its public documentation doesn't mention. There was no answer to look up.",
        "I had to work out what each one meant from the way the API behaved, then teach the bots how to handle it. With people's money involved, ignoring an error or retrying blindly wasn't an option.",
      ],
      stack: stacks.arbitrack,
    },
    muebles: {
      name: "Muebles del Estero",
      period: "2023 to now",
      role: "Sole developer",
      links: [["mueblesdelestero.com.ar", "https://mueblesdelestero.com.ar"]],
      summary: "An online store for handmade pine and cowhide furniture, with the admin panel that runs the business behind it.",
      imageAlt: "Product page for a rocking chair, with options for leather type, leather color and wood tone.",
      caption: "Every piece is made to order, so each product has its own combinations of leather and wood.",
      hardTitle: "The hard part: telling people about a message without spamming them",
      hard: [
        "Each order has a chat. Customers need to know when there's a reply, but an email for every message gets annoying fast, and nobody needs one while they're reading the chat.",
        "So the server waits 90 seconds to group messages, then applies the rule below. Try it:",
      ],
      sim: {
        legend: "A new message arrives. Should we send an email?",
        seen: "They last looked at the chat",
        seenOptions: { open: "It's open now", recent: "5 minutes ago", never: "Never" },
        notified: "We last emailed them",
        notifiedOptions: { never: "Never", recent: "10 minutes ago", old: "2 hours ago" },
        yes: "Send the email",
        no: "Don't send it",
        reasons: {
          open: "They'll read the message in the chat.",
          cooldown: "They were emailed less than 30 minutes ago and haven't been back since.",
          cameBack: "They came back to the chat after the last email, so this message is news to them.",
          first: "They haven't been told about anything yet.",
          longAgo: "The last email was more than 30 minutes ago.",
        },
      },
      moreTitle: "Other decisions",
      more: [
        ["Links that show the right product", "The store is a React app, so every link would look the same on Google and WhatsApp. The server adds each product's name, price and photo before sending the page."],
        ["Private payment receipts", "Customers upload a photo of their bank transfer. Only the store and the person who placed the order can open it."],
        ["Low running costs", "The chat only checks for emails when a message is waiting, so the database can sleep when the store is quiet."],
      ],
      stack: stacks.muebles,
    },
    stackLabel: "Built with",
    contactSection: {
      title: "Let's talk",
      text: "I'm looking for a remote role. The quickest way to reach me is by email.",
      time: (t) => `It's ${t} for me now.`,
      diff: { same: "We're in the same time zone.", ahead: (h) => `You're ${h} ahead.`, behind: (h) => `You're ${h} behind.` },
      hour: "hour",
      hours: "hours",
    },
  },

  es: {
    cvFile: "/cv/valentin-herrera-cv-es.pdf",
    skip: "Ir al contenido",
    nav: { work: "Trabajo", contact: "Contacto" },
    hero: {
      title: "Hago software que maneja dinero y pedidos reales.",
      intro:
        "Soy Valentín, desarrollador full stack web y mobile. Desde hace más de tres años creo y mantengo productos que la gente usa para manejar su negocio, con React, Next.js, Node.js y Flutter.",
      email: "Escríbeme",
      cv: "Descargar CV (PDF)",
      facts: ["Santiago del Estero, Argentina", "Disponible para trabajo remoto", "Inglés C2, español nativo"],
    },
    arbitrack: {
      name: "ArbiTrack",
      period: "2023 a hoy",
      role: "Jefe de desarrollo",
      links: [
        ["arbitrack.com.ar", "https://arbitrack.com.ar"],
        ["App para Android", "https://play.google.com/store/apps/details?id=com.arbitrack.ArbiTrack"],
      ],
      summary: "Una plataforma contable para quienes compran y venden cripto en distintos mercados y necesitan registrar cada operación.",
      ledger: {
        caption: "Lo que registra: una vuelta completa, con números de ejemplo",
        head: ["Paso", "USDT", "Precio", "ARS"],
        rows: [
          ["Compra", "500", "1.450", "−725.000"],
          ["Venta", "500", "1.480", "+740.000"],
          ["Comisión, 0,2%", "", "", "−1.480"],
        ],
        total: ["Ganancia", "+13.520"],
      },
      builtTitle: "Qué construí",
      built: [
        "La plataforma web completa: registro de operaciones, cálculo de ganancias, simulador, comprobantes y planillas de Excel para el contador.",
        "La app móvil en Flutter. Está en Google Play, y la versión para iOS está desarrollada y pendiente de publicación.",
        "Bots de trading P2P, Spot y Futuros que operan con la API de Binance y avisan por WhatsApp cuando abren una operación.",
      ],
      note: "Entré a un equipo de tres personas y hoy soy jefe de desarrollo.",
      hardTitle: "Lo difícil: errores que no están en la documentación",
      hard: [
        "Al conectar los bots con Binance, recibía errores que su documentación pública no menciona. No había dónde buscar la respuesta.",
        "Tuve que deducir qué significaba cada uno según cómo se comportaba la API, y después enseñarles a los bots a manejarlo. Con el dinero de la gente en juego, ignorar un error o reintentar a ciegas no era una opción.",
      ],
      stack: stacks.arbitrack,
    },
    muebles: {
      name: "Muebles del Estero",
      period: "2023 a hoy",
      role: "Único desarrollador",
      links: [["mueblesdelestero.com.ar", "https://mueblesdelestero.com.ar"]],
      summary: "Una tienda online de muebles artesanales de pino y cuero, con el panel de administración que maneja el negocio.",
      imageAlt: "Página de un sillón mecedor, con opciones de tipo de cuero, color de cuero y tono de madera.",
      caption: "Cada mueble se hace a pedido, así que cada producto tiene sus propias combinaciones de cuero y madera.",
      hardTitle: "Lo difícil: avisar que hay un mensaje sin llenar de emails",
      hard: [
        "Cada pedido tiene un chat. El cliente necesita saber cuándo le respondieron, pero un email por mensaje cansa enseguida, y nadie lo necesita mientras está leyendo el chat.",
        "Por eso el servidor espera 90 segundos para juntar los mensajes y después aplica esta regla. Pruébala:",
      ],
      sim: {
        legend: "Llega un mensaje nuevo. ¿Mandamos un email?",
        seen: "La última vez que miró el chat",
        seenOptions: { open: "Lo tiene abierto", recent: "Hace 5 minutos", never: "Nunca" },
        notified: "El último email que le mandamos",
        notifiedOptions: { never: "Ninguno", recent: "Hace 10 minutos", old: "Hace 2 horas" },
        yes: "Se manda el email",
        no: "No se manda",
        reasons: {
          open: "Va a leer el mensaje en el chat.",
          cooldown: "Se le avisó hace menos de 30 minutos y todavía no volvió.",
          cameBack: "Volvió al chat después del último email, así que este mensaje es nuevo.",
          first: "Todavía no se le avisó nada.",
          longAgo: "El último email fue hace más de 30 minutos.",
        },
      },
      moreTitle: "Otras decisiones",
      more: [
        ["Enlaces que muestran el producto correcto", "La tienda es una app de React, así que todos los enlaces se verían iguales en Google y WhatsApp. El servidor agrega el nombre, el precio y la foto de cada producto antes de enviar la página."],
        ["Comprobantes de pago privados", "El cliente sube la foto de su transferencia. Solo pueden abrirla la tienda y quien hizo el pedido."],
        ["Bajo costo de funcionamiento", "El chat solo revisa si hay que mandar emails cuando hay un mensaje pendiente, así la base de datos puede dormir cuando no hay movimiento."],
      ],
      stack: stacks.muebles,
    },
    stackLabel: "Tecnologías",
    contactSection: {
      title: "Hablemos",
      text: "Busco trabajo remoto. La forma más rápida de contactarme es por email.",
      time: (t) => `Para mí son las ${t}.`,
      diff: { same: "Estamos en la misma zona horaria.", ahead: (h) => `Tienes ${h} más.`, behind: (h) => `Tienes ${h} menos.` },
      hour: "hora",
      hours: "horas",
    },
  },
};
