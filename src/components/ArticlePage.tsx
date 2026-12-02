import type { Metadata } from "next";
import { activity, talkPath, talkPublished, talkSlug } from "@/data/actividad";
import { localeInfo, locales, type Locale } from "@/data/idiomas";
import { contact, content } from "@/data/nexus";
import { Arrow } from "./Arrow";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LocaleProvider } from "./LocaleProvider";
import { Logo } from "./Logo";
import { Footer } from "./sections/Footer";
import { Rich } from "./ui/Rich";

// Página del resumen de la exposición (`/actividad/…`, `/en/actividad/…`, `/pt/actividad/…`).
// Es texto para leer: sin humo animado ni brasas, se arma entera en el servidor.

/** Reemplaza por completo la canónica, los hreflang y Open Graph de la portada, que se heredan del layout. */
export function articleMetadata(locale: Locale): Metadata {
  const { article } = activity(locale);
  // La del idioma (1200×630): la foto es vertical y las redes le cortarían la cara.
  const { og } = content[locale];
  const image = { url: og.image, width: og.width, height: og.height, alt: og.alt };
  return {
    title: article.metaTitle,
    description: article.description,
    alternates: {
      canonical: talkPath(locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, talkPath(l)])),
        "x-default": talkPath("es"),
      },
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: talkPath(locale),
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      type: "article",
      publishedTime: talkPublished,
      siteName: content[locale].site.name,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [image] },
  };
}

function schema(locale: Locale) {
  const { article, photos } = activity(locale);
  const site = content[locale].site.url;
  const url = `${site}${talkPath(locale)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#articulo`,
    headline: article.title,
    description: article.description,
    inLanguage: localeInfo[locale].htmlLang,
    datePublished: talkPublished,
    image: `${site}${photos.relator.src}`,
    mainEntityOfPage: url,
    // El resumen lo publica NEXUS; Domingo es el expositor.
    author: { "@type": "ProfessionalService", "@id": `${site}/#nexus`, name: content[locale].site.name, url: `${site}/` },
    about: { "@type": "Person", "@id": `${site}/#domingo-soto-game`, name: contact.name },
    publisher: { "@type": "ProfessionalService", "@id": `${site}/#nexus`, name: content[locale].site.name, url: `${site}/` },
  };
}

const photoClass = "block w-full rounded-[1.25rem] object-cover sm:rounded-[1.75rem]";

