export type TabId =
  | 'libros'
  | 'revista'
  | 'articulos'
  | 'tesis'
  | 'web'
  | 'noticias'
  | 'diccionario'
  | 'leyes'
  | 'redes'
  | 'audiovisual'
  | 'citas_especiales'
  | 'tablas_figuras'
  | 'ia'
  | 'generador';

export interface TextSegment {
  text: string;
  italic?: boolean;
  isUrl?: boolean;
}

export interface InTextExample {
  id: 'corta' | 'bloque' | 'parafrasis';
  label: string;
  ruleBadge: string;
  description: string;
  parenthetical: {
    prefix?: string;
    quoteOrText: string;
    citation: string;
    suffix?: string;
    note: string;
  };
  narrative: {
    leadIn: string;
    quoteOrText: string;
    citationSuffix: string;
    suffix?: string;
    note: string;
  };
}

export interface AuthorRuleRow {
  countLabel: string;
  ruleSummary: string;
  parentheticalCitation: string;
  narrativeCitation: string;
  referenceExample: TextSegment[];
  additionalReferences?: TextSegment[][];
}

export interface FormulaToken {
  label: string;
  template: string;
  italic?: boolean;
  punctuationAfter?: string;
  detail: string;
}

export interface ReferenceExample {
  subtype: string;
  note?: string;
  segments: TextSegment[];
  additionalReferences?: TextSegment[][];
  inTextParenthetical: string;
  inTextNarrative: string;
}

export interface SourceGuideData {
  id: Exclude<TabId, 'generador'>;
  title: string;
  shortTitle: string;
  sourceAttribution: string;
  subtitle: string;
  calloutNote: string;
  inTextExamples: InTextExample[];
  authorRules: AuthorRuleRow[];
  formula: {
    summaryLabel: string;
    tokens: FormulaToken[];
    visualRules: string[];
  };
  referenceExamples: ReferenceExample[];
  extraGuidance?: {
    title: string;
    items: { heading: string; detail: string }[];
  };
}

export type GeneratorSourceType =
  | 'libro'
  | 'capitulo'
  | 'revista_completa'
  | 'revista'
  | 'web'
  | 'periodico'
  | 'diccionario'
  | 'tesis'
  | 'ley'
  | 'red_social'
  | 'audiovisual'
  | 'tabla_figura'
  | 'comunicacion_personal'
  | 'ia';

export type AuthorMode = 'personal' | 'corporativo' | 'sin_autor';

export interface PersonalAuthor {
  id: string;
  apellido: string;
  iniciales: string;
  rol?: string;
}

export interface SavedReference {
  id: string;
  sortKey: string;
  segments: TextSegment[];
  parenthetical: string;
  narrative: string;
  sourceLabel: string;
}
