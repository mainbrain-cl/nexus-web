// /api/satisfaccion
// - GET: entrega el token de tiempo firmado que la encuesta pide al cargar.
// - POST: recibe las respuestas y las envía al correo de Domingo con la API HTTP de Resend.
// Usa las mismas defensas que /api/contacto (origen, token de tiempo, trampa para robots, límite por IP) y las
// mismas variables de entorno. No guarda nada: las respuestas solo existen en el correo enviado.

import { isEmail } from "@/lib/contacto";
import { validateSurvey } from "@/lib/satisfaccion";
import { allow, checkToken, claimToken, clientIp, issueToken, originAllowed, rateKey, releaseToken } from "@/app/api/contacto/seguridad";
import { buildSurveyEmail } from "./correo";

export const dynamic = "force-dynamic";

const MAX_BODY = 16 * 1024; // bytes

const DEFAULT_TO = "domingosoto@nexuschile.net";
const DEFAULT_FROM = "NEXUS Web <onboarding@resend.dev>";

type ErrorCode = "invalido" | "vencido" | "limite" | "no-disponible" | "error";

const json = (body: object, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const fail = (error: ErrorCode, status: number) => json({ ok: false, error }, status);

const JSON_TYPE = /^application\/json[ \t]*(;[ \t]*charset[ \t]*=[ \t]*("utf-8"|utf-8)[ \t]*)?$/i;
const NO_CONTROL = /^[^\u0000-\u001F\u007F]+$/;

/** Lee el cuerpo cortando apenas supera el máximo, aunque no venga Content-Length. `null` si es grande o no es UTF-8. */
async function readBody(req: Request): Promise<string | null> {
  if (Number(req.headers.get("content-length") ?? "0") > MAX_BODY) return null;
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) {
    all.set(c, off);
    off += c.byteLength;
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(all);
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  if (!originAllowed(req)) return fail("invalido", 403);
  return json({ token: issueToken() });
}

export async function POST(req: Request) {
  let nonce: string | null = null;
  try {
    if (!originAllowed(req)) return fail("invalido", 403);
    if (!JSON_TYPE.test(req.headers.get("content-type") ?? "")) return fail("invalido", 415);

    const raw = await readBody(req);
    if (raw === null) return fail("invalido", 400);
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return fail("invalido", 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) return fail("invalido", 400);
    const { datos, web, token } = body as Record<string, unknown>;

    // Trampa para robots: el campo invisible lleno. Se responde como si todo hubiera salido bien, sin enviar nada.
    if (typeof web !== "string") return fail("invalido", 400);
    if (web !== "") return json({ ok: true });

    const tk = checkToken(token);
    if (!tk.ok) return tk.reason === "vencido" ? fail("vencido", 400) : fail("invalido", tk.reason === "usado" ? 409 : 400);

    const result = validateSurvey(datos);
    if (!result.ok) return fail("invalido", 422);

    // Límite propio de la encuesta, aparte del formulario de contacto.
    if (!allow(`encuesta:${rateKey(clientIp(req))}`)) return fail("limite", 429);

    if (!claimToken(tk.nonce)) return fail("invalido", 409);
    nonce = tk.nonce;

    const email = buildSurveyEmail(result.data, new Date());
    const key = process.env.RESEND_API_KEY;
    const to = process.env.FORM_TO || DEFAULT_TO;
    const from = process.env.FORM_FROM || DEFAULT_FROM;

    if (!key) {
      if (process.env.NODE_ENV !== "production") {
        console.info(`\n[encuesta] Sin RESEND_API_KEY: el correo no se envía. Así se vería:\nPara: ${to}\nDe: ${from}\nAsunto: ${email.subject}\n\n${email.text}\n`);
        return json({ ok: true });
      }
      console.error("[encuesta] Falta RESEND_API_KEY");
      releaseToken(nonce);
      return fail("no-disponible", 503);
    }
    if (!isEmail(to) || !NO_CONTROL.test(from)) {
      console.error("[encuesta] FORM_TO o FORM_FROM no son válidos");
      releaseToken(nonce);
      return fail("no-disponible", 503);
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: email.subject, html: email.html, text: email.text }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[encuesta] Resend respondió ${res.status}`);
      releaseToken(nonce);
      return fail("error", 502);
    }
    return json({ ok: true });
  } catch {
    console.error("[encuesta] Error inesperado al procesar la respuesta");
    releaseToken(nonce);
    return fail("error", 500);
  }
}