export function ArticlePage({ locale }: { locale: Locale }) {
  const { article, home: activityHome, photos } = activity(locale);
  const { a11y, navCta, site } = content[locale];
  const home = localeInfo[locale].path;

  return (
    <LocaleProvider locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(locale)).replace(/</g, "\\u003c") }} />
      <header className="sticky top-0 z-50 bg-ceniza/90 backdrop-blur-xl">
        <nav aria-label={a11y.mainNav} className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
          <a href={home} className="inline-flex min-h-11 items-center rounded-md text-[1.65rem] sm:text-[2rem]" aria-label={`${site.name}, ${article.back}`}>
            <Logo />
          </a>
          <div className="flex items-center gap-3.5">
            <LanguageSwitcher variant="bar" page={talkSlug} />
            <a href={`${home}#contacto`} className="btn btn-oro h-12 px-6 text-[0.9rem] whitespace-nowrap normal-case max-md:hidden">
              {navCta}
              <Arrow className="btn-arrow size-4" />
            </a>
          </div>
        </nav>
      </header>

      <main id="contenido" className="bg-ceniza">
        <article className="mx-auto w-full max-w-[1240px] px-5 pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,8vw,7rem)] sm:px-8 lg:px-12">
          <header className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-x-[clamp(3rem,5vw,5rem)]">
            <div>
              <p className="max-w-[52ch] text-[0.95rem] leading-relaxed whitespace-pre-line text-oro-claro">{article.event}</p>
              <h1 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.2rem)] leading-[0.95] text-hueso uppercase italic [text-wrap:balance]">{article.title}</h1>
              <p className="mt-6 max-w-[58ch] text-[1.15rem] leading-relaxed text-hueso/85">{article.lead}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- sin optimizador de imágenes */}
            <img {...photos.relator} alt={photos.relator.alt} fetchPriority="high" className={`${photoClass} aspect-[4/5] max-lg:max-w-[420px]`} />
          </header>

          <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-x-[clamp(3rem,5vw,5rem)]">
            <div className="max-w-[68ch]">
              {article.blocks.map((block) => (
                <section key={block.title} className="mb-12">
                  <h2 className="text-[1.55rem] leading-snug font-semibold text-hueso [text-wrap:balance] sm:text-[1.75rem]">{block.title}</h2>
                  {block.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-[1.08rem] leading-[1.75] text-hueso/85">
                      <Rich text={p} />
                    </p>
                  ))}
                  {block.list && (
                    <dl className="mt-5 grid gap-5">
                      {block.list.map((item) => (
                        <div key={item.term}>
                          <dt className="text-[1.05rem] font-semibold text-oro-claro">{item.term}</dt>
                          <dd className="mt-1 text-[1.05rem] leading-[1.7] text-hueso/85">{item.text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {block.closing && <p className="mt-6 text-[1.08rem] leading-[1.75] font-semibold text-hueso">{block.closing}</p>}
                </section>
              ))}

              <blockquote className="rounded-[1.5rem] bg-humo p-7 text-[1.35rem] leading-snug font-semibold text-hueso [text-wrap:balance] sm:p-9 sm:text-[1.55rem]">
                {article.quote}
                <footer className="mt-4 text-[1rem] font-normal text-gris">{contact.name}</footer>
              </blockquote>

              <section className="mt-12">
                <h2 className="text-[1.1rem] font-semibold text-hueso">{article.sourcesTitle}</h2>
                <ul className="mt-4 grid gap-3 text-[0.95rem] leading-relaxed text-gris">
                  {article.sources.map((s) => (
                    <li key={s.text}>
                      {s.href ? (
                        <a href={s.href} target="_blank" rel="noopener" className="underline decoration-oro/50 underline-offset-4 hover:text-hueso">
                          {s.text}
                        </a>
                      ) : (
                        s.text
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-16">
                <h2 className="text-[1.55rem] leading-snug font-semibold text-hueso sm:text-[1.75rem]">{activityHome.topicsTitle}</h2>
                <p className="mt-4 text-[1.08rem] leading-[1.75] text-hueso/85">{activityHome.topicsText}</p>
                <dl className="mt-5 grid gap-5">
                  {activityHome.topics.map((topic) => (
                    <div key={topic.name}>
                      <dt className="text-[1.05rem] font-semibold text-oro-claro">{topic.name}</dt>
                      <dd className="mt-1 text-[1.05rem] leading-[1.7] text-hueso/85">{topic.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            <aside>
              {/* eslint-disable-next-line @next/next/no-img-element -- sin optimizador de imágenes */}
              <img {...photos.afiche} alt={photos.afiche.alt} loading="lazy" decoding="async" className={`${photoClass} mb-5 max-lg:max-w-[420px]`} />
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element -- sin optimizador de imágenes */}
                <img {...photos.codding} alt={photos.codding.alt} loading="lazy" decoding="async" className={`${photoClass} max-lg:max-w-[420px]`} />
                <figcaption className="mt-3 text-[0.95rem] leading-relaxed text-gris">{article.coddingCaption}</figcaption>
              </figure>
              <div className="mt-8 rounded-[1.5rem] bg-humo p-6 sm:p-7 lg:sticky lg:top-28">
                <p className="text-[1.2rem] leading-snug font-semibold text-hueso [text-wrap:balance]">{article.cta.title}</p>
                <p className="mt-2 text-[1rem] leading-relaxed text-gris">{article.cta.text}</p>
                <a href={`${home}#contacto`} className="btn btn-oro mt-5 h-14 w-full px-6 text-[0.85rem]">
                  {article.cta.label}
                  <Arrow className="btn-arrow size-4" />
                </a>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer locale={locale} home={home} />
    </LocaleProvider>
  );
}
