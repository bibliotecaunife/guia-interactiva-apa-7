import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  BookmarkPlus,
  ListOrdered,
} from 'lucide-react';
import {
  AuthorMode,
  GeneratorSourceType,
  PersonalAuthor,
  SavedReference,
  TextSegment,
} from '../types/apa';
import {
  copyPlainText,
  copyReferenceList,
  copySegmentsToClipboard,
  segmentsToPlainText,
} from '../utils/clipboard';
import { RichCitationText } from './RichCitationText';

interface CitationGeneratorProps {
  presetSource?: GeneratorSourceType | null;
}

const SOURCE_OPTIONS: { value: GeneratorSourceType; label: string }[] = [
  { value: 'libro', label: 'Libro completo' },
  { value: 'capitulo', label: 'Capítulo de libro editado' },
  { value: 'revista', label: 'Artículo de revista científica' },
  { value: 'revista_completa', label: 'Revista (divulgación, número especial o editorial)' },
  { value: 'tesis', label: 'Tesis (pregrado / posgrado)' },
  { value: 'web', label: 'Página web o sitio web' },
  { value: 'periodico', label: 'Noticia en línea o periódico físico' },
  { value: 'diccionario', label: 'Diccionario o enciclopedia' },
  { value: 'ley', label: 'Ley o norma legal' },
  { value: 'red_social', label: 'Red social (YouTube, TikTok, Facebook, Instagram, X)' },
  { value: 'audiovisual', label: 'Recurso audiovisual o artístico (Partitura, Video, Pintura, Imagen)' },
  { value: 'tabla_figura', label: 'Tabla o figura tomada / adaptada de otra fuente' },
  { value: 'comunicacion_personal', label: 'Cita de cita / Comunicación personal o Entrevista' },
  { value: 'ia', label: 'Inteligencia artificial (ChatGPT, Gemini, Claude)' },
];

const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'setiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

type DateMode = 'year' | 'full' | 'month_year' | 'sf';

interface FormState {
  sourceType: GeneratorSourceType;
  authorMode: AuthorMode;
  authors: PersonalAuthor[];
  corpName: string;
  corpAcronym: string;
  dateMode: DateMode;
  year: string;
  yearSuffix: '' | 'a' | 'b' | 'c';
  month: string;
  day: string;
  title: string;
  // Libro / Capítulo / Diccionario
  edition: string;
  publisher: string;
  bookEditors: string;
  bookTitle: string;
  pages: string;
  // Revista / Periódico / Sitio Web / Diccionario
  journalName: string;
  volume: string;
  issue: string;
  magazineDescriptor: string;
  magazineIsEditor: boolean;
  siteName: string;
  dictionaryName: string;
  // Tesis
  thesisDegree: string;
  thesisPublished: boolean;
  university: string;
  repositoryName: string;
  // Ley
  lawNumberTitle: string;
  officialGazette: string;
  // Red Social
  socialPlatform: 'YouTube' | 'TikTok' | 'Facebook' | 'Instagram' | 'X';
  socialHandle: string;
  socialFormat: string;
  socialIsProfile: boolean;
  retrievalDate: string;
  // Audiovisual
  avSubtype: 'Partitura' | 'Película' | 'Video' | 'Pintura' | 'Fotografía';
  avRole: string;
  avPublisherOrMuseum: string;
  // Tablas y Figuras
  tableFigureKind: 'Imagen de una tabla' | 'Gráfico' | 'Diagrama' | 'Mapa' | 'Dibujo' | 'Figura';
  tableFigureSource: string;
  // Cita de citas y comunicaciones personales
  specialSubtype: 'cita_de_cita' | 'comunicacion';
  originalAuthor: string;
  originalYear: string;
  // IA
  aiVersion: string;
  aiDescriptor: string;
  // Enlace y localizador en cita
  doiOrUrl: string;
  inTextLocator: string;
}

const makeInitialState = (sourceType: GeneratorSourceType = 'libro'): FormState => ({
  sourceType,
  authorMode:
    sourceType === 'ia' ||
    sourceType === 'ley' ||
    sourceType === 'diccionario' ||
    sourceType === 'tabla_figura'
      ? 'corporativo'
      : 'personal',
  authors: [{ id: '1', apellido: '', iniciales: '' }],
  corpName: '',
  corpAcronym: '',
  dateMode:
    sourceType === 'periodico' ||
    sourceType === 'red_social' ||
    sourceType === 'ley' ||
    sourceType === 'comunicacion_personal'
      ? 'full'
      : sourceType === 'revista_completa'
        ? 'month_year'
        : 'year',
  year: '2026',
  yearSuffix: '',
  month: 'marzo',
  day: '15',
  title: '',
  edition: '',
  publisher: '',
  bookEditors: '',
  bookTitle: '',
  pages: '',
  journalName: '',
  volume: '',
  issue: '',
  magazineDescriptor: '',
  magazineIsEditor: false,
  siteName: '',
  dictionaryName: '',
  thesisDegree: 'Tesis de licenciatura',
  thesisPublished: true,
  university: 'Universidad Femenina del Sagrado Corazón',
  repositoryName: 'Repositorio institucional de la Universidad Femenina del Sagrado Corazón',
  lawNumberTitle: '',
  officialGazette: 'Diario Oficial El Peruano',
  socialPlatform: 'YouTube',
  socialHandle: '',
  socialFormat: 'Video',
  socialIsProfile: false,
  retrievalDate: '',
  avSubtype: 'Película',
  avRole: '',
  avPublisherOrMuseum: '',
  tableFigureKind: 'Imagen de una tabla',
  tableFigureSource: '',
  specialSubtype: 'cita_de_cita',
  originalAuthor: '',
  originalYear: '',
  aiVersion: 'versión GPT-4o',
  aiDescriptor: 'Modelo de lenguaje de gran tamaño',
  doiOrUrl: '',
  inTextLocator: '',
});

