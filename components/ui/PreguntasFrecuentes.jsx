// Preguntas frecuentes en acordeón (<details>: abre y cierra sin JavaScript)
// + datos estructurados FAQPage para que Google entienda preguntas y respuestas.
//  - preguntas: lista { pregunta, respuesta } (ej. data/preguntas.js)
//  - titulo:    texto del H2
//  - nivel:     2 (por defecto) o 3, según dónde se use

import { ChevronDown } from "lucide-react";

export default function PreguntasFrecuentes({ preguntas, titulo = "Preguntas frecuentes", nivel = 2, className = "" }) {
  const Titulo = `h${nivel}`;
  const Pregunta = `h${nivel + 1}`;
  const datos = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
  };

  return (
    <div className={className}>
      <Titulo className="text-3xl font-bold text-verde md:text-4xl">{titulo}</Titulo>
      <div className="mt-6 divide-y divide-verde/10 rounded-3xl bg-white shadow-md">
        {preguntas.map((p) => (
          <details key={p.pregunta} className="group px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <Pregunta className="text-lg font-semibold text-verde">{p.pregunta}</Pregunta>
              <ChevronDown size={20} className="shrink-0 text-verde/60 transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 leading-relaxed text-negro/75">{p.respuesta}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
