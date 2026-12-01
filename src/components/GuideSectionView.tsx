import React, { useState } from 'react';
import { Check, Copy, BookMarked, Users, ListChecks, Wand2, Info } from 'lucide-react';
import { GeneratorSourceType, SourceGuideData, TabId, TextSegment } from '../types/apa';
import { copyPlainText, copyReferenceList, copySegmentsToClipboard } from '../utils/clipboard';
import { RichCitationText } from './RichCitationText';
import { TablesFiguresGuideBlock } from './TablesFiguresGuideBlock';
import { ReferenceListSpecimen } from './ReferenceListSpecimen';

interface GuideSectionViewProps {
  guide: SourceGuideData;
  onGoToGenerator: (preset: GeneratorSourceType) => void;
}

const TAB_TO_GENERATOR: Record<Exclude<TabId, 'generador'>, GeneratorSourceType> = {
  libros: 'libro',
  revista: 'revista_completa',
  articulos: 'revista',
  tesis: 'tesis',
  web: 'web',
  noticias: 'periodico',
  diccionario: 'diccionario',
  leyes: 'ley',
  redes: 'red_social',
  audiovisual: 'audiovisual',
  tablas_figuras: 'tabla_figura',
  citas_especiales: 'comunicacion_personal',
  ia: 'ia',
};

const BORDER_LIGHT = { borderColor: '#bfd7c8' };
const BORDER_SUBTLE = { borderColor: '#d8e4dd' };
const BORDER_GOLD_LIGHT = { borderColor: '#e2d1a1' };

