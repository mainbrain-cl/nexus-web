"use client";

import { Arrow } from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { PhotoBand } from "@/components/ui/PhotoBand";
import { Rich } from "@/components/ui/Rich";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui/primitives";
import { activity } from "@/data/actividad";

// Actividad (correo de Domingo, 25-11): su última exposición, con fotos, y los cuatro temas que prepara.
// El resumen completo vive en su propia página (components/ArticlePage.tsx).

const TITLE_ID = "actividad-titulo";

export function Actividad() {
  const { home, href, photos } = activity(useLocale());
  return (
    <Section id="actividad" tone="humo" labelledBy={TITLE_ID}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-x-[clamp(3rem,5.5vw,6rem)]">
          <div>
            <SectionTitle id={TITLE_ID} lines={home.title} accent={1} size="md" />
            <Reveal delay={0.15}>
              <p className="mt-6 text-[1.25rem] leading-snug font-semibold text-hueso [text-wrap:balance]">{home.talk}</p>
              <p className="mt-3 max-w-[46ch] text-[0.95rem] leading-relaxed whitespace-pre-line text-oro-claro">{home.event}</p>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-relaxed text-hueso/85">
                <Rich text={home.text} />
              </p>
              <a href={href} className="btn btn-oro mt-8 h-14 w-full px-8 text-[0.88rem] sm:w-auto">
                {home.cta}
                <Arrow className="btn-arrow size-4" />
              </a>
            </Reveal>
          </div>
          {/* La foto de relator manda; la de la sala la acompaña, más baja. */}
          <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-end gap-3 sm:gap-4 lg:gap-5">
            <PhotoBand {...photos.relator} position="50% 30%" className="aspect-[4/5]" />
            <PhotoBand {...photos.codding} position="50% 25%" className="aspect-[3/2]" />
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <h3 className="text-[1.35rem] font-semibold text-hueso">{home.topicsTitle}</h3>
          <p className="mt-2 max-w-[60ch] text-[1.02rem] leading-relaxed text-gris">{home.topicsText}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {home.topics.map((topic, i) => (
              <Reveal as="li" key={topic.name} delay={i * 0.06} className="rounded-[1.25rem] bg-hueso/[0.045] p-6 sm:p-7">
                <h4 className="text-[1.1rem] leading-snug font-semibold text-hueso [text-wrap:balance]">{topic.name}</h4>
                <p className="mt-2.5 text-[0.98rem] leading-relaxed text-gris">{topic.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
