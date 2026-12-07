// Entradas de Actividad: el blog de NEXUS (exposiciones y artículos de Domingo).
//
// Un artículo escrito se suma en `articulos.ts` y no hay que tocar nada más: su página (components/PostPage.tsx),
// su ficha y el sitemap salen de ahí. La portada muestra las tres entradas más recientes y `/actividad/` las
// muestra todas, ordenadas por fecha.
//
// Una entrada con página propia, como la exposición de las Conferencias (actividad.ts y components/ArticlePage.tsx),
// necesita además sus rutas en `src/app/(es)/actividad/<slug>/` y `src/app/[lang]/actividad/<slug>/`, un objeto en
// `entryDefs`, abajo, y su ruta en el sitemap (`src/app/sitemap.ts`).
//
// Rige el mismo tono de nexus.ts: nada de confrontación, credibilidad con método y no con adjetivos.

import { activity, talkPath, talkPublished } from "@/data/actividad";
import { posts } from "@/data/articulos";
import { localeInfo, type Locale } from "@/data/idiomas";
import { content } from "@/data/nexus";

type Tuple<T, N extends number, R extends T[] = []> = R["length"] extends N ? R : Tuple<T, N, [...R, T]>;

export type EntryKind = "exposicion" | "articulo";

/** Página con todas las entradas. */
export const listSlug = "actividad/";
export const listPath = (locale: Locale) => `${localeInfo[locale].path}${listSlug}`;

/** Ruta de un artículo sin prefijo de idioma, y con él. */
export const postSlug = (slug: string) => `${listSlug}${slug}/`;
export const postPath = (slug: string, locale: Locale) => `${localeInfo[locale].path}${postSlug(slug)}`;

type Cover = { src: string; width: number; height: number; alt: string };

type EntryDef = {
  id: string;
  kind: EntryKind;
  /** Fecha de publicación en el sitio (AAAA-MM-DD). */
  published: string;
  path: (locale: Locale) => string;
  /** Encuadre de la foto en la ficha (object-position). */
  position?: string;
  /** Textos de la ficha en un idioma. */
  card: (locale: Locale) => { title: string; excerpt: string; cover: Cover };
};

const entryDefs: EntryDef[] = [
  {
    id: "de-la-investigacion-al-tribunal",
    kind: "exposicion",
    published: talkPublished,
    path: talkPath,
    // La foto es vertical: la ficha la recorta apaisada, con la cara de Domingo en el tercio superior.
    position: "50% 24%",
    card: (locale) => {
      const { article, photos } = activity(locale);
      return { title: article.title, excerpt: article.description, cover: photos.relator };
    },
  },
  ...posts.map(
    (post): EntryDef => ({
      id: post.slug,
      kind: "articulo",
      published: post.published,
      path: (locale) => postPath(post.slug, locale),
      position: post.position,
      card: (locale) => {
        const t = post.texts[locale];
        return { title: t.title.join(". "), excerpt: t.description, cover: content[locale].photos[post.cover] };
      },
    }),
  ),
];

// ---------- Textos de la sección ----------

type Texts = {
  /** Título de la sección en la portada y de la página `/actividad/`. */
  title: Tuple<string, 2>;
  text: string;
  read: string;
  all: string;
  kinds: Record<EntryKind, string>;
  list: { metaTitle: string; description: string; back: string };
  /** Página de un artículo. */
  post: { by: string; back: string; cta: { title: string; text: string; label: string } };
};

const texts: Record<Locale, Texts> = {
  es: {
    title: ["Actividad", "y publicaciones"],
    text: "Exposiciones, artículos y temas de estudio de Domingo Soto Gamé, en el cruce entre la investigación de incendios y la prueba pericial.",
    read: "Leer",
    all: "Ver toda la actividad",
    kinds: { exposicion: "Exposición", articulo: "Artículo" },
    list: {
      metaTitle: "Actividad y publicaciones | NEXUS Chile",
      description: "Exposiciones y artículos de Domingo Soto Gamé sobre investigación de incendios, informes periciales y prueba pericial en Chile.",
      back: "Volver al inicio",
    },
    post: {
      by: "Por",
      back: "Volver al inicio",
      cta: {
        title: "¿Necesita un perito de incendios para su caso?",
        text: "Cuéntele su caso directamente a Domingo Soto Gamé.",
        label: "Solicitar asesoría",
      },
    },
  },
  en: {
    title: ["Activity", "and writing"],
    text: "Talks, articles and research topics by Domingo Soto Gamé, where fire investigation meets expert evidence.",
    read: "Read",
    all: "See all activity",
    kinds: { exposicion: "Talk", articulo: "Article" },
    list: {
      metaTitle: "Activity and writing | NEXUS Chile",
      description: "Talks and articles by Domingo Soto Gamé on fire investigation, expert reports and expert evidence in Chile.",
      back: "Back to home",
    },
    post: {
      by: "By",
      back: "Back to home",
      cta: {
        title: "Do you need a fire expert for your case?",
        text: "Tell Domingo Soto Gamé about your case directly.",
        label: "Request a consultation",
      },
    },
  },
  pt: {
    title: ["Atividade", "e publicações"],
    text: "Palestras, artigos e temas de estudo de Domingo Soto Gamé, no encontro entre a investigação de incêndios e a prova pericial.",
    read: "Ler",
    all: "Ver toda a atividade",
    kinds: { exposicion: "Palestra", articulo: "Artigo" },
    list: {
      metaTitle: "Atividade e publicações | NEXUS Chile",
      description: "Palestras e artigos de Domingo Soto Gamé sobre investigação de incêndios, laudos periciais e prova pericial no Chile.",
      back: "Voltar ao início",
    },
    post: {
      by: "Por",
      back: "Voltar ao início",
      cta: {
        title: "Precisa de um perito de incêndios para o seu caso?",
        text: "Conte seu caso diretamente a Domingo Soto Gamé.",
        label: "Solicitar assessoria",
      },
    },
  },
};

export function blog(locale: Locale) {
  return texts[locale];
}

/** Fecha legible en el idioma de la página. Se fija en UTC para que el servidor y el navegador escriban lo mismo. */
export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(localeInfo[locale].htmlLang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}

export type Entry = ReturnType<typeof entries>[number];

/** Entradas en un idioma, de la más reciente a la más antigua. */
export function entries(locale: Locale) {
  const t = texts[locale];
  return [...entryDefs]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((d) => ({
      id: d.id,
      kind: d.kind,
      kindLabel: t.kinds[d.kind],
      published: d.published,
      dateLabel: formatDate(d.published, locale),
      href: d.path(locale),
      position: d.position ?? "50% 50%",
      ...d.card(locale),
    }));
}
