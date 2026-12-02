// Actividad: la última exposición de Domingo y los temas que está preparando.
//
// Fuentes (correo de Domingo del 25-11): la presentación "De la investigación al tribunal: el desafío jurídico del
// informe pericial de incendios" (IAAI Capítulo 82 Chile, Villa Alemana, noviembre de 2026), el afiche de las
// conferencias y las fotos que envió. El artículo resume sus láminas sin agregarles requisitos, normas ni citas.
// Los cuatro temas van con sus títulos. Rige el mismo tono de nexus.ts.
//
// Los comentarios `// REVISAR:` marcan términos de la traducción que Domingo debe confirmar.

import { localeInfo, type Locale } from "./idiomas";

type Tuple<T, N extends number, R extends T[] = []> = R["length"] extends N ? R : Tuple<T, N, [...R, T]>;

/** Ruta del artículo, sin prefijo de idioma y sin barra inicial. Es la misma en los tres idiomas. */
export const talkSlug = "actividad/de-la-investigacion-al-tribunal/";
export const talkPath = (locale: Locale) => `${localeInfo[locale].path}${talkSlug}`;

/** Día en que el artículo se publica en el sitio (datos estructurados). */
export const talkPublished = "2026-12-02";

/** Guía docente citada por Domingo en la lámina de sana crítica. */
const VERA_URL =
  "https://academiajudicial.cl/wp-content/uploads/2023/02/MD51-Valoracion-probatoria_-Exigencias-legales-jurisprudenciales-y-doctrinales.pdf";

// Fotos que envió Domingo, recortadas y sin metadatos (la original traía la ubicación). Del afiche va solo el título:
// los sellos IAAI del archivo venían con las letras deformadas.
const photoFiles = {
  relator: { src: "/actividad/domingo-relator.webp", width: 1200, height: 1500 },
  codding: { src: "/actividad/domingo-codding-2.webp", width: 1000, height: 904 },
  afiche: { src: "/actividad/conferencias.webp", width: 1303, height: 376 },
};
type PhotoId = keyof typeof photoFiles;

type Block = { title: string; paragraphs: string[]; list?: { term: string; text: string }[]; closing?: string };

type Texts = {
  home: {
    title: Tuple<string, 2>;
    talk: string;
    /** Conferencia y lugar con fecha, cada uno con su ícono. */
    facts: Tuple<string, 2>;
    cta: string;
    topicsTitle: string;
    /** Solo en el artículo. */
    topicsText: string;
    /** `short` y `detail` van en la tarjeta de la portada, con las palabras de Domingo; `name` y `text`, completos, en el artículo. */
    topics: Tuple<{ short: string; detail: string; name: string; text: string }, 4>;
  };
  photoAlts: Record<PhotoId, string>;
  article: {
    metaTitle: string;
    description: string;
    back: string;
    event: string;
    title: string;
    lead: string;
    coddingCaption: string;
    blocks: Block[];
    quote: string;
    sourcesTitle: string;
    sources: { text: string; href?: string }[];
    cta: { title: string; text: string; label: string };
  };
};

// ---------- Español ----------

