"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { contact, links } from "@/data/nexus";
import { satisfaction } from "@/data/satisfaccion";
import { Embers } from "@/components/hero/Embers";
import { Channel, ClosingLine } from "@/components/sections/Contacto";
import { Icon } from "@/components/ui/icons";
import { GoldRule, Reveal, useReduce } from "@/components/ui/primitives";

// Los adornos de la encuesta, los mismos de la sección de contacto de la portada: humo arriba, resplandor de brasas
// y brasas al ras del suelo, el título con textura de ceniza que se enciende letra por letra y la franja de canales.

const LINE_START = [0.1, 0.4, 0.7];

/** Fondo: humo arriba, resplandor de brasas abajo y brasas lejanas en la mitad inferior. Va detrás de todo. */
export function Fondo() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-30 h-[52rem] bg-cover bg-top opacity-45"
        style={{ backgroundImage: "url(/hero/humo.webp)", maskImage: "linear-gradient(180deg, #000 35%, transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(55% 22% at 14% 102%, rgba(255,104,30,.20), transparent 70%), radial-gradient(50% 20% at 88% 104%, rgba(255,104,30,.17), transparent 70%), radial-gradient(70% 16% at 50% 106%, rgba(255,120,40,.12), transparent 70%), radial-gradient(60% 24% at 50% 8%, rgba(201,162,107,.07), transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 bottom-0 -z-10 opacity-70">
        <Embers layer="back" className="size-full" />
      </div>
    </>
  );
}

/** Rótulo, título encendido e hilo dorado. */
export function Cabecera() {
  const reduce = useReduce();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const lit = inView && !reduce;
  const s = satisfaction;

  return (
    <div className="flex flex-col items-center">
      <p className="text-[0.8rem] font-semibold tracking-[0.22em] text-oro-claro uppercase">{s.eyebrow}</p>
      <h1
        ref={ref}
        className="mt-6 font-display text-[clamp(2.6rem,17vw,5rem)] leading-[0.86] uppercase italic [font-kerning:none] sm:text-[clamp(1.9rem,10.4vw,6.75rem)]"
        style={{ opacity: 0.92 }}
      >
        <span className="sr-only">{s.title.join(" ")}</span>
        {/* Tres líneas en el celular y dos desde tablet; el texto real va una sola vez, en el sr-only. */}
        <span aria-hidden="true" className="block sm:hidden">
          {s.titleMobile.map((line, i) => (
            <ClosingLine key={line} text={line} start={LINE_START[i] ?? 0} lit={lit} />
          ))}
        </span>
        <span aria-hidden="true" className="hidden sm:block">
          {s.title.map((line, i) => (
            <ClosingLine key={line} text={line} start={LINE_START[i] ?? 0} lit={lit} />
          ))}
        </span>
      </h1>
      <GoldRule delay={0.6} className="mt-9 w-[clamp(96px,12vw,160px)]" />
    </div>
  );
}

/** Para conversar directamente: correo y teléfono, separados por hilos, como al final de la portada. */
export function Canales() {
  return (
    <Reveal delay={0.1} className="mt-16 flex w-full flex-col items-center">
      <p className="text-[1.05rem] text-hueso/85">{satisfaction.direct}</p>
      <div className="mt-6 grid w-full max-w-[760px] border-y border-hueso/10 sm:grid-cols-2 sm:divide-x sm:divide-hueso/10 max-sm:divide-y max-sm:divide-hueso/10">
        <Channel icon={<Icon name="correo" mode="static" badge className="size-10" />} label="Correo" value={contact.email} href={links.email} />
        <Channel icon={<Icon name="telefono" mode="static" badge className="size-10" />} label="Teléfono" value={contact.phoneDisplay} href={links.phone} />
      </div>
    </Reveal>
  );
}
