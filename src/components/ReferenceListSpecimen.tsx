import React, { useState } from 'react';
import { Check, Copy, ListOrdered } from 'lucide-react';
import { TextSegment } from '../types/apa';
import { copyReferenceList } from '../utils/clipboard';
import { RichCitationText } from './RichCitationText';

const SAMPLE_REFERENCE_LIST: { noteLabel?: string; segments: TextSegment[] }[] = [
  {
    segments: [
      { text: 'Álvarez Taco, L. (2018). ' },
      {
        text: 'Calidad de vida, soporte social y autoeficacia para la adherencia al tratamiento en pacientes diagnosticadas con cáncer de mama',
        italic: true,
      },
      {
        text: ' [Tesis doctoral, Universidad Femenina del Sagrado Corazón]. Repositorio institucional de la Universidad Femenina del Sagrado Corazón. http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/463/Alvarez%20Taco_2018.pdf?sequence=6&isAllowed=y',
      },
    ],
  },
  {
    segments: [
      { text: 'American Psychological Association. (2020a). ' },
      { text: 'About APA', italic: true },
      { text: '. https://www.apa.org/about/' },
    ],
  },
  {
    segments: [
      { text: 'American Psychological Association. (2020b). ' },
      { text: 'Publication manual of the American Psychological Association', italic: true },
      { text: ' (7.ª ed.). https://doi.org/10.1037/0000165-000' },
    ],
  },
  {
    segments: [
      {
        text: 'Arias-Chávez, D., Vera-Buitrón, M., Ramos-Quispe, T. y Pérez-Saavedra, S. (2020). Engagement e inteligencia emocional en estudiantes de una universidad privada en la ciudad de Arequipa. ',
      },
      { text: 'Propósitos y Representaciones, 8', italic: true },
      { text: '(1). http://dx.doi.org/10.20511/pyr2020.v8n1.423' },
    ],
  },
  {
    segments: [
      { text: 'Frankl, V. (1998). ' },
      { text: 'El hombre en busca de sentido', italic: true },
      { text: '. Herder.' },
    ],
  },
  {
    segments: [
      {
        text: 'García Dorado, M. (2004). Sistemas de comunicación de personas sordociegas. En P. Gómez Viñas y E. Romero Rey (Coords.), ',
      },
      { text: 'La sordoceguera. Un análisis multidisciplinar', italic: true },
      { text: ' (pp. 142-185). Organización Nacional de Ciegos Españoles, ONCE.' },
    ],
  },
  {
    segments: [
      { text: 'García, R. (12 de febrero de 2024). La lectura comprensiva mejora el rendimiento escolar en secundaria. ' },
      { text: 'El Mundo', italic: true },
      { text: '. https://www.elmundo.es/educacion/2024/02/12/lectura-comprensiva-secundaria.html' },
    ],
  },
  {
    segments: [
      { text: 'Márquez Moncada, C. M. y Méndez del Portal, M. R. (2018). ' },
      {
        text: 'Impacto de un programa de intervención para el desarrollo del juicio moral en estudiantes de secundaria',
        italic: true,
      },
      {
        text: ' [Tesis de licenciatura, Universidad Femenina del Sagrado Corazón]. Repositorio institucional de la Universidad Femenina del Sagrado Corazón. http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/502/MARQUEZ%20Moncada_MENDEZ%20Del%20Portal_2018.pdf?sequence=4&isAllowed=y',
      },
    ],
  },
  {
    segments: [
      { text: 'OpenAI. (2026). ' },
      { text: 'ChatGPT', italic: true },
      { text: ' (versión GPT-4o) [Modelo de lenguaje de gran tamaño]. https://chat.openai.com' },
    ],
  },
  {
    segments: [
      {
        text: 'Osorio Torres, J. A. (2019). “¡Yo quiero, una diócesis viva!” La primera década de la diócesis de Lurín: 1996-2006. ',
      },
      { text: 'Phainomenon, 18', italic: true },
      { text: '(1), 55-68. http://doi.org/10.33539/phai.v18i1.1373' },
    ],
  },
];

export const ReferenceListSpecimen: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAll = async () => {
    const ok = await copyReferenceList(SAMPLE_REFERENCE_LIST.map((item) => item.segments));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section aria-labelledby="heading-reference-list-example" className="space-y-5 pt-4 border-t border-[var(--color-hairline)]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green)]">
            <ListOrdered className="w-4 h-4" aria-hidden="true" />
            <span>Modelo final del documento</span>
          </div>
          <h3 id="heading-reference-list-example" className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
            Ejemplo de Lista de Referencias (Orden alfabético y sangría francesa)
          </h3>
          <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
            Va al final del trabajo en página nueva, con el título <strong className="text-[var(--color-ink)]">Referencias</strong> centrado y en negrita, ordenada alfabéticamente de la A a la Z, sin viñetas ni numeración, y con <strong className="text-[var(--color-ink)]">sangría francesa de 1.27 cm</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyAll}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto ${
            copied
              ? 'bg-[var(--color-unife-green)] text-white'
              : 'bg-[var(--color-unife-green-soft)] text-[var(--color-unife-green-dark)] hover:bg-[#DFECE3] border border-[var(--color-unife-green)]/25'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lista copiada con sangría</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copiar lista de ejemplo</span>
            </>
          )}
        </button>
      </div>

      {/* Simulated Word/APA Page with Visible Hanging Indent Guides */}
      <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 sm:p-8 space-y-5">
        {/* Visual Indent Ruler */}
        <div className="bg-[#F4F8F5] border-2 border-[var(--color-card-border)] rounded px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
          <div className="flex items-center gap-4">
            <span>
              <strong className="text-[var(--color-ink)]">1.ª línea:</strong> al margen izquierdo (0 cm)
            </span>
            <span>
              <strong className="text-[var(--color-unife-green-dark)]">2.ª línea y siguientes:</strong> sangría de 1.27 cm
            </span>
          </div>
          <span className="font-mono text-[11px] text-[var(--color-unife-gold-dark)]">
            Orden A–Z · «Nada precede a algo» · Mismo año: 2020a, 2020b
          </span>
        </div>

        {/* Page Simulation */}
        <div className="relative bg-[#FCFDFC] border-2 border-[var(--color-card-border)] rounded-md p-6 sm:p-10">
          {/* Vertical dashed guide showing the 1.27cm hanging indent alignment */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-20 bottom-10 left-[calc(2.5rem+2.25rem)] border-l border-dashed border-[var(--color-unife-green)]/45 pointer-events-none"
          />

          <h4 className="text-center font-bold text-base sm:text-lg text-[var(--color-ink)] mb-6">
            Referencias
          </h4>

          <div className="space-y-4 text-[14.5px] leading-7 text-[var(--color-ink)] break-words">
            {SAMPLE_REFERENCE_LIST.map((entry, idx) => (
              <div key={idx} className="apa-hanging-indent">
                <RichCitationText segments={entry.segments} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
