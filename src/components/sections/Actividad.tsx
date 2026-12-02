"use client";

import { Arrow } from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { PhotoBand } from "@/components/ui/PhotoBand";
import { Icon, type IconName } from "@/components/ui/icons";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui/primitives";
import { activity } from "@/data/actividad";

// Actividad (correo de Domingo, 25-11): su última exposición, con fotos, y los cuatro temas que prepara.
// Va con lo justo y con íconos (Aaron, 02-12): el resumen y los temas completos viven en su propia página
// (components/ArticlePage.tsx).

const TITLE_ID = "actividad-titulo";
const FACT_ICONS: IconName[] = ["exposicion", "lugar"];
const TOPIC_ICONS: IconName[] = ["calificacion", "custodia", "nomina", "confrontacion"];

export function Actividad() {
  const { home, href, photos } = activity(useLocale());
  return (
    <Section id="actividad" tone="humo" labelledBy={TITLE_ID}>
      <Container>
        {/* El título no se parte: la columna del texto toma su ancho y las fotos, el resto. */}
        <div className="grid items-center gap-10 lg:grid-cols-[max-content_minmax(0,1fr)] lg:gap-x-[clamp(2.5rem,5vw,4.5rem)]">
          <div>
            <SectionTitle id={TITLE_ID} lines={home.title} accent={1} size="md" />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-[26rem] text-[1.2rem] leading-snug text-hueso/90 [text-wrap:balance]">{home.talk}</p>
              <ul className="mt-6 grid gap-3">
                {home.facts.map((fact, i) => (
                  <li key={fact} className="flex items-center gap-3 text-[1rem] leading-snug font-medium text-hueso lg:max-w-[26rem]">
                    <Icon name={FACT_ICONS[i]} mode="static" badge className="size-10" />
                    {fact}
                  </li>
                ))}
              </ul>
              <a href={href} className="btn btn-oro mt-8 h-14 w-full px-8 text-[0.88rem] sm:w-auto">
                {home.cta}
                <Arrow className="btn-arrow size-4" />
              </a>
            </Reveal>
          </div>
          {/* Las dos fotos a la misma altura: cada columna es proporcional al formato de su foto. */}
          <div className="grid grid-cols-[0.8fr_1.1062fr] gap-3 sm:gap-4 lg:gap-5">
            <PhotoBand {...photos.relator} position="50% 30%" className="aspect-[4/5]" />
            <PhotoBand {...photos.codding} className="aspect-[1000/904]" />
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <h3 className="text-[1.35rem] font-semibold text-hueso">{home.topicsTitle}</h3>
          <ul className="mt-6 grid grid-cols-2 gap-3 max-[379px]:grid-cols-1 sm:gap-4 lg:grid-cols-4">
            {home.topics.map((topic, i) => (
              <Reveal as="li" key={topic.name} delay={i * 0.06} className="rounded-[1.25rem] bg-hueso/[0.045] p-5 sm:p-7">
                <Icon name={TOPIC_ICONS[i]} mode="static" badge className="size-14" />
                <h4 className="mt-5 text-[1.1rem] leading-snug font-semibold text-hueso [text-wrap:balance]">{topic.short}</h4>
                <p className="mt-1 text-[0.95rem] leading-snug text-gris [text-wrap:balance]">{topic.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
