import type { Locale } from "@/data/idiomas";
import { LocaleProvider } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/hero/Hero";
import { Interseccion } from "@/components/sections/Interseccion";
import { Servicios } from "@/components/sections/Servicios";
import { Metodo } from "@/components/sections/Metodo";
import { Actividad } from "@/components/sections/Actividad";
import { Resultado } from "@/components/sections/Resultado";
import { Perfil } from "@/components/sections/Perfil";
import { Contacto } from "@/components/sections/Contacto";
import { Footer } from "@/components/sections/Footer";
import { Asesor } from "@/components/Asesor";
import { StructuredData } from "@/components/StructuredData";

/** La página completa en un idioma. La usan `/` (español), `/en/` y `/pt/`. */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <StructuredData locale={locale} />
      <Navbar />
      <main id="contenido">
        <Hero />
        <Interseccion />
        {/* Perfil sube junto a Servicios: quién hace el trabajo, antes de cómo se hace (revisión general, 12-11).
            Los fondos alternan desde Servicios: humo, ceniza, humo, ceniza, humo (Actividad), ceniza. */}
        <Servicios />
        <Perfil />
        <Metodo />
        <Resultado />
        <Actividad />
        <Contacto />
      </main>
      <Footer locale={locale} />
      <Asesor />
    </LocaleProvider>
  );
}
