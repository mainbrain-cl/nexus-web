"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, SealCheck } from "@phosphor-icons/react";
import { channelOptions, originOptions, satisfaction, surveyLimits, type ChannelId, type OriginId } from "@/data/satisfaccion";
import { contact, links, whatsapp } from "@/data/nexus";
import type { SurveyPayload } from "@/lib/satisfaccion";
import { Arrow } from "../Arrow";

// Encuesta de satisfacción: cinco preguntas en una sola página. Las cuatro primeras son obligatorias.
// Se valida aquí para ayudar al cliente; el servidor vuelve a validar todo (src/lib/satisfaccion.ts).

const s = satisfaction;
const q = s.questions;

type Data = {
  satisfaccion: number | null;
  recomendacion: number | null;
  origen: OriginId | "";
  origenOtro: string;
  contacto: ChannelId | "";
  contactoOtro: string;
  comentario: string;
};
type Field = "satisfaccion" | "recomendacion" | "origen" | "contacto";
type Errors = Partial<Record<Field, string>>;
type SendError = keyof typeof s.sendErrors | null;

const EMPTY: Data = { satisfaccion: null, recomendacion: null, origen: "", origenOtro: "", contacto: "", contactoOtro: "", comentario: "" };

/** El servidor exige 4 s entre el token y el envío; aquí se deja margen. */
const TOKEN_WAIT_MS = 4500;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const INPUT =
  "w-full border border-hueso/15 bg-ceniza/70 px-5 text-[1.02rem] text-hueso placeholder:text-gris/55 transition-[border-color,box-shadow] duration-300 focus-visible:outline-none focus:border-oro-claro focus:shadow-[0_0_0_3px_rgba(224,192,143,0.22)]";
const OPTION =
  "group flex cursor-pointer items-center gap-4 rounded-[1.1rem] border px-5 py-4 text-[1.02rem] leading-snug transition-[background-color,border-color,color] duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-oro-claro";
const OFF = "border-hueso/[0.12] bg-ceniza/40 text-hueso/90 hover:border-oro/60 hover:bg-oro/[0.06] hover:text-hueso";
const ON = "border-oro bg-oro/[0.13] text-hueso";

function errorsOf(d: Data): Errors {
  const e: Errors = {};
  if (d.satisfaccion === null) e.satisfaccion = s.errors.scale;
  if (d.recomendacion === null) e.recomendacion = s.errors.scale;
  if (!d.origen) e.origen = s.errors.choice;
  else if (d.origen === "otro" && !d.origenOtro.trim()) e.origen = s.errors.otro;
  if (!d.contacto) e.contacto = s.errors.choice;
  else if (d.contacto === "otro" && !d.contactoOtro.trim()) e.contacto = s.errors.otro;
  return e;
}

const TITLE = "flex gap-3 text-[1.15rem] leading-snug font-semibold text-hueso [text-wrap:pretty]";

/** Número y texto de una pregunta. Va dentro de un `<legend>` o de un `<label>`. */
function Title({ n, text, optional }: { n: number; text: string; optional?: boolean }) {
  return (
    <>
      <span aria-hidden="true" className="font-display text-[1.35rem] leading-none text-oro italic">
        {n}
      </span>
      <span>
        {text}
        {optional && <span className="ml-2 text-[0.85rem] font-normal text-gris">({s.optional})</span>}
      </span>
    </>
  );
}

function Legend({ n, text }: { n: number; text: string }) {
  return (
    <legend className={TITLE}>
      <Title n={n} text={text} />
    </legend>
  );
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} className="mt-3 text-[0.95rem] font-semibold text-brasa">
      {text}
    </p>
  ) : null;
}

