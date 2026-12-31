// Textos de la encuesta de satisfacción (`/formulario-satisfaccion/`). Solo en español.
// Es una página interna: se comparte por enlace con los clientes, no está en el menú ni en el sitemap y lleva
// `noindex`, así que los buscadores no la muestran. Las respuestas llegan por correo a Domingo (/api/satisfaccion).

export const satisfactionPath = "/formulario-satisfaccion/";

/** Cómo se enteró de NEXUS. Los ids viajan al servidor; el texto es solo para mostrar. */
export const originOptions = [
  { id: "recomendacion", label: "Recomendación de un colega o cliente" },
  { id: "domingo", label: "Ya conocía a Domingo Soto Gamé" },
  { id: "google", label: "Búsqueda en Google o sitio web" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "evento", label: "Charla o evento" },
  { id: "seguros", label: "Compañía de seguros o liquidador" },
  { id: "otro", label: "Otro" },
] as const;

/** Primer medio de contacto. */
export const channelOptions = [
  { id: "formulario", label: "Formulario del sitio web" },
  { id: "whatsapp", label: "WhatsApp o llamada" },
  { id: "correo", label: "Correo electrónico" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "persona", label: "En persona" },
  { id: "otro", label: "Otro" },
] as const;

export type OriginId = (typeof originOptions)[number]["id"];
export type ChannelId = (typeof channelOptions)[number]["id"];

/** Largo máximo de cada texto libre, en caracteres. */
export const surveyLimits = { otro: 120, comentario: 2000 };

export const satisfaction = {
  metaTitle: "Encuesta de satisfacción · NEXUS",
  description: "Cuéntenos cómo fue su experiencia con el servicio de NEXUS.",
  eyebrow: "Encuesta de satisfacción",
  // Dos líneas en pantallas anchas y tres en el celular, donde así la letra puede ir más grande.
  title: ["Su opinión", "nos ayuda a mejorar"],
  titleMobile: ["Su opinión", "nos ayuda", "a mejorar"],
  intro: "Gracias por confiar en NEXUS. Son cinco preguntas y toma un par de minutos.",
  direct: "¿Prefiere conversarlo directamente?",
  optional: "opcional",
  questions: {
    satisfaccion: {
      label: "En general, ¿qué tan satisfecho está con el servicio de NEXUS?",
      min: "Muy insatisfecho",
      max: "Muy satisfecho",
    },
    recomendacion: {
      label: "¿Qué tan probable es que recomiende NEXUS a un colega?",
      min: "Nada probable",
      max: "Muy probable",
    },
    origen: { label: "¿Cómo se enteró de NEXUS?", otro: "¿Cuál?" },
    contacto: { label: "¿Por qué medio nos contactó por primera vez?", otro: "¿Cuál?" },
    comentario: { label: "¿Algún comentario o sugerencia?", placeholder: "Escriba aquí lo que quiera contarnos." },
  },
  errors: {
    scale: "Elija un número.",
    choice: "Elija una opción.",
    otro: "Cuéntenos cuál.",
    summary: "Faltan respuestas. Revise las preguntas marcadas.",
  },
  send: "Enviar respuestas",
  sending: "Enviando…",
  sendErrors: {
    red: "No se pudo enviar. Revise su conexión e inténtelo de nuevo.",
    limite: "Se enviaron demasiadas respuestas desde esta conexión. Inténtelo en unos minutos.",
    envio: "No se pudo enviar en este momento. Inténtelo de nuevo en unos minutos.",
  },
  done: {
    title: "Muchas gracias por su tiempo",
    // El correo y el teléfono se agregan con enlace en la página.
    text: "Si desea conversar directamente, puede escribirnos a",
    or: "o al",
  },
};