const es: Texts = {
  home: {
    title: ["De la investigación", "al tribunal"],
    talk: "El desafío jurídico del informe pericial de incendios",
    facts: ["Domingo, relator en las 5as Conferencias IAAI", "Villa Alemana, noviembre de 2026"],
    cta: "Leer el resumen",
    topicsTitle: "Temas en preparación",
    topicsText: "Lo que Domingo está estudiando, en el cruce entre lo técnico y lo jurídico.",
    topics: [
      {
        short: "NFPA 1033", detail: "Calificación del perito en Chile", name: "NFPA 1033 y calificación del perito en Chile",
        text: "Estudiar la relación entre las competencias exigidas por la norma, especialmente su capítulo 8, y los requisitos chilenos.",
      },
      { short: "Cadena de custodia", detail: "Peritos privados", name: "Cadena de custodia y peritos privados", text: "Analizar diferencias y exigencias aplicables a peritos privados y del sistema público." },
      {
        short: "Cortes de Apelaciones", detail: "Peritos de incendio y nóminas", name: "Peritos de incendio y nóminas de las Cortes de Apelaciones",
        text: "Examinar los requisitos de incorporación y la conveniencia de exigir competencias específicas en investigación de incendios.",
      },
      {
        short: "Confrontación en juicio", detail: "Peritos y metapericia", name: "Confrontación de peritos en juicio",
        text: "Estudiar la naturaleza de la metapericia: revisión crítica de una pericia existente o elaboración de un nuevo informe pericial.",
      },
    ],
  },
  photoAlts: {
    relator: "Domingo Soto Gamé, con credencial de relator y camisa de la IAAI, junto a los pendones de las 5as Conferencias de Investigación de Incendios",
    codding: "Domingo Soto Gamé junto a George A. Codding, investigador de incendios de NEFCO, en la sala de conferencias",
    afiche: "Afiche de las 5as Conferencias de Investigación de Incendios, Capítulo 82 Chile de la IAAI",
  },
  article: {
    metaTitle: "Del incendio al tribunal: el informe pericial | NEXUS Chile",
    description:
      "Método científico, sesgos y sana crítica: resumen de la exposición de Domingo Soto Gamé en las 5as Conferencias de Investigación de Incendios, IAAI Chile.",
    back: "Volver al inicio",
    event: "5as Conferencias de Investigación de Incendios\nIAAI Capítulo 82 Chile · Villa Alemana, noviembre de 2026",
    title: "De la investigación al tribunal: el desafío jurídico del informe pericial de incendios",
    lead: "Resumen de la exposición de Domingo Soto Gamé, abogado e investigador de incendios IAAI-FIT, ante el Capítulo 82 Chile de la International Association of Arson Investigators.",
    coddingCaption: "Con George A. Codding, director nacional de capacitación de NEFCO y también expositor.",
    blocks: [
      {
        title: "Investigar pensando en quien va a leer",
        paragraphs: [
          "Investigar un incendio o una explosión es un proceso científico y técnico orientado a determinar su origen y su causa. Sus conclusiones pueden tener **efectos jurídicos y, eventualmente, judiciales**. Por eso el investigador debe documentar, explicar y fundamentar su trabajo de forma clara para quienes no tienen sus conocimientos.",
          "Tres problemas distintos pueden afectar la valoración que un tribunal haga de una pericia:",
        ],
        list: [
          { term: "El método", text: "Se aplica de forma incorrecta." },
          { term: "El respaldo", text: "Las conclusiones no se apoyan en los datos obtenidos." },
          { term: "La comunicación", text: "La investigación es técnicamente correcta, pero se explica mal, en el informe o en el juicio." },
        ],
      },
      {
        title: "NFPA 921 y el método científico",
        paragraphs: [
          "La guía NFPA 921 ofrece un marco sistemático basado en el método científico. Una investigación desarrollada y documentada conforme a ella **puede ser revisada y comprendida** por abogados, fiscales y, especialmente, jueces.",
          "El método hace más que ordenar el trabajo: obliga a distinguir entre los datos y las conclusiones que se extraen de ellos. Una conclusión no debe surgir de una impresión personal, sino de un proceso que pueda explicarse y someterse a comprobación.",
          "Para valorar la opinión del perito, el juez necesita comprender dos cosas: **qué concluyó y cómo llegó, fundadamente, a esa conclusión.**",
        ],
      },
      {
        title: "Dos sesgos que conviene reconocer",
        paragraphs: [
          "Un sesgo cognitivo es una desviación sistemática al procesar información, juzgar o decidir. Dos de ellos pueden coexistir: la expectativa puede llevar a una hipótesis prematura y la confirmación puede reforzarla durante la investigación.",
        ],
        list: [
          {
            term: "Sesgo de expectativa (NFPA 921:2024, 4.3.9)",
            text: "Se llega a una conclusión anticipada por lo que se espera encontrar, sin examinar todos los datos relevantes. Ejemplo: el propietario atribuye el incendio a un cortocircuito y el examen se orienta solo a la instalación eléctrica.",
          },
          {
            term: "Sesgo de confirmación (NFPA 921:2024, 4.3.10)",
            text: "Se privilegian los datos que respaldan una hipótesis ya formulada y se minimizan los que la contradicen. Ejemplo: se destaca la carbonización próxima a un calefactor y se desestiman otros patrones de daño.",
          },
        ],
        closing:
          "La principal herramienta es el método científico: examinar los datos favorables y los contradictorios, considerar hipótesis alternativas e intentar refutar las propias.",
      },
      {
        title: "El informe en el escenario jurídico",
        paragraphs: ["El trabajo del investigador puede adquirir relevancia jurídica, dentro o fuera de un juicio. Estos conceptos ayudan a entender cómo se examina:"],
        list: [
          { term: "Prueba", text: "La actividad que aporta y examina información en el proceso, para establecer los hechos relevantes." },
          { term: "Medio de prueba", text: "El elemento que se incorpora al proceso y sirve de fundamento para tener, o no, los hechos por acreditados." },
          { term: "Prueba pericial", text: "El medio que aporta conocimientos especializados de una ciencia, arte, técnica u oficio, mediante un experto. En el modelo penal acusatorio se produce, por regla general, con la declaración del perito en juicio." },
          { term: "Valoración", text: "El razonamiento con que el tribunal determina la fuerza probatoria de los medios, individualmente y en conjunto." },
          {
            term: "Sana crítica",
            text: "Un sistema de valoración sin valores predeterminados, que respeta la lógica, las máximas de la experiencia y los conocimientos científicamente afianzados, y exige explicar las razones.",
          },
        ],
      },
      {
        title: "La sana crítica aplicada a un incendio",
        paragraphs: [],
        list: [
          {
            term: "Lógica",
            text: "«Había un equipo eléctrico cerca; por tanto, el incendio fue eléctrico». La presencia del equipo no explica, por sí sola, cómo comenzó. Hay que identificar la fuente de ignición, el primer material combustible y el mecanismo de encendido.",
          },
          {
            term: "Máximas de la experiencia",
            text: "Un calefactor aparece junto a un sofá quemado. Tras el rescate y la extinción, un objeto puede no estar donde estaba: hay que comprobarlo con fotografías, registros o declaraciones.",
          },
          {
            term: "Conocimiento científico",
            text: "Que no se detecten líquidos inflamables en una muestra no permite afirmar que nunca los hubo: pudieron consumirse, evaporarse o no quedar representados. La conclusión prudente señala ese límite.",
          },
        ],
        closing: "La rigurosidad científica también consiste en reconocer los límites de nuestras conclusiones.",
      },
      {
        title: "Daubert y la sana crítica",
        paragraphs: [
          "En Estados Unidos, Daubert (1993) controla la **admisibilidad y la confiabilidad** de la prueba científica, con criterios orientativos: la posibilidad de contrastar la hipótesis, la revisión por pares y publicación, la tasa de error y los estándares aplicables, y la aceptación en la comunidad científica. En Chile, el artículo 297 del Código Procesal Penal dispone la **valoración** de la prueba conforme a la sana crítica.",
          "Daubert pertenece al common law estadounidense, no es vinculante en Chile y su control de admisibilidad no equivale a esa valoración. Pero hay un punto de encuentro: una conclusión pericial requiere datos, un método confiable y una justificación que se pueda examinar.",
        ],
        closing: "Una buena pericia distingue lo observado, la regla utilizada y la conclusión, e informa sus límites y las hipótesis alternativas.",
      },
    ],
    quote: "La pregunta fundamental del investigador no debería ser «¿qué evidencia confirma mi hipótesis?», sino «¿qué evidencia podría demostrar que estoy equivocado?».",
    sourcesTitle: "Fuentes citadas en la exposición",
    sources: [
      { text: "NFPA 921, Guía para la investigación de incendios y explosiones, edición 2024 (4.3.9 y 4.3.10)." },
      { text: "Código Procesal Penal, art. 297; Código de Procedimiento Civil, art. 425." },
      {
        text: "Vera Sánchez, J. S. (2022). Valoración probatoria: exigencias legales, jurisprudenciales y doctrinales. Academia Judicial de Chile.",
        href: VERA_URL,
      },
      { text: "Daubert v. Merrell Dow Pharmaceuticals, 509 U.S. 579 (1993)." },
    ],
    cta: {
      title: "¿Tiene un informe que evaluar o fortalecer?",
      text: "Cuéntele su caso directamente a Domingo Soto Gamé.",
      label: "Solicitar asesoría",
    },
  },
};

