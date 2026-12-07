"use client";

import { Arrow } from "@/components/Arrow";
import { EntryCard } from "@/components/EntryCard";
import { useLocale } from "@/components/LocaleProvider";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui/primitives";
import { blog, entries, listPath } from "@/data/entradas";

// Actividad: el blog de NEXUS en la portada. Fichas de las tres entradas más recientes (la primera destacada) y
// el enlace a `/actividad/`, que las muestra todas junto con los temas en preparación. Las entradas se suman en
// data/entradas.ts.

const TITLE_ID = "actividad-titulo";
const ON_HOME = 3;

export function Actividad() {
  const locale = useLocale();
  const t = blog(locale);
  const [first, ...rest] = entries(locale).slice(0, ON_HOME);

  return (
    <Section id="actividad" tone="humo" labelledBy={TITLE_ID}>
      <Container>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <SectionTitle id={TITLE_ID} lines={t.title} accent={1} size="md" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[56ch] text-[1.08rem] leading-relaxed text-gris">{t.text}</p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="shrink-0">
            <a href={listPath(locale)} className="btn btn-linea h-14 w-full px-8 text-[0.88rem] sm:w-auto">
              {t.all}
              <Arrow className="btn-arrow size-4" />
            </a>
          </Reveal>
        </div>

        {first && (
          <Reveal delay={0.1} className="mt-[clamp(2.75rem,5.5vw,4.5rem)]">
            <EntryCard entry={first} read={t.read} featured />
          </Reveal>
        )}

        {rest.length > 0 && (
          <ul className="mt-[clamp(3rem,6vw,4.5rem)] grid gap-14 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-[clamp(2.5rem,4.5vw,4.5rem)]">
            {rest.map((entry, i) => (
              <Reveal as="li" key={entry.id} delay={i * 0.08} className="flex">
                <EntryCard entry={entry} read={t.read} />
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
