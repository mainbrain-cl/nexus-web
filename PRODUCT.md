# Product

<!-- impeccable:product-schema 1 -->

> Escrito el 2026-11-09 a partir del portafolio de NEXUS (PDF 2026) y del brochure. Aaron dejó las preguntas abiertas para la reunión del 2026-11-10 (ver `PREGUNTAS-REUNION.md` en la carpeta del proyecto). Lo marcado *(inferido)* no está confirmado.

## Platform

web

## Stack

Next.js + TypeScript, Tailwind CSS v4 y Motion, en Vercel. Es la misma base técnica de la web de Monza, elegida por Aaron (agencia Main Brain). La página se prerenderiza como estática; el único backend es la ruta `/api/contacto`, que envía el formulario de contacto al correo de Domingo con Resend y no guarda datos.

## Users

> Tono (Domingo, 12-11): NEXUS no fiscaliza a sus pares ni busca errores para desacreditarlos. Ofrece una evaluación independiente que integra investigación de incendios, análisis técnico-científico y comprensión jurídica de la prueba pericial; sirve a quien evalúa un informe y a quien quiere fortalecer el suyo. Orden de públicos: aseguradoras y liquidadores; abogados y estudios jurídicos; investigadores y empresas de investigación; empresas.

- Aseguradoras multinacionales y liquidadores que evalúan siniestros por incendio.
- Abogados litigantes y estudios jurídicos de alto perfil que necesitan comprender y usar con solidez un informe pericial de incendio.
- Investigadores y empresas de investigación (por ejemplo, NEFCO en EE. UU.) que quieren reforzar su informe, desde la perspectiva jurídica, antes de entregarlo.
- Empresas y organizaciones que requieren una evaluación técnica independiente.

Llegan con un caso concreto y un informe en la mano, o antes de judicializar. Evalúan la credibilidad del experto antes de contactarlo *(inferido)*.

## Product Purpose

NEXUS es una firma de auditoría forense y consultoría experta en investigación de incendios, con base en Valdivia, Chile. Investiga incendios (origen y causa), evalúa de forma independiente informes periciales (de quien los recibe y de quien los escribe) y asesora técnicamente en litigios. El sitio debe lograr que el visitante solicite una asesoría.

## Positioning

Su director técnico, Domingo Soto Gamé, es a la vez abogado (desde 1997) e investigador de incendios certificado IAAI-FIT. Une el análisis jurídico de la prueba con la investigación técnica según NFPA 921. Aplica el mismo criterio de revisión sin importar quién contrata.

## Operating Context

- Dos líneas al mismo nivel (Domingo, 25-11): investigación de incendios y auditoría de informes. El título de la portada nombra las dos y Servicios abre con ambas.
- Siete servicios en el sitio: auditoría técnica de informes periciales, revisión independiente antes de la entrega (nuevo, pensado para investigadores), consultoría técnica para litigación, revisión técnica de pericias controvertidas, investigación de incendios, asesoría prejudicial estratégica y formación especializada (capacitaciones).
- Marco de trabajo: NFPA 921 (guía de investigación de incendios y explosiones) y NFPA 1033 (competencia profesional del investigador).
- Contacto: Domingo Soto Gamé, +56 9 9883 5977, domingosoto@nexuschile.net, nexuschile.net, Valdivia, Chile.

## Capabilities and Constraints

- Contacto principal: un formulario condicional de cinco pasos (quién solicita, servicio, estado del asunto, datos del caso y contacto), con las preguntas de Domingo. Envía la consulta a su correo; WhatsApp y correo quedan como alternativas. Tiene defensas contra abuso (token de tiempo, límite por IP, Turnstile opcional).
- Cobertura: todo Chile e internacional (Aaron, 18-11). La base sigue en Valdivia, pero el sitio no se limita a ella.
- No hay precios publicados.

## Brand Commitments

- Nombre: NEXUS, con la X en dorado. El logo aún no llega en SVG.
- Paleta del material entregado: azul marino profundo, dorado arena y blanco. La hero aprobada vive en un mundo oscuro de humo y brasas.
- Lemas del brochure: "Método científico. Utilidad jurídica." y "Evidencia · Análisis · Contexto · Decisiones".
- Hero aprobada por Aaron: `referencias/hero-diseno.png`. Desde el 20-11 la portada no lleva la foto de Domingo (él la prefiere en el interior, no al inicio) y el título fue "Auditoría forense de incendios" hasta el 02-12, cuando pasó a "Investigación y auditoría forense de incendios"; la referencia vale por el mundo de humo y brasas, no por la composición.

## Evidence on Hand

- Foto de Domingo con uniforme IAAI, en el PDF (1062×1536, fondo claro). Se recortó para la web.
- Credenciales: IAAI-FIT; miembro de IAAI, Capítulo 82 Chile; formación en la Academia Nacional de Bomberos (2011), en el Cuerpo de Bomberos de Santiago (Nivel II, 2023) y en IAAI (incendios forestales, 2023).
- Exposición en las 5as Conferencias de Investigación de Incendios (IAAI Capítulo 82 Chile, Villa Alemana, noviembre de 2026), con presentación y fotos enviadas por Domingo. Cuatro temas en preparación: los escribe él, con NFPA 1033, NFPA 921, revistas indexadas y jurisprudencia de los últimos cinco años.
- No hay casos, testimonios ni clientes publicables. **No inventarlos.**
- El uso de los logos de IAAI está pendiente de autorización.

## Product Principles

- La credibilidad se demuestra con credenciales y método, no con adjetivos.
- La independencia es el valor central: nunca prometer resultados a favor de quien contrata.
- La parte técnica se explica para abogados, no para ingenieros.
- Sobriedad: el rubro trata pérdidas reales. El fuego se usa como atmósfera, sin espectáculo.