// ---------- English ----------

const en: Texts = {
  home: {
    title: ["From investigation", "to the courtroom"],
    talk: "The legal challenge of the fire expert report",
    facts: ["Domingo, speaker at the 5th IAAI Conferences", "Villa Alemana, November 2026"],
    cta: "Read the summary",
    topicsTitle: "Topics in preparation",
    topicsText: "What Domingo is studying, where the technical meets the legal.",
    topics: [
      {
        short: "NFPA 1033", detail: "Expert qualification in Chile", name: "NFPA 1033 and expert qualification in Chile",
        text: "Studying how the competencies required by the standard, especially its chapter 8, relate to Chilean requirements.",
      },
      { short: "Chain of custody", detail: "Private experts", name: "Chain of custody and private experts", text: "Analyzing the differences and requirements that apply to private experts and those in the public system." },
      {
        // REVISAR: "nóminas de las Cortes de Apelaciones" como "Courts of Appeals expert rosters".
        short: "Courts of Appeals", detail: "Fire expert rosters", name: "Fire experts and the Courts of Appeals rosters",
        text: "Examining the requirements for inclusion and whether it is advisable to require specific fire investigation competencies.",
      },
      {
        // REVISAR: "confrontación de peritos" y "metapericia".
        short: "Confrontation at trial", detail: "Expert review of expert work", name: "Confrontation of experts at trial",
        text: "Studying the nature of the expert review of expert work (metapericia): a critical review of existing expert work, or a new expert report.",
      },
    ],
  },
  photoAlts: {
    relator: "Domingo Soto Gamé, wearing a speaker badge and an IAAI shirt, next to the banners of the 5th Fire Investigation Conferences",
    codding: "Domingo Soto Gamé with George A. Codding, fire investigator at NEFCO, in the conference room",
    afiche: "Poster of the 5th Fire Investigation Conferences, IAAI Chapter 82 Chile",
  },
  article: {
    metaTitle: "From investigation to courtroom: the expert report | NEXUS Chile",
    description:
      "Scientific method, bias and the weighing of expert evidence: summary of Domingo Soto Gamé's talk at the 5th Fire Investigation Conferences, IAAI Chile.",
    back: "Back to home",
    event: "5th Fire Investigation Conferences\nIAAI Chapter 82 Chile · Villa Alemana, November 2026",
    title: "From the investigation to the courtroom: the legal challenge of the fire expert report",
    lead: "Summary of the talk given by Domingo Soto Gamé, attorney (Chile) and fire investigator, IAAI-FIT, to Chapter 82 Chile of the International Association of Arson Investigators.",
    coddingCaption: "With George A. Codding, NEFCO's national director of training and a fellow speaker.",
    blocks: [
      {
        title: "Investigating with the reader in mind",
        paragraphs: [
          "Investigating a fire or explosion is a scientific and technical process aimed at determining its origin and cause. Its conclusions may have **legal and possibly judicial effects**. Investigators must therefore document, explain and support their work clearly for people who do not share their expertise.",
          "Three different problems can affect how a court weighs expert work:",
        ],
        list: [
          { term: "Method", text: "It is applied incorrectly." },
          { term: "Support", text: "The conclusions do not rest on the data obtained." },
          { term: "Communication", text: "The investigation is technically correct but poorly explained, in the report or at trial." },
        ],
      },
      {
        title: "NFPA 921 and the scientific method",
        paragraphs: [
          "The NFPA 921 guide offers a systematic framework based on the scientific method. An investigation carried out and documented under it **can be reviewed and understood** by attorneys, prosecutors and, above all, judges.",
          "The method does more than organize the work: it requires separating the data from the conclusions drawn from them. A conclusion should not come from a personal impression, but from a process that can be explained and tested.",
          "To weigh an expert's opinion, the judge needs to understand two things: **what the expert concluded and how, and on what grounds, that conclusion was reached.**",
        ],
      },
      {
        title: "Two biases worth recognizing",
        paragraphs: [
          "A cognitive bias is a systematic deviation when processing information, judging or deciding. Two of them can coexist: expectation may lead to a premature hypothesis, and confirmation may reinforce it during the investigation.",
        ],
        list: [
          {
            term: "Expectation bias (NFPA 921:2024, 4.3.9)",
            text: "A premature conclusion is reached from what one expects to find, without examining all the relevant data. Example: the owner attributes the fire to a short circuit and the examination focuses only on the electrical system.",
          },
          {
            term: "Confirmation bias (NFPA 921:2024, 4.3.10)",
            text: "Data that support an existing hypothesis are favored and those that contradict it are minimized. Example: charring near a heater is highlighted while other damage patterns are dismissed.",
          },
        ],
        closing:
          "The main tool is the scientific method: examining both supporting and contradicting data, considering alternative hypotheses and trying to disprove one's own.",
      },
      {
        title: "The report in the legal setting",
        paragraphs: ["An investigator's work can become legally relevant, in or out of court. These concepts help explain how it is examined:"],
        list: [
          { term: "Proof", text: "The activity of providing and examining information in the proceedings to establish the relevant facts." },
          { term: "Means of proof", text: "The element brought into the proceedings as a basis for finding the facts established, or not." },
          { term: "Expert evidence", text: "The means that provides specialized knowledge of a science, art, technique or trade, through an expert. In the adversarial criminal model it is produced, as a general rule, through the expert's testimony at trial." },
          { term: "Weighing", text: "The reasoning by which the court determines the probative value of the evidence, individually and as a whole." },
          {
            // REVISAR: "sana crítica" como "sound judgment (sana crítica)".
            term: "Sound judgment (sana crítica)",
            text: "A system with no predetermined weights that respects logic, the maxims of experience and well-established scientific knowledge, and requires the reasons to be explained.",
          },
        ],
      },
      {
        title: "Sound judgment applied to a fire",
        paragraphs: [],
        list: [
          {
            term: "Logic",
            text: "“There was an electrical device nearby; therefore, the fire was electrical.” Its presence alone does not explain how the fire started. The ignition source, the first fuel ignited and the ignition mechanism must be identified.",
          },
          {
            term: "Maxims of experience",
            text: "A heater is found next to a burned sofa. After rescue and suppression, an object may not be where it was: this must be verified with photographs, records or statements.",
          },
          {
            term: "Scientific knowledge",
            text: "Not detecting ignitable liquids in a sample does not mean there never were any: they may have burned off, evaporated or not been captured. A prudent conclusion states that limit.",
          },
        ],
        closing: "Scientific rigor also means recognizing the limits of our conclusions.",
      },
      {
        title: "Daubert and sana crítica",
        paragraphs: [
          "In the United States, Daubert (1993) controls the **admissibility and reliability** of scientific evidence, with guiding criteria: whether the hypothesis can be tested, peer review and publication, error rate and applicable standards, and acceptance in the scientific community. In Chile, article 297 of the Code of Criminal Procedure provides for **weighing** the evidence under sana crítica.",
          "Daubert belongs to U.S. common law, is not binding in Chile, and its control of admissibility is not equivalent to that weighing. But there is common ground: an expert conclusion requires data, a reliable method and a justification that can be examined.",
        ],
        closing: "Good expert work separates what was observed, the rule applied and the conclusion, and states its limits and the alternative hypotheses.",
      },
    ],
    quote: "The investigator's fundamental question should not be “what evidence confirms my hypothesis?” but “what evidence could show that I am wrong?”",
    sourcesTitle: "Sources cited in the talk",
    sources: [
      { text: "NFPA 921, Guide for Fire and Explosion Investigations, 2024 edition (4.3.9 and 4.3.10)." },
      { text: "Chilean Code of Criminal Procedure, art. 297; Chilean Code of Civil Procedure, art. 425." },
      {
        text: "Vera Sánchez, J. S. (2022). Valoración probatoria: exigencias legales, jurisprudenciales y doctrinales. Academia Judicial de Chile.",
        href: VERA_URL,
      },
      { text: "Daubert v. Merrell Dow Pharmaceuticals, 509 U.S. 579 (1993)." },
    ],
    cta: {
      title: "Do you have a report to assess or strengthen?",
      text: "Tell Domingo Soto Gamé about your case directly.",
      label: "Request a consultation",
    },
  },
};

