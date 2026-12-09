// Artículos escritos de Domingo Soto Gamé, publicados en Actividad (`/actividad/<slug>/`).
//
// Cómo sumar un artículo: agregar un objeto a `posts`, con sus textos en los tres idiomas (y su foto en
// `public/actividad/`, si trae una). La página, la ficha en `/actividad/` y el sitemap salen solos de aquí.
//
// El texto en español es el de Domingo, tal como lo entrega. El inglés y el portugués son traducciones nuestras.

import type { Locale } from "@/data/idiomas";
import { content, type Content } from "@/data/nexus";

/** Un párrafo, o una lista de definiciones (término en negrita y su explicación). */
export type PostBlock = string | { list: { term: string; text: string }[] };

export type PostTexts = {
  /** Título de la pestaña y de Google (hasta ~60 caracteres antes de " | NEXUS Chile"). */
  metaTitle: string;
  /** Resumen para Google, las redes y la ficha (hasta 155 caracteres). */
  description: string;
  /** El título tal como lo escribe el autor: va en la ficha, en Google y al compartir. */
  headline: string;
  /** El mismo título partido para la página: el subtítulo va en dorado, en una segunda línea. */
  title: [string, string];
  /** Texto alternativo de la foto, si es propia del artículo (las fotos del sitio ya traen el suyo). */
  coverAlt?: string;
  body: PostBlock[];
  /** Bibliografía, al final. */
  references?: string[];
};

/** Foto propia del artículo, en `public/actividad/`. */
type PostImage = { src: string; width: number; height: number };

export type Post = {
  slug: string;
  /** Fecha de publicación en el sitio (AAAA-MM-DD). */
  published: string;
  /**
   * Portada: una foto del sitio (`content[locale].photos`) o una propia del artículo. Las propias son fotos de
   * casos, de las que habla el texto: van enteras, sin recortar y sin el filtro cálido de las fotos del sitio.
   */
  cover: keyof Content["photos"] | PostImage;
  /** Encuadre de la portada en la ficha (object-position). */
  position?: string;
  texts: Record<Locale, PostTexts>;
};

/** La portada de un artículo en un idioma, con su texto alternativo. `evidence`: foto del caso, va entera. */
export function postCover(post: Post, locale: Locale) {
  if (typeof post.cover === "string") return { ...content[locale].photos[post.cover], evidence: false };
  return { ...post.cover, alt: post.texts[locale].coverAlt ?? "", evidence: true };
}

