import React, { useState } from 'react';
import { Check, Copy, Eye, FileText, Table2, Image as ImageIcon, CheckCircle2, XCircle } from 'lucide-react';
import { copyPlainText } from '../utils/clipboard';

const TABLE_NOTE_PLAIN =
  'Nota. Los puntajes corresponden a la escala vigesimal aplicada al cierre del ciclo académico. Adaptado de “Evaluación de competencias comunicativas” (p. 48), por C. Ramírez y L. Paredes, 2022, Revista de Psicología Educativa, 14(2) (https://doi.org/10.0000/rpe.2022.142). ᵃGrupo con acompañamiento semanal. *p < .05.';

const FIGURE_CHART_NOTE_PLAIN =
  'Nota. Tomado de Sample bar graph [Gráfico], por APA Style, 2019, Style and grammar guidelines (https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-figures#bar). Copyright 2019 por American Psychological Association.';

const FIGURE_DIAGRAM_NOTE_PLAIN =
  'Nota. Adaptado de File: Diagrama de flujo Consenso.svg [Diagrama], por Consensus_Flowchart.svg, 2011, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Diagrama_de_flujo_Consenso.svg). Licencia CC-BY-SA-3.0.';

export const TablesFiguresGuideBlock: React.FC = () => {
  const [copiedNote, setCopiedNote] = useState<'table' | 'chart' | 'diagram' | null>(null);

  const handleCopy = async (kind: 'table' | 'chart' | 'diagram', text: string) => {
    const ok = await copyPlainText(text);
    if (ok) {
      setCopiedNote(kind);
      setTimeout(() => setCopiedNote((prev) => (prev === kind ? null : prev)), 2000);
    }
  };

  return (
    <section aria-labelledby="heading-visual-guide" className="space-y-8">
      {/* Header */}
      <div className="space-y-1 border-b border-[var(--color-hairline)] pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green)]">
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>Guía visual paso a paso · APA 7</span>
        </div>
        <h3 id="heading-visual-guide" className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
          Tablas y Figuras: Cómo citar, titular, colocar la imagen y cuándo referenciar
        </h3>
        <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
          En APA 7, una <strong className="text-[var(--color-ink)]">Tabla</strong> organiza datos o texto en filas y columnas, mientras que una <strong className="text-[var(--color-ink)]">Figura</strong> es cualquier otro elemento visual (gráfico, fotografía, imagen, diagrama de flujo, mapa o dibujo).
        </p>
      </div>

      {/* CLEAR DECISION BOX: CUÁNDO SÍ SE REFERENCIA Y CUÁNDO NO */}
      <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-4">
        <h4 className="text-base sm:text-lg font-bold text-[var(--color-ink)]">
          ¿Cuándo se coloca en la Lista de Referencias y cuándo NO?
        </h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* NO */}
          <div className="bg-[#F4F8F5] border-2 border-[var(--color-card-border)] rounded-md p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-unife-green-dark)]">
              <XCircle className="w-5 h-5 text-[var(--color-unife-green)] shrink-0" aria-hidden="true" />
              <span>NO se referencia (ni lleva «Elaboración propia»)</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[var(--color-ink-muted)] leading-relaxed">
              <li>
                <strong className="text-[var(--color-ink)]">1. Tabla o figura propia:</strong> Cuando la diseñaste tú con los resultados de tu propia investigación, tesis o encuesta.
              </li>
              <li>
                <strong className="text-[var(--color-ink)]">2. Qué va en la Nota:</strong> Solo se pone <em className="italic">Nota.</em> si necesitas explicar siglas o valores estadísticos (*<em className="italic">p</em> &lt; .05). <strong className="text-[var(--color-ink)]">Nunca escribas «Fuente: Elaboración propia».</strong>
              </li>
              <li>
                <strong className="text-[var(--color-ink)]">3. En Lista de Referencias:</strong> No agregas ninguna entrada al final del documento.
              </li>
            </ul>
          </div>

          {/* SÍ */}
          <div className="bg-[#FBF6E8] border-2 border-[var(--color-card-border)] rounded-md p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-unife-gold-dark)]">
              <CheckCircle2 className="w-5 h-5 text-[var(--color-unife-gold)] shrink-0" aria-hidden="true" />
              <span>SÍ se referencia (y SÍ lleva Nota de fuente abajo)</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[var(--color-ink-muted)] leading-relaxed">
              <li>
                <strong className="text-[var(--color-ink)]">1. Tomada (copiada igual) de otro autor:</strong> Debajo pones <em className="italic">Nota.</em> Tomado de [Título o descripción], por Autor, Año, Fuente (URL). Y <strong className="text-[var(--color-ink)]">SÍ la incluyes</strong> en la Lista de Referencias.
              </li>
              <li>
                <strong className="text-[var(--color-ink)]">2. Adaptada (modificada o traducida):</strong> Debajo pones <em className="italic">Nota.</em> Adaptado de [Título], por Autor, Año... Y <strong className="text-[var(--color-ink)]">SÍ incluyes</strong> la obra original en Referencias.
              </li>
              <li>
                <strong className="text-[var(--color-ink)]">3. Datos de otra institución (ej. INEI, MINSA):</strong> Si creaste el gráfico usando cifras publicadas por un tercero, citas la fuente en la Nota y <strong className="text-[var(--color-ink)]">SÍ la incluyes</strong> en Referencias.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3 Simple Steps: Citar, Titular, Nota */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green-dark)]">
            <FileText className="w-4 h-4 text-[var(--color-unife-green)]" aria-hidden="true" />
            <span>Paso 1 · Cómo citar en el texto</span>
          </div>
          <p className="text-xs sm:text-[13px] text-[var(--color-ink-muted)] leading-relaxed">
            Anuncia siempre la tabla o figura por su número antes de mostrarla: <strong className="text-[var(--color-ink)]">«Como se observa en la Tabla 1...»</strong> o <strong className="text-[var(--color-ink)]">«... (véase la Figura 2)»</strong>. Si es de otro autor, no pongas su apellido en la mención de la figura si ya lo pones debajo en la Nota (salvo que cites su texto).
          </p>
        </div>

        <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-green-dark)]">
            <Table2 className="w-4 h-4 text-[var(--color-unife-green)]" aria-hidden="true" />
            <span>Paso 2 · Cómo titular arriba</span>
          </div>
          <p className="text-xs sm:text-[13px] text-[var(--color-ink-muted)] leading-relaxed">
            Línea 1: <strong className="text-[var(--color-ink)]">Tabla 1</strong> o <strong className="text-[var(--color-ink)]">Figura 1</strong> en <strong className="text-[var(--color-ink)]">negrita</strong> (a la izquierda).
            <br />
            Línea 2: <em className="italic text-[var(--color-ink)]">Título descriptivo en cursiva</em> y estilo de oración, sin punto final. Nunca va debajo de la imagen.
          </p>
        </div>

        <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-unife-gold-dark)]">
            <ImageIcon className="w-4 h-4 text-[var(--color-unife-gold)]" aria-hidden="true" />
            <span>Paso 3 · Qué poner en la Nota abajo</span>
          </div>
          <p className="text-xs sm:text-[13px] text-[var(--color-ink-muted)] leading-relaxed">
            Comienza con <em className="italic font-semibold text-[var(--color-ink)]">Nota.</em> en cursiva + punto. En la nota de fuente en APA 7 el nombre del autor va en <strong className="text-[var(--color-ink)]">orden normal (N. Apellido)</strong>, seguido del año, título/fuente y enlace entre paréntesis.
          </p>
        </div>
      </div>

      {/* Visual Specimen 1: APA 7 Table + Note Format */}
      <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--color-hairline)] pb-4">
          <div>
            <h4 className="text-base font-bold text-[var(--color-ink)]">
              Ejemplo visual 1: Tabla en APA 7 y formato de Nota al pie
            </h4>
            <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
              Cita en el texto: «En la Tabla 1 se resumen los promedios obtenidos según la modalidad de estudio.»
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('table', TABLE_NOTE_PLAIN)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--color-unife-green-dark)] bg-[var(--color-unife-green-soft)] hover:bg-[#DFECE3] border border-[var(--color-unife-green)]/25 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            {copiedNote === 'table' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--color-unife-green)]" aria-hidden="true" />
                <span>Nota copiada</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copiar ejemplo de Nota</span>
              </>
            )}
          </button>
        </div>

        {/* Authentic APA 7 Table Mockup with labeled parts */}
        <div className="bg-[#FBFDFB] border-2 border-[var(--color-card-border)] rounded-md p-5 sm:p-6 space-y-3 overflow-x-auto">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[var(--color-ink)]">Tabla 1</span>
              <span className="text-[11px] font-mono text-[var(--color-unife-green-dark)]">← Número en negrita</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm italic text-[var(--color-ink)]">
                Promedio de comprensión lectora y pensamiento crítico según modalidad de estudio
              </span>
              <span className="text-[11px] font-mono text-[var(--color-unife-green-dark)]">← Título en cursiva (sin punto)</span>
            </div>
          </div>

          <table className="w-full min-w-[460px] text-left border-collapse text-[13.5px] text-[var(--color-ink)]">
            <thead>
              <tr className="border-t-2 border-b border-[var(--color-ink)]">
                <th className="py-2.5 pr-4 font-semibold">Modalidad</th>
                <th className="py-2.5 px-4 font-semibold text-right">
                  <em className="italic font-normal">n</em>
                </th>
                <th className="py-2.5 px-4 font-semibold text-right">Comprensión lectora</th>
                <th className="py-2.5 pl-4 font-semibold text-right">Pensamiento crítico</th>
              </tr>
            </thead>
            <tbody className="border-b-2 border-[var(--color-ink)] tabular-nums">
              <tr>
                <td className="py-2 pr-4">Presencial</td>
                <td className="py-2 px-4 text-right">120</td>
                <td className="py-2 px-4 text-right">15.4</td>
                <td className="py-2 pl-4 text-right">14.9</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">
                  Semipresencial<sup>a</sup>
                </td>
                <td className="py-2 px-4 text-right">115</td>
                <td className="py-2 px-4 text-right">16.2*</td>
                <td className="py-2 pl-4 text-right">15.8*</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Virtual</td>
                <td className="py-2 px-4 text-right">98</td>
                <td className="py-2 px-4 text-right">14.7</td>
                <td className="py-2 pl-4 text-right">14.3</td>
              </tr>
            </tbody>
          </table>

          {/* Note Format Preview */}
          <div className="pt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--color-ink)] space-y-2">
            <p>
              <em className="italic font-semibold text-[var(--color-unife-green-dark)]">Nota.</em>{' '}
              <span>
                Los puntajes corresponden a la escala vigesimal aplicada al cierre del ciclo académico.
              </span>{' '}
              <span className="text-[var(--color-unife-gold-dark)] font-medium">
                Adaptado de «Evaluación de competencias comunicativas» (p. 48), por C. Ramírez y L. Paredes, 2022,{' '}
                <em className="italic">Revista de Psicología Educativa</em>, <em className="italic">14</em>(2) (https://doi.org/10.0000/rpe.2022.142).
              </span>{' '}
              <span>
                <sup>a</sup>Grupo con acompañamiento semanal.
              </span>{' '}
              <span>
                *<em className="italic">p</em> &lt; .05.
              </span>
            </p>
          </div>
        </div>

        {/* Anatomy of the Note Legend */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="bg-[#F8FAF8] border-2 border-[var(--color-card-border)] rounded p-3 space-y-1">
            <div className="font-semibold text-[var(--color-unife-green-dark)]">1. Encabezado «Nota.»</div>
            <p className="text-[var(--color-ink-muted)] leading-relaxed">
              Siempre empieza con <em className="italic">Nota.</em> en cursiva seguida de punto.
            </p>
          </div>
          <div className="bg-[#F8FAF8] border-2 border-[var(--color-card-border)] rounded p-3 space-y-1">
            <div className="font-semibold text-[var(--color-ink)]">2. Nota general</div>
            <p className="text-[var(--color-ink-muted)] leading-relaxed">
              Aclara abreviaturas o detalles generales antes de citar la fuente.
            </p>
          </div>
          <div className="bg-[#FBF6E8] border-2 border-[var(--color-card-border)] rounded p-3 space-y-1">
            <div className="font-semibold text-[var(--color-unife-gold-dark)]">3. Atribución de fuente</div>
            <p className="text-[var(--color-ink-muted)] leading-relaxed">
              <em className="italic">Tomado de</em> (igual) o <em className="italic">Adaptado de</em> (modificada). Requiere incluir la obra en Referencias.
            </p>
          </div>
          <div className="bg-[#F8FAF8] border-2 border-[var(--color-card-border)] rounded p-3 space-y-1">
            <div className="font-semibold text-[var(--color-ink)]">4. Específica y probabilidad</div>
            <p className="text-[var(--color-ink-muted)] leading-relaxed">
              Notas particulares con letras (<sup>a, b</sup>) y valores de significancia (*<em className="italic">p</em> &lt; .05).
            </p>
          </div>
        </div>
      </div>

      {/* Visual Specimens 2 & 3: Figure (Chart + Diagram/Image) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Figure 1: Bar Graph */}
        <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-hairline)] pb-3">
              <div>
                <h4 className="text-base font-bold text-[var(--color-ink)]">
                  Ejemplo visual 2: Figura (Gráfico estadístico)
                </h4>
                <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                  Cita en el texto: «Como se aprecia en la Figura 1, el uso digital crece por ciclo.»
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('chart', FIGURE_CHART_NOTE_PLAIN)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[var(--color-unife-green-dark)] bg-[var(--color-unife-green-soft)] hover:bg-[#DFECE3] border border-[var(--color-unife-green)]/25 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedNote === 'chart' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--color-unife-green)]" aria-hidden="true" />
                    <span>Copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar Nota</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-[#FBFDFB] border-2 border-[var(--color-card-border)] rounded-md p-4 space-y-3">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[var(--color-ink)]">Figura 1</div>
                <div className="text-sm italic text-[var(--color-ink)]">
                  Frecuencia semanal de uso de fuentes académicas digitales por ciclo
                </div>
              </div>

              <div className="bg-white border border-[var(--color-card-border)] rounded p-3">
                <svg
                  viewBox="0 0 460 180"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Gráfico de barras APA 7 con leyenda integrada"
                >
                  {/* Legend inside figure frame as required by APA 7 */}
                  <rect x="295" y="10" width="142" height="24" fill="#F7F9F7" stroke="#D8E2DB" rx="3" />
                  <rect x="303" y="17" width="10" height="10" fill="#007A33" rx="1" />
                  <text x="318" y="25.5" fontSize="9.5" fill="#14241B">Uso frecuente (≥3 días)</text>

                  <line x1="48" y1="142" x2="435" y2="142" stroke="#14241B" strokeWidth="1.2" />
                  <line x1="48" y1="22" x2="48" y2="142" stroke="#14241B" strokeWidth="1.2" />

                  <line x1="48" y1="112" x2="435" y2="112" stroke="#E4ECE6" strokeWidth="1" />
                  <line x1="48" y1="82" x2="435" y2="82" stroke="#E4ECE6" strokeWidth="1" />
                  <line x1="48" y1="52" x2="435" y2="52" stroke="#E4ECE6" strokeWidth="1" />

                  <text x="40" y="145" textAnchor="end" fontSize="10" fill="#4A5E52">0%</text>
                  <text x="40" y="115" textAnchor="end" fontSize="10" fill="#4A5E52">25%</text>
                  <text x="40" y="85" textAnchor="end" fontSize="10" fill="#4A5E52">50%</text>
                  <text x="40" y="55" textAnchor="end" fontSize="10" fill="#4A5E52">75%</text>

                  <rect x="85" y="96" width="44" height="46" fill="#C69214" rx="2" />
                  <text x="107" y="90" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14241B">38%</text>
                  <text x="107" y="159" textAnchor="middle" fontSize="10.5" fill="#14241B">Ciclo I-II</text>

                  <rect x="180" y="72" width="44" height="70" fill="#007A33" rx="2" />
                  <text x="202" y="66" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14241B">58%</text>
                  <text x="202" y="159" textAnchor="middle" fontSize="10.5" fill="#14241B">Ciclo III-V</text>

                  <rect x="275" y="49" width="44" height="93" fill="#007A33" rx="2" />
                  <text x="297" y="43" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14241B">77%</text>
                  <text x="297" y="159" textAnchor="middle" fontSize="10.5" fill="#14241B">Ciclo VI-VIII</text>

                  <rect x="370" y="34" width="44" height="108" fill="#0A5928" rx="2" />
                  <text x="392" y="28" textAnchor="middle" fontSize="10" fontWeight="600" fill="#14241B">90%</text>
                  <text x="392" y="159" textAnchor="middle" fontSize="10.5" fill="#14241B">Ciclo IX-X</text>
                </svg>
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-ink)]">
                <em className="italic font-semibold text-[var(--color-unife-green-dark)]">Nota.</em>{' '}
                <span className="text-[var(--color-unife-gold-dark)] font-medium">
                  Tomado de <em className="italic">Sample bar graph</em> [Gráfico], por APA Style, 2019,{' '}
                  <em className="italic">Style and grammar guidelines</em> (https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-figures#bar).
                </span>{' '}
                Copyright 2019 por American Psychological Association.
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
            La leyenda del gráfico siempre va <strong className="text-[var(--color-ink)]">dentro</strong> de los bordes de la figura. Como es tomada de APA Style, también se incluye en la Lista de Referencias.
          </p>
        </div>

        {/* Figure 2: Diagram / Visual Image */}
        <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-hairline)] pb-3">
              <div>
                <h4 className="text-base font-bold text-[var(--color-ink)]">
                  Ejemplo visual 3: Figura (Imagen o diagrama)
                </h4>
                <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                  Cita en el texto: «El proceso de validación se detalla en la Figura 2.»
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('diagram', FIGURE_DIAGRAM_NOTE_PLAIN)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[var(--color-unife-green-dark)] bg-[var(--color-unife-green-soft)] hover:bg-[#DFECE3] border border-[var(--color-unife-green)]/25 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedNote === 'diagram' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--color-unife-green)]" aria-hidden="true" />
                    <span>Copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar Nota</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-[#FBFDFB] border-2 border-[var(--color-card-border)] rounded-md p-4 space-y-3">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[var(--color-ink)]">Figura 2</div>
                <div className="text-sm italic text-[var(--color-ink)]">
                  Diagrama de flujo para la validación colaborativa de fuentes
                </div>
              </div>

              {/* Clean schematic flowchart SVG inspired by Manual UNIFÉ p. 33 */}
              <div className="bg-white border border-[var(--color-card-border)] rounded p-3">
                <svg
                  viewBox="0 0 460 180"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Ejemplo visual de diagrama de flujo en formato de Figura APA 7"
                >
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#007A33" />
                    </marker>
                  </defs>

                  {/* Node 1 */}
                  <rect x="145" y="10" width="170" height="32" rx="16" fill="#EEF5F0" stroke="#007A33" strokeWidth="1.4" />
                  <text x="230" y="30" textAnchor="middle" fontSize="11" fontWeight="600" fill="#14241B">1. Selección de fuente</text>

                  {/* Arrow down */}
                  <line x1="230" y1="42" x2="230" y2="68" stroke="#007A33" strokeWidth="1.4" markerEnd="url(#arrow)" />

                  {/* Decision / Middle row */}
                  <rect x="35" y="72" width="155" height="38" rx="4" fill="#FBF6E8" stroke="#C69214" strokeWidth="1.4" />
                  <text x="112.5" y="95" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#14241B">¿Es creación propia?</text>

                  <rect x="270" y="72" width="155" height="38" rx="4" fill="#FBF6E8" stroke="#C69214" strokeWidth="1.4" />
                  <text x="347.5" y="95" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#14241B">¿Es de otro autor?</text>

                  {/* Connectors */}
                  <line x1="190" y1="91" x2="266" y2="91" stroke="#007A33" strokeWidth="1.2" strokeDasharray="3 3" />

                  <line x1="112.5" y1="110" x2="112.5" y2="134" stroke="#007A33" strokeWidth="1.4" markerEnd="url(#arrow)" />
                  <line x1="347.5" y1="110" x2="347.5" y2="134" stroke="#007A33" strokeWidth="1.4" markerEnd="url(#arrow)" />

                  {/* Bottom boxes */}
                  <rect x="25" y="138" width="175" height="32" rx="4" fill="#EEF5F0" stroke="#007A33" strokeWidth="1.3" />
                  <text x="112.5" y="158" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0A5928">NO va en Referencias</text>

                  <rect x="260" y="138" width="175" height="32" rx="4" fill="#007A33" />
                  <text x="347.5" y="158" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">Nota + SÍ va en Referencias</text>
                </svg>
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-ink)]">
                <em className="italic font-semibold text-[var(--color-unife-green-dark)]">Nota.</em>{' '}
                <span className="text-[var(--color-unife-gold-dark)] font-medium">
                  Adaptado de <em className="italic">File: Diagrama de flujo Consenso.svg</em> [Diagrama], por Consensus_Flowchart.svg, 2011, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Diagrama_de_flujo_Consenso.svg).
                </span>{' '}
                Licencia CC-BY-SA-3.0.
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
            Para fotografías, diagramas, mapas o dibujos de internet: coloca <strong className="text-[var(--color-ink)]">Figura N</strong> y título arriba, la imagen en el centro, y la <em className="italic">Nota.</em> con licencia o copyright abajo.
          </p>
        </div>
      </div>
    </section>
  );
};