/** Escala de números: una fila de botones (radios) con los extremos explicados debajo. */
function Scale(props: {
  n: number;
  name: string;
  label: string;
  from: number;
  to: number;
  min: string;
  max: string;
  value: number | null;
  error?: string;
  onChange: (v: number) => void;
}) {
  const { n, name, label, from, to, min, max, value, error, onChange } = props;
  const values = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const errorId = `${name}-error`;
  return (
    <fieldset id={name} aria-describedby={error ? errorId : undefined} className="scroll-mt-8">
      <Legend n={n} text={label} />
      <div className={`mt-5 grid gap-2 ${values.length > 5 ? "grid-cols-6 sm:grid-cols-11" : "grid-cols-5"}`}>
        {values.map((v) => {
          const on = value === v;
          return (
            <label
              key={v}
              className={`flex h-14 cursor-pointer items-center justify-center rounded-[0.9rem] border text-[1.15rem] font-semibold tabular-nums transition-[background-color,border-color,color] duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-oro-claro ${
                on ? "border-oro-claro bg-oro-claro text-ceniza" : error ? `border-brasa/60 ${OFF}` : OFF
              }`}
            >
              <input type="radio" name={name} value={v} checked={on} onChange={() => onChange(v)} className="sr-only" />
              {v}
            </label>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between gap-6 text-[0.9rem] text-gris">
        <span>
          {from} · {min}
        </span>
        <span className="text-right">
          {to} · {max}
        </span>
      </div>
      <ErrorText id={errorId} text={error} />
    </fieldset>
  );
}

/** Lista de opciones (una sola). "Otro" abre un campo para decir cuál. */
function Choice<T extends string>(props: {
  n: number;
  name: string;
  label: string;
  options: readonly { id: T; label: string }[];
  value: T | "";
  other: string;
  otherLabel: string;
  error?: string;
  onChange: (v: T) => void;
  onOther: (v: string) => void;
}) {
  const { n, name, label, options, value, other, otherLabel, error, onChange, onOther } = props;
  const errorId = `${name}-error`;
  const otherId = `${name}-otro`;
  return (
    <fieldset id={name} aria-describedby={error ? errorId : undefined} className="scroll-mt-8">
      <Legend n={n} text={label} />
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {options.map((o) => {
          const on = value === o.id;
          return (
            <label key={o.id} className={`${OPTION} ${on ? ON : OFF}`}>
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onChange(o.id)} className="sr-only" />
              <span
                aria-hidden="true"
                className={`grid size-[1.35rem] shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-300 ${
                  on ? "border-oro-claro bg-oro-claro" : "border-hueso/30 group-hover:border-oro/70"
                }`}
              >
                <Check weight="bold" className={`size-3 text-ceniza ${on ? "opacity-100" : "opacity-0"}`} />
              </span>
              {o.label}
            </label>
          );
        })}
      </div>
      {value === "otro" && (
        <div className="mt-4">
          <label htmlFor={otherId} className="text-[0.95rem] font-semibold text-hueso">
            {otherLabel}
          </label>
          <input
            id={otherId}
            type="text"
            maxLength={surveyLimits.otro}
            value={other}
            onChange={(e) => onOther(e.target.value)}
            autoFocus
            className={`${INPUT} mt-2 h-[3.25rem] rounded-full`}
          />
        </div>
      )}
      <ErrorText id={errorId} text={error} />
    </fieldset>
  );
}

export function Encuesta() {
  const uid = useId();
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<"form" | "sending" | "done">("form");
  const [sendError, setSendError] = useState<SendError>(null);
  const tried = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const token = useRef<{ value: string; at: number } | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // El token de tiempo se pide al cargar: la página existe solo para la encuesta.
  const fetchToken = () =>
    fetch("/api/satisfaccion/", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<{ token?: unknown }>) : Promise.reject(new Error(String(r.status)))))
      .then((b) => {
        token.current = { value: typeof b.token === "string" ? b.token : "", at: Date.now() };
        return token.current;
      });
  useEffect(() => {
    fetchToken().catch(() => {});
  }, []);

  useEffect(() => {
    if (phase === "done") doneRef.current?.focus();
  }, [phase]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    const next = { ...data, [k]: v };
    setData(next);
    // Después del primer intento de envío, los avisos se van apagando a medida que se responde.
    if (tried.current) setErrors(errorsOf(next));
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (phase === "sending") return;
    tried.current = true;
    const errs = errorsOf(data);
    setErrors(errs);
    const first = (Object.keys(errs) as Field[])[0];
    if (first) {
      const el = document.getElementById(first);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      el?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
      return;
    }

    setPhase("sending");
    setSendError(null);
    const datos: SurveyPayload = {
      satisfaccion: data.satisfaccion!,
      recomendacion: data.recomendacion!,
      origen: data.origen as OriginId,
      origenOtro: data.origen === "otro" ? data.origenOtro.trim() : "",
      contacto: data.contacto as ChannelId,
      contactoOtro: data.contacto === "otro" ? data.contactoOtro.trim() : "",
      comentario: data.comentario.trim(),
    };
    let error: Exclude<SendError, null> = "red";
    try {
      const tk = token.current ?? (await fetchToken());
      if (tk.value) {
        const wait = tk.at + TOKEN_WAIT_MS - Date.now();
        if (wait > 0) await sleep(wait);
      }
      const res = await fetch("/api/satisfaccion/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ datos, web: honeypotRef.current?.value ?? "", token: tk.value }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && body?.ok) {
        setPhase("done");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      error = body?.error === "limite" ? "limite" : res.status >= 500 ? "envio" : "red";
      // Un token vencido o ya usado: se pide otro para el siguiente intento.
      token.current = null;
      fetchToken().catch(() => {});
    } catch {
      error = "red";
    }
    setSendError(error);
    setPhase("form");
  };

  if (phase === "done") {
    return (
      <div className="mt-10 rounded-[1.5rem] bg-humo p-7 sm:p-10">
        <SealCheck weight="duotone" aria-hidden="true" className="size-12 text-oro-claro" />
        <h2 ref={doneRef} tabIndex={-1} className="mt-5 font-display text-[clamp(2rem,4.5vw,3rem)] leading-[0.95] text-hueso uppercase italic outline-none">
          {s.done.title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-[1.1rem] leading-relaxed text-gris">
          {s.done.text}{" "}
          <a href={links.email} className="font-semibold text-oro-claro underline decoration-oro/40 underline-offset-4 hover:decoration-oro-claro">
            {contact.email}
          </a>{" "}
          {s.done.or}{" "}
          <a
            href={whatsapp("Hola Domingo, acabo de responder la encuesta de NEXUS.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold whitespace-nowrap text-oro-claro underline decoration-oro/40 underline-offset-4 hover:decoration-oro-claro"
          >
            {contact.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <>
    {/* La introducción solo acompaña a las preguntas: al terminar queda el agradecimiento. */}
    <p className="mt-6 max-w-[52ch] text-[1.1rem] leading-relaxed text-gris">{s.intro}</p>
    <form onSubmit={submit} noValidate className="relative mt-12 grid gap-12">
      {/* Trampa para robots: invisible para las personas y fuera del orden de tabulación. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-web`}>Sitio web</label>
        <input ref={honeypotRef} id={`${uid}-web`} name="web" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <Scale
        n={1}
        name="satisfaccion"
        label={q.satisfaccion.label}
        from={1}
        to={5}
        min={q.satisfaccion.min}
        max={q.satisfaccion.max}
        value={data.satisfaccion}
        error={errors.satisfaccion}
        onChange={(v) => set("satisfaccion", v)}
      />
      <Scale
        n={2}
        name="recomendacion"
        label={q.recomendacion.label}
        from={0}
        to={10}
        min={q.recomendacion.min}
        max={q.recomendacion.max}
        value={data.recomendacion}
        error={errors.recomendacion}
        onChange={(v) => set("recomendacion", v)}
      />
      <Choice
        n={3}
        name="origen"
        label={q.origen.label}
        options={originOptions}
        value={data.origen}
        other={data.origenOtro}
        otherLabel={q.origen.otro}
        error={errors.origen}
        onChange={(v) => set("origen", v)}
        onOther={(v) => set("origenOtro", v)}
      />
      <Choice
        n={4}
        name="contacto"
        label={q.contacto.label}
        options={channelOptions}
        value={data.contacto}
        other={data.contactoOtro}
        otherLabel={q.contacto.otro}
        error={errors.contacto}
        onChange={(v) => set("contacto", v)}
        onOther={(v) => set("contactoOtro", v)}
      />

      <div>
        <label htmlFor={`${uid}-comentario`} className={TITLE}>
          <Title n={5} text={q.comentario.label} optional />
        </label>
        <textarea
          id={`${uid}-comentario`}
          maxLength={surveyLimits.comentario}
          value={data.comentario}
          onChange={(e) => set("comentario", e.target.value)}
          placeholder={q.comentario.placeholder}
          className={`${INPUT} mt-5 min-h-[9rem] resize-y rounded-[1.25rem] py-4 leading-relaxed`}
        />
      </div>

      <div>
        {errorCount > 0 && (
          <p role="alert" className="mb-4 text-[0.95rem] font-semibold text-brasa">
            {s.errors.summary}
          </p>
        )}
        {sendError && (
          <p role="alert" className="mb-4 text-[0.95rem] font-semibold text-brasa">
            {s.sendErrors[sendError]}
          </p>
        )}
        <button type="submit" disabled={phase === "sending"} className="btn btn-oro h-14 w-full px-9 text-[0.92rem] disabled:opacity-70 sm:w-auto">
          {phase === "sending" ? s.sending : s.send}
          <Arrow className="btn-arrow size-4" />
        </button>
      </div>
    </form>
    </>
  );
}