export const posts: Post[] = [
  {
    // Word "Seleccion_de_hipotesis_revision", recibido el 09-12. La foto viene en el Word: es la escena de la que
    // habla el primer párrafo.
    slug: "seleccion-de-hipotesis-metodo-cientifico-sesgos",
    published: "2026-12-09",
    cover: { src: "/actividad/seleccion-hipotesis.webp", width: 1024, height: 768 },
    position: "50% 70%",
    texts: {
      es: {
        metaTitle: "Selección de hipótesis y sesgos en incendios | NEXUS Chile",
        description:
          "Cómo el método científico de la NFPA 921 ayuda al investigador de incendios a evitar el sesgo de confirmación al seleccionar hipótesis.",
        headline: "Selección de hipótesis: el método científico frente a los sesgos",
        title: ["Selección de hipótesis", "El método científico frente a los sesgos"],
        coverAlt:
          "Sala de una vivienda después de un incendio: un calefactor a leña con el muro y el cielo dañados sobre él y, en primer plano, un sillón quemado.",
        body: [
          "En esta imagen se aprecian dos zonas con daños importantes: una sobre el calefactor y otra en el sillón, en el que se distingue una marca que sugiere una forma de «V». Estos daños, por sí solos, no permiten establecer el origen del incendio.",
          "Un primer examen superficial de la escena podría llevar al investigador a dejarse llevar por la impresión que producen los daños en el sillón e incluso a formular prematuramente una hipótesis: la ignición del sillón por un cigarrillo o sus restos. El sesgo de confirmación podría llevarlo a concentrar sus esfuerzos en buscar datos que respalden esa hipótesis, desatendiendo aquellos que pudieran refutarla.",
          "El método científico que recomienda la guía NFPA 921 permite reducir el riesgo de incurrir en este sesgo. El trabajo sistemático de investigación que propone lleva al investigador a recopilar objetivamente los datos disponibles, prestando atención a los hallazgos, patrones y marcas de la escena. Las declaraciones de testigos también son importantes para conocer la actividad humana previa al incendio y el comportamiento de este.",
          "El análisis de los datos permite elaborar hipótesis que deben someterse a contrastación. Al respecto, la guía NFPA 921 (2024, apartado 4.3.7) advierte que no considerar hipótesis alternativas al aplicar el método científico constituye un error grave. El investigador debe preguntarse si existen otras hipótesis compatibles con los datos.",
          "A partir de esto podemos concluir que existe una estrecha relación entre la recopilación de datos y el desarrollo de hipótesis alternativas. El método científico no debe entenderse como una aplicación lineal de pasos. La contrastación de hipótesis puede requerir una nueva revisión de la escena para obtener datos adicionales o reconsiderar los ya recopilados (NFPA 921, 2024, apartado 4.3.6).",
          "En conclusión, el método científico debe orientar el trabajo desde el inicio de la investigación. La contrastación de hipótesis alternativas razonables no debe ser motivo de frustración para el investigador, sino parte de su trabajo. Debe, por sobre todo, ser objetivo en la recopilación y el análisis de los datos, así como en la elaboración y contrastación de las hipótesis. Si los datos no permiten discriminar entre las alternativas factibles, no corresponde forzar una conclusión.",
        ],
        references: ["National Fire Protection Association. (2024). NFPA 921: Guide for Fire and Explosion Investigations."],
      },
      // REVISAR: traducción nuestra, pendiente de que Domingo la apruebe.
      en: {
        metaTitle: "Hypothesis selection and bias in fire investigation | NEXUS Chile",
        description:
          "How the scientific method in NFPA 921 helps fire investigators avoid confirmation bias when selecting and testing hypotheses.",
        headline: "Hypothesis selection: the scientific method versus bias",
        title: ["Hypothesis selection", "The scientific method versus bias"],
        coverAlt:
          "Living room of a house after a fire: a wood-burning heater with damaged wall and ceiling above it and, in the foreground, a burned armchair.",
        body: [
          "This image shows two areas with significant damage: one above the heater and another on the armchair, where a mark suggesting a “V” shape can be seen. On their own, these damage patterns do not establish the origin of the fire.",
          "A first, superficial examination of the scene could lead the investigator to be swayed by the impression the damage to the armchair creates, and even to formulate a hypothesis prematurely: the armchair ignited by a cigarette or its remains. Confirmation bias could lead them to focus their efforts on looking for data that support that hypothesis, while neglecting data that could refute it.",
          "The scientific method recommended by the NFPA 921 guide reduces the risk of falling into this bias. The systematic investigative work it proposes leads the investigator to collect the available data objectively, paying attention to the findings, patterns and marks at the scene. Witness statements are also important for understanding human activity before the fire and how the fire behaved.",
          "Analyzing the data makes it possible to develop hypotheses that must then be tested. On this point, NFPA 921 (2024, section 4.3.7) warns that failing to consider alternative hypotheses when applying the scientific method is a serious error. Investigators must ask themselves whether other hypotheses are consistent with the data.",
          "From this we can conclude that there is a close relationship between data collection and the development of alternative hypotheses. The scientific method should not be understood as a linear application of steps. Testing hypotheses may require a new examination of the scene to obtain additional data or to reconsider the data already collected (NFPA 921, 2024, section 4.3.6).",
          "In conclusion, the scientific method should guide the work from the start of the investigation. Testing reasonable alternative hypotheses should not be a source of frustration for investigators, but part of their work. Above all, they must be objective in collecting and analyzing the data, as well as in developing and testing hypotheses. If the data do not make it possible to distinguish between the feasible alternatives, a conclusion should not be forced.",
        ],
        references: ["National Fire Protection Association. (2024). NFPA 921: Guide for Fire and Explosion Investigations."],
      },
      // REVISAR: traducción nuestra, pendiente de que Domingo la apruebe.
      pt: {
        metaTitle: "Seleção de hipóteses e vieses em incêndios | NEXUS Chile",
        description:
          "Como o método científico da NFPA 921 ajuda o investigador de incêndios a evitar o viés de confirmação ao selecionar hipóteses.",
        headline: "Seleção de hipóteses: o método científico diante dos vieses",
        title: ["Seleção de hipóteses", "O método científico diante dos vieses"],
        coverAlt:
          "Sala de uma casa depois de um incêndio: um aquecedor a lenha com a parede e o teto danificados acima dele e, em primeiro plano, uma poltrona queimada.",
        body: [
          "Nesta imagem, observam-se duas zonas com danos importantes: uma sobre o aquecedor e outra na poltrona, na qual se distingue uma marca que sugere uma forma de «V». Esses danos, por si sós, não permitem estabelecer a origem do incêndio.",
          "Um primeiro exame superficial da cena poderia levar o investigador a se deixar levar pela impressão causada pelos danos na poltrona e até a formular prematuramente uma hipótese: a ignição da poltrona por um cigarro ou seus restos. O viés de confirmação poderia levá-lo a concentrar seus esforços em buscar dados que sustentem essa hipótese, deixando de lado aqueles que poderiam refutá-la.",
          "O método científico recomendado pelo guia NFPA 921 permite reduzir o risco de incorrer nesse viés. O trabalho sistemático de investigação que ele propõe leva o investigador a coletar objetivamente os dados disponíveis, prestando atenção aos achados, padrões e marcas da cena. Os depoimentos de testemunhas também são importantes para conhecer a atividade humana anterior ao incêndio e o comportamento deste.",
          "A análise dos dados permite elaborar hipóteses que devem ser submetidas a teste. A esse respeito, o guia NFPA 921 (2024, item 4.3.7) adverte que não considerar hipóteses alternativas ao aplicar o método científico constitui um erro grave. O investigador deve se perguntar se existem outras hipóteses compatíveis com os dados.",
          "A partir disso, podemos concluir que existe uma estreita relação entre a coleta de dados e o desenvolvimento de hipóteses alternativas. O método científico não deve ser entendido como uma aplicação linear de etapas. O teste de hipóteses pode exigir uma nova revisão da cena para obter dados adicionais ou reconsiderar os já coletados (NFPA 921, 2024, item 4.3.6).",
          "Em conclusão, o método científico deve orientar o trabalho desde o início da investigação. O teste de hipóteses alternativas razoáveis não deve ser motivo de frustração para o investigador, mas parte de seu trabalho. Ele deve, acima de tudo, ser objetivo na coleta e na análise dos dados, assim como na elaboração e no teste das hipóteses. Se os dados não permitirem discriminar entre as alternativas viáveis, não cabe forçar uma conclusão.",
        ],
        references: ["National Fire Protection Association. (2024). NFPA 921: Guide for Fire and Explosion Investigations."],
      },
    },
  },
  {
    // Word "Nexus_Articulo_Calificacion_Perito_NFPA_1033", recibido el 07-12. No trae imágenes: la portada es la
    // foto del informe pericial que ya usa el sitio.
    slug: "calificacion-perito-incendios-nfpa-1033",
    published: "2026-12-07",
    cover: "informe",
    texts: {
      es: {
        metaTitle: "Perito de incendios en Chile y la Norma NFPA 1033 | NEXUS Chile",
        description:
          "Qué distingue a un perito de incendios y por qué la Norma NFPA 1033 sirve como referente técnico para evaluar su idoneidad en Chile.",
        headline: "Calificación del perito de incendios en Chile. Importancia de la Norma NFPA 1033",
        title: ["Calificación del perito de incendios en Chile", "Importancia de la Norma NFPA 1033"],
        body: [
          // El Word dice "Este es una materia": se corrigió la concordancia.
          "Esta es una materia no exenta de controversia. Muchas veces se atribuye a la opinión del perito un carácter casi incuestionable por su condición de experto en una determinada ciencia o arte.",
          "Algunas precisiones. El perito no lo es por el solo hecho de estar en posesión de un título. El perito se construye. En él confluyen el conocimiento adquirido mediante el estudio y la experiencia, la habilidad para aplicar ese conocimiento y la ética en el ejercicio de su actividad.",
          "Pero ¿qué distingue a un perito de incendios de una persona que posee amplios conocimientos y experiencia en la ciencia del fuego? ¿Qué permite reconocer a uno u otro la calidad de perito?",
          "Estas preguntas admiten distintas respuestas. Podríamos decir que un perito de incendios es quien aporta conocimientos especializados para determinar el origen y la causa de un incendio y exponer conclusiones debidamente fundamentadas.",
          "Aquí lo determinante es el conocimiento especializado que el juez no necesariamente posee y que requiere para resolver un conflicto jurídico.",
          "Como sostiene Mauricio Duce Julio (2016, pp. 310-311), lo que distingue al perito del testigo común es su capacidad de aportar al juzgador un conocimiento especializado que este no posee y que resulta necesario para resolver el asunto sometido a su decisión. Es precisamente esa experticia la que justifica la incorporación de sus opiniones y conclusiones al juicio.",
          "Por lo tanto, un requisito fundamental que debe cumplir quien pretende actuar como perito investigador de incendios es poseer conocimientos especializados en esta materia.",
          "La Norma NFPA 1033 establece los requisitos de desempeño profesional necesarios para actuar como investigador de incendios. No se limita a exigir conocimientos especializados, sino que establece competencias que el investigador debe ser capaz de demostrar mediante su desempeño.",
          "Para comprender el alcance de estas exigencias, cabe distinguir tres conceptos:",
          {
            list: [
              {
                term: "Job Performance Requirements (JPR)",
                text: "requisitos de desempeño profesional, es decir, aquello que el investigador debe ser capaz de realizar satisfactoriamente.",
              },
              { term: "Requisite Knowledge (RK)", text: "conocimientos necesarios para ejecutar correctamente una determinada tarea." },
              { term: "Requisite Skills (RS)", text: "habilidades necesarias para aplicar dichos conocimientos en la ejecución de esa tarea." },
            ],
          },
          "En consecuencia, para actuar como perito investigador de incendios no basta con poseer conocimientos teóricos, sino que se requiere, además, la capacidad de aplicarlos adecuadamente.",
          "Si bien en Chile no existe una regulación legal específica que exija el cumplimiento de la Norma NFPA 1033 para ejercer como investigador de incendios, nuestra legislación sí contempla exigencias de idoneidad pericial. Así, en materia penal, el artículo 314 del Código Procesal Penal exige acompañar antecedentes que acrediten la idoneidad profesional del perito. En ese contexto, demostrar que se reúnen las calificaciones profesionales establecidas en la NFPA 1033 constituye un parámetro técnico objetivo para evaluar la idoneidad de quien comparece invocando conocimientos especializados en esta materia.",
          "Desde esta perspectiva, adquiere especial relevancia estar en posesión de certificaciones profesionales que, mediante procesos de evaluación, permitan acreditar el cumplimiento total o parcial de las exigencias de dicha norma. Lo importante será determinar el alcance de la certificación y las competencias que efectivamente reconoce.",
          "Sin embargo, la posesión de una certificación no exime al perito de demostrar, en cada investigación, el adecuado ejercicio de esas competencias, el rigor de la metodología empleada y el fundamento de sus conclusiones. En este último aspecto, la NFPA 921 constituye un referente técnico para evaluar la metodología de investigación y la fundamentación de sus resultados. Una cosa es la calificación del investigador y otra, la calidad de la investigación que realiza.",
          "Cabe entonces preguntarse si, al momento de seleccionar, designar o evaluar a un perito investigador de incendios en Chile, debiéramos considerar las exigencias de la Norma NFPA 1033 como un referente técnico para determinar su idoneidad profesional.",
        ],
      },
      // REVISAR: traducción nuestra, pendiente de que Domingo la apruebe.
      en: {
        metaTitle: "Fire expert witnesses in Chile and NFPA 1033 | NEXUS Chile",
        description:
          "What sets a fire expert apart, and why NFPA 1033 works as a technical benchmark for assessing an expert's suitability in Chile.",
        headline: "The qualification of fire experts in Chile: why NFPA 1033 matters",
        title: ["The qualification of fire experts in Chile", "Why NFPA 1033 matters"],
        body: [
          "This is a matter that is not free from controversy. An expert's opinion is often treated as almost unquestionable, simply because they are an expert in a given science or art.",
          "A few clarifications. Holding a degree does not, on its own, make someone an expert. An expert is built. Expertise brings together knowledge gained through study and experience, the ability to apply that knowledge, and ethics in the practice of the profession.",
          "But what sets a fire expert apart from someone with extensive knowledge and experience in fire science? What allows us to recognize one or the other as an expert?",
          "These questions admit different answers. We could say that a fire expert is someone who contributes specialized knowledge to determine the origin and cause of a fire and presents properly grounded conclusions.",
          "What matters here is the specialized knowledge that the judge does not necessarily have and needs in order to resolve a legal dispute.",
          "As Mauricio Duce Julio argues (2016, pp. 310-311), what distinguishes an expert from an ordinary witness is the ability to provide the court with specialized knowledge it lacks and that is necessary to decide the matter before it. It is precisely that expertise that justifies admitting the expert's opinions and conclusions at trial.",
          "Therefore, a fundamental requirement for anyone who intends to act as an expert fire investigator is to have specialized knowledge in this field.",
          "NFPA 1033 sets out the job performance requirements needed to act as a fire investigator. It does not merely require specialized knowledge: it establishes competencies that investigators must be able to demonstrate through their performance.",
          "To understand the scope of these requirements, three concepts should be distinguished:",
          {
            list: [
              {
                term: "Job Performance Requirements (JPR)",
                text: "what the investigator must be able to perform satisfactorily.",
              },
              { term: "Requisite Knowledge (RK)", text: "the knowledge needed to carry out a given task correctly." },
              { term: "Requisite Skills (RS)", text: "the skills needed to apply that knowledge when performing that task." },
            ],
          },
          "Consequently, acting as an expert fire investigator takes more than theoretical knowledge: it also requires the ability to apply it properly.",
          "Although Chile has no specific legal rule requiring compliance with NFPA 1033 to work as a fire investigator, Chilean law does set requirements for expert suitability. In criminal proceedings, article 314 of the Code of Criminal Procedure requires submitting documentation that proves the expert's professional suitability. In that context, showing that one meets the professional qualifications set out in NFPA 1033 is an objective technical benchmark for assessing the suitability of anyone who appears in court claiming specialized knowledge in this field.",
          "From this perspective, holding professional certifications that, through assessment processes, attest to full or partial compliance with the requirements of that standard becomes especially relevant. What matters is to determine the scope of the certification and the competencies it actually recognizes.",
          "However, holding a certification does not relieve experts of demonstrating, in each investigation, the proper exercise of those competencies, the rigor of the methodology used and the basis for their conclusions. On this last point, NFPA 921 is a technical reference for evaluating the investigation methodology and how its findings are supported. The investigator's qualification is one thing; the quality of the investigation they carry out is another.",
          "So we should ask whether, when selecting, appointing or evaluating an expert fire investigator in Chile, we ought to consider the requirements of NFPA 1033 as a technical reference for determining their professional suitability.",
        ],
      },
      // REVISAR: traducción nuestra, pendiente de que Domingo la apruebe.
      pt: {
        metaTitle: "Perito de incêndios no Chile e a Norma NFPA 1033 | NEXUS Chile",
        description:
          "O que distingue um perito de incêndios e por que a NFPA 1033 serve como referencial técnico para avaliar sua idoneidade no Chile.",
        headline: "A qualificação do perito de incêndios no Chile. A importância da Norma NFPA 1033",
        title: ["A qualificação do perito de incêndios no Chile", "A importância da Norma NFPA 1033"],
        body: [
          "Este é um tema que não está isento de controvérsia. Muitas vezes, atribui-se à opinião do perito um caráter quase inquestionável, por sua condição de especialista em determinada ciência ou arte.",
          "Alguns esclarecimentos. Ninguém é perito apenas por possuir um diploma. O perito se constrói. Nele confluem o conhecimento adquirido por meio do estudo e da experiência, a habilidade para aplicar esse conhecimento e a ética no exercício de sua atividade.",
          "Mas o que distingue um perito de incêndios de uma pessoa que possui amplos conhecimentos e experiência na ciência do fogo? O que permite reconhecer em um ou outro a qualidade de perito?",
          "Essas perguntas admitem diferentes respostas. Poderíamos dizer que um perito de incêndios é quem aporta conhecimentos especializados para determinar a origem e a causa de um incêndio e expor conclusões devidamente fundamentadas.",
          "O determinante aqui é o conhecimento especializado que o juiz não necessariamente possui e de que precisa para resolver um conflito jurídico.",
          "Como sustenta Mauricio Duce Julio (2016, pp. 310-311), o que distingue o perito da testemunha comum é sua capacidade de fornecer ao julgador um conhecimento especializado que este não possui e que é necessário para resolver a questão submetida à sua decisão. É justamente essa expertise que justifica a incorporação de suas opiniões e conclusões ao julgamento.",
          "Portanto, um requisito fundamental para quem pretende atuar como perito investigador de incêndios é possuir conhecimentos especializados nessa matéria.",
          "A Norma NFPA 1033 estabelece os requisitos de desempenho profissional necessários para atuar como investigador de incêndios. Ela não se limita a exigir conhecimentos especializados: estabelece competências que o investigador deve ser capaz de demonstrar por meio de seu desempenho.",
          "Para compreender o alcance dessas exigências, convém distinguir três conceitos:",
          {
            list: [
              {
                term: "Job Performance Requirements (JPR)",
                text: "requisitos de desempenho profissional, ou seja, aquilo que o investigador deve ser capaz de realizar satisfatoriamente.",
              },
              { term: "Requisite Knowledge (RK)", text: "conhecimentos necessários para executar corretamente uma determinada tarefa." },
              { term: "Requisite Skills (RS)", text: "habilidades necessárias para aplicar esses conhecimentos na execução dessa tarefa." },
            ],
          },
          "Em consequência, para atuar como perito investigador de incêndios não basta possuir conhecimentos teóricos: é preciso, além disso, a capacidade de aplicá-los adequadamente.",
          "Embora no Chile não exista uma regulamentação legal específica que exija o cumprimento da Norma NFPA 1033 para atuar como investigador de incêndios, a legislação chilena contempla exigências de idoneidade pericial. Assim, em matéria penal, o artigo 314 do Código Processual Penal chileno exige a apresentação de antecedentes que comprovem a idoneidade profissional do perito. Nesse contexto, demonstrar que se reúnem as qualificações profissionais estabelecidas na NFPA 1033 constitui um parâmetro técnico objetivo para avaliar a idoneidade de quem comparece invocando conhecimentos especializados nessa matéria.",
          "Sob essa perspectiva, ganha especial relevância possuir certificações profissionais que, por meio de processos de avaliação, permitam comprovar o cumprimento total ou parcial das exigências dessa norma. O importante será determinar o alcance da certificação e as competências que ela efetivamente reconhece.",
          "No entanto, possuir uma certificação não exime o perito de demonstrar, em cada investigação, o exercício adequado dessas competências, o rigor da metodologia empregada e o fundamento de suas conclusões. Neste último aspecto, a NFPA 921 constitui um referencial técnico para avaliar a metodologia de investigação e a fundamentação de seus resultados. Uma coisa é a qualificação do investigador; outra, a qualidade da investigação que ele realiza.",
          "Cabe então perguntar se, ao selecionar, designar ou avaliar um perito investigador de incêndios no Chile, deveríamos considerar as exigências da Norma NFPA 1033 como um referencial técnico para determinar sua idoneidade profissional.",
        ],
      },
    },
  },
];

export function findPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