const PRESET_EXAMPLES: Record<GeneratorSourceType, Partial<FormState>> = {
  libro: {
    authorMode: 'personal',
    authors: [
      { id: '1', apellido: 'Sánchez Tafur', iniciales: 'C.' },
      { id: '2', apellido: 'Luna García', iniciales: 'R. E.' },
    ],
    dateMode: 'year',
    year: '2019',
    title: 'Diccionario básico de educación e inclusión lingüística peruana',
    edition: '',
    publisher: 'Universidad Femenina del Sagrado Corazón',
    doiOrUrl: '',
    inTextLocator: 'p. 42',
  },
  capitulo: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'García Dorado', iniciales: 'M.' }],
    dateMode: 'year',
    year: '2004',
    title: 'Sistemas de comunicación de personas sordociegas',
    bookEditors: 'P. Gómez Viñas y E. Romero Rey (Coords.)',
    bookTitle: 'La sordoceguera. Un análisis multidisciplinar',
    pages: '142-185',
    publisher: 'Organización Nacional de Ciegos Españoles, ONCE',
    doiOrUrl: '',
    inTextLocator: 'p. 150',
  },
  revista_completa: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Carneiro', iniciales: 'M.' }],
    magazineIsEditor: true,
    dateMode: 'month_year',
    month: 'mayo',
    year: '2020',
    title: 'Competencia discursiva en la universidad',
    magazineDescriptor: 'Número especial',
    journalName: 'Revista Educación Superior',
    volume: '12',
    issue: '3',
    pages: '',
    doiOrUrl: 'https://revistas.ejemplo.edu.pe/educacion/v12n3',
    inTextLocator: 'p. 14',
  },
  revista: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Osorio Torres', iniciales: 'J. A.' }],
    dateMode: 'year',
    year: '2019',
    title: '“¡Yo quiero, una diócesis viva!” La primera década de la diócesis de Lurín: 1996-2006',
    journalName: 'Phainomenon',
    volume: '18',
    issue: '1',
    pages: '55-68',
    doiOrUrl: 'http://doi.org/10.33539/phai.v18i1.1373',
    inTextLocator: 'p. 61',
  },
  web: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Martínez', iniciales: 'M.' }],
    dateMode: 'sf',
    year: '',
    yearSuffix: '',
    title: 'Cómo hacer un buen proyecto de tesis con metodología cualitativa',
    siteName: 'Universidad Simón Bolívar',
    retrievalDate: '',
    doiOrUrl: 'http://prof.usb.ve/miguelm/proyectotesis.html',
    inTextLocator: 'párr. 4',
  },
  periodico: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Silva Nole', iniciales: 'L.' }],
    dateMode: 'full',
    day: '15',
    month: 'marzo',
    year: '2013',
    title: 'Cumplí mi sueño de ser abogada',
    journalName: 'El Comercio',
    pages: 'p. A13',
    doiOrUrl: '',
    inTextLocator: 'p. A13',
  },
  diccionario: {
    authorMode: 'corporativo',
    corpName: 'Real Academia Española',
    corpAcronym: 'RAE',
    dateMode: 'year',
    year: '2024',
    title: 'Investigación',
    dictionaryName: 'Diccionario de la lengua española',
    edition: '23.ª ed., versión 23.7',
    publisher: '',
    retrievalDate: '',
    doiOrUrl: 'https://dle.rae.es/investigación',
    inTextLocator: 'definición 1',
  },
  tesis: {
    authorMode: 'personal',
    authors: [
      { id: '1', apellido: 'Márquez Moncada', iniciales: 'C. M.' },
      { id: '2', apellido: 'Méndez del Portal', iniciales: 'M. R.' },
    ],
    dateMode: 'year',
    year: '2018',
    title: 'Impacto de un programa de intervención para el desarrollo del juicio moral en estudiantes de secundaria',
    thesisDegree: 'Tesis de licenciatura',
    thesisPublished: true,
    university: 'Universidad Femenina del Sagrado Corazón',
    repositoryName: 'Repositorio institucional de la Universidad Femenina del Sagrado Corazón',
    doiOrUrl: 'http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/502/MARQUEZ%20Moncada_MENDEZ%20Del%20Portal_2018.pdf?sequence=4&isAllowed=y',
    inTextLocator: 'p. 112',
  },
  ley: {
    authorMode: 'corporativo',
    corpName: 'Congreso de la República del Perú',
    corpAcronym: '',
    dateMode: 'full',
    day: '9',
    month: 'julio',
    year: '2014',
    lawNumberTitle: 'Ley N.° 30220, Ley Universitaria',
    officialGazette: 'Diario Oficial El Peruano',
    doiOrUrl: 'https://www.leyes.congreso.gob.pe/Documentos/Leyes/30220.pdf',
    inTextLocator: 'art. 48',
  },
  red_social: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Rieu', iniciales: 'A.' }],
    socialPlatform: 'Instagram',
    socialHandle: '@andrerieu',
    dateMode: 'full',
    day: '3',
    month: 'diciembre',
    year: '2019',
    title: 'Deeply saddened to hear of Sister Leona’s passing. She was 105 years old and my oldest and biggest fan in Maastricht',
    socialFormat: 'Fotografía',
    socialIsProfile: false,
    doiOrUrl: 'https://www.instagram.com/p/B5nbrD7iDCY/',
    inTextLocator: '',
  },
  audiovisual: {
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Gómez Monteverde', iniciales: 'A.' }],
    avSubtype: 'Película',
    avRole: 'Director',
    dateMode: 'year',
    year: '2006',
    title: 'Bella',
    avPublisherOrMuseum: 'Metanoia Films',
    doiOrUrl: '',
    inTextLocator: '48:10',
  },
  tabla_figura: {
    authorMode: 'corporativo',
    corpName: 'APA Style',
    corpAcronym: '',
    dateMode: 'year',
    year: '2019',
    title: 'Table components',
    tableFigureKind: 'Imagen de una tabla',
    tableFigureSource: 'Style and grammar guidelines',
    doiOrUrl: 'https://apastyle.apa.org/style-grammar-guidelines/tables-figures/tables',
    inTextLocator: 'Tabla 1',
  },
  comunicacion_personal: {
    specialSubtype: 'cita_de_cita',
    originalAuthor: 'Lozano Alcobendas',
    originalYear: '2004',
    authorMode: 'personal',
    authors: [{ id: '1', apellido: 'Cruz-Aldrete', iniciales: 'M.' }],
    dateMode: 'year',
    year: '2017',
    title: 'Gramática de la lengua de señas mexicana y educación inclusiva',
    publisher: 'El Colegio de México',
    doiOrUrl: '',
    inTextLocator: '',
  },
  ia: {
    authorMode: 'corporativo',
    corpName: 'OpenAI',
    corpAcronym: '',
    dateMode: 'year',
    year: '2026',
    title: 'ChatGPT',
    aiVersion: 'versión GPT-4o',
    aiDescriptor: 'Modelo de lenguaje de gran tamaño',
    doiOrUrl: 'https://chat.openai.com',
    inTextLocator: '',
  },
};

function formatInitials(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  return cleaned
    .split(/\s+/)
    .map((part) => (part.endsWith('.') ? part : `${part}.`))
    .join(' ');
}

function formatDateSegment(form: FormState): { refDate: string; citeYear: string } {
  const suffix = form.yearSuffix || '';
  if (form.dateMode === 'sf') {
    const sfLabel = suffix ? `s.f.-${suffix}` : 's.f.';
    return { refDate: sfLabel, citeYear: sfLabel };
  }
  const yr = (form.year.trim() || 's.f.') + suffix;
  if (form.dateMode === 'year') {
    return { refDate: yr, citeYear: yr };
  }
  if (form.dateMode === 'month_year') {
    const m = form.month.trim() || 'enero';
    return { refDate: `${m} de ${yr}`, citeYear: yr };
  }
  const d = form.day.trim() || '1';
  const m = form.month.trim() || 'enero';
  return { refDate: `${d} de ${m} de ${yr}`, citeYear: yr };
}

function buildAuthorString(form: FormState): {
  refAuthor: string;
  citeParentheticalAuthor: string;
  citeNarrativeAuthor: string;
  citeSubsequentParenthetical?: string;
  citeSubsequentNarrative?: string;
} {
  if (form.authorMode === 'sin_autor') {
    const shortTitle = (form.title.trim() || form.lawNumberTitle.trim() || 'Título de la obra')
      .split(/\s+/)
      .slice(0, 4)
      .join(' ');
    return {
      refAuthor: '',
      citeParentheticalAuthor: `“${shortTitle}”`,
      citeNarrativeAuthor: `“${shortTitle}”`,
    };
  }

  if (form.authorMode === 'corporativo') {
    const name = form.corpName.trim() || 'Nombre de la institución';
    const acr = form.corpAcronym.trim();
    const handle =
      form.sourceType === 'red_social' &&
      form.socialHandle.trim() &&
      ['X', 'Instagram', 'TikTok'].includes(form.socialPlatform)
        ? ` [${form.socialHandle.trim().startsWith('@') ? form.socialHandle.trim() : '@' + form.socialHandle.trim()}]`
        : '';

    return {
      refAuthor: `${name}${handle}`,
      citeParentheticalAuthor: acr ? `${name} [${acr}]` : name,
      citeNarrativeAuthor: acr ? `${name} (${acr}` : name, // Special handling below when acronym exists
      citeSubsequentParenthetical: acr || undefined,
      citeSubsequentNarrative: acr || undefined,
    };
  }

  // Personal authors
  const validAuthors = form.authors.filter((a) => a.apellido.trim() !== '');
  if (validAuthors.length === 0) {
    return {
      refAuthor: 'Apellido, N.',
      citeParentheticalAuthor: 'Apellido',
      citeNarrativeAuthor: 'Apellido',
    };
  }

  const formatSingleRef = (a: PersonalAuthor, idx: number): string => {
    const ap = a.apellido.trim();
    const ini = formatInitials(a.iniciales) || 'N.';
    const role =
      form.sourceType === 'audiovisual' && a.rol?.trim()
        ? ` (${a.rol.trim()})`
        : form.sourceType === 'audiovisual' && idx === 0 && form.avRole.trim()
          ? ` (${form.avRole.trim()})`
          : '';
    const handle =
      idx === 0 &&
      form.sourceType === 'red_social' &&
      form.socialHandle.trim() &&
      ['X', 'Instagram', 'TikTok'].includes(form.socialPlatform)
        ? ` [${form.socialHandle.trim().startsWith('@') ? form.socialHandle.trim() : '@' + form.socialHandle.trim()}]`
        : '';
    return `${ap}, ${ini}${role}${handle}`;
  };

  let refAuthor = '';
  if (validAuthors.length === 1) {
    refAuthor = formatSingleRef(validAuthors[0], 0);
  } else if (validAuthors.length <= 20) {
    const formatted = validAuthors.map((a, i) => formatSingleRef(a, i));
    const allButLast = formatted.slice(0, -1).join(', ');
    const last = formatted[formatted.length - 1];
    refAuthor = `${allButLast} y ${last}`;
  } else {
    const first19 = validAuthors.slice(0, 19).map((a, i) => formatSingleRef(a, i)).join(', ');
    const last = formatSingleRef(validAuthors[validAuthors.length - 1], validAuthors.length - 1);
    refAuthor = `${first19}, . . . ${last}`;
  }

  if (form.sourceType === 'revista_completa' && form.magazineIsEditor) {
    refAuthor = `${refAuthor} (${validAuthors.length > 1 ? 'Eds.' : 'Ed.'})`;
  }

  let citeAuthor = '';
  if (validAuthors.length === 1) {
    citeAuthor = validAuthors[0].apellido.trim();
  } else if (validAuthors.length === 2) {
    citeAuthor = `${validAuthors[0].apellido.trim()} y ${validAuthors[1].apellido.trim()}`;
  } else {
    citeAuthor = `${validAuthors[0].apellido.trim()} et al.`;
  }

  return {
    refAuthor,
    citeParentheticalAuthor: citeAuthor,
    citeNarrativeAuthor: citeAuthor,
  };
}

