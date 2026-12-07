import type { Metadata } from "next";
import { activity } from "@/data/actividad";
import { blog, entries, listPath, listSlug } from "@/data/entradas";
import { localeInfo, locales, type Locale } from "@/data/idiomas";
import { content } from "@/data/nexus";
import { EntryCard } from "./EntryCard";
import { LocaleProvider } from "./LocaleProvider";
import { Footer } from "./sections/Footer";
import { Navbar } from "./Navbar";

// Página `/actividad/` (y `/en/actividad/`, `/pt/actividad/`): todas las entradas del blog, de la más reciente a la
// más antigua, y los temas que Domingo está preparando. Es texto para leer: sin humo animado, se arma en el servidor.

/** Reemplaza la canónica, los hreflang y Open Graph de la portada, que se heredan del layout. */
export function listMetadata(locale: Locale): Metadata {
  const { list, title } = blog(locale);
  const { og } = content[locale];
  const image = { url: og.image, width: og.width, height: og.height, alt: og.alt };
  return {
    title: list.metaTitle,
    description: list.description,
    alternates: {
      canonical: listPath(locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, listPath(l)])),
        "x-default": listPath("es"),
      },
    },
    openGraph: {
      title: title.join(" "),
      description: list.description,
      url: listPath(locale),
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      type: "website",
      siteName: content[locale].site.name,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: title.join(" "), description: list.description, images: [image] },
  };
}

function schema(locale: Locale) {
  const { list, title } = blog(locale);
  const site = content[locale].site.url;
  const org = { "@type": "ProfessionalService", "@id": `${site}/#nexus`, name: content[locale].site.name, url: `${site}/` };
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site}${listPath(locale)}#blog`,
    url: `${site}${listPath(locale)}`,
    name: title.join(" "),
    description: list.description,
    inLanguage: localeInfo[locale].htmlLang,
    publisher: org,
    blogPost: entries(locale).map((e) => ({
      "@type": "BlogPosting",
      headline: e.title,
      description: e.excerpt,
      url: `${site}${e.href}`,
      datePublished: e.published,
      image: `${site}${e.cover.src}`,
      publisher: org,
    })),
  };
}

export function ActivityListPage({ locale }: { locale: Locale }) {
  const t = blog(locale);
  const { upcoming } = activity(locale);
  const [first, ...rest] = entries(locale);
  const home = localeInfo[locale].path;

  return (
    <LocaleProvider locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(locale)).replace(/</g, "\\u003c") }} />
      <Navbar page={listSlug} />
      {/* La barra es fija, como en la portada: este espacio deja el contenido debajo de ella. */}
      <div aria-hidden="true" className="h-20 sm:h-24" />

      <main id="contenido" className="bg-ceniza">
        <div className="mx-auto w-full max-w-[1240px] px-5 pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(4rem,8vw,7rem)] sm:px-8 lg:px-12">
          <header>
            <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-hueso uppercase italic [text-wrap:balance]">
              {t.title[0]} <span className="block text-oro-claro">{t.title[1]}</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[1.12rem] leading-relaxed text-gris">{t.text}</p>
          </header>

          {first && (
            <div className="mt-[clamp(2.75rem,5.5vw,4.5rem)]">
              <EntryCard entry={first} read={t.read} featured heading="h2" priority />
            </div>
          )}

          {rest.length > 0 && (
            <ul className="mt-[clamp(3rem,6vw,4.5rem)] grid gap-14 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-[clamp(2rem,3.5vw,3.5rem)]">
              {rest.map((entry) => (
                <li key={entry.id} className="flex">
                  <EntryCard entry={entry} read={t.read} heading="h2" />
                </li>
              ))}
            </ul>
          )}

          {/* Temas en preparación: futuras entradas. Lista separada por hilos, como el resto del sitio. */}
          <section aria-labelledby="temas-titulo" className="mt-[clamp(4.5rem,9vw,7rem)]">
            <h2 id="temas-titulo" className="text-[1.55rem] leading-snug font-semibold text-hueso sm:text-[1.75rem]">
              {upcoming.topicsTitle}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[1.02rem] leading-relaxed text-gris">{upcoming.topicsText}</p>
            <ul className="mt-8 grid border-t border-hueso/10 sm:grid-cols-2 sm:gap-x-[clamp(2rem,4vw,4rem)]">
              {upcoming.topics.map((topic) => (
                <li key={topic.name} className="border-b border-hueso/10 py-6">
                  <h3 className="text-[1.1rem] leading-snug font-semibold text-hueso [text-wrap:balance]">{topic.name}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-gris">{topic.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer locale={locale} home={home} />
    </LocaleProvider>
  );
}