// ---------- Português (Brasil) ----------

const pt: Texts = {
  home: {
    title: ["Da investigação", "ao tribunal"],
    talk: "O desafio jurídico do laudo pericial de incêndios",
    facts: ["Domingo, palestrante nas 5as Conferências IAAI", "Villa Alemana, novembro de 2026"],
    cta: "Ler o resumo",
    topicsTitle: "Temas em preparação",
    topicsText: "O que Domingo está estudando, no encontro entre o técnico e o jurídico.",
    topics: [
      {
        short: "NFPA 1033", detail: "Qualificação do perito no Chile", name: "NFPA 1033 e qualificação do perito no Chile",
        text: "Estudar a relação entre as competências exigidas pela norma, especialmente seu capítulo 8, e os requisitos chilenos.",
      },
      { short: "Cadeia de custódia", detail: "Peritos privados", name: "Cadeia de custódia e peritos privados", text: "Analisar diferenças e exigências aplicáveis a peritos privados e do sistema público." },
      {
        // REVISAR: "nóminas de las Cortes de Apelaciones".
        short: "Cortes de Apelações", detail: "Peritos de incêndio e listas", name: "Peritos de incêndio e listas das Cortes de Apelações",
        text: "Examinar os requisitos de inclusão e a conveniência de exigir competências específicas em investigação de incêndios.",
      },
      {
        // REVISAR: "confrontación de peritos" y "metapericia".
        short: "Confronto em juízo", detail: "Peritos e metaperícia", name: "Confronto de peritos em juízo",
        text: "Estudar a natureza da metaperícia: revisão crítica de uma perícia existente ou elaboração de um novo laudo pericial.",
      },
    ],
  },
  photoAlts: {
    relator: "Domingo Soto Gamé, com crachá de palestrante e camisa da IAAI, ao lado dos banners das 5as Conferências de Investigação de Incêndios",
    codding: "Domingo Soto Gamé ao lado de George A. Codding, investigador de incêndios da NEFCO, na sala de conferências",
    afiche: "Cartaz das 5as Conferências de Investigação de Incêndios, Capítulo 82 Chile da IAAI",
  },
  article: {
    metaTitle: "Do incêndio ao tribunal: o laudo pericial | NEXUS Chile",
    description:
      "Método científico, vieses e valoração da prova: resumo da palestra de Domingo Soto Gamé nas 5as Conferências de Investigação de Incêndios, IAAI Chile.",
    back: "Voltar ao início",
    event: "5as Conferências de Investigação de Incêndios\nIAAI Capítulo 82 Chile · Villa Alemana, novembro de 2026",
    title: "Da investigação ao tribunal: o desafio jurídico do laudo pericial de incêndios",
    lead: "Resumo da palestra de Domingo Soto Gamé, advogado (Chile) e investigador de incêndios IAAI-FIT, no Capítulo 82 Chile da International Association of Arson Investigators.",
    coddingCaption: "Com George A. Codding, diretor nacional de capacitação da NEFCO e também palestrante.",
    blocks: [
      {
        title: "Investigar pensando em quem vai ler",
        paragraphs: [
          "Investigar um incêndio ou uma explosão é um processo científico e técnico voltado a determinar sua origem e sua causa. Suas conclusões podem ter **efeitos jurídicos e, eventualmente, judiciais**. Por isso o investigador deve documentar, explicar e fundamentar seu trabalho com clareza para quem não tem seus conhecimentos.",
          "Três problemas distintos podem afetar a valoração que um tribunal faz de uma perícia:",
        ],
        list: [
          { term: "O método", text: "É aplicado de forma incorreta." },
          { term: "O respaldo", text: "As conclusões não se apoiam nos dados obtidos." },
          { term: "A comunicação", text: "A investigação é tecnicamente correta, mas mal explicada, no laudo ou em juízo." },
        ],
      },
      {
        title: "A NFPA 921 e o método científico",
        paragraphs: [
          "O guia NFPA 921 oferece um marco sistemático baseado no método científico. Uma investigação desenvolvida e documentada conforme ele **pode ser revisada e compreendida** por advogados, promotores e, especialmente, juízes.",
          "O método faz mais do que organizar o trabalho: obriga a distinguir os dados das conclusões extraídas deles. Uma conclusão não deve surgir de uma impressão pessoal, mas de um processo que possa ser explicado e submetido a comprovação.",
          "Para valorar a opinião do perito, o juiz precisa compreender duas coisas: **o que ele concluiu e como chegou, de forma fundamentada, a essa conclusão.**",
        ],
      },
      {
        title: "Dois vieses que convém reconhecer",
        paragraphs: [
          "Um viés cognitivo é um desvio sistemático ao processar informações, julgar ou decidir. Dois deles podem coexistir: a expectativa pode levar a uma hipótese prematura e a confirmação pode reforçá-la durante a investigação.",
        ],
        list: [
          {
            term: "Viés de expectativa (NFPA 921:2024, 4.3.9)",
            text: "Chega-se a uma conclusão antecipada pelo que se espera encontrar, sem examinar todos os dados relevantes. Exemplo: o proprietário atribui o incêndio a um curto-circuito e o exame se volta apenas à instalação elétrica.",
          },
          {
            term: "Viés de confirmação (NFPA 921:2024, 4.3.10)",
            text: "Privilegiam-se os dados que apoiam uma hipótese já formulada e minimizam-se os que a contradizem. Exemplo: destaca-se a carbonização próxima a um aquecedor e desconsideram-se outros padrões de dano.",
          },
        ],
        closing:
          "A principal ferramenta é o método científico: examinar os dados favoráveis e os contraditórios, considerar hipóteses alternativas e tentar refutar as próprias.",
      },
      {
        title: "O laudo no cenário jurídico",
        paragraphs: ["O trabalho do investigador pode adquirir relevância jurídica, dentro ou fora de um processo. Estes conceitos ajudam a entender como ele é examinado:"],
        list: [
          { term: "Prova", text: "A atividade que aporta e examina informações no processo, para estabelecer os fatos relevantes." },
          { term: "Meio de prova", text: "O elemento incorporado ao processo que serve de fundamento para ter, ou não, os fatos por comprovados." },
          { term: "Prova pericial", text: "O meio que aporta conhecimentos especializados de uma ciência, arte, técnica ou ofício, por intermédio de um especialista. No modelo penal acusatório, produz-se, em regra, com o depoimento do perito em juízo." },
          { term: "Valoração", text: "O raciocínio com que o tribunal determina a força probatória dos meios, individualmente e em conjunto." },
          {
            // REVISAR: "sana crítica" se mantiene en español con su equivalente más cercano.
            term: "Sana crítica (persuasão racional)",
            text: "Um sistema sem valores predeterminados, que respeita a lógica, as máximas da experiência e os conhecimentos científicos consolidados, e exige explicar as razões.",
          },
        ],
      },
      {
        title: "A sana crítica aplicada a um incêndio",
        paragraphs: [],
        list: [
          {
            term: "Lógica",
            text: "“Havia um equipamento elétrico por perto; portanto, o incêndio foi elétrico”. A presença do equipamento não explica, por si só, como começou. É preciso identificar a fonte de ignição, o primeiro material combustível e o mecanismo de ignição.",
          },
          {
            term: "Máximas da experiência",
            text: "Um aquecedor aparece junto a um sofá queimado. Depois do resgate e da extinção, um objeto pode não estar onde estava: é preciso comprovar com fotografias, registros ou depoimentos.",
          },
          {
            term: "Conhecimento científico",
            text: "Não detectar líquidos inflamáveis em uma amostra não permite afirmar que nunca existiram: podem ter sido consumidos, evaporado ou não estar representados. A conclusão prudente indica esse limite.",
          },
        ],
        closing: "O rigor científico também consiste em reconhecer os limites das nossas conclusões.",
      },
      {
        title: "Daubert e a sana crítica",
        paragraphs: [
          "Nos Estados Unidos, Daubert (1993) controla a **admissibilidade e a confiabilidade** da prova científica, com critérios orientadores: a possibilidade de testar a hipótese, a revisão por pares e publicação, a taxa de erro e os padrões aplicáveis, e a aceitação na comunidade científica. No Chile, o artigo 297 do Código de Processo Penal dispõe a **valoração** da prova conforme a sana crítica.",
          "Daubert pertence ao common law dos Estados Unidos, não é vinculante no Chile e seu controle de admissibilidade não equivale a essa valoração. Mas há um ponto de encontro: uma conclusão pericial requer dados, um método confiável e uma justificativa que possa ser examinada.",
        ],
        closing: "Uma boa perícia distingue o observado, a regra utilizada e a conclusão, e informa seus limites e as hipóteses alternativas.",
      },
    ],
    quote: "A pergunta fundamental do investigador não deveria ser “que evidência confirma minha hipótese?”, mas “que evidência poderia demonstrar que estou errado?”.",
    sourcesTitle: "Fontes citadas na palestra",
    sources: [
      { text: "NFPA 921, Guia para investigação de incêndios e explosões, edição 2024 (4.3.9 e 4.3.10)." },
      { text: "Código de Processo Penal do Chile, art. 297; Código de Processo Civil do Chile, art. 425." },
      {
        text: "Vera Sánchez, J. S. (2022). Valoración probatoria: exigencias legales, jurisprudenciales y doctrinales. Academia Judicial de Chile.",
        href: VERA_URL,
      },
      { text: "Daubert v. Merrell Dow Pharmaceuticals, 509 U.S. 579 (1993)." },
    ],
    cta: {
      title: "Tem um laudo para avaliar ou fortalecer?",
      text: "Conte seu caso diretamente a Domingo Soto Gamé.",
      label: "Solicitar assessoria",
    },
  },
};

const texts: Record<Locale, Texts> = { es, en, pt };

export function activity(locale: Locale) {
  const t = texts[locale];
  return {
    ...t,
    href: talkPath(locale),
    photos: Object.fromEntries((Object.keys(photoFiles) as PhotoId[]).map((id) => [id, { ...photoFiles[id], alt: t.photoAlts[id] }])) as Record<
      PhotoId,
      (typeof photoFiles)[PhotoId] & { alt: string }
    >,
  };
}