function buildReferenceAndCitations(form: FormState): {
  segments: TextSegment[];
  parenthetical: string;
  narrative: string;
  subsequentParenthetical?: string;
  subsequentNarrative?: string;
} {
  const { refDate, citeYear } = formatDateSegment(form);
  const auth = buildAuthorString(form);
  const url = form.doiOrUrl.trim();
  const locator = form.inTextLocator.trim();
  const locSuffix = locator ? `, ${locator}` : '';

  // Citations
  let parenthetical = '';
  let narrative = '';
  let subsequentParenthetical: string | undefined;
  let subsequentNarrative: string | undefined;

  if (form.sourceType === 'comunicacion_personal') {
    if (form.specialSubtype === 'comunicacion') {
      const validPersonal = form.authors.filter((a) => a.apellido.trim() !== '');
      const personDisplay =
        form.authorMode === 'corporativo'
          ? form.corpName.trim() || 'Nombre del entrevistado o institución'
          : validPersonal.length > 0
            ? validPersonal
                .map((a) => {
                  const ini = formatInitials(a.iniciales);
                  return ini ? `${ini} ${a.apellido.trim()}` : a.apellido.trim();
                })
                .join(' y ')
            : 'N. Apellido';
      const commDate =
        form.dateMode === 'full'
          ? `${form.day.trim() || '18'} de ${form.month.trim() || 'enero'}, ${form.year.trim() || '2026'}`
          : refDate;
      parenthetical = `(${personDisplay}, comunicación personal, ${commDate})`;
      narrative = `${personDisplay} (comunicación personal, ${commDate})`;
    } else {
      const origAuth = form.originalAuthor.trim() || 'Autor original';
      const origYr = form.originalYear.trim();
      const origPart = origYr ? `${origAuth}, ${origYr}` : origAuth;
      const origYearInParen = origYr ? `${origYr}, ` : '';
      const secAuth = auth.citeParentheticalAuthor;
      parenthetical = `(${origPart}, citado por ${secAuth}, ${citeYear}${locSuffix})`;
      narrative = locator
        ? `${origAuth} (${origYearInParen}citado por ${secAuth}, ${citeYear}) ... (${locator})`
        : `${origAuth} (${origYearInParen}citado por ${secAuth}, ${citeYear})`;
    }
  } else if (form.authorMode === 'corporativo' && form.corpAcronym.trim()) {
    const acr = form.corpAcronym.trim();
    const name = form.corpName.trim() || 'Institución';
    parenthetical = `(${name} [${acr}], ${citeYear}${locSuffix})`;
    narrative = locator
      ? `${name} (${acr}, ${citeYear}) ... (${locator})`
      : `${name} (${acr}, ${citeYear})`;
    subsequentParenthetical = `(${acr}, ${citeYear}${locSuffix})`;
    subsequentNarrative = locator ? `${acr} (${citeYear}) ... (${locator})` : `${acr} (${citeYear})`;
  } else if (form.sourceType === 'ley' && form.lawNumberTitle.trim()) {
    const lawShort = form.lawNumberTitle.split(',')[0].trim();
    parenthetical = `(${lawShort}, ${citeYear}${locSuffix})`;
    narrative = locator ? `${lawShort} (${citeYear}) ... (${locator})` : `${lawShort} (${citeYear})`;
  } else {
    parenthetical = `(${auth.citeParentheticalAuthor}, ${citeYear}${locSuffix})`;
    narrative = locator
      ? `${auth.citeNarrativeAuthor} (${citeYear}) ... (${locator})`
      : `${auth.citeNarrativeAuthor} (${citeYear})`;
  }

  // Reference Segments
  const segments: TextSegment[] = [];
  const pushAuthorAndDate = (titleFallback: string, italicizeTitleWhenNoAuthor: boolean) => {
    if (form.authorMode === 'sin_autor') {
      const t = titleFallback;
      segments.push({ text: t, italic: italicizeTitleWhenNoAuthor });
      segments.push({ text: `. (${refDate}). ` });
      return false;
    }
    const cleanAuth = auth.refAuthor.endsWith('.') ? auth.refAuthor : `${auth.refAuthor}.`;
    segments.push({ text: `${cleanAuth} (${refDate}). ` });
    return true;
  };

  switch (form.sourceType) {
    case 'libro': {
      const title = form.title.trim() || 'Título del libro';
      const hasAuthor = pushAuthorAndDate(title, true);
      if (hasAuthor) {
        segments.push({ text: title, italic: true });
        if (form.edition.trim()) {
          segments.push({ text: ` (${form.edition.trim()})` });
        }
        segments.push({ text: '. ' });
      }
      const pub = form.publisher.trim() || 'Nombre de la editorial';
      segments.push({ text: `${pub}.` });
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'capitulo': {
      const capTitle = form.title.trim() || 'Título del capítulo';
      const hasAuthor = pushAuthorAndDate(capTitle, false);
      if (hasAuthor) {
        segments.push({ text: `${capTitle}. ` });
      }
      const eds = form.bookEditors.trim() || 'N. Editor (Ed.)';
      const bTitle = form.bookTitle.trim() || 'Título del libro compilado';
      const pgs = form.pages.trim() ? ` (pp. ${form.pages.trim()})` : '';
      const pub = form.publisher.trim() || 'Nombre de la editorial';
      segments.push({ text: `En ${eds}, ` });
      segments.push({ text: bTitle, italic: true });
      segments.push({ text: `${pgs}. ${pub}.` });
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'revista_completa': {
      const magTitle = form.title.trim() || 'Título del reportaje, editorial o número especial';
      const hasAuthor = pushAuthorAndDate(magTitle, false);
      const desc = form.magazineDescriptor.trim() ? ` [${form.magazineDescriptor.trim()}]` : '';
      if (hasAuthor) {
        segments.push({ text: `${magTitle}${desc}. ` });
      }
      const journal = form.journalName.trim() || 'Nombre de la Revista';
      const vol = form.volume.trim();
      const iss = form.issue.trim();
      const pgs = form.pages.trim();

      segments.push({ text: vol ? `${journal}, ${vol}` : journal, italic: true });
      if (iss) segments.push({ text: `(${iss})` });
      if (pgs) segments.push({ text: `, ${pgs}` });
      segments.push({ text: '.' });
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'revista': {
      const artTitle = form.title.trim() || 'Título del artículo científico';
      const hasAuthor = pushAuthorAndDate(artTitle, false);
      if (hasAuthor) {
        segments.push({ text: `${artTitle}. ` });
      }
      const journal = form.journalName.trim() || 'Nombre de la Revista';
      const vol = form.volume.trim();
      const iss = form.issue.trim();
      const pgs = form.pages.trim();

      segments.push({ text: vol ? `${journal}, ${vol}` : journal, italic: true });
      if (iss) segments.push({ text: `(${iss})` });
      if (pgs) segments.push({ text: `, ${pgs}` });
      segments.push({ text: '.' });
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'web': {
      const webTitle = form.title.trim() || 'Título de la página web';
      const hasAuthor = pushAuthorAndDate(webTitle, true);
      if (hasAuthor) {
        segments.push({ text: webTitle, italic: true });
        segments.push({ text: '. ' });
      }
      const site = form.siteName.trim();
      const sameAsCorp =
        form.authorMode === 'corporativo' &&
        site.toLowerCase() === form.corpName.trim().toLowerCase();
      if (site && !sameAsCorp) {
        segments.push({ text: `${site}.` });
      }
      if (form.retrievalDate.trim() && url) {
        segments.push({
          text: `${site && !sameAsCorp ? ' ' : ''}Recuperado el ${form.retrievalDate.trim()} de ${url}`,
          isUrl: true,
        });
      } else if (url) {
        segments.push({ text: `${site && !sameAsCorp ? ' ' : ''}${url}`, isUrl: true });
      }
      break;
    }

    case 'periodico': {
      const artTitle = form.title.trim() || 'Título de la noticia o artículo';
      const hasAuthor = pushAuthorAndDate(artTitle, false);
      if (hasAuthor) {
        segments.push({ text: `${artTitle}. ` });
      }
      const medium = form.journalName.trim() || 'Nombre del Diario o Medio';
      segments.push({ text: medium, italic: true });
      if (form.pages.trim()) {
        segments.push({ text: `, ${form.pages.trim()}.` });
      } else {
        segments.push({ text: '.' });
      }
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'diccionario': {
      const termTitle = form.title.trim() || 'Término o entrada consultada';
      const dictName = form.dictionaryName.trim() || 'Nombre del diccionario';
      const edText = form.edition.trim() ? ` (${form.edition.trim()})` : '';
      const hasAuthor = pushAuthorAndDate(termTitle, false);
      if (hasAuthor) {
        segments.push({ text: `${termTitle}. ` });
      }
      segments.push({ text: 'En ' });
      segments.push({ text: dictName, italic: true });
      segments.push({ text: `${edText}.` });
      if (form.publisher.trim()) {
        segments.push({ text: ` ${form.publisher.trim()}.` });
      }
      if (form.retrievalDate.trim() && url) {
        segments.push({
          text: ` Recuperado el ${form.retrievalDate.trim()} de ${url}`,
          isUrl: true,
        });
      } else if (url) {
        segments.push({ text: ` ${url}`, isUrl: true });
      }
      break;
    }

    case 'tesis': {
      const tTitle = form.title.trim() || 'Título de la tesis';
      const hasAuthor = pushAuthorAndDate(tTitle, true);
      if (hasAuthor) {
        segments.push({ text: tTitle, italic: true });
      }
      const degree = form.thesisDegree.trim() || 'Tesis de licenciatura';
      const univ = form.university.trim() || 'Universidad Femenina del Sagrado Corazón';
      if (form.thesisPublished) {
        const repo = form.repositoryName.trim() || 'Repositorio institucional';
        segments.push({ text: ` [${degree}, ${univ}]. ${repo}.` });
        if (url) segments.push({ text: ` ${url}`, isUrl: true });
      } else {
        segments.push({ text: ` [${degree} no publicada]. ${univ}.` });
      }
      break;
    }

    case 'ley': {
      const norm = form.lawNumberTitle.trim() || 'Ley N.° XXXX, Denominación de la norma';
      if (form.authorMode === 'sin_autor') {
        segments.push({ text: `${norm}. (${refDate}). ` });
      } else {
        const cleanAuth = auth.refAuthor.endsWith('.') ? auth.refAuthor : `${auth.refAuthor}.`;
        segments.push({ text: `${cleanAuth} (${refDate}). ${norm}. ` });
      }
      if (form.officialGazette.trim()) {
        segments.push({ text: form.officialGazette.trim(), italic: true });
        segments.push({ text: '.' });
      }
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'red_social': {
      const content =
        form.title.trim() || 'Primeras 20 palabras del contenido o título de la publicación';
      const hasAuthor = pushAuthorAndDate(content, true);
      if (hasAuthor) {
        segments.push({ text: content, italic: true });
      }
      const fmt = form.socialFormat.trim() || 'Video';
      segments.push({ text: ` [${fmt}]. ${form.socialPlatform}.` });
      if (form.socialIsProfile && form.retrievalDate.trim() && url) {
        segments.push({ text: ` Recuperado el ${form.retrievalDate.trim()} de ${url}`, isUrl: true });
      } else if (url) {
        segments.push({ text: ` ${url}`, isUrl: true });
      }
      break;
    }

    case 'audiovisual': {
      const avTitle = form.title.trim() || 'Título de la obra';
      const hasAuthor = pushAuthorAndDate(avTitle, true);
      if (hasAuthor) {
        segments.push({ text: avTitle, italic: true });
      }
      segments.push({ text: ` [${form.avSubtype}].` });
      if (form.avPublisherOrMuseum.trim()) {
        segments.push({ text: ` ${form.avPublisherOrMuseum.trim()}.` });
      }
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'tabla_figura': {
      const tfTitle = form.title.trim() || 'Título de la tabla o figura';
      const hasAuthor = pushAuthorAndDate(tfTitle, true);
      if (hasAuthor) {
        segments.push({ text: tfTitle, italic: true });
      }
      segments.push({ text: ` [${form.tableFigureKind}].` });
      if (form.tableFigureSource.trim()) {
        segments.push({ text: ` ${form.tableFigureSource.trim()}.` });
      }
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }

    case 'comunicacion_personal': {
      if (form.specialSubtype === 'comunicacion') {
        segments.push({
          text: 'NO se incluye en la Lista de Referencias. En APA 7 (Manual Dra. Hilda Figueroa, 2021, p. 14), las comunicaciones personales y entrevistas privadas realizadas por ti solo se citan dentro del texto.',
        });
      } else {
        const title = form.title.trim() || 'Título de la fuente secundaria que sí leíste';
        const hasAuthor = pushAuthorAndDate(title, true);
        if (hasAuthor) {
          segments.push({ text: title, italic: true });
          segments.push({ text: '. ' });
        }
        const pub = form.publisher.trim() || 'Editorial o revista de la fuente secundaria';
        segments.push({ text: `${pub}.` });
        if (url) segments.push({ text: ` ${url}`, isUrl: true });
      }
      break;
    }

    case 'ia': {
      const company =
        form.authorMode === 'corporativo'
          ? form.corpName.trim() || 'OpenAI'
          : auth.refAuthor.replace(/\.$/, '');
      const model = form.title.trim() || 'ChatGPT';
      const ver = form.aiVersion.trim() ? ` (${form.aiVersion.trim()})` : '';
      const desc = form.aiDescriptor.trim() || 'Modelo de lenguaje de gran tamaño';
      segments.push({ text: `${company}. (${refDate}). ` });
      segments.push({ text: model, italic: true });
      segments.push({ text: `${ver} [${desc}].` });
      if (url) segments.push({ text: ` ${url}`, isUrl: true });
      break;
    }
  }

  return {
    segments,
    parenthetical,
    narrative,
    subsequentParenthetical,
    subsequentNarrative,
  };
}

export const CitationGenerator: React.FC<CitationGeneratorProps> = ({ presetSource }) => {
  const [form, setForm] = useState<FormState>(() => makeInitialState(presetSource || 'libro'));
  const [savedList, setSavedList] = useState<SavedReference[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (presetSource) {
      setForm((prev) => ({
        ...makeInitialState(presetSource),
        ...(PRESET_EXAMPLES[presetSource] ?? {}),
        sourceType: presetSource,
      }));
    }
  }, [presetSource]);

  const result = useMemo(() => buildReferenceAndCitations(form), [form]);

  const sortedSavedList = useMemo(() => {
    return [...savedList].sort((a, b) => a.sortKey.localeCompare(b.sortKey, 'es'));
  }, [savedList]);

  const handleSourceChange = (nextType: GeneratorSourceType) => {
    const base = makeInitialState(nextType);
    setForm(base);
  };

  const handleLoadExample = () => {
    const preset = PRESET_EXAMPLES[form.sourceType];
    setForm({
      ...makeInitialState(form.sourceType),
      ...preset,
      sourceType: form.sourceType,
    });
  };

  const handleReset = () => {
    setForm(makeInitialState(form.sourceType));
  };

  const handleAddAuthor = () => {
    setForm((prev) => ({
      ...prev,
      authors: [
        ...prev.authors,
        { id: `${Date.now()}-${prev.authors.length}`, apellido: '', iniciales: '' },
      ],
    }));
  };

  const handleRemoveAuthor = (id: string) => {
    setForm((prev) => ({
      ...prev,
      authors: prev.authors.length > 1 ? prev.authors.filter((a) => a.id !== id) : prev.authors,
    }));
  };

  const handleUpdateAuthor = (id: string, field: 'apellido' | 'iniciales', value: string) => {
    setForm((prev) => ({
      ...prev,
      authors: prev.authors.map((a) => (a.id === id ? { ...a, [field]: value } : a)),
    }));
  };

  const triggerCopyFlag = (key: string) => {
    setCopiedId(key);
    setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 2000);
  };

  const handleAddToSaved = () => {
    const plain = segmentsToPlainText(result.segments);
    const sourceLabel =
      SOURCE_OPTIONS.find((s) => s.value === form.sourceType)?.label || 'Referencia';
    const item: SavedReference = {
      id: `${Date.now()}`,
      sortKey: plain.toLowerCase(),
      segments: result.segments,
      parenthetical: result.parenthetical,
      narrative: result.narrative,
      sourceLabel,
    };
    setSavedList((prev) => [...prev, item]);
  };

  const inputClass =
    'w-full px-3 py-2 text-sm bg-white border border-[var(--color-hairline)] rounded-md text-[var(--color-ink)] placeholder:text-[#8A9B90] focus:outline-none focus:border-[var(--color-unife-green)] focus:ring-2 focus:ring-[var(--color-unife-green)]/15';
  const labelClass = 'block text-xs font-semibold text-[var(--color-ink)] mb-1.5';

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="max-w-4xl space-y-2">
          <div className="text-xs font-semibold text-[var(--color-unife-gold-dark)]">
            {form.sourceType === 'ia'
              ? 'Basado en las Normas APA oficiales (apastyle.apa.org)'
              : 'Basado en el Manual de Trabajo de la Dra. Hilda Figueroa (2021)'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] text-balance">
            Generador de Citas y Referencias APA 7
          </h2>
          <p className="text-sm sm:text-[15px] text-[var(--color-ink-muted)] leading-relaxed">
            Completa los datos de tu fuente para obtener automáticamente la referencia final (con cursivas reales y sangría francesa al copiar a Word), la cita parentética y la cita narrativa usando el conector <strong className="text-[var(--color-ink)]">“y”</strong> y el formato de fecha en español.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleLoadExample}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[var(--color-unife-green-dark)] bg-[var(--color-unife-green-soft)] hover:bg-[#DFECE3] border-2 border-[var(--color-unife-green)]/40 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-unife-green)]" aria-hidden="true" />
            Cargar ejemplo real
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[var(--color-ink-muted)] bg-white hover:bg-[#F4F7F4] border-2 border-[var(--color-card-border)] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Limpiar campos
          </button>
        </div>
      </section>

      {/* Main Two-Column Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Form Inputs (7 cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-6">
          {/* 1. Source Type */}
          <div>
            <label htmlFor="gen-source-type" className={labelClass}>
              1. Tipo de fuente bibliográfica
            </label>
            <select
              id="gen-source-type"
              value={form.sourceType}
              onChange={(e) => handleSourceChange(e.target.value as GeneratorSourceType)}
              className={inputClass}
            >
              {SOURCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Authorship */}
          <div className="space-y-4 pt-4 border-t border-[var(--color-hairline)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className={labelClass + ' mb-0'}>
                2. Autoría ({form.sourceType === 'ia' ? 'Empresa creadora' : 'Personal / Institucional'})
              </span>
              <div className="inline-flex items-center gap-1 p-1 bg-[#EEF3EF] rounded-md self-start">
                {(
                  [
                    { id: 'personal', label: 'Autor personal' },
                    { id: 'corporativo', label: 'Corporativo / IA' },
                    { id: 'sin_autor', label: 'Sin autor' },
                  ] as { id: AuthorMode; label: string }[]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, authorMode: mode.id }))}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      form.authorMode === mode.id
                        ? 'bg-white text-[var(--color-unife-green-dark)] font-semibold shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {form.authorMode === 'personal' && (
              <div className="space-y-3">
                <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                  Regla del Manual de Trabajo (2021): Consigna un solo apellido, salvo que el autor use guion o indique dos apellidos en su publicación. Para 3 a 20 autores se listarán todos; si agregas 21 o más, se aplicará automáticamente la elipsis (. . .).
                </p>
                {form.authors.map((author, idx) => (
                  <div
                    key={author.id}
                    className="grid grid-cols-12 gap-2.5 items-center bg-[#F8FAF8] p-3 rounded-md border border-[var(--color-hairline)]"
                  >
                    <div className="col-span-6 sm:col-span-6">
                      <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                        Apellido(s) · Autor {idx + 1}
                      </label>
                      <input
                        type="text"
                        value={author.apellido}
                        onChange={(e) => handleUpdateAuthor(author.id, 'apellido', e.target.value)}
                        placeholder="Ej. Márquez Moncada"
                        className={inputClass}
                      />
                    </div>
                    <div className="col-span-4 sm:col-span-5">
                      <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                        Inicial(es)
                      </label>
                      <input
                        type="text"
                        value={author.iniciales}
                        onChange={(e) => handleUpdateAuthor(author.id, 'iniciales', e.target.value)}
                        placeholder="Ej. H. M."
                        className={inputClass}
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1 flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={() => handleRemoveAuthor(author.id)}
                        disabled={form.authors.length === 1}
                        aria-label={`Eliminar autor ${idx + 1}`}
                        className="p-2 text-[var(--color-ink-muted)] hover:text-red-700 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleAddAuthor}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--color-unife-green-dark)] bg-[var(--color-unife-green-soft)] hover:bg-[#DFECE3] rounded-md transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Agregar otro autor ({form.authors.length})
                </button>
              </div>
            )}

            {form.authorMode === 'corporativo' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label htmlFor="corp-name" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    {form.sourceType === 'ia'
                      ? 'Empresa creadora'
                      : form.sourceType === 'ley'
                        ? 'Entidad emisora o norma'
                        : 'Nombre completo de la institución'}
                  </label>
                  <input
                    id="corp-name"
                    type="text"
                    value={form.corpName}
                    onChange={(e) => setForm((p) => ({ ...p, corpName: e.target.value }))}
                    placeholder={
                      form.sourceType === 'ia'
                        ? 'Ej. OpenAI, Anthropic, Google'
                        : 'Ej. Universidad Femenina del Sagrado Corazón'
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="corp-acr" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Sigla (opcional, solo para citas)
                  </label>
                  <input
                    id="corp-acr"
                    type="text"
                    value={form.corpAcronym}
                    onChange={(e) => setForm((p) => ({ ...p, corpAcronym: e.target.value }))}
                    placeholder="Ej. UNIFÉ"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {form.authorMode === 'sin_autor' && (
              <p className="text-xs text-[var(--color-ink-muted)] bg-[#FBF6E8] border border-[var(--color-unife-gold)]/30 rounded p-3">
                Cuando la fuente carece de autor personal o institucional, el título ocupa el primer lugar en la referencia y se cita entre comillas con sus primeras palabras en el texto.
              </p>
            )}
          </div>

          {/* 3. Fecha */}
          <div className="space-y-3 pt-4 border-t border-[var(--color-hairline)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className={labelClass + ' mb-0'}>3. Fecha de publicación</span>
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF3EF] rounded-md self-start">
                {(
                  [
                    { id: 'year', label: 'Solo año' },
                    { id: 'full', label: 'Día-mes-año' },
                    { id: 'month_year', label: 'Mes y año' },
                    { id: 'sf', label: 'Sin fecha (s.f.)' },
                  ] as { id: DateMode; label: string }[]
                ).map((dm) => (
                  <button
                    key={dm.id}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, dateMode: dm.id }))}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      form.dateMode === dm.id
                        ? 'bg-white text-[var(--color-unife-green-dark)] font-semibold shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {dm.label}
                  </button>
                ))}
              </div>
            </div>

            {form.dateMode !== 'sf' && (
              <div className="grid grid-cols-3 gap-3">
                {form.dateMode === 'full' && (
                  <div>
                    <label htmlFor="date-day" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                      Día
                    </label>
                    <input
                      id="date-day"
                      type="text"
                      value={form.day}
                      onChange={(e) => setForm((p) => ({ ...p, day: e.target.value }))}
                      placeholder="15"
                      className={inputClass}
                    />
                  </div>
                )}
                {(form.dateMode === 'full' || form.dateMode === 'month_year') && (
                  <div>
                    <label htmlFor="date-month" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                      Mes
                    </label>
                    <select
                      id="date-month"
                      value={form.month}
                      onChange={(e) => setForm((p) => ({ ...p, month: e.target.value }))}
                      className={inputClass}
                    >
                      {MONTHS_ES.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label htmlFor="date-year" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Año
                  </label>
                  <input
                    id="date-year"
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                    placeholder="2026"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="date-suffix" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Mismo autor/año (opcional)
                  </label>
                  <select
                    id="date-suffix"
                    value={form.yearSuffix}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, yearSuffix: e.target.value as '' | 'a' | 'b' | 'c' }))
                    }
                    className={inputClass}
                  >
                    <option value="">Sin letra</option>
                    <option value="a">a (1.ª obra A–Z)</option>
                    <option value="b">b (2.ª obra A–Z)</option>
                    <option value="c">c (3.ª obra A–Z)</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 4. Source-specific fields */}
          <div className="space-y-4 pt-4 border-t border-[var(--color-hairline)]">
            <span className={labelClass + ' mb-0'}>4. Datos del título y fuente</span>

            {/* Cita de citas / Comunicación personal */}
            {form.sourceType === 'comunicacion_personal' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({ ...p, specialSubtype: 'cita_de_cita', dateMode: 'year' }))
                    }
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border-2 transition-colors cursor-pointer ${
                      form.specialSubtype === 'cita_de_cita'
                        ? 'bg-[var(--color-unife-green-soft)] border-[var(--color-unife-green)] text-[var(--color-unife-green-dark)]'
                        : 'bg-white border-[var(--color-card-border)] text-[var(--color-ink-muted)]'
                    }`}
                  >
                    Cita de cita (autor original citado en otro autor)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({ ...p, specialSubtype: 'comunicacion', dateMode: 'full' }))
                    }
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border-2 transition-colors cursor-pointer ${
                      form.specialSubtype === 'comunicacion'
                        ? 'bg-[var(--color-unife-green-soft)] border-[var(--color-unife-green)] text-[var(--color-unife-green-dark)]'
                        : 'bg-white border-[var(--color-card-border)] text-[var(--color-ink-muted)]'
                    }`}
                  >
                    Entrevista privada / Comunicación personal
                  </button>
                </div>

                {form.specialSubtype === 'cita_de_cita' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F8FAF8] border-2 border-[var(--color-card-border)] rounded-md p-4">
                    <div>
                      <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                        Apellido del autor original (a quien no leíste directo)
                      </label>
                      <input
                        type="text"
                        value={form.originalAuthor}
                        onChange={(e) => setForm((p) => ({ ...p, originalAuthor: e.target.value }))}
                        placeholder="Ej. Lozano Alcobendas"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                        Año de la obra original (dejar vacío si no figura)
                      </label>
                      <input
                        type="text"
                        value={form.originalYear}
                        onChange={(e) => setForm((p) => ({ ...p, originalYear: e.target.value }))}
                        placeholder="Ej. 2004"
                        className={inputClass}
                      />
                    </div>
                    <p className="sm:col-span-2 text-xs text-[var(--color-ink-muted)] leading-relaxed">
                      En la sección 2 y 3 arriba ingresa los datos del <strong className="text-[var(--color-ink)]">autor secundario que SÍ leíste</strong> (ej. Cruz-Aldrete, 2017). Solo esa obra secundaria irá en tu Lista de Referencias.
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-[var(--color-ink-muted)] bg-[#FBF6E8] border-2 border-[var(--color-unife-gold)]/50 rounded-md p-3.5 leading-relaxed">
                    Ingresa en la sección 2 al entrevistado o interlocutor (ej. Apellido: <em>de la Puente Jiménez</em>, Iniciales: <em>A.</em>) y en la sección 3 la fecha exacta de la conversación. No se incluye en la Lista de Referencias.
                  </p>
                )}
              </div>
            )}

            {/* Title (all except ley and comunicacion_personal in comunicacion mode) */}
            {form.sourceType !== 'ley' &&
              !(form.sourceType === 'comunicacion_personal' && form.specialSubtype === 'comunicacion') && (
              <div>
                <label htmlFor="gen-title" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                  {form.sourceType === 'ia'
                    ? 'Nombre del modelo de IA'
                    : form.sourceType === 'red_social'
                      ? 'Contenido de la publicación (hasta las primeras 20 palabras) o título del video'
                      : form.sourceType === 'capitulo'
                        ? 'Título del capítulo'
                        : form.sourceType === 'diccionario'
                          ? 'Término o entrada consultada (sin cursiva)'
                          : form.sourceType === 'tabla_figura'
                            ? 'Título de la tabla o figura (en cursiva)'
                            : form.sourceType === 'comunicacion_personal'
                              ? 'Título del libro o fuente secundaria que SÍ leíste'
                              : 'Título de la obra, página web o artículo'}
                </label>
                <input
                  id="gen-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder={
                    form.sourceType === 'ia'
                      ? 'Ej. ChatGPT'
                      : form.sourceType === 'diccionario'
                        ? 'Ej. Investigación'
                        : 'Escribe el título en estilo de oración'
                  }
                  className={inputClass}
                />
              </div>
            )}

            {form.sourceType === 'comunicacion_personal' && form.specialSubtype === 'cita_de_cita' && (
              <div>
                <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                  Editorial o revista de la fuente secundaria leída
                </label>
                <input
                  type="text"
                  value={form.publisher}
                  onChange={(e) => setForm((p) => ({ ...p, publisher: e.target.value }))}
                  placeholder="Ej. El Colegio de México"
                  className={inputClass}
                />
              </div>
            )}

            {/* Libro */}
            {form.sourceType === 'libro' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Editorial (sin ciudad ni país)
                  </label>
                  <input
                    type="text"
                    value={form.publisher}
                    onChange={(e) => setForm((p) => ({ ...p, publisher: e.target.value }))}
                    placeholder="Ej. Fondo Editorial UNIFÉ"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Edición o volumen (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.edition}
                    onChange={(e) => setForm((p) => ({ ...p, edition: e.target.value }))}
                    placeholder="Ej. 2.ª ed."
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Capítulo */}
            {form.sourceType === 'capitulo' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Editores o coordinadores del libro
                  </label>
                  <input
                    type="text"
                    value={form.bookEditors}
                    onChange={(e) => setForm((p) => ({ ...p, bookEditors: e.target.value }))}
                    placeholder="Ej. P. Gómez Viñas y E. Romero Rey (Coords.)"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Título del libro completo (en cursiva)
                  </label>
                  <input
                    type="text"
                    value={form.bookTitle}
                    onChange={(e) => setForm((p) => ({ ...p, bookTitle: e.target.value }))}
                    placeholder="Ej. La sordoceguera. Un análisis multidisciplinar"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Rango de páginas del capítulo
                  </label>
                  <input
                    type="text"
                    value={form.pages}
                    onChange={(e) => setForm((p) => ({ ...p, pages: e.target.value }))}
                    placeholder="Ej. 142-185"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Editorial
                  </label>
                  <input
                    type="text"
                    value={form.publisher}
                    onChange={(e) => setForm((p) => ({ ...p, publisher: e.target.value }))}
                    placeholder="Ej. Ariel"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Revista completa / divulgación */}
            {form.sourceType === 'revista_completa' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="col-span-2">
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Nombre de la revista
                  </label>
                  <input
                    type="text"
                    value={form.journalName}
                    onChange={(e) => setForm((p) => ({ ...p, journalName: e.target.value }))}
                    placeholder="Ej. Revista Educación Superior"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Descriptor (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.magazineDescriptor}
                    onChange={(e) => setForm((p) => ({ ...p, magazineDescriptor: e.target.value }))}
                    placeholder="Ej. Número especial / Editorial"
                    className={inputClass}
                  />
                </div>
                <div className="flex items-end pb-1.5">
                  <label className="inline-flex items-center gap-2 text-xs text-[var(--color-ink)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.magazineIsEditor}
                      onChange={(e) => setForm((p) => ({ ...p, magazineIsEditor: e.target.checked }))}
                      className="rounded border-[var(--color-hairline)] text-[var(--color-unife-green)]"
                    />
                    <span>Es editor (Ed.)</span>
                  </label>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Volumen (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.volume}
                    onChange={(e) => setForm((p) => ({ ...p, volume: e.target.value }))}
                    placeholder="12"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Número (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.issue}
                    onChange={(e) => setForm((p) => ({ ...p, issue: e.target.value }))}
                    placeholder="3"
                    className={inputClass}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Páginas (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.pages}
                    onChange={(e) => setForm((p) => ({ ...p, pages: e.target.value }))}
                    placeholder="5-7"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Artículo de Revista */}
            {form.sourceType === 'revista' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="col-span-2 sm:col-span-4">
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Nombre completo de la revista científica
                  </label>
                  <input
                    type="text"
                    value={form.journalName}
                    onChange={(e) => setForm((p) => ({ ...p, journalName: e.target.value }))}
                    placeholder="Ej. Phainomenon"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Volumen
                  </label>
                  <input
                    type="text"
                    value={form.volume}
                    onChange={(e) => setForm((p) => ({ ...p, volume: e.target.value }))}
                    placeholder="18"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Número
                  </label>
                  <input
                    type="text"
                    value={form.issue}
                    onChange={(e) => setForm((p) => ({ ...p, issue: e.target.value }))}
                    placeholder="1"
                    className={inputClass}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Rango de páginas
                  </label>
                  <input
                    type="text"
                    value={form.pages}
                    onChange={(e) => setForm((p) => ({ ...p, pages: e.target.value }))}
                    placeholder="55-68"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Página Web */}
            {form.sourceType === 'web' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Nombre del sitio web (se omite si coincide con el autor)
                  </label>
                  <input
                    type="text"
                    value={form.siteName}
                    onChange={(e) => setForm((p) => ({ ...p, siteName: e.target.value }))}
                    placeholder="Ej. Universidad Marcelino Champagnat"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Fecha de recuperación (solo si cambia continuamente)
                  </label>
                  <input
                    type="text"
                    value={form.retrievalDate}
                    onChange={(e) => setForm((p) => ({ ...p, retrievalDate: e.target.value }))}
                    placeholder="Opcional · Ej. 15 de octubre de 2025"
                    className={inputClass}
                  />
                </div>
                <p className="sm:col-span-2 text-xs text-[var(--color-ink-muted)] bg-[#FBF6E8] border-2 border-[var(--color-card-border)] rounded p-3">
                  Recuerda: en una página web (o portal solo digital como BBC Mundo/CNN), el <em>título de la página</em> va en cursiva y el sitio web sin cursiva. Si es un diario en línea (p. ej. <em>El Mundo</em> o <em>El Comercio</em>), usa la opción «Noticia en línea o periódico físico».
                </p>
              </div>
            )}

            {/* Periódico / Noticia */}
            {form.sourceType === 'periodico' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Nombre del diario (en cursiva, ej. El Mundo, El Comercio)
                  </label>
                  <input
                    type="text"
                    value={form.journalName}
                    onChange={(e) => setForm((p) => ({ ...p, journalName: e.target.value }))}
                    placeholder="Ej. El Mundo / El Comercio"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Página (si es periódico físico impreso, opcional)
                  </label>
                  <input
                    type="text"
                    value={form.pages}
                    onChange={(e) => setForm((p) => ({ ...p, pages: e.target.value }))}
                    placeholder="Ej. p. A13"
                    className={inputClass}
                  />
                </div>
                <p className="sm:col-span-2 text-xs text-[var(--color-ink-muted)] bg-[#FBF6E8] border-2 border-[var(--color-card-border)] rounded p-3">
                  En diarios digitales como <em>El Mundo</em> o <em>El Comercio</em>, el título de la noticia va sin cursiva y el nombre del periódico va en cursiva; en sitios de noticias sin diario impreso (BBC Mundo, CNN), usa «Página web o sitio web».
                </p>
              </div>
            )}

            {/* Diccionario */}
            {form.sourceType === 'diccionario' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Nombre del diccionario o enciclopedia (en cursiva)
                  </label>
                  <input
                    type="text"
                    value={form.dictionaryName}
                    onChange={(e) => setForm((p) => ({ ...p, dictionaryName: e.target.value }))}
                    placeholder="Ej. Diccionario de la lengua española"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Edición o versión (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.edition}
                    onChange={(e) => setForm((p) => ({ ...p, edition: e.target.value }))}
                    placeholder="Ej. 23.ª ed., versión 23.7"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Editorial (si es diccionario impreso, opcional)
                  </label>
                  <input
                    type="text"
                    value={form.publisher}
                    onChange={(e) => setForm((p) => ({ ...p, publisher: e.target.value }))}
                    placeholder="Ej. Ariel"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Fecha de recuperación (solo si es s.f. en línea)
                  </label>
                  <input
                    type="text"
                    value={form.retrievalDate}
                    onChange={(e) => setForm((p) => ({ ...p, retrievalDate: e.target.value }))}
                    placeholder="Opcional · Ej. 15 de octubre de 2025"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Tesis */}
            {form.sourceType === 'tesis' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Grado académico
                  </label>
                  <select
                    value={form.thesisDegree}
                    onChange={(e) => setForm((p) => ({ ...p, thesisDegree: e.target.value }))}
                    className={inputClass}
                  >
                    <option value="Tesis de bachiller">Tesis de bachiller</option>
                    <option value="Tesis de licenciatura">Tesis de licenciatura</option>
                    <option value="Tesis de maestría">Tesis de maestría</option>
                    <option value="Tesis doctoral">Tesis doctoral</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Estado de publicación
                  </label>
                  <select
                    value={form.thesisPublished ? 'publicada' : 'no_publicada'}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, thesisPublished: e.target.value === 'publicada' }))
                    }
                    className={inputClass}
                  >
                    <option value="publicada">Publicada en repositorio o base de datos</option>
                    <option value="no_publicada">No publicada (solo archivo biblioteca)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Universidad que otorga el grado
                  </label>
                  <input
                    type="text"
                    value={form.university}
                    onChange={(e) => setForm((p) => ({ ...p, university: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                {form.thesisPublished && (
                  <div>
                    <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                      Nombre del repositorio o base de datos
                    </label>
                    <input
                      type="text"
                      value={form.repositoryName}
                      onChange={(e) => setForm((p) => ({ ...p, repositoryName: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Leyes */}
            {form.sourceType === 'ley' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Número y denominación oficial de la norma (sin cursiva)
                  </label>
                  <input
                    type="text"
                    value={form.lawNumberTitle}
                    onChange={(e) => setForm((p) => ({ ...p, lawNumberTitle: e.target.value }))}
                    placeholder="Ej. Ley N.° 30220, Ley Universitaria"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Diario oficial o fuente de publicación
                  </label>
                  <input
                    type="text"
                    value={form.officialGazette}
                    onChange={(e) => setForm((p) => ({ ...p, officialGazette: e.target.value }))}
                    placeholder="Ej. Diario Oficial El Peruano"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Redes sociales */}
            {form.sourceType === 'red_social' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Plataforma
                  </label>
                  <select
                    value={form.socialPlatform}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        socialPlatform: e.target.value as FormState['socialPlatform'],
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="YouTube">YouTube</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Instagram">Instagram</option>
                    <option value="X">X (Twitter)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Usuario @handle (para X, Instagram, TikTok)
                  </label>
                  <input
                    type="text"
                    value={form.socialHandle}
                    onChange={(e) => setForm((p) => ({ ...p, socialHandle: e.target.value }))}
                    placeholder="Ej. @andrerieu"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Descriptor entre corchetes
                  </label>
                  <input
                    type="text"
                    value={form.socialFormat}
                    onChange={(e) => setForm((p) => ({ ...p, socialFormat: e.target.value }))}
                    placeholder="Ej. Video, Tuit, Fotografía, Página de Facebook"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Tipo de enlace social
                  </label>
                  <select
                    value={form.socialIsProfile ? 'perfil' : 'post'}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, socialIsProfile: e.target.value === 'perfil' }))
                    }
                    className={inputClass}
                  >
                    <option value="post">Publicación puntual (sin "Recuperado")</option>
                    <option value="perfil">Perfil o página continua (con fecha de recuperación)</option>
                  </select>
                </div>
                {form.socialIsProfile && (
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                      Fecha de recuperación (solo perfiles continuos)
                    </label>
                    <input
                      type="text"
                      value={form.retrievalDate}
                      onChange={(e) => setForm((p) => ({ ...p, retrievalDate: e.target.value }))}
                      placeholder="Ej. 8 de enero de 2020"
                      className={inputClass}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Audiovisual */}
            {form.sourceType === 'audiovisual' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Tipo de recurso
                  </label>
                  <select
                    value={form.avSubtype}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        avSubtype: e.target.value as FormState['avSubtype'],
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="Película">Película</option>
                    <option value="Video">Video / Charla TED</option>
                    <option value="Partitura">Partitura</option>
                    <option value="Pintura">Pintura</option>
                    <option value="Fotografía">Fotografía / Imagen</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Rol creativo (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.avRole}
                    onChange={(e) => setForm((p) => ({ ...p, avRole: e.target.value }))}
                    placeholder="Ej. Director, Productor"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Productora, museo o archivo
                  </label>
                  <input
                    type="text"
                    value={form.avPublisherOrMuseum}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, avPublisherOrMuseum: e.target.value }))
                    }
                    placeholder="Ej. Metanoia Films / MALI, Lima"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Tablas y Figuras */}
            {form.sourceType === 'tabla_figura' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Tipo visual entre corchetes
                  </label>
                  <select
                    value={form.tableFigureKind}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        tableFigureKind: e.target.value as FormState['tableFigureKind'],
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="Imagen de una tabla">Imagen de una tabla</option>
                    <option value="Gráfico">Gráfico</option>
                    <option value="Diagrama">Diagrama</option>
                    <option value="Mapa">Mapa</option>
                    <option value="Dibujo">Dibujo</option>
                    <option value="Figura">Figura</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Sitio web, institución o libro fuente
                  </label>
                  <input
                    type="text"
                    value={form.tableFigureSource}
                    onChange={(e) => setForm((p) => ({ ...p, tableFigureSource: e.target.value }))}
                    placeholder="Ej. Style and grammar guidelines"
                    className={inputClass}
                  />
                </div>
                <p className="sm:col-span-2 text-xs text-[var(--color-ink-muted)] bg-[#FBF6E8] border border-[var(--color-unife-gold)]/30 rounded p-3">
                  Recuerda colocar al pie de la tabla o figura: <em>Nota.</em> Tomado de (o Adaptado de) {form.title.trim() || 'Título'}, por Autor, Año (URL). Si la tabla o figura es de elaboración propia con datos propios, no requiere nota de fuente ni referencia.
                </p>
              </div>
            )}

            {/* IA */}
            {form.sourceType === 'ia' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Versión del modelo
                  </label>
                  <input
                    type="text"
                    value={form.aiVersion}
                    onChange={(e) => setForm((p) => ({ ...p, aiVersion: e.target.value }))}
                    placeholder="Ej. versión GPT-4o"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Descriptor entre corchetes
                  </label>
                  <input
                    type="text"
                    value={form.aiDescriptor}
                    onChange={(e) => setForm((p) => ({ ...p, aiDescriptor: e.target.value }))}
                    placeholder="Modelo de lenguaje de gran tamaño"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* DOI / URL + In-text locator */}
            {!(form.sourceType === 'comunicacion_personal' && form.specialSubtype === 'comunicacion') && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="sm:col-span-2">
                  <label htmlFor="gen-url" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    DOI o URL completa (sin punto final)
                  </label>
                  <input
                    id="gen-url"
                    type="url"
                    value={form.doiOrUrl}
                    onChange={(e) => setForm((p) => ({ ...p, doiOrUrl: e.target.value }))}
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="gen-locator" className="block text-[11px] text-[var(--color-ink-muted)] mb-1">
                    Página / párr. / min (cita)
                  </label>
                  <input
                    id="gen-locator"
                    type="text"
                    value={form.inTextLocator}
                    onChange={(e) => setForm((p) => ({ ...p, inTextLocator: e.target.value }))}
                    placeholder="Ej. p. 45 / párr. 3"
                    className={inputClass}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Preview & Saved List (5 cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-36">
          {/* Live Reference Output */}
          <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-hairline)] pb-3">
              <h3 className="text-lg font-bold text-[var(--color-ink)]">
                Vista previa en APA 7
              </h3>
              <span className="text-xs text-[var(--color-unife-green-dark)] font-medium">
                Tiempo real
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Referencia bibliográfica final
              </div>
              <div className="bg-[#F9FBF9] border-2 border-[var(--color-card-border)] rounded-md p-4 text-[15px] leading-7 text-[var(--color-ink)] apa-hanging-indent break-words">
                <RichCitationText segments={result.segments} />
              </div>
            </div>

            {!(form.sourceType === 'comunicacion_personal' && form.specialSubtype === 'comunicacion') && (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copySegmentsToClipboard(result.segments);
                    if (ok) triggerCopyFlag('live-ref');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    copiedId === 'live-ref'
                      ? 'bg-[var(--color-unife-green)] text-white'
                      : 'bg-[var(--color-unife-green)] hover:bg-[var(--color-unife-green-dark)] text-white'
                  }`}
                >
                  {copiedId === 'live-ref' ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Referencia copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar referencia</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleAddToSaved}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[var(--color-unife-green-dark)] bg-[var(--color-unife-green-soft)] hover:bg-[#DFECE3] border-2 border-[var(--color-unife-green)]/40 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Guardar en mi lista</span>
                </button>
              </div>
            )}

            {/* In-Text Citations */}
            <div className="space-y-3 pt-4 border-t border-[var(--color-hairline)]">
              <div className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Citas en el texto
              </div>

              <div className="bg-[#FBFDFB] border-2 border-[var(--color-card-border)] rounded-md p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[var(--color-unife-green-dark)]">
                    Cita parentética {result.subsequentParenthetical ? '(1.ª mención)' : ''}
                  </div>
                  <div className="text-sm font-medium text-[var(--color-ink)] break-words mt-0.5">
                    {result.parenthetical}
                  </div>
                  {result.subsequentParenthetical && (
                    <div className="text-xs text-[var(--color-ink-muted)] mt-1">
                      Menciones siguientes: {result.subsequentParenthetical}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyPlainText(result.parenthetical);
                    if (ok) triggerCopyFlag('live-par');
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium text-[var(--color-unife-green-dark)] bg-white hover:bg-[var(--color-unife-green-soft)] border border-[var(--color-card-border)] rounded shrink-0 cursor-pointer"
                >
                  {copiedId === 'live-par' ? 'Copiada' : 'Copiar'}
                </button>
              </div>

              <div className="bg-[#FBFDFB] border-2 border-[var(--color-card-border)] rounded-md p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[var(--color-unife-gold-dark)]">
                    Cita narrativa {result.subsequentNarrative ? '(1.ª mención)' : ''}
                  </div>
                  <div className="text-sm font-medium text-[var(--color-ink)] break-words mt-0.5">
                    {result.narrative}
                  </div>
                  {result.subsequentNarrative && (
                    <div className="text-xs text-[var(--color-ink-muted)] mt-1">
                      Menciones siguientes: {result.subsequentNarrative}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyPlainText(result.narrative);
                    if (ok) triggerCopyFlag('live-nar');
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium text-[var(--color-unife-green-dark)] bg-white hover:bg-[var(--color-unife-green-soft)] border border-[var(--color-card-border)] rounded shrink-0 cursor-pointer"
                >
                  {copiedId === 'live-nar' ? 'Copiada' : 'Copiar'}
                </button>
              </div>
            </div>
          </div>

          {/* Saved Alphabetical Reference List */}
          <div className="bg-white border-2 border-[var(--color-card-border)] rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ListOrdered className="w-4 h-4 text-[var(--color-unife-green)]" aria-hidden="true" />
                <h4 className="text-base font-bold text-[var(--color-ink)] tabular-nums">
                  Mi Lista de Referencias ({sortedSavedList.length})
                </h4>
              </div>

              {sortedSavedList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSavedList([])}
                  className="text-xs text-[var(--color-ink-muted)] hover:text-red-700 cursor-pointer"
                >
                  Vaciar
                </button>
              )}
            </div>

            {sortedSavedList.length === 0 ? (
              <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed bg-[#F8FAF8] border border-dashed border-[var(--color-hairline)] rounded-md p-4">
                Aún no has guardado referencias. Haz clic en “Guardar en mi lista” para ir armando tu lista de referencias ordenada alfabéticamente de forma automática.
              </p>
            ) : (
              <>
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {sortedSavedList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#F9FBF9] border-2 border-[var(--color-card-border)] rounded-md p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--color-ink-muted)]">
                        <span>{item.sourceLabel}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setSavedList((prev) => prev.filter((entry) => entry.id !== item.id))
                          }
                          aria-label="Eliminar referencia de la lista"
                          className="text-[var(--color-ink-muted)] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs leading-relaxed text-[var(--color-ink)] apa-hanging-indent break-words">
                        <RichCitationText segments={item.segments} />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyReferenceList(sortedSavedList.map((i) => i.segments));
                    if (ok) triggerCopyFlag('saved-list');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[var(--color-unife-green)] hover:bg-[var(--color-unife-green-dark)] rounded-md transition-colors cursor-pointer"
                >
                  {copiedId === 'saved-list' ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Lista alfabética copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar lista completa (orden alfabético)</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