export const GuideSectionView: React.FC<GuideSectionViewProps> = ({ guide, onGoToGenerator }) => {
  const [activeInTextId, setActiveInTextId] = useState<'corta' | 'bloque' | 'parafrasis'>('corta');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeExample =
    guide.inTextExamples.find((item) => item.id === activeInTextId) ?? guide.inTextExamples[0];

  const handleCopyPlain = async (key: string, text: string) => {
    const ok = await copyPlainText(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    }
  };

  const handleCopyRich = async (key: string, segments: TextSegment[], additional?: TextSegment[][]) => {
    const ok =
      additional && additional.length > 0
        ? await copyReferenceList([segments, ...additional])
        : await copySegmentsToClipboard(segments);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    }
  };

  return (
    <div className="space-y-10">
      {/* Intro Banner */}
      <section
        style={BORDER_LIGHT}
        className="bg-white border rounded-lg p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="max-w-4xl space-y-3">
            <div className="text-xs font-medium text-[var(--color-unife-green-dark)] tracking-wide">
              {guide.sourceAttribution}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] text-balance">
              {guide.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              {guide.subtitle}
            </p>
          </div>

          <button
            type="button"
            style={BORDER_LIGHT}
            onClick={() => onGoToGenerator(TAB_TO_GENERATOR[guide.id])}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[var(--color-unife-green-dark)] bg-[#edf5f0] hover:bg-[#dfece4] border rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-unife-green)]"
          >
            <Wand2 className="w-4 h-4 text-[var(--color-unife-green)]" aria-hidden="true" />
            Generar cita de {guide.shortTitle}
          </button>
        </div>

        <div
          style={BORDER_GOLD_LIGHT}
          className="mt-6 bg-[#fcf7ea] border rounded-md p-4 flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-[var(--color-unife-gold-dark)] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-[var(--color-ink)]">
            {guide.calloutNote}
          </p>
        </div>
      </section>

      {/* Extra Guidance shown prominently near the top for quick comparison */}
      {guide.extraGuidance && (
        <section
          style={BORDER_LIGHT}
          className="bg-[#eff6f1] border rounded-lg p-6 space-y-4"
        >
          <h3 className="text-lg font-bold text-[var(--color-unife-green-dark)]">
            {guide.extraGuidance.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {guide.extraGuidance.items.map((item, idx) => (
              <div
                key={idx}
                style={BORDER_LIGHT}
                className="bg-white border rounded-md p-4 space-y-1.5"
              >
                <h4 className="text-sm font-semibold text-[var(--color-ink)]">
                  {item.heading}
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {guide.id === 'tablas_figuras' && <TablesFiguresGuideBlock />}

      {/* =================================================================== */}
      {/* SECCIÓN 1: CÓMO CITAR EN EL TEXTO                                    */}
      {/* =================================================================== */}
      <section aria-labelledby="heading-intext" className="space-y-5">
        <div
          style={BORDER_SUBTLE}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b pb-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green)]">
              <BookMarked className="w-4 h-4" aria-hidden="true" />
              <span>Apartado 1 de 3</span>
            </div>
            <h3 id="heading-intext" className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
              1. Cómo citar en el texto
            </h3>
          </div>

          {/* Interactive selector for Short Quote / Block Quote / Paraphrase */}
          <div
            role="tablist"
            aria-label="Tipo de cita en el texto"
            style={BORDER_LIGHT}
            className="inline-flex flex-wrap items-center gap-2 p-1.5 bg-[#f4f8f5] border rounded-xl self-start sm:self-auto max-w-full"
          >
            {guide.inTextExamples.map((ex) => {
              const active = ex.id === activeExample.id;
              return (
                <button
                  key={ex.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  style={active ? { borderColor: '#14532d' } : BORDER_LIGHT}
                  onClick={() => setActiveInTextId(ex.id)}
                  className={`px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base font-bold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-unife-green)] ${
                    active
                      ? 'bg-[#14532d] text-white shadow-xs'
                      : 'bg-white text-[var(--color-ink)] hover:bg-[#edf5f0]'
                  }`}
                >
                  {ex.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Citation Type Card */}
        <div
          style={BORDER_LIGHT}
          className="bg-white border rounded-lg p-6 space-y-6"
        >
          <div
            style={BORDER_SUBTLE}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
                <span className="font-semibold text-[var(--color-unife-green-dark)]">
                  {activeExample.label}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeExample.ruleBadge}</span>
              </div>
              <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                {activeExample.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Parenthetical Card */}
            <div
              style={BORDER_LIGHT}
              className="bg-[#fbfdfb] border rounded-md p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[var(--color-unife-green-dark)]">
                    Cita parentética (énfasis en la idea)
                  </span>
                  <button
                    type="button"
                    style={BORDER_LIGHT}
                    onClick={() =>
                      handleCopyPlain(
                        `par-${guide.id}-${activeExample.id}`,
                        `${activeExample.parenthetical.prefix ? activeExample.parenthetical.prefix + ' ' : ''}${activeExample.parenthetical.quoteOrText}${activeExample.parenthetical.citation}${activeExample.parenthetical.suffix ?? ''}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[var(--color-unife-green-dark)] bg-white hover:bg-[#edf5f0] border rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedKey === `par-${guide.id}-${activeExample.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--color-unife-green)]" aria-hidden="true" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                {activeExample.id === 'bloque' ? (
                  <div
                    style={BORDER_SUBTLE}
                    className="text-[15px] leading-7 text-[var(--color-ink)] bg-white border rounded p-4 space-y-2"
                  >
                    {activeExample.parenthetical.prefix && (
                      <p>{activeExample.parenthetical.prefix}</p>
                    )}
                    <p className="apa-block-quote text-[14.5px]">
                      {activeExample.parenthetical.quoteOrText}
                      <strong className="font-semibold text-[var(--color-unife-green-dark)]">
                        {activeExample.parenthetical.citation}
                      </strong>
                    </p>
                  </div>
                ) : (
                  <p
                    style={BORDER_SUBTLE}
                    className="text-[15px] leading-7 text-[var(--color-ink)] bg-white border rounded p-4"
                  >
                    {activeExample.parenthetical.prefix}
                    {activeExample.parenthetical.quoteOrText}
                    <strong className="font-semibold text-[var(--color-unife-green-dark)]">
                      {activeExample.parenthetical.citation}
                    </strong>
                    {activeExample.parenthetical.suffix}
                  </p>
                )}
              </div>

              <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                Regla clave: {activeExample.parenthetical.note}
              </p>
            </div>

            {/* Narrative Card */}
            <div
              style={BORDER_LIGHT}
              className="bg-[#fbfdfb] border rounded-md p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[var(--color-unife-gold-dark)]">
                    Cita narrativa (énfasis en el autor)
                  </span>
                  <button
                    type="button"
                    style={BORDER_LIGHT}
                    onClick={() =>
                      handleCopyPlain(
                        `nar-${guide.id}-${activeExample.id}`,
                        `${activeExample.narrative.leadIn} ${activeExample.narrative.quoteOrText}${activeExample.narrative.citationSuffix}${activeExample.narrative.suffix ?? ''}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[var(--color-unife-green-dark)] bg-white hover:bg-[#edf5f0] border rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedKey === `nar-${guide.id}-${activeExample.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--color-unife-green)]" aria-hidden="true" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                {activeExample.id === 'bloque' ? (
                  <div
                    style={BORDER_SUBTLE}
                    className="text-[15px] leading-7 text-[var(--color-ink)] bg-white border rounded p-4 space-y-2"
                  >
                    <p>
                      <strong className="font-semibold text-[var(--color-unife-gold-dark)]">
                        {activeExample.narrative.leadIn}
                      </strong>
                    </p>
                    <p className="apa-block-quote text-[14.5px]">
                      {activeExample.narrative.quoteOrText}
                      <strong className="font-semibold text-[var(--color-unife-gold-dark)]">
                        {activeExample.narrative.citationSuffix}
                      </strong>
                    </p>
                  </div>
                ) : (
                  <p
                    style={BORDER_SUBTLE}
                    className="text-[15px] leading-7 text-[var(--color-ink)] bg-white border rounded p-4"
                  >
                    <strong className="font-semibold text-[var(--color-unife-gold-dark)]">
                      {activeExample.narrative.leadIn}
                    </strong>
                    {activeExample.narrative.quoteOrText}
                    <strong className="font-semibold text-[var(--color-unife-gold-dark)]">
                      {activeExample.narrative.citationSuffix}
                    </strong>
                    {activeExample.narrative.suffix}
                  </p>
                )}
              </div>

              <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                Regla clave: {activeExample.narrative.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECCIÓN 2: REGLAS SEGÚN CANTIDAD DE AUTORES                          */}
      {/* =================================================================== */}
      <section aria-labelledby="heading-authors" className="space-y-5">
        <div
          style={BORDER_SUBTLE}
          className="space-y-1 border-b pb-4"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green)]">
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>Apartado 2 de 3</span>
          </div>
          <h3 id="heading-authors" className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
            {guide.id === 'citas_especiales'
              ? '2. Casos específicos: citas múltiples, cita de cita y entrevistas'
              : '2. Reglas según cantidad de autores'}
          </h3>
          <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
            {guide.id === 'citas_especiales' ? (
              <>
                Aprende cómo citar <strong className="text-[var(--color-ink)]">dos autores de distintos libros</strong> en un mismo paréntesis, obras del <strong className="text-[var(--color-ink)]">mismo autor en un mismo año (a, b, c)</strong>, <strong className="text-[var(--color-ink)]">cita de cita</strong> (solo va la obra leída) y <strong className="text-[var(--color-ink)]">entrevistas o comunicaciones personales</strong> (cuándo NO van en Referencias).
              </>
            ) : (
              <>
                Criterio del Manual UNIFÉ (Dra. Hilda Figueroa, 2021): con <strong className="text-[var(--color-ink)]">2 autores</strong> se usa <strong className="text-[var(--color-ink)]">“y”</strong> (nunca “&amp;”); desde <strong className="text-[var(--color-ink)]">3 autores a más</strong> en el texto se escribe el primer apellido + <em className="italic">et al.</em> desde la primera mención; en la Lista de Referencias se anotan completos hasta 20 autores.
              </>
            )}
          </p>
        </div>

        {/* Desktop Table */}
        <div
          style={BORDER_LIGHT}
          className="hidden lg:block bg-white border rounded-lg overflow-hidden"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                style={BORDER_LIGHT}
                className="bg-[#eff6f1] border-b text-xs font-semibold text-[var(--color-unife-green-dark)]"
              >
                <th className="py-3.5 px-4 w-[18%]">
                  {guide.id === 'citas_especiales' ? 'Caso / Situación' : 'Cantidad de autores'}
                </th>
                <th className="py-3.5 px-4 w-[20%]">Cita parentética</th>
                <th className="py-3.5 px-4 w-[20%]">Cita narrativa</th>
                <th className="py-3.5 px-4 w-[42%]">Cómo va en la lista de referencias</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dce7e0] text-sm">
              {guide.authorRules.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#f9fbf9] transition-colors align-top">
                  <td className="py-4 px-4">
                    <div className="font-semibold text-[var(--color-ink)]">{row.countLabel}</div>
                    <div className="text-xs text-[var(--color-ink-muted)] mt-1 leading-relaxed">
                      {row.ruleSummary}
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-[13px] text-[var(--color-unife-green-dark)] leading-relaxed">
                    {row.parentheticalCitation}
                  </td>
                  <td className="py-4 px-4 font-mono text-[13px] text-[var(--color-unife-gold-dark)] leading-relaxed">
                    {row.narrativeCitation}
                  </td>
                  <td className="py-4 px-4 text-[13.5px] leading-relaxed text-[var(--color-ink)] break-words">
                    <div className="apa-hanging-indent">
                      <RichCitationText segments={row.referenceExample} />
                    </div>
                    {row.additionalReferences?.map((extraRef, eIdx) => (
                      <div
                        key={eIdx}
                        style={BORDER_SUBTLE}
                        className="apa-hanging-indent mt-2 pt-2 border-t"
                      >
                        <RichCitationText segments={extraRef} />
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Cards */}
        <div className="lg:hidden space-y-4">
          {guide.authorRules.map((row, idx) => (
            <div
              key={idx}
              style={BORDER_LIGHT}
              className="bg-white border rounded-lg p-5 space-y-3"
            >
              <div>
                <h4 className="font-semibold text-[var(--color-ink)] text-base">{row.countLabel}</h4>
                <p className="text-xs text-[var(--color-ink-muted)] mt-1 leading-relaxed">
                  {row.ruleSummary}
                </p>
              </div>
              <div style={BORDER_SUBTLE} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t">
                <div>
                  <div className="text-xs text-[var(--color-ink-muted)] mb-1">Cita parentética</div>
                  <div className="font-mono text-xs text-[var(--color-unife-green-dark)]">
                    {row.parentheticalCitation}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--color-ink-muted)] mb-1">Cita narrativa</div>
                  <div className="font-mono text-xs text-[var(--color-unife-gold-dark)]">
                    {row.narrativeCitation}
                  </div>
                </div>
              </div>
              <div style={BORDER_SUBTLE} className="pt-2 border-t">
                <div className="text-xs text-[var(--color-ink-muted)] mb-1.5">Referencia</div>
                <div className="text-sm leading-relaxed text-[var(--color-ink)] apa-hanging-indent break-words">
                  <RichCitationText segments={row.referenceExample} />
                </div>
                {row.additionalReferences?.map((extraRef, eIdx) => (
                  <div
                    key={eIdx}
                    style={BORDER_SUBTLE}
                    className="text-sm leading-relaxed text-[var(--color-ink)] apa-hanging-indent break-words mt-2 pt-2 border-t"
                  >
                    <RichCitationText segments={extraRef} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECCIÓN 3: CÓMO ARMAR LA REFERENCIA FINAL                            */}
      {/* =================================================================== */}
      <section aria-labelledby="heading-formula" className="space-y-6">
        <div style={BORDER_SUBTLE} className="space-y-1 border-b pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green)]">
            <ListChecks className="w-4 h-4" aria-hidden="true" />
            <span>Apartado 3 de 3</span>
          </div>
          <h3 id="heading-formula" className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
            3. Cómo realizar la Referencia
          </h3>
        </div>

        {/* Visual Step-by-Step Formula */}
        <div style={BORDER_LIGHT} className="bg-white border rounded-lg p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h4 className="text-base font-bold text-[var(--color-ink)]">
              {guide.formula.summaryLabel}
            </h4>
            <span className="text-xs text-[var(--color-ink-muted)]">
              Sangría francesa de 1.27 cm · Orden alfabético al final del documento
            </span>
          </div>

          {/* Assembled Visual Formula Ribbon */}
          <div style={BORDER_LIGHT} className="bg-[#f4f8f5] border rounded-md p-5">
            <div className="flex flex-wrap items-baseline gap-y-3 gap-x-1.5 text-[15px] sm:text-base leading-relaxed">
              {guide.formula.tokens.map((token, idx) => (
                <span key={idx} className="inline-flex items-baseline">
                  <span
                    style={token.italic ? BORDER_GOLD_LIGHT : BORDER_LIGHT}
                    className={`px-2 py-0.5 rounded border ${
                      token.italic
                        ? 'bg-[#fcf7ea] text-[var(--color-unife-gold-dark)] italic font-medium'
                        : 'bg-white text-[var(--color-ink)] font-medium'
                    }`}
                  >
                    {token.template}
                  </span>
                  {token.punctuationAfter && (
                    <span className="font-mono font-bold text-[var(--color-unife-green)] px-0.5">
                      {token.punctuationAfter}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Step-by-step Breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guide.formula.tokens.map((token, idx) => (
              <div
                key={idx}
                style={BORDER_LIGHT}
                className="bg-[#fbfdfb] border rounded-md p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--color-unife-green-dark)] tabular-nums">
                    Paso {idx + 1} · {token.label}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--color-ink-muted)]">
                    {token.italic ? 'En cursiva' : 'Sin cursiva'}
                  </span>
                </div>
                <div className={`text-sm font-semibold text-[var(--color-ink)] ${token.italic ? 'italic' : ''}`}>
                  {token.template}
                  {token.punctuationAfter?.trim() ? (
                    <span className="text-[var(--color-unife-green)] font-mono ml-0.5">
                      {token.punctuationAfter.trim()}
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                  {token.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Key visual punctuation notes */}
          <ul style={BORDER_SUBTLE} className="space-y-2 pt-2 border-t text-sm text-[var(--color-ink-muted)]">
            {guide.formula.visualRules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-unife-green)] shrink-0"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Real Copyable Examples */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-[var(--color-ink)]">
            Ejemplos reales listos para copiar
          </h4>
          <div className="space-y-4">
            {guide.referenceExamples.map((ex, idx) => {
              const copyId = `ref-${guide.id}-${idx}`;
              const isCopied = copiedKey === copyId;

              return (
                <div
                  key={idx}
                  style={BORDER_LIGHT}
                  className="bg-white border rounded-lg p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-0.5">
                      <h5 className="font-semibold text-[var(--color-ink)] text-[15px]">
                        {ex.subtype}
                      </h5>
                      <div className="text-xs text-[var(--color-ink-muted)] flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>Parentética: {ex.inTextParenthetical}</span>
                        <span aria-hidden="true">·</span>
                        <span>Narrativa: {ex.inTextNarrative}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      style={isCopied ? undefined : BORDER_LIGHT}
                      onClick={() => handleCopyRich(copyId, ex.segments, ex.additionalReferences)}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-unife-green)] ${
                        isCopied
                          ? 'bg-[var(--color-unife-green)] text-white'
                          : 'bg-[#edf5f0] text-[var(--color-unife-green-dark)] hover:bg-[#dfece4] border'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {ex.additionalReferences?.length ? 'Referencias copiadas' : 'Referencia copiada'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {ex.additionalReferences?.length ? 'Copiar referencias' : 'Copiar referencia'}
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  <div
                    style={BORDER_LIGHT}
                    className="bg-[#f9fbf9] border rounded-md p-4 text-[15px] leading-7 text-[var(--color-ink)] space-y-2.5 break-words"
                  >
                    <div className="apa-hanging-indent">
                      <RichCitationText segments={ex.segments} />
                    </div>
                    {ex.additionalReferences?.map((extraRef, eIdx) => (
                      <div
                        key={eIdx}
                        style={BORDER_SUBTLE}
                        className="apa-hanging-indent pt-2.5 border-t"
                      >
                        <RichCitationText segments={extraRef} />
                      </div>
                    ))}
                  </div>

                  {ex.note && (
                    <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                      Nota: {ex.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ReferenceListSpecimen />
    </div>
  );
};
