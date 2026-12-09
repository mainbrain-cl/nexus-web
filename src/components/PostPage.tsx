import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { postCover, type Post } from "@/data/articulos";
import { blog, formatDate, listPath, postPath, postSlug } from "@/data/entradas";
import { localeInfo, locales, type Locale } from "@/data/idiomas";
import { contact, content } from "@/data/nexus";
import { Arrow } from "./Arrow";
import { LocaleProvider } from "./LocaleProvider";
import { Footer } from "./sections/Footer";
import { Navbar } from "./Navbar";

// Página de un artículo escrito (`/actividad/<slug>/`, con `/en/` y `/pt/`). Los textos están en articulos.ts.
// Es texto para leer: una columna de ~68 caracteres, sin humo ni animaciones, armada entera en el servidor.

const PHOTO_FILTER = "brightness(.86) saturate(.85) contrast(1.04)";

/** Reemplaza la canónica, los hreflang y Open Graph de la portada, que se heredan del layout. */
export function postMetadata(post: Post, locale: Locale): Metadata {
  const t = post.texts[locale];
  const cover = postCover(post, locale);
  const image = { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt };
  const headline = t.headline;
  return {
    title: t.metaTitle,
    description: t.description,
    alternates: {
      canonical: postPath(post.slug, locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeInfo[l].htmlLang, postPath(post.slug, l)])),
        "x-default": postPath(post.slug, "es"),
      },
    },
    openGraph: {
      title: headline,
      description: t.description,
      url: postPath(post.slug, locale),
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      type: "article",
      publishedTime: post.published,
      authors: [contact.name],
      siteName: content[locale].site.name,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: headline, description: t.description, images: [image] },
  };
}

function schema(post: Post, locale: Locale) {
  const t = post.texts[locale];
  const site = content[locale].site.url;
  const url = `${site}${postPath(post.slug, locale)}`;
  const nexus = { "@type": "ProfessionalService", "@id": `${site}/#nexus`, name: content[locale].site.name, url: `${site}/` };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#articulo`,
    headline: t.headline,
    description: t.description,
    inLanguage: localeInfo[locale].htmlLang,
    datePublished: post.published,
    image: `${site}${postCover(post, locale).src}`,
    mainEntityOfPage: url,
    isPartOf: { "@type": "Blog", "@id": `${site}${listPath(locale)}#blog` },
    // Lo escribe Domingo; lo publica NEXUS.
    author: { "@type": "Person", "@id": `${site}/#domingo-soto-game`, name: contact.name, url: `${site}/` },
    publisher: nexus,
  };
}

export function PostPage({ post, locale }: { post: Post; locale: Locale }) {
  const t = post.texts[locale];
  const b = blog(locale);
  const cover = postCover(post, locale);
  const { role } = content[locale].profile;
  const home = localeInfo[locale].path;

  return (
    <LocaleProvider locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(post, locale)).replace(/</g, "\\u003c") }} />
      <Navbar page={postSlug(post.slug)} />
      {/* La barra es fija, como en la portada: este espacio deja el contenido debajo de ella. */}
      <div aria-hidden="true" className="h-20 sm:h-24" />

      <main id="contenido" className="bg-ceniza">
        <article className="mx-auto w-full max-w-[1240px] px-5 pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,8vw,7rem)] sm:px-8 lg:px-12">
          <header className="max-w-[60rem]">
            <a
              href={listPath(locale)}
              className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-md text-[0.9rem] font-semibold text-oro transition-colors hover:text-oro-claro"
            >
              <Arrow className="size-4 rotate-180" />
              {b.title.join(" ")}
            </a>
            <p className="text-[0.8rem] font-semibold tracking-[0.18em] text-oro-claro uppercase">
              {b.kinds.articulo} · <time dateTime={post.published}>{formatDate(post.published, locale)}</time>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[0.98] text-hueso uppercase italic [text-wrap:balance]">
              {t.title[0]}
              <span className="mt-2 block text-[0.62em] leading-[1.05] text-oro-claro">{t.title[1]}</span>
            </h1>
            <p className="mt-7 text-[1rem] leading-relaxed text-gris">
              {b.post.by} <span className="font-semibold text-hueso">{contact.name}</span>
              <span className="block text-[0.9rem]">{role}</span>
            </p>
          </header>

          {/* Foto del sitio: de ancho completo, recortada, con el tono cálido y la viñeta. Una foto del caso va
              entera y sin filtro, sobre la columna del texto (abajo). */}
          {!cover.evidence && (
          <div className="relative isolate mt-[clamp(2rem,4vw,3rem)] aspect-[16/9] overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem] lg:aspect-[21/9]">
            {/* eslint-disable-next-line @next/next/no-img-element -- sin optimizador de imágenes */}
            <img
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              fetchPriority="high"
              className="size-full object-cover"
              style={{ objectPosition: post.position ?? "50% 50%", filter: PHOTO_FILTER } as CSSProperties}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(18,15,13,.5) 100%)" }}
            />
          </div>
          )}

          <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-x-[clamp(3rem,5vw,5rem)]">
            <div className="max-w-[68ch]">
              {cover.evidence && (
                // eslint-disable-next-line @next/next/no-img-element -- sin optimizador de imágenes
                <img
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  fetchPriority="high"
                  className="mb-8 block h-auto w-full rounded-[1.25rem] sm:rounded-[1.75rem]"
                />
              )}
              {t.body.map((block, i) =>
                typeof block === "string" ? (
                  <p
                    key={i}
                    className={i === 0 ? "text-[1.25rem] leading-[1.65] text-hueso" : "mt-5 text-[1.08rem] leading-[1.75] text-hueso/85"}
                  >
                    {block}
                  </p>
                ) : (
                  <dl key={i} className="mt-6 grid gap-5 border-l border-oro/40 pl-5 sm:pl-6">
                    {block.list.map((item) => (
                      <div key={item.term}>
                        <dt className="text-[1.05rem] font-semibold text-oro-claro">{item.term}</dt>
                        <dd className="mt-1 text-[1.05rem] leading-[1.7] text-hueso/85">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                ),
              )}

              {t.references && (
                <section className="mt-12 border-t border-hueso/10 pt-6">
                  <h2 className="text-[1rem] font-semibold text-hueso">{b.post.references}</h2>
                  <ul className="mt-3 grid gap-2 text-[0.95rem] leading-relaxed text-gris">
                    {t.references.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside>
              <div className="rounded-[1.5rem] bg-humo p-6 sm:p-7 lg:sticky lg:top-28">
                <p className="text-[1.2rem] leading-snug font-semibold text-hueso [text-wrap:balance]">{b.post.cta.title}</p>
                <p className="mt-2 text-[1rem] leading-relaxed text-gris">{b.post.cta.text}</p>
                <a href={`${home}#contacto`} className="btn btn-oro mt-5 h-14 w-full px-6 text-[0.85rem]">
                  {b.post.cta.label}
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
