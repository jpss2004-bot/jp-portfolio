import type { Project } from "./content";

/**
 * Madewise: the company JP founded in December 2026.
 * Figures come from the Madewise repository and its handoff notes as of
 * 10 December 2026. The first client is described, not named, and no
 * prices, revenue or client results are stated: those are Madewise rules.
 */
export const madewise: Project = {
  slug: "madewise",
  title: { en: "Madewise", es: "Madewise" },
  status: "live",
  period: { en: "Dec 2026 – present", es: "dic 2026 – presente" },
  role: { en: "Founder: product, design and engineering", es: "Fundador: producto, diseño e ingeniería" },
  oneLiner: {
    en: "A consulting and custom-build company for local businesses in Nova Scotia: one service for the website, bookings and phone, with one set of numbers the owner can trust. I founded it and build its public site, free website audit, venue scanner and team portal.",
    es: "Una empresa de consultoría y desarrollo a la medida para negocios locales en Nueva Escocia: un solo servicio para el sitio web, las reservaciones y el teléfono, con un solo conjunto de números en los que el dueño puede confiar. La fundé y construyo su sitio público, su auditoría web gratuita, su escáner de negocios y su portal de equipo.",
  },
  facts: [
    { value: "6,833", label: { en: "Nova Scotia venues in the scanner's list", es: "negocios de Nueva Escocia en la lista del escáner" } },
    { value: "96", label: { en: "automated tests across site and scanner", es: "pruebas automatizadas entre sitio y escáner" } },
    { value: "1", label: { en: "client build live, for a Wolfville restaurant", es: "proyecto de cliente en línea, para un restaurante de Wolfville" } },
    { value: "3", label: { en: "people: a founder and two in sales", es: "personas: un fundador y dos en ventas" } },
  ],
  metricNote: {
    en: "Figures from the Madewise repository and handoff notes, 10 December 2026. The company is new: no revenue or client results are claimed.",
    es: "Cifras del repositorio de Madewise y sus notas de traspaso, 10 de diciembre de 2026. La empresa es nueva: no se afirman ingresos ni resultados de clientes.",
  },
  media: { type: "image", src: "/projects/madewise/home.webp", width: 1600, height: 900, alt: { en: "Madewise home page: the headline, the free website check and an example owner dashboard over an ink harbour scene", es: "Página de inicio de Madewise: el titular, la revisión web gratuita y un tablero de ejemplo sobre una escena de puerto en tinta" } },
  visuals: {
    primary: {
      kind: "image", src: "/projects/madewise/home.webp", width: 1600, height: 900,
      alt: { en: "Madewise home page with the free website check and an example dashboard", es: "Página de inicio de Madewise con la revisión web gratuita y un tablero de ejemplo" },
      caption: { en: "The live site, captured 10 December 2026. The dashboard figures on it are labelled examples, not client data.", es: "El sitio en línea, capturado el 10 de diciembre de 2026. Las cifras del tablero son ejemplos señalados como tales, no datos de clientes." },
    },
  },
  links: [
    { href: "https://madewise.ca", label: { en: "Visit madewise.ca", es: "Visitar madewise.ca" } },
    { href: "https://madewise.ca/audit", label: { en: "Try the free audit", es: "Probar la auditoría gratuita" } },
  ],
  stack: ["HTML, CSS and JavaScript", "WebGL", "Node.js", "Python", "Vercel Functions", "Resend", "Google sign-in"],
  caseStudy: {
    problem: {
      en: "A small restaurant, inn or tour company runs on a website, a booking tool, a phone line, a point-of-sale system and a review page that do not talk to each other. The owner has no time to connect them and no single place to see what is working. Agencies sell a website; software vendors sell one tool. Nobody takes responsibility for the whole picture.",
      es: "Un restaurante, una posada o una empresa de tours pequeña opera con un sitio web, una herramienta de reservaciones, una línea telefónica, un punto de venta y una página de reseñas que no se comunican entre sí. El dueño no tiene tiempo de conectarlos ni un solo lugar para ver qué funciona. Las agencias venden un sitio; los proveedores de software venden una herramienta. Nadie se hace cargo del panorama completo.",
    },
    constraints: {
      en: [
        "A new company with no brand: the first contact has to give the owner something useful before asking for anything.",
        "No invented testimonials, numbers or results anywhere. Example figures are labelled as examples.",
        "Canadian anti-spam law: email only addresses a business publishes on its own site, never cold lists.",
        "A solo builder: every client gets a custom face on top of one shared engine, or it does not scale.",
      ],
      es: [
        "Una empresa nueva y sin marca: el primer contacto debe darle algo útil al dueño antes de pedirle nada.",
        "Sin testimonios, cifras ni resultados inventados. Las cifras de ejemplo se señalan como ejemplos.",
        "La ley canadiense contra el spam: solo se escribe a direcciones que el negocio publica en su propio sitio, nunca a listas frías.",
        "Un solo desarrollador: cada cliente recibe una cara a la medida sobre un motor compartido, o no escala.",
      ],
    },
    decisions: [
      {
        title: { en: "Open with a free audit of the owner's own site", es: "Empezar con una auditoría gratuita del sitio del dueño" },
        why: { en: "The audit opens any website address the way a guest's phone would and returns a score and the first three problems. The first conversation starts from the owner's own evidence, not from a pitch.", es: "La auditoría abre cualquier dirección web como lo haría el teléfono de un cliente y devuelve una calificación y los tres primeros problemas. La primera conversación parte de la evidencia del propio dueño, no de un discurso de venta." },
      },
      {
        title: { en: "Custom face, shared engine", es: "Cara a la medida, motor compartido" },
        why: { en: "Each business gets a hand-designed site. Ordering, the staff inbox and reporting come from one codebase configured per client, so the second client costs less to build than the first.", es: "Cada negocio recibe un sitio diseñado a mano. Los pedidos, la bandeja del personal y los reportes salen de un mismo código configurado por cliente, de modo que el segundo cliente cuesta menos que el primero." },
      },
      {
        title: { en: "Run sales through a portal, not a spreadsheet", es: "Llevar las ventas en un portal, no en una hoja de cálculo" },
        why: { en: "A private team portal holds venues, the shared inbox and applications. Venues are assigned, never claimed, and credit is set per deal, so two people never approach the same owner.", es: "Un portal privado del equipo reúne los negocios, la bandeja compartida y las solicitudes. Los negocios se asignan, nunca se reclaman, y el crédito se define por trato, para que dos personas nunca busquen al mismo dueño." },
      },
    ],
    built: {
      en: [
        "Designed and built madewise.ca: an ink-poster design over a single WebGL harbour scene, with pages generated from structured copy.",
        "Built the free audit and the scanner behind it, with a list of 6,833 Nova Scotia venues by kind of place.",
        "Built the contact flow, designed emails and the private team portal with Google sign-in.",
        "Before the company had a name, built the first client system for a Wolfville restaurant: a custom website, pickup orders into its point-of-sale system, and a staff inbox and dashboard.",
      ],
      es: [
        "Diseñé y construí madewise.ca: un diseño de cartel en tinta sobre una sola escena de puerto en WebGL, con páginas generadas a partir de texto estructurado.",
        "Construí la auditoría gratuita y el escáner que la respalda, con una lista de 6,833 negocios de Nueva Escocia por tipo de lugar.",
        "Construí el flujo de contacto, los correos diseñados y el portal privado del equipo con inicio de sesión de Google.",
        "Antes de que la empresa tuviera nombre, construí el primer sistema de cliente para un restaurante de Wolfville: sitio a la medida, pedidos para recoger que entran a su punto de venta, y bandeja y tablero para el personal.",
      ],
    },
    outcome: {
      en: "Madewise is live at madewise.ca with a working free audit, and one client build is in use at a Wolfville restaurant. The company started in December 2026 and has a team of three. It is early: there is no revenue or client result to report yet, and this page will say so until there is.",
      es: "Madewise está en línea en madewise.ca con una auditoría gratuita funcional, y un proyecto de cliente está en uso en un restaurante de Wolfville. La empresa empezó en diciembre de 2026 y tiene un equipo de tres. Es pronto: aún no hay ingresos ni resultados de clientes que reportar, y esta página lo dirá hasta que los haya.",
    },
    evidence: {
      en: [
        "The public site and the free audit can be used by anyone at madewise.ca.",
        "96 automated tests pass across the site (42) and the scanner (54), as of 10 December 2026.",
        "The client is described but not named, at the company's own rule; its figures stay private.",
      ],
      es: [
        "El sitio público y la auditoría gratuita están disponibles para cualquiera en madewise.ca.",
        "96 pruebas automatizadas pasan entre el sitio (42) y el escáner (54), al 10 de diciembre de 2026.",
        "El cliente se describe pero no se nombra, por regla de la propia empresa; sus cifras son privadas.",
      ],
    },
    next: {
      en: ["Sign the first clients under the Madewise name.", "Bring the weekly report and owner dashboard from the first build into the shared engine."],
      es: ["Firmar los primeros clientes bajo el nombre Madewise.", "Llevar el reporte semanal y el tablero del dueño del primer proyecto al motor compartido."],
    },
  },
};
