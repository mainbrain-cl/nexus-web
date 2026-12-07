import type { Locale } from "@/data/idiomas";
import { localeInfo } from "@/data/idiomas";
import { content } from "@/data/nexus";
import { Arrow } from "./Arrow";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

/**
 * Barra de las páginas que no son la portada (Actividad y sus entradas): logo hacia el inicio, idiomas y el botón
 * de asesoría. Sin menú de secciones: esas secciones viven en la portada.
 */
export function SubpageHeader({ locale, page, back }: { locale: Locale; page: string; back: string }) {
  const { a11y, navCta, site } = content[locale];
  const home = localeInfo[locale].path;
  return (
    <header className="sticky top-0 z-50 bg-ceniza/90 backdrop-blur-xl">
      <nav aria-label={a11y.mainNav} className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <a href={home} className="inline-flex min-h-11 items-center rounded-md text-[1.65rem] sm:text-[2rem]" aria-label={`${site.name}, ${back}`}>
          <Logo />
        </a>
        <div className="flex items-center gap-3.5">
          <LanguageSwitcher variant="bar" page={page} />
          <a href={`${home}#contacto`} className="btn btn-oro h-12 px-6 text-[0.9rem] whitespace-nowrap normal-case max-md:hidden">
            {navCta}
            <Arrow className="btn-arrow size-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}
