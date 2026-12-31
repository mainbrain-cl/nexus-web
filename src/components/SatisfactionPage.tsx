import type { Metadata } from "next";
import { localeInfo } from "@/data/idiomas";
import { content } from "@/data/nexus";
import { satisfaction, satisfactionPath } from "@/data/satisfaccion";
import { Logo } from "./Logo";
import { Encuesta } from "./satisfaccion/Encuesta";

// Encuesta de satisfacción (`/formulario-satisfaccion/`). Página interna, para compartir por enlace: sin la barra
// del sitio (solo el logo, que lleva a la portada), sin versiones en otros idiomas y con `noindex`.

const { og, site } = content.es;

/** Reemplaza lo que hereda del layout: sin hreflang de la portada, con su propio título al compartir y sin indexar. */
export const satisfactionMetadata: Metadata = {
  title: satisfaction.metaTitle,
  description: satisfaction.description,
  alternates: { canonical: satisfactionPath, languages: {} },
  robots: { index: false, follow: false },
  // Al compartir el enlace (WhatsApp, correo) se ve la imagen de NEXUS con el título de la encuesta.
  openGraph: {
    title: satisfaction.metaTitle,
    description: satisfaction.description,
    url: satisfactionPath,
    type: "website",
    siteName: site.name,
    images: [{ url: og.image, width: og.width, height: og.height, alt: og.alt }],
  },
};

export function SatisfactionPage() {
  const s = satisfaction;
  return (
    <main id="contenido" className="min-h-[100svh] bg-ceniza">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-4 sm:px-8 sm:py-6 lg:px-[8.5vw] xl:px-[min(8.5vw,140px)]">
        <a href={localeInfo.es.path} className="inline-flex min-h-11 items-center rounded-md text-[1.65rem] sm:text-[2.1rem]" aria-label={`NEXUS, ${s.back}`}>
          <Logo />
        </a>
      </div>

      <div className="mx-auto w-full max-w-[52rem] px-5 pt-[clamp(2rem,6vw,5rem)] pb-[clamp(4rem,8vw,7rem)] sm:px-8">
        <p className="text-[0.8rem] font-semibold tracking-[0.18em] text-oro-claro uppercase">{s.eyebrow}</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.95] text-hueso uppercase italic [text-wrap:balance]">
          {s.title[0]}
          <span className="block text-oro-claro">{s.title[1]}</span>
        </h1>
        <span aria-hidden="true" className="mt-8 block h-px w-[clamp(72px,8vw,120px)] bg-gradient-to-r from-oro-claro via-oro/60 to-transparent" />

        <Encuesta />
      </div>
    </main>
  );
}
