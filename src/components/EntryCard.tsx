import type { CSSProperties } from "react";
import type { Entry } from "@/data/entradas";
import { Arrow } from "./Arrow";

// Ficha de una entrada de Actividad (el blog). La usan la portada y la página `/actividad/`.
//
// Sigue el lenguaje del sitio y no el de una plantilla de tarjetas: no hay caja ni borde. Es la foto, con el mismo
// tono cálido y la viñeta de PhotoBand, un hilo dorado y el texto directo sobre el fondo de la sección.
// Toda la ficha es un solo enlace: el del título se extiende sobre ella con `after:absolute`, así el lector de
// pantalla anuncia un único enlace con el nombre de la entrada.

const PHOTO_FILTER = "brightness(.86) saturate(.85) contrast(1.04)";

export function EntryCard({
  entry,
  read,
  featured = false,
  heading = "h3",
  priority = false,
}: {
  entry: Entry;
  /** Rótulo del enlace ("Leer"). */
  read: string;
  /** Destacada: en escritorio, foto a la izquierda y texto a la derecha, con el título más grande. */
  featured?: boolean;
  heading?: "h2" | "h3";
  /** La primera foto visible de la página: se pide sin esperar. */
  priority?: boolean;
}) {
  const Heading = heading;
  return (
    <article
      className={`group relative ${featured ? "grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-x-[clamp(2.5rem,4.5vw,4.5rem)]" : "flex flex-col"}`}
    >
      <div
        className={`relative isolate overflow-hidden rounded-[1.25rem] bg-ceniza sm:rounded-[1.75rem] ${featured ? "aspect-[16/10] lg:aspect-[4/3]" : "aspect-[16/10]"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- sin optimizador de imágenes */}
        <img
          src={entry.cover.src}
          alt={entry.cover.alt}
          width={entry.cover.width}
          height={entry.cover.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="size-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.035] motion-reduce:transition-none"
          style={{ objectPosition: entry.position, filter: PHOTO_FILTER } as CSSProperties}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(18,15,13,.55), transparent 40%), radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(18,15,13,.5) 100%)",
          }}
        />
      </div>

      <div className={featured ? "" : "mt-7 flex flex-1 flex-col"}>
        <span aria-hidden="true" className="block h-px w-16 bg-gradient-to-r from-oro-claro via-oro/60 to-transparent" />
        <p className="mt-4 text-[0.78rem] font-semibold tracking-[0.16em] text-oro uppercase">
          {entry.kindLabel}
          <span aria-hidden="true" className="mx-2 text-oro/50">
            ·
          </span>
          <time dateTime={entry.published}>{entry.dateLabel}</time>
        </p>
        <Heading
          className={`mt-3 font-semibold text-hueso [text-wrap:balance] ${featured ? "text-[clamp(1.45rem,2.4vw,2.1rem)] leading-[1.15]" : "text-[1.3rem] leading-snug"}`}
        >
          <a
            href={entry.href}
            className="transition-colors duration-500 ease-expo group-hover:text-oro-claro after:absolute after:inset-0 after:rounded-[1.25rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-oro-claro sm:after:rounded-[1.75rem]"
          >
            {entry.title}
          </a>
        </Heading>
        <p className={`mt-3 leading-relaxed text-gris ${featured ? "max-w-[52ch] text-[1.06rem]" : "line-clamp-3 text-[1rem]"}`}>{entry.excerpt}</p>
        <span aria-hidden="true" className={`inline-flex items-center gap-2 text-[0.92rem] font-semibold text-oro-claro ${featured ? "mt-6" : "mt-auto pt-5"}`}>
          {read}
          <Arrow className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
