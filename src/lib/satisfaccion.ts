// Reglas de la encuesta de satisfacción, compartidas por el navegador y el servidor.
// El servidor es la autoridad: vuelve a validar todo con estas reglas y listas blancas.

import { channelOptions, originOptions, surveyLimits, type ChannelId, type OriginId } from "@/data/satisfaccion";
import { cleanLine, cleanMultiline, stripForbidden } from "@/lib/contacto";

/** Lo que la encuesta envía al servidor. */
export type SurveyPayload = {
  satisfaccion: number; // 1 a 5
  recomendacion: number; // 0 a 10
  origen: OriginId;
  origenOtro: string;
  contacto: ChannelId;
  contactoOtro: string;
  comentario: string;
};

const originIds: readonly string[] = originOptions.map((o) => o.id);
const channelIds: readonly string[] = channelOptions.map((o) => o.id);

const isInt = (v: unknown, min: number, max: number): v is number => Number.isInteger(v) && (v as number) >= min && (v as number) <= max;

/** Texto de una línea: sin caracteres de control, espacios juntos y con largo máximo. `null` si no es texto o es largo. */
function line(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = cleanLine(stripForbidden(v));
  return s.length <= max ? s : null;
}

export type SurveyResult = { ok: true; data: SurveyPayload } | { ok: false };

export function validateSurvey(input: unknown): SurveyResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false };
  const d = input as Record<string, unknown>;

  if (!isInt(d.satisfaccion, 1, 5) || !isInt(d.recomendacion, 0, 10)) return { ok: false };
  if (typeof d.origen !== "string" || !originIds.includes(d.origen)) return { ok: false };
  if (typeof d.contacto !== "string" || !channelIds.includes(d.contacto)) return { ok: false };

  const origenOtro = line(d.origenOtro ?? "", surveyLimits.otro);
  const contactoOtro = line(d.contactoOtro ?? "", surveyLimits.otro);
  if (origenOtro === null || contactoOtro === null) return { ok: false };
  // "Otro" pide decir cuál; con otra opción, ese texto se descarta.
  if (d.origen === "otro" && !origenOtro) return { ok: false };
  if (d.contacto === "otro" && !contactoOtro) return { ok: false };

  if (typeof d.comentario !== "string") return { ok: false };
  const comentario = cleanMultiline(stripForbidden(d.comentario, true));
  if (comentario.length > surveyLimits.comentario) return { ok: false };

  return {
    ok: true,
    data: {
      satisfaccion: d.satisfaccion,
      recomendacion: d.recomendacion,
      origen: d.origen as OriginId,
      origenOtro: d.origen === "otro" ? origenOtro : "",
      contacto: d.contacto as ChannelId,
      contactoOtro: d.contacto === "otro" ? contactoOtro : "",
      comentario,
    },
  };
}
