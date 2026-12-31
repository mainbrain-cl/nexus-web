import type { Metadata } from "next";
import { content } from "@/data/nexus";
import { satisfaction, satisfactionPath } from "@/data/satisfaccion";
import { LocaleProvider } from "./LocaleProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./sections/Footer";
import { Container } from "./ui/primitives";
import { Cabecera, Canales, Fondo } from "./satisfaccion/Decorado";
import { Encuesta } from "./satisfaccion/Encuesta";

// Encuesta de satisfacción (`/formulario-satisfaccion/`). Página interna, para compartir por enlace: no está en el
// menú ni en el sitemap, solo existe en español (la barra va sin banderas) y lleva `noindex`.
// Se ve como el cierre de la portada: humo, brasas, el título encendido y la encuesta en el mismo marco del
// formulario de contacto.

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
  return (
    <LocaleProvider locale="es">
      <Navbar page={satisfactionPath.slice(1)} languages={false} />

      <main id="contenido" className="relative isolate overflow-clip bg-humo">
        <Fondo />
        {/* La barra es fija, como en la portada: este espacio deja el contenido debajo de ella. */}
        <div aria-hidden="true" className="h-20 sm:h-24" />
        <Container className="flex flex-col items-center pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(4.5rem,9vw,7.5rem)] text-center">
          <Cabecera />
          <Encuesta />
          <Canales />
        </Container>
      </main>

      <Footer locale="es" home="/" />
    </LocaleProvider>
  );
}
