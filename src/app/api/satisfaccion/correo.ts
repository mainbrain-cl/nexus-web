// Correo a Domingo con las respuestas de la encuesta de satisfacción. Siempre en español.
// Mismo estilo que el del formulario de contacto (franja oscura con el logo, tarjetas blancas), en versión corta.
// Las dos notas van primero y en grande; luego las respuestas de opción y, al final, el comentario.
//
// Defensas: todo lo que escribió el cliente se escapa y pasa por `defang` (enlaces desactivados), va después del aviso
// fijo y en peso normal. El asunto solo lleva números y textos de las listas blancas.

import { ASSET_BASE, chileDate, defang, escapeHtml } from "@/app/api/contacto/correo";
import { channelOptions, originOptions, satisfaction } from "@/data/satisfaccion";
import type { SurveyPayload } from "@/lib/satisfaccion";

const C = {
  ceniza: "#120f0d",
  oro: "#c9a26b",
  hueso: "#f4eee6",
  fondo: "#f1ebe1",
  tarjeta: "#ffffff",
  aviso: "#f7ecd9",
  borde: "#e2d6c3",
  tinta: "#14100d",
  etiqueta: "#4d4238",
  pie: "#5c5148",
};
const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const WRAP = "word-break:break-word;overflow-wrap:anywhere;";
const TABLE = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';
const LOGO = { width: 124, height: 40 };

const label = (list: readonly { id: string; label: string }[], id: string) => list.find((o) => o.id === id)?.label ?? id;

export function buildSurveyEmail(d: SurveyPayload, sentAt: Date) {
  const q = satisfaction.questions;
  const fecha = chileDate(sentAt);
  const title = "Nueva respuesta a la encuesta de satisfacción";
  const notice = "Las respuestas de abajo las escribió el cliente. Los enlaces van desactivados.";

  const origen = d.origen === "otro" ? `${label(originOptions, d.origen)}: ${defang(d.origenOtro)}` : label(originOptions, d.origen);
  const contacto = d.contacto === "otro" ? `${label(channelOptions, d.contacto)}: ${defang(d.contactoOtro)}` : label(channelOptions, d.contacto);
  const comentario = defang(d.comentario);

  const text = [
    `NEXUS · ${title}`,
    `Recibida el ${fecha.long}`,
    "",
    `[ ${notice} ]`,
    "",
    `${q.satisfaccion.label}`,
    `  ${d.satisfaccion} de 5`,
    "",
    `${q.recomendacion.label}`,
    `  ${d.recomendacion} de 10`,
    "",
    `${q.origen.label}`,
    `  ${origen}`,
    "",
    `${q.contacto.label}`,
    `  ${contacto}`,
    "",
    `${q.comentario.label}`,
    comentario ? comentario.replace(/^/gm, "  ") : "  (sin comentario)",
    "",
    "--",
    "Enviado desde la encuesta de nexuschile.net/formulario-satisfaccion",
  ].join("\n");

  const e = escapeHtml;
  const questionHtml = (k: string) => `<div style="font-size:15px;line-height:22px;font-weight:600;color:${C.etiqueta}">${e(k)}</div>`;
  const valueHtml = (html: string) => `<div style="${WRAP}margin-top:6px;font-size:18px;line-height:28px;font-weight:400;color:${C.tinta}">${html}</div>`;
  const card = (body: string) =>
    `<tr><td style="padding:14px 0 0"><div style="${FONT}padding:20px 20px 22px;border:1px solid ${C.borde};border-radius:12px;background-color:${C.tarjeta}">${body}</div></td></tr>`;
  /** Nota grande: el número y de cuánto es. */
  const score = (k: string, n: number, of: number) =>
    `${questionHtml(k)}<div style="margin-top:6px;font-size:18px;line-height:28px;color:${C.etiqueta}"><span style="font-size:34px;line-height:40px;font-weight:800;color:${C.tinta}">${n}</span> de ${of}</div>`;

  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${e(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.fondo};-webkit-text-size-adjust:100%">
<table ${TABLE} width="100%" bgcolor="${C.fondo}" style="width:100%;background-color:${C.fondo}"><tr><td align="center" style="padding:0">
<table ${TABLE} width="600" style="width:100%;max-width:600px">
<tr><td bgcolor="${C.ceniza}" style="padding:20px 20px;background-color:${C.ceniza}">
<img src="${ASSET_BASE}/nexus-logo.png" width="${LOGO.width}" height="${LOGO.height}" alt="NEXUS" style="${FONT}display:block;border:0;outline:none;text-decoration:none;font-size:26px;line-height:${LOGO.height}px;font-weight:700;letter-spacing:.06em;color:${C.hueso}">
</td></tr>
<tr><td bgcolor="${C.oro}" height="2" style="height:2px;font-size:0;line-height:0;background-color:${C.oro}">&nbsp;</td></tr>
<tr><td bgcolor="${C.fondo}" style="padding:26px 16px 22px;background-color:${C.fondo}">
<table ${TABLE} width="100%" style="width:100%">
<tr><td style="${FONT}padding:0 4px">
<h1 style="${FONT}margin:0;font-size:25px;line-height:32px;font-weight:800;color:${C.tinta}">${e(title)}</h1>
<div style="margin-top:8px;font-size:15px;line-height:22px;font-weight:400;color:${C.etiqueta}">Recibida el ${e(fecha.long)}</div>
</td></tr>
<tr><td style="padding:14px 0 0"><div style="${FONT}padding:14px 16px;border-radius:12px;background-color:${C.aviso};font-size:15px;line-height:23px;color:${C.tinta}"><span style="font-weight:600">Aviso:</span> ${e(notice)}</div></td></tr>
${card(score(q.satisfaccion.label, d.satisfaccion, 5) + `<div style="height:18px"></div>` + score(q.recomendacion.label, d.recomendacion, 10))}
${card(questionHtml(q.origen.label) + valueHtml(e(origen)) + `<div style="height:18px"></div>` + questionHtml(q.contacto.label) + valueHtml(e(contacto)))}
${card(questionHtml(q.comentario.label) + valueHtml(comentario ? e(comentario).replace(/\n/g, "<br>") : `<span style="color:${C.etiqueta}">Sin comentario</span>`))}
<tr><td style="${FONT}padding:18px 4px 0;font-size:13px;line-height:20px;font-weight:400;color:${C.pie}">Enviado desde la encuesta de satisfacción de nexuschile.net. Es anónima: el cliente no deja sus datos.</td></tr>
</table>
</td></tr>
</table>
</td></tr></table>
</body>
</html>`;

  const subject = `Encuesta NEXUS · Satisfacción ${d.satisfaccion}/5 · Recomendación ${d.recomendacion}/10 · ${fecha.short}`;
  return { subject, text, html };
}
