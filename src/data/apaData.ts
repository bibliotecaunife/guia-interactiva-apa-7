import { SourceGuideData } from '../types/apa';

const MANUAL_UNIFE_ATTRIBUTION = 'Basado en el Manual de Trabajo de la Dra. Hilda Figueroa (2021)';
const APA_OFFICIAL_ATTRIBUTION = 'Basado en las Normas APA oficiales (apastyle.apa.org)';

export const SOURCE_GUIDES: SourceGuideData[] = [
  // ===========================================================================
  // 1. LIBROS
  // ===========================================================================
  {
    id: 'libros',
    title: 'Libros y Capítulos de Libro',
    shortTitle: 'Libros',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Citación y referenciación de libros impresos, libros electrónicos, obras editadas, capítulos de libro y obras clásicas.',
    calloutNote:
      'En APA 7 se omite la ciudad o país de publicación. Se mantiene el uso de un solo apellido salvo que el autor especifique dos apellidos mediante guion o en el recuadro "cómo citar" de su obra, empleando siempre el conector "y" en español.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Se incorpora dentro del párrafo entre comillas dobles. Se anota autor, año y número de página (p. o pp.). El punto final se coloca después del paréntesis.',
        parenthetical: {
          prefix: 'La formación cognitiva demuestra que ',
          quoteOrText:
            '“concepto e imagen estarían, al principio, en oposición, y explicar sus fuentes y su acción solidaria en el desarrollo humano sería un desafío para la investigación psicológica”',
          citation: ' (Dongo Montoya, 2011, p. 57).',
          note: 'El punto va fuera de las comillas y al cierre del paréntesis.',
        },
        narrative: {
          leadIn: 'Según Dongo Montoya (2011), los términos ',
          quoteOrText:
            '“concepto e imagen estarían, al principio, en oposición, y explicar sus fuentes y su acción solidaria en el desarrollo humano sería un desafío para la investigación psicológica”',
          citationSuffix: ' (p. 57).',
          note: 'El autor y el año se integran en la redacción; la página queda al final entre paréntesis.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Se despliega en un párrafo independiente con sangría izquierda de 1.27 cm (0.5 pulgadas), sin comillas y a doble espacio. El punto final precede al paréntesis.',
        parenthetical: {
          prefix: 'Sobre el acompañamiento terapéutico familiar se sostiene lo siguiente:',
          quoteOrText:
            'Sobre este aspecto resulta fundamental la intervención con las familias, por el papel principal que ésta desarrolla, como amortiguadora del impacto que la discapacidad o enfermedad incapacitante tiene sobre la persona, como facilitadora del proceso de adaptación a la dependencia, como proveedora de cuidados y apoyo, como promotora de salud, bienestar, autonomía y autoestima.',
          citation: ' (Ortiz Muñóz, 2007, p. 96)',
          note: 'Sin comillas. El punto final va antes del paréntesis y no se coloca punto después.',
        },
        narrative: {
          leadIn:
            'Al respecto, Ortiz Muñóz (2007) explica la relevancia del entorno cercano en los procesos de rehabilitación:',
          quoteOrText:
            'Sobre este aspecto resulta fundamental la intervención con las familias, por el papel principal que ésta desarrolla, como amortiguadora del impacto que la discapacidad o enfermedad incapacitante tiene sobre la persona, como facilitadora del proceso de adaptación a la dependencia, como proveedora de cuidados y apoyo, como promotora de salud, bienestar, autonomía y autoestima.',
          citationSuffix: ' (p. 96)',
          note: 'Si el bloque tiene más de un párrafo, la primera línea del segundo párrafo lleva sangría adicional de 1.27 cm.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Idea con palabras propias',
        description:
          'Se expresa la idea del autor con redacción propia sin comillas. Aunque la página no es obligatoria en paráfrasis, se recomienda incluirla en textos extensos.',
        parenthetical: {
          quoteOrText:
            'La búsqueda de sentido constituye una motivación primaria del ser humano que le permite afrontar situaciones adversas mediante la responsabilidad personal',
          citation: ' (Frankl, 1998).',
          note: 'Se puede agregar (Frankl, 1998, p. 102) para facilitar la ubicación exacta en libros extensos.',
        },
        narrative: {
          leadIn: 'Frankl (1998) sostiene que ',
          quoteOrText:
            'la búsqueda de sentido constituye una motivación primaria del ser humano que le permite afrontar situaciones adversas mediante la responsabilidad personal.',
          citationSuffix: '',
          note: 'En paráfrasis narrativa continua dentro del mismo párrafo no es necesario repetir la cita si el contexto es inequívoco.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor',
        ruleSummary: 'Apellido en cita; Apellido, Inicial(es). en referencia.',
        parentheticalCitation: '(García Vilcapoma, 2004)',
        narrativeCitation: 'García Vilcapoma (2004)',
        referenceExample: [
          { text: 'García Vilcapoma, G. (2004). ' },
          { text: 'Manual de algoritmos', italic: true },
          { text: '. Universidad Femenina del Sagrado Corazón.' },
        ],
      },
      {
        countLabel: '2 autores',
        ruleSummary: 'Se nombran ambos apellidos unidos por "y" en español (cita y referencia).',
        parentheticalCitation: '(Guerra Martinière y Leiva Viacava, 2001)',
        narrativeCitation: 'Guerra Martinière y Leiva Viacava (2001)',
        referenceExample: [
          { text: 'Guerra Martinière, M. y Leiva Viacava, L. (2001). ' },
          { text: 'Historia de la educación peruana en la República, 1821-1876', italic: true },
          { text: '. Biblioteca Nacional del Perú, Fondo Editorial Universidad Femenina del Sagrado Corazón.' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary:
          'En el texto se usa "et al." desde la 1.ª mención. En la referencia se incluyen todos hasta 20, con "y" antes del último.',
        parentheticalCitation: '(Bazán Gayoso et al., 2013)',
        narrativeCitation: 'Bazán Gayoso et al. (2013)',
        referenceExample: [
          {
            text: 'Bazán Gayoso, E., Calcín Figueroa, E., Caviglia Marconi, A., Condori Cutimbo, R., Elgegren Reátegui, F., Pérez Momba, W. y Reluz Barturén, F. (2013). ',
          },
          { text: 'Dimensiones de la persona', italic: true },
          { text: '. Universidad Femenina del Sagrado Corazón.' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary:
          'En el texto se usa "et al.". En la referencia se listan los primeros 19 autores, luego "..." y el último autor (sin "y").',
        parentheticalCitation: '(Arias et al., 2021)',
        narrativeCitation: 'Arias et al. (2021)',
        referenceExample: [
          {
            text: 'Arias, D., Ramos, T., Postigo, J., Cangalalaya, L., Mendoza, C., Torres, E., Paredes, F., Flores, C., Castro, M., Quispe, A., Salas, R., Medina, J., Vega, P., Ortiz, L., Reyes, S., Luna, V., Díaz, K., Navarro, F., Silva, B., . . . Gómez, M. (2021). ',
          },
          { text: 'Compendio interdisciplinario de metodología', italic: true },
          { text: '. Fondo Editorial Universitario.' },
        ],
      },
      {
        countLabel: 'Autor corporativo',
        ruleSummary:
          'Primera mención incluye sigla entre corchetes; siguientes solo sigla. En la referencia va el nombre completo.',
        parentheticalCitation: '1.ª: (Real Academia Española [RAE], 2018) · Sig.: (RAE, 2018)',
        narrativeCitation: '1.ª: Real Academia Española (RAE, 2018) · Sig.: RAE (2018)',
        referenceExample: [
          { text: 'Real Academia Española. (2018). ' },
          { text: 'Libro de estilo de la lengua española según la norma panhispánica', italic: true },
          { text: '. Espasa.' },
        ],
      },
      {
        countLabel: '2 autores de distintos libros en una cita',
        ruleSummary:
          'Se ordenan alfabéticamente por apellido y se separan con punto y coma (;). En Referencias van en entradas separadas.',
        parentheticalCitation: '(Frankl, 1998; García Vilcapoma, 2004)',
        narrativeCitation: 'Frankl (1998) y García Vilcapoma (2004)',
        referenceExample: [
          { text: 'Frankl, V. (1998). ' },
          { text: 'El hombre en busca de sentido', italic: true },
          { text: '. Herder.' },
        ],
        additionalReferences: [
          [
            { text: 'García Vilcapoma, G. (2004). ' },
            { text: 'Manual de algoritmos', italic: true },
            { text: '. Universidad Femenina del Sagrado Corazón.' },
          ],
        ],
      },
      {
        countLabel: 'Mismo autor en un mismo año (a, b, c)',
        ruleSummary:
          'Se asignan letras minúsculas a, b, c pegadas al año siguiendo el orden alfabético del título de cada obra.',
        parentheticalCitation: '(Martínez, 2006a) · juntas: (Martínez, 2006a, 2006b)',
        narrativeCitation: 'Martínez (2006a) · juntas: Martínez (2006a, 2006b)',
        referenceExample: [
          { text: 'Martínez, M. (2006a). La investigación cualitativa (síntesis conceptual). ' },
          { text: 'Revista de Investigación en Psicología, 9', italic: true },
          { text: '(1), 123-146.' },
        ],
        additionalReferences: [
          [
            { text: 'Martínez, M. (2006b). Validez y confiabilidad en la metodología cualitativa. ' },
            { text: 'Paradigma, 27', italic: true },
            { text: '(2), 7-33.' },
          ],
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para libro completo (impreso o digital)',
      tokens: [
        {
          label: 'Autor(es)',
          template: 'Apellido, N. y Apellido, N.',
          punctuationAfter: ' ',
          detail: 'Un apellido (salvo indicación del autor con guion o "cómo citar"). Conector "y" en español.',
        },
        {
          label: 'Año',
          template: '(2020)',
          punctuationAfter: '. ',
          detail: 'Año de publicación entre paréntesis seguido de punto.',
        },
        {
          label: 'Título del libro',
          template: 'Título del libro (2.ª ed.)',
          italic: true,
          punctuationAfter: '. ',
          detail: 'En cursiva. Mayúscula solo en la primera palabra del título, del subtítulo y nombres propios. Edición sin cursiva entre paréntesis.',
        },
        {
          label: 'Editorial',
          template: 'Nombre de la editorial',
          punctuationAfter: '.',
          detail: 'Se omite la ciudad o país. Si tiene DOI o URL libre, se añade al final sin punto.',
        },
        {
          label: 'DOI o URL (si aplica)',
          template: ' https://doi.org/10.xxxx',
          detail: 'Formato hipervínculo completo sin prefijo "DOI:" ni punto final.',
        },
      ],
      visualRules: [
        'El título del libro completo va en cursiva; en capítulos de libro editado, la cursiva va únicamente en el título del libro (no en el título del capítulo).',
        'Los datos adicionales como edición (2.ª ed.), volumen (Vol. 2) o traductores (Trad. J. Benites) van entre paréntesis y sin cursiva.',
        'Ya no se incluye la ciudad ni el país de la editorial, ni la plataforma del e-book (Kindle, etc.).',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Libro completo (un autor)',
        segments: [
          { text: 'Frankl, V. (1998). ' },
          { text: 'El hombre en busca de sentido', italic: true },
          { text: '. Herder.' },
        ],
        inTextParenthetical: '(Frankl, 1998)',
        inTextNarrative: 'Frankl (1998)',
      },
      {
        subtype: 'Libro con dos autores',
        segments: [
          { text: 'Sánchez Tafur, C. y Luna García, R. E. (2019). ' },
          { text: 'Diccionario básico de educación e inclusión lingüística peruana', italic: true },
          { text: '. Universidad Femenina del Sagrado Corazón.' },
        ],
        inTextParenthetical: '(Sánchez Tafur y Luna García, 2019)',
        inTextNarrative: 'Sánchez Tafur y Luna García (2019)',
      },
      {
        subtype: 'Libro traducido',
        segments: [
          { text: 'Corveleyn, J. (2020). ' },
          { text: 'El inconsciente', italic: true },
          { text: ' (Trads. J. A. Benites y M. Casaverde). Universidad Femenina del Sagrado Corazón.' },
        ],
        inTextParenthetical: '(Corveleyn, 2020)',
        inTextNarrative: 'Corveleyn (2020)',
      },
      {
        subtype: 'Capítulo de un libro editado',
        note: 'El título del capítulo va sin cursiva; el título del libro compilado sí va en cursiva.',
        segments: [
          { text: 'García Dorado, M. (2004). Sistemas de comunicación de personas sordociegas. En P. Gómez Viñas y E. Romero Rey (Coords.), ' },
          { text: 'La sordoceguera. Un análisis multidisciplinar', italic: true },
          { text: ' (pp. 142-185). Organización Nacional de Ciegos Españoles, ONCE.' },
        ],
        inTextParenthetical: '(García Dorado, 2004)',
        inTextNarrative: 'García Dorado (2004)',
      },
      {
        subtype: 'Libro de autor corporativo',
        note: 'Cuando el autor institucional y la editorial son distintos, se consigna el nombre de la editorial al final; si son idénticos, se omite la editorial.',
        segments: [
          { text: 'Real Academia Española. (2018). ' },
          { text: 'Libro de estilo de la lengua española según la norma panhispánica', italic: true },
          { text: '. Espasa.' },
        ],
        inTextParenthetical: '(Real Academia Española [RAE], 2018)',
        inTextNarrative: 'Real Academia Española (RAE, 2018)',
      },
      {
        subtype: 'Obra clásica (con año original)',
        note: 'En la cita en el texto se incluyen ambas fechas separadas por barra diagonal.',
        segments: [
          { text: 'Freud, S. (1993). Puntualizaciones sobre el amor de transferencia. En S. Freud, ' },
          { text: 'Obras Completas', italic: true },
          { text: ' (Vol. 12, pp. 159-175). Amorrortu (Trabajo original publicado en 1915).' },
        ],
        inTextParenthetical: '(Freud, 1915/1993)',
        inTextNarrative: 'Freud (1915/1993)',
      },
      {
        subtype: 'Dos autores de diferentes libros citados en una misma cita',
        note: 'En el paréntesis van en orden alfabético separados por punto y coma (;). En la lista final nunca se juntan: cada libro ocupa su propia entrada alfabética.',
        segments: [
          { text: 'Frankl, V. (1998). ' },
          { text: 'El hombre en busca de sentido', italic: true },
          { text: '. Herder.' },
        ],
        additionalReferences: [
          [
            { text: 'García Vilcapoma, G. (2004). ' },
            { text: 'Manual de algoritmos', italic: true },
            { text: '. Universidad Femenina del Sagrado Corazón.' },
          ],
        ],
        inTextParenthetical: '(Frankl, 1998; García Vilcapoma, 2004)',
        inTextNarrative: 'Frankl (1998) y García Vilcapoma (2004)',
      },
      {
        subtype: 'Mismo autor en un mismo año (uso de a, b, c según orden alfabético del título)',
        note: 'Ordena las obras del mismo autor y año de la A a la Z según la primera palabra del título: «About…» recibe 2020a, «Publication…» recibe 2020b y «Style…» recibe 2020c (Manual de Trabajo, 2021, pp. 16 y 35).',
        segments: [
          { text: 'American Psychological Association. (2020a). ' },
          { text: 'About APA', italic: true },
          { text: '. https://www.apa.org/about/' },
        ],
        additionalReferences: [
          [
            { text: 'American Psychological Association. (2020b). ' },
            { text: 'Publication Manual of the American Psychological Association', italic: true },
            { text: ' (7.ª ed.). https://doi.org/10.1037/0000165-000' },
          ],
          [
            { text: 'American Psychological Association. (2020c). ' },
            { text: 'Style and grammar guidelines', italic: true },
            { text: '. https://apastyle.apa.org/style-grammar-guidelines' },
          ],
        ],
        inTextParenthetical: '(APA, 2020a) · juntas: (APA, 2020a, 2020b, 2020c)',
        inTextNarrative: 'APA (2020a) · juntas: APA (2020a, 2020b, 2020c)',
      },
    ],
    extraGuidance: {
      title: 'Reglas clave al citar varios libros o un mismo autor en el mismo año',
      items: [
        {
          heading: '1 libro con 2 autores vs. 2 libros distintos',
          detail:
            'Si es UN libro de dos autores, únelos con «y» y pon 1 referencia: (Sánchez Tafur y Luna García, 2019). Si son DOS libros distintos que respaldan una idea, sepáralos por orden alfabético con punto y coma «;» y pon 2 referencias: (Frankl, 1998; García Vilcapoma, 2004).',
        },
        {
          heading: 'Mismo autor en el mismo año: 2020a, 2020b, 2020c',
          detail:
            'Cuando un autor (persona o institución) publica dos o más textos el mismo año, ordénalos alfabéticamente por su TÍTULO y agrega a, b, c al año tanto en la cita como en cada referencia: (Martínez, 2006a) y (Martínez, 2006b).',
        },
        {
          heading: 'Mismo autor en años distintos',
          detail:
            'Si las obras del mismo autor son de años diferentes, NO se usan letras: se citan del año más antiguo al más reciente separados por coma: (Frankl, 1998, 2004).',
        },
      ],
    },
  },

  // ===========================================================================
  // 2. REVISTA (PUBLICACIÓN PERIÓDICA / DIVULGACIÓN / NÚMERO ESPECIAL)
  // ===========================================================================
  {
    id: 'revista',
    title: 'Revista (Divulgación, Editorial o Número Especial)',
    shortTitle: 'Revista',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Referenciación de revistas de divulgación general (magazine), números especiales completos con editor o editoriales.',
    calloutNote:
      '¿Revista o Artículo de Revista? Usa «Revista» para revistas de divulgación general (ej. National Geographic, Caretas), números especiales completos con editor (Ed.) o editoriales [Editorial]. Si citas un artículo científico específico de una revista académica, usa «Artículo de Revista». Nota: si solo mencionas el nombre de la revista en general sin citar un texto concreto, basta nombrarla en el texto y no se pone en Referencias.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Se incorpora entre comillas dentro del texto indicando el autor (o editor del número), año y número de página o párrafo si es edición digital.',
        parenthetical: {
          prefix: 'En el análisis editorial sobre divulgación científica se advierte que ',
          quoteOrText:
            '“las revistas culturales acercan el conocimiento especializado a públicos amplios mediante un lenguaje riguroso pero accesible”',
          citation: ' (Carneiro, 2020, p. 14).',
          note: 'El punto final se escribe después del paréntesis de cierre.',
        },
        narrative: {
          leadIn: 'Navarro (2020) señala en su editorial que ',
          quoteOrText:
            '“comunicar los hallazgos universitarios en revistas de divulgación fortalece el diálogo con la sociedad”',
          citationSuffix: ' (párr. 3).',
          note: 'Si la revista en línea no tiene paginación fija, se utiliza la abreviatura párr.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Párrafo independiente con sangría izquierda de 1.27 cm, sin comillas y a doble espacio. El punto final precede al paréntesis.',
        parenthetical: {
          prefix: 'El dossier temático de la publicación resume así los desafíos actuales:',
          quoteOrText:
            'Las publicaciones periódicas de divulgación enfrentan el reto de equilibrar la inmediatez del ecosistema digital con la verificación rigurosa de fuentes académicas, ofreciendo reportajes profundos, entrevistas a especialistas y reseñas críticas que orienten al lector universitario frente a la sobreabundancia informativa.',
          citation: ' (Sánchez y Rojas, 2021, p. 28)',
          note: 'No lleva comillas y el punto final se ubica antes del paréntesis.',
        },
        narrative: {
          leadIn:
            'En la presentación del número especial, Parodi et al. (2019) destacan la importancia del hábito lector:',
          quoteOrText:
            'Las revistas especializadas y de divulgación cumplen una función formativa insustituible cuando integran estrategias de lectura crítica, análisis contextualizado de datos y reflexión ética sobre el impacto social de las investigaciones contemporáneas.',
          citationSuffix: ' (p. 86)',
          note: 'Desde tres autores a más se abrevia con et al. desde la primera cita.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Síntesis del dossier o editorial',
        description:
          'Se resume el enfoque de un número especial, editorial o reportaje de revista con palabras propias, citando autor o editor y año.',
        parenthetical: {
          quoteOrText:
            'La edición monográfica examina cómo la alfabetización académica transforma las prácticas de escritura en los primeros ciclos universitarios',
          citation: ' (Ibáñez y González, 2017).',
          note: 'Conector "y" en español entre los dos apellidos.',
        },
        narrative: {
          leadIn: 'De acuerdo con Tapia et al. (2003), ',
          quoteOrText:
            'las revistas académicas y culturales requieren pautas claras para evaluar la coherencia discursiva de los informes enviados.',
          citationSuffix: '',
          note: 'En paráfrasis continua no es indispensable añadir la página, aunque puede incluirse si ayuda al lector.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor / Editor',
        ruleSummary: 'Si se cita un número completo o especial, se indica (Ed.) después de la inicial.',
        parentheticalCitation: '(Carneiro, 2020)',
        narrativeCitation: 'Carneiro (2020)',
        referenceExample: [
          { text: 'Carneiro, M. (Ed.). (mayo de 2020). Competencia discursiva en la universidad [Número especial]. ' },
          { text: 'Revista Educación Superior, 12', italic: true },
          { text: '(3). https://revistas.ejemplo.edu.pe/educacion/v12n3' },
        ],
      },
      {
        countLabel: '2 autores / Editores',
        ruleSummary: 'Unidos con "y" en español tanto en la cita como en la referencia.',
        parentheticalCitation: '(Ibáñez y González, 2017)',
        narrativeCitation: 'Ibáñez y González (2017)',
        referenceExample: [
          { text: 'Ibáñez, R. y González, C. (Eds.). (2017). Lectura y escritura en la formación inicial [Sección especial]. ' },
          { text: 'Signos Universitarios, 50', italic: true },
          { text: '(2), 7-85.' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'Primer autor + "et al." desde la 1.ª cita; todos los autores hasta 20 con "y" en la referencia.',
        parentheticalCitation: '(Tapia et al., 2003)',
        narrativeCitation: 'Tapia et al. (2003)',
        referenceExample: [
          { text: 'Tapia, M., Burdiles, G. y Arancibia, B. (2003). Pauta evaluativa para informes universitarios. ' },
          { text: 'Revista Cultura y Lenguaje, 36', italic: true },
          { text: '(54), 249-257.' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En cita: Primer autor + "et al.". En referencia: 19 primeros autores, ". . ." y último autor.',
        parentheticalCitation: '(Mendoza et al., 2022)',
        narrativeCitation: 'Mendoza et al. (2022)',
        referenceExample: [
          {
            text: 'Mendoza, L., Quispe, A., Salas, R., Vega, P., Ortiz, K., Luna, V., Díaz, K., Navarro, F., Silva, B., Ramos, T., Torres, E., Paredes, F., Flores, C., Castro, M., Medina, J., Reyes, S., León, I., Soto, B., Cruz, N., . . . Gómez, M. (2022). Observatorio iberoamericano de revistas culturales [Número especial]. ',
          },
          { text: 'Revista Andina de Humanidades, 15', italic: true },
          { text: '(4), 10-98.' },
        ],
      },
      {
        countLabel: 'Autor corporativo (Comité / Editorial)',
        ruleSummary: 'Cuando una revista publica un editorial institucional sin firma personal.',
        parentheticalCitation: '1.ª: (Asociación Peruana de Psicología [APP], 2021) · Sig.: (APP, 2021)',
        narrativeCitation: '1.ª: Asociación Peruana de Psicología (APP, 2021) · Sig.: APP (2021)',
        referenceExample: [
          { text: 'Asociación Peruana de Psicología. (abril de 2021). Editorial: Desafíos de la salud mental comunitaria [Editorial]. ' },
          { text: 'Revista Peruana de Divulgación Psicológica, 9', italic: true },
          { text: '(1), 3-5.' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para revista de divulgación, número especial o editorial',
      tokens: [
        {
          label: 'Autor o Editor',
          template: 'Apellido, N. (Ed.)',
          punctuationAfter: '. ',
          detail: 'En números completos/especiales se agrega (Ed.) o (Eds.); en reportajes o editoriales va el autor o institución.',
        },
        {
          label: 'Fecha',
          template: '(octubre de 2020)',
          punctuationAfter: '. ',
          detail: 'Mes y año (o día de mes de año) en revistas de divulgación; solo año si es anual o trimestral.',
        },
        {
          label: 'Título y Descriptor',
          template: 'Título del reportaje o dossier [Número especial]',
          punctuationAfter: '. ',
          detail: 'Sin cursiva. Descriptor entre corchetes cuando es [Editorial], [Número especial] o [Sección especial].',
        },
        {
          label: 'Revista y Volumen',
          template: 'Nombre de la Revista, 12',
          italic: true,
          punctuationAfter: '',
          detail: 'Nombre completo de la revista y volumen en cursiva.',
        },
        {
          label: 'Número y Páginas',
          template: '(3), 12-18',
          punctuationAfter: '. ',
          detail: 'Número entre paréntesis sin cursiva y páginas (si existen).',
        },
        {
          label: 'URL (si es digital)',
          template: 'https://...',
          detail: 'Enlace web directo sin punto final.',
        },
      ],
      visualRules: [
        'Si se referencia una revista de divulgación general en línea (como Muy Interesante o National Geographic en español), la fecha incluye mes y año o fecha exacta.',
        'Los descriptores [Editorial], [Número especial] o [Sección especial] van sin cursiva y entre corchetes inmediatamente después del título.',
        'Para un artículo científico específico dentro de una revista indexada, revisa la pestaña "Artículo de Revista".',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Revista de divulgación general (en línea)',
        segments: [
          { text: 'Vega, P. (12 de mayo de 2022). La neurociencia detrás de la lectura profunda. ' },
          { text: 'Revista Investigación y Ciencia', italic: true },
          { text: '. https://www.investigacionyciencia.es/revistas/neurociencia-lectura' },
        ],
        inTextParenthetical: '(Vega, 2022)',
        inTextNarrative: 'Vega (2022)',
      },
      {
        subtype: 'Número especial o monográfico completo de revista',
        segments: [
          { text: 'Carneiro, M. (Ed.). (2020). Competencia discursiva en la universidad [Número especial]. ' },
          { text: 'Revista Educación Superior, 12', italic: true },
          { text: '(3). https://revistas.ejemplo.edu.pe/educacion/v12n3' },
        ],
        inTextParenthetical: '(Carneiro, 2020)',
        inTextNarrative: 'Carneiro (2020)',
      },
      {
        subtype: 'Editorial de revista',
        segments: [
          { text: 'Lobera, L. (2021). Hacia una ética de la divulgación académica [Editorial]. ' },
          { text: 'Revista de Humanidades, 15', italic: true },
          { text: '(2), 5-7. https://doi.org/10.0000/rh.2021.152' },
        ],
        inTextParenthetical: '(Lobera, 2021)',
        inTextNarrative: 'Lobera (2021)',
      },
    ],
  },

  // ===========================================================================
  // 3. ARTÍCULO DE REVISTA
  // ===========================================================================
  {
    id: 'articulos',
    title: 'Artículos de Revista Científica',
    shortTitle: 'Artículo de Revista',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Pautas específicas para citar y referenciar artículos científicos publicados en revistas académicas indexadas (con DOI, con URL o versión impresa).',
    calloutNote:
      'El nombre de la revista y el volumen van en cursiva (p. ej. Phainomenon, 18); el número entre paréntesis va sin cursiva y pegado al volumen (1). Si el artículo cuenta con DOI, inclúyelo como enlace URL completo sin punto final.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Para artículos científicos paginados se indica autor, año y página. Si el artículo solo tiene eLocator o no posee paginación, se emplea el número de párrafo (párr.).',
        parenthetical: {
          prefix: 'En los estudios sobre expresión escrita se ha demostrado que ',
          quoteOrText:
            '“el uso concordado del verbo haber existencial responde a patrones morfosintácticos progresivos en aprendices”',
          citation: ' (Criado, 2019, p. 724).',
          note: 'Con el punto final después del paréntesis de cierre.',
        },
        narrative: {
          leadIn: 'Osorio Torres (2019) destaca que durante la primera década ',
          quoteOrText:
            '“se consolidó una pastoral articulada con las necesidades educativas y comunitarias de la zona sur de Lima”',
          citationSuffix: ' (p. 61).',
          note: 'Autor y año en la narrativa; número de página al final de la cita entre comillas.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Bloque independiente sangrado a 1.27 cm desde el margen izquierdo, sin comillas. El punto final se sitúa antes del paréntesis.',
        parenthetical: {
          prefix: 'Respecto a la conducta ética en el diseño de investigaciones digitales, el estudio concluye:',
          quoteOrText:
            'La evaluación rigurosa del consentimiento informado en entornos virtuales exige que los investigadores garanticen la confidencialidad de los datos recopilados, verifiquen la comprensión real de los participantes sobre los alcances del estudio y aseguren mecanismos accesibles para el retiro voluntario en cualquier fase del proyecto.',
          citation: ' (Bartoli, 2020, p. 39)',
          note: 'No se utilizan comillas y el punto cierra la última oración antes de la referencia parentética.',
        },
        narrative: {
          leadIn:
            'De acuerdo con Ramírez Aguirre (2009), el desarrollo integral de la persona en contextos educativos se fundamenta en lo siguiente:',
          quoteOrText:
            'La experiencia educativa significativa trasciende la mera transmisión instrumental de contenidos, pues integra la dimensión afectiva, la reflexión crítica sobre la propia conducta y la apertura ética hacia la comunidad, permitiendo que cada estudiante construya un proyecto de realización personal coherente.',
          citationSuffix: ' (p. 79)',
          note: 'El autor y el año se mencionan en el enunciado introductorio; al final solo va la página.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Síntesis del artículo',
        description:
          'Integra hallazgos o conclusiones del artículo científico con palabras propias, manteniendo rigor y evitando la sobrecitación innecesaria.',
        parenthetical: {
          quoteOrText:
            'Las representaciones sociales de los docentes influyen directamente en los procesos de construcción identitaria del alumnado sordo dentro de las aulas inclusivas',
          citation: ' (Morales, 2011).',
          note: 'Si se sintetizan varios estudios simultáneos, se ordenan alfabéticamente separados por punto y coma.',
        },
        narrative: {
          leadIn: 'Mollan (2015) explica que ',
          quoteOrText:
            'la investigación jurídica contemporánea requiere superar el aislamiento metodológico mediante diseños empíricos sistematizados.',
          citationSuffix: '',
          note: 'Se recomienda emplear verbos en pasado o presente perfecto al referir estudios previos (exploró, analizó, han demostrado).',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor',
        ruleSummary: 'Apellido e iniciales en referencia; solo apellido en cita.',
        parentheticalCitation: '(Ramírez Aguirre, 2009)',
        narrativeCitation: 'Ramírez Aguirre (2009)',
        referenceExample: [
          { text: 'Ramírez Aguirre, L. E. (2009). Experiencia, significación y conducta en la vía de la realización humana: algunas consideraciones. ' },
          { text: 'Temática Psicológica, 5', italic: true },
          { text: '(1), 75-84. http://revistas.unife.edu.pe/index.php/tematicapsicologica/article/view/877' },
        ],
      },
      {
        countLabel: '2 autores',
        ruleSummary: 'Unidos con "y" en español tanto en la cita como en la referencia.',
        parentheticalCitation: '(López-Gil y Fernández-López, 2019)',
        narrativeCitation: 'López-Gil y Fernández-López (2019)',
        referenceExample: [
          { text: 'López-Gil, K. S. y Fernández-López, M. C. (2019). Representaciones sociales de estudiantes universitarios sobre el plagio en la escritura académica. ' },
          { text: 'Íkala, Revista de Lenguaje y Cultura, 24', italic: true },
          { text: '(1), 119-134. http://dx.doi.org/10.17533/udea.ikala.v24n01a06' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'Primer autor + "et al." desde la 1.ª cita; todos los autores hasta 20 en la referencia con "y".',
        parentheticalCitation: '(Arias-Chávez et al., 2020)',
        narrativeCitation: 'Arias-Chávez et al. (2020)',
        referenceExample: [
          { text: 'Arias-Chávez, D., Vera-Buitrón, M., Ramos-Quispe, T. y Pérez-Saavedra, S. (2020). Engagement e inteligencia emocional en estudiantes de una universidad privada en la ciudad de Arequipa. ' },
          { text: 'Propósitos y Representaciones, 8', italic: true },
          { text: '(1). http://dx.doi.org/10.20511/pyr2020.v8n1.423' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En cita: Primer autor + "et al.". En referencia: 19 primeros autores, ". . ." y último autor.',
        parentheticalCitation: '(Terracciano et al., 2005)',
        narrativeCitation: 'Terracciano et al. (2005)',
        referenceExample: [
          {
            text: 'Terracciano, A., Abdel-Khalek, A. M., Adam, N., Adamovova, L., Ahn, C., Ahn, H., Alansari, B. M., Alcalay, L., Allik, J., Angleitner, A., Avia, M. D., Ayearst, L. E., Barbaranelli, C., Beer, A., Borg-Cunen, M. A., Bratko, D., Brunner-Sciarra, M., Budzinski, L., Camart, N., . . . McCrae, R. R. (2005). National character does not reflect mean personality trait levels in 49 cultures. ',
          },
          { text: 'Science, 310', italic: true },
          { text: '(5745), 96–100. https://doi.org/10.1126/science.1117199' },
        ],
      },
      {
        countLabel: 'Autor corporativo',
        ruleSummary: 'Institución emisora completa en referencia; con sigla desde la 2.ª mención.',
        parentheticalCitation: '1.ª: (Colegio de Psicólogos del Perú [CPsP], 2022) · Sig.: (CPsP, 2022)',
        narrativeCitation: '1.ª: Colegio de Psicólogos del Perú (CPsP, 2022) · Sig.: CPsP (2022)',
        referenceExample: [
          { text: 'Colegio de Psicólogos del Perú. (2022). Lineamientos éticos para publicaciones científicas nacionales. ' },
          { text: 'Revista Peruana de Psicología, 14', italic: true },
          { text: '(2), 11-19. https://doi.org/10.0000/rpp.2022.142' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para artículo de revista científica',
      tokens: [
        {
          label: 'Autor(es)',
          template: 'Apellido, N.',
          punctuationAfter: ' ',
          detail: 'Un apellido (salvo guion o "cómo citar") e iniciales con punto.',
        },
        {
          label: 'Año',
          template: '(2019)',
          punctuationAfter: '. ',
          detail: 'Año de publicación del artículo entre paréntesis.',
        },
        {
          label: 'Título del artículo',
          template: 'Título del artículo (sin cursiva)',
          punctuationAfter: '. ',
          detail: 'Sin cursiva ni comillas. Mayúscula solo en inicial y nombres propios.',
        },
        {
          label: 'Revista y Volumen',
          template: 'Nombre de la Revista, 18',
          italic: true,
          punctuationAfter: '',
          detail: 'Revista (en mayúsculas y minúsculas) y volumen en cursiva, separados por coma.',
        },
        {
          label: 'Número y Páginas',
          template: '(1), 55-68',
          punctuationAfter: '. ',
          detail: 'El número va entre paréntesis SIN cursiva y pegado al volumen; luego coma y rango de páginas.',
        },
        {
          label: 'DOI o URL',
          template: 'https://doi.org/10.xxxx',
          detail: 'Enlace completo sin prefijo "DOI:" y sin punto final.',
        },
      ],
      visualRules: [
        'No se coloca coma entre el volumen en cursiva y el número entre paréntesis: ejemplo correcto → 18(1), 55-68.',
        'Si un artículo tiene DOI, se prefiere siempre el enlace DOI frente a la URL de la revista o base de datos.',
        'Si el artículo es de una base de datos académica cerrada (como ProQuest o EBSCO) y no tiene DOI, se finaliza después del rango de páginas sin colocar la URL interna.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Artículo de revista científica con DOI',
        segments: [
          { text: 'Osorio Torres, J. A. (2019). “¡Yo quiero, una diócesis viva!” La primera década de la diócesis de Lurín: 1996-2006. ' },
          { text: 'Phainomenon, 18', italic: true },
          { text: '(1), 55-68. http://doi.org/10.33539/phai.v18i1.1373' },
        ],
        inTextParenthetical: '(Osorio Torres, 2019)',
        inTextNarrative: 'Osorio Torres (2019)',
      },
      {
        subtype: 'Artículo de revista científica con URL (sin DOI)',
        segments: [
          { text: 'Bartoli, J. (2020). La ética de la investigación en épocas de pandemia. ' },
          { text: 'Revista Methodo, 5', italic: true },
          { text: '(2), 38-40. http://methodo.ucc.edu.ar/files/vol5/num2/ART%2001.pdf' },
        ],
        inTextParenthetical: '(Bartoli, 2020)',
        inTextNarrative: 'Bartoli (2020)',
      },
      {
        subtype: 'Artículo de revista científica impreso (sin número de fascículo ni DOI)',
        segments: [
          { text: 'Mollan, W. (2015). Un estudio empírico sobre la investigación en el Derecho y su enemistad con la metodología científica. ' },
          { text: 'Lumen', italic: true },
          { text: ', 127-134.' },
        ],
        inTextParenthetical: '(Mollan, 2015)',
        inTextNarrative: 'Mollan (2015)',
      },
      {
        subtype: 'Artículo traducido en revista científica',
        segments: [
          { text: 'Virole, B. (2008). El mito de la integración escolar de niños sordos y de niños autistas (Trad. H. Figueroa). ' },
          { text: 'Temática Psicológica, 4', italic: true },
          { text: '(1), 65-68.' },
        ],
        inTextParenthetical: '(Virole, 2008)',
        inTextNarrative: 'Virole (2008)',
      },
    ],
  },

  // ===========================================================================
  // 4. TESIS
  // ===========================================================================
  {
    id: 'tesis',
    title: 'Tesis y Trabajos de Investigación',
    shortTitle: 'Tesis',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Referenciación de tesis de pregrado (bachiller y licenciatura) y posgrado (maestría y doctorado), publicadas en repositorios institucionales, inéditas o en bases de datos.',
    calloutNote:
      'En tesis publicadas en repositorio institucional, entre corchetes va [Tesis de licenciatura/maestría/doctoral, Nombre de la universidad] y fuera de los corchetes el nombre del repositorio seguido de la URL directa. Si no está publicada, entre corchetes va [Tesis de bachiller no publicada] y luego la universidad.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Se cita igual que cualquier fuente con autor y año. Se incluye la página específica de la tesis consultada.',
        parenthetical: {
          prefix: 'Sobre las variables emocionales en pacientes oncológicas, ',
          quoteOrText:
            '“la autoeficacia percibida actúa como mediadora positiva en la adherencia sostenida al tratamiento médico”',
          citation: ' (Álvarez Taco, 2018, p. 84).',
          note: 'En las tesis digitales con numeración romana preliminar y arábiga en el cuerpo, respetar la página exacta del PDF.',
        },
        narrative: {
          leadIn: 'Álvarez Taco (2018) concluye que ',
          quoteOrText:
            '“la autoeficacia percibida actúa como mediadora positiva en la adherencia sostenida al tratamiento médico”',
          citationSuffix: ' (p. 84).',
          note: 'Válido para tesis de bachiller, licenciatura, maestría y doctorado.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Se presenta en párrafo aparte con sangría de 1.27 cm a la izquierda, sin comillas y con el punto final antes del paréntesis.',
        parenthetical: {
          prefix: 'Al analizar los resultados del programa de intervención escolar se determinó lo siguiente:',
          quoteOrText:
            'La aplicación sistemática de dilemas morales contextualizados en el aula secundaria promovió avances significativos en el razonamiento autónomo de las estudiantes, fortaleciendo su capacidad para argumentar decisiones éticas desde principios de justicia, reciprocidad y respeto mutuo frente a conflictos cotidianos.',
          citation: ' (Márquez Moncada y Méndez del Portal, 2018, p. 112)',
          note: 'El conector entre ambas autoras es "y" en español tanto en la cita como en la referencia.',
        },
        narrative: {
          leadIn:
            'Márquez Moncada y Méndez del Portal (2018) evidencian los efectos formativos del programa aplicado en estudiantes de secundaria:',
          quoteOrText:
            'La aplicación sistemática de dilemas morales contextualizados en el aula secundaria promovió avances significativos en el razonamiento autónomo de las estudiantes, fortaleciendo su capacidad para argumentar decisiones éticas desde principios de justicia, reciprocidad y respeto mutuo frente a conflictos cotidianos.',
          citationSuffix: ' (p. 112)',
          note: 'No repetir el autor ni el año al final si ya figuran en la narrativa introductoria.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Antecedente de investigación',
        description:
          'Forma habitual para redactar los antecedentes nacionales e internacionales en el marco teórico de una tesis.',
        parenthetical: {
          quoteOrText:
            'La maduración psicológica en la etapa adolescente guarda estrecha relación con la consolidación progresiva de una fe reflexiva y personal',
          citation: ' (Quintanilla Paulet, 1971).',
          note: 'En antecedentes de tesis suele indicarse además el objetivo, diseño metodológico, muestra y conclusión principal.',
        },
        narrative: {
          leadIn: 'En su tesis doctoral, Cangalalaya (2019) demostró que ',
          quoteOrText:
            'el desarrollo de las habilidades comunicativas se correlaciona significativamente con las dimensiones del pensamiento crítico en estudiantes ingresantes.',
          citationSuffix: '',
          note: 'Conviene parafrasear con estilo propio los resultados de la tesis para evitar similitud textual con el resumen original.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor',
        ruleSummary: 'Formato habitual en tesis de posgrado y mayoría de pregrado.',
        parentheticalCitation: '(Álvarez Taco, 2018)',
        narrativeCitation: 'Álvarez Taco (2018)',
        referenceExample: [
          { text: 'Álvarez Taco, L. (2018). ' },
          { text: 'Calidad de vida, soporte social y autoeficacia para la adherencia al tratamiento en pacientes diagnosticadas con cáncer de mama', italic: true },
          { text: ' [Tesis doctoral, Universidad Femenina del Sagrado Corazón]. Repositorio institucional de la Universidad Femenina del Sagrado Corazón. http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/463/Alvarez%20Taco_2018.pdf?sequence=6&isAllowed=y' },
        ],
      },
      {
        countLabel: '2 autores',
        ruleSummary: 'Muy frecuente en tesis de licenciatura en coautoría. Se usa "y" en español.',
        parentheticalCitation: '(Márquez Moncada y Méndez del Portal, 2018)',
        narrativeCitation: 'Márquez Moncada y Méndez del Portal (2018)',
        referenceExample: [
          { text: 'Márquez Moncada, C. M. y Méndez del Portal, M. R. (2018). ' },
          { text: 'Impacto de un programa de intervención para el desarrollo del juicio moral en estudiantes de secundaria', italic: true },
          { text: ' [Tesis de licenciatura, Universidad Femenina del Sagrado Corazón]. Repositorio institucional de la Universidad Femenina del Sagrado Corazón. http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/502/MARQUEZ%20Moncada_MENDEZ%20Del%20Portal_2018.pdf?sequence=4&isAllowed=y' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'En trabajos grupales de titulación: "et al." en texto; todos hasta 20 en la referencia con "y".',
        parentheticalCitation: '(Vento et al., 2019)',
        narrativeCitation: 'Vento et al. (2019)',
        referenceExample: [
          { text: 'Vento, C., Chicoma, J. y Paredes, F. (2019). ' },
          { text: 'Efectividad del coaching en la gestión del talento humano', italic: true },
          { text: ' [Trabajo de suficiencia profesional, Universidad Peruana de Ciencias Aplicadas]. Repositorio Académico UPC. https://repositorioacademico.upc.edu.pe/handle/10757/643693' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'Caso excepcional (macroproyectos): "et al." en cita; primeros 19, ". . ." y último en referencia.',
        parentheticalCitation: '(Salazar et al., 2022)',
        narrativeCitation: 'Salazar et al. (2022)',
        referenceExample: [
          {
            text: 'Salazar, M., Pérez, L., Torres, A., Quispe, C., Rojas, V., Díaz, R., Castro, F., Vargas, E., Huamán, G., Flores, D., Cruz, N., Paredes, S., Ruiz, J., Vega, P., Ortiz, K., Luna, H., León, I., Soto, B., Ramos, T., . . . Mendoza, P. (2022). ',
          },
          { text: 'Estudio multicéntrico sobre competencias digitales universitarias', italic: true },
          { text: ' [Informe de investigación doctoral, Consorcio Universitario]. Repositorio Nacional RENATI. https://renati.sunedu.gob.pe/handle/sunedu/00000' },
        ],
      },
      {
        countLabel: 'Autor corporativo (Normativa de tesis)',
        ruleSummary: 'Cuando se cita un reglamento o guía de tesis institucional: sigla desde la 2.ª mención.',
        parentheticalCitation: '1.ª: (Superintendencia Nacional de Educación Superior Universitaria [Sunedu], 2019) · Sig.: (Sunedu, 2019)',
        narrativeCitation: '1.ª: Superintendencia Nacional de Educación Superior Universitaria (Sunedu, 2019) · Sig.: Sunedu (2019)',
        referenceExample: [
          { text: 'Superintendencia Nacional de Educación Superior Universitaria. (2019). ' },
          { text: 'Sobre el trabajo de investigación para obtener el grado de bachiller y la tesis para el título profesional', italic: true },
          { text: '. https://www.sunedu.gob.pe/sobre-trabajo-investigacion-para-obtener-grado-bachiller-tesis-para-titulo-profesional/' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para tesis publicada en repositorio institucional',
      tokens: [
        {
          label: 'Autor(es)',
          template: 'Apellido, N.',
          punctuationAfter: ' ',
          detail: 'Apellidos según la regla vigente e iniciales con punto.',
        },
        {
          label: 'Año',
          template: '(2018)',
          punctuationAfter: '. ',
          detail: 'Año de sustentación o publicación en el repositorio.',
        },
        {
          label: 'Título de la tesis',
          template: 'Título de la tesis',
          italic: true,
          punctuationAfter: ' ',
          detail: 'En cursiva y estilo de oración.',
        },
        {
          label: 'Grado e Institución',
          template: '[Tesis de licenciatura, Universidad Femenina del Sagrado Corazón]',
          punctuationAfter: '. ',
          detail: 'Entre corchetes y SIN cursiva. Para tesis inéditas: [Tesis de bachiller no publicada].',
        },
        {
          label: 'Repositorio y URL',
          template: 'Repositorio institucional de la UNIFÉ. https://repositorio.unife.edu.pe/...',
          detail: 'Nombre del repositorio seguido de punto y URL directa (si es base de datos cerrada, solo nombre de la base de datos).',
        },
      ],
      visualRules: [
        'Tesis no publicada (solo impresa en biblioteca): Autor. (Año). Título [Tesis de bachiller no publicada]. Nombre de la universidad.',
        'Tesis de base de datos comercial con inicio de sesión (como ProQuest): se añade (Publication N.° xxxx) tras el título y se termina con el nombre de la base de datos sin URL.',
        'En tesis publicadas en línea (RENATI, ALICIA, Repositorio UNIFÉ), sí se incluye la URL completa sin punto final.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Tesis de pregrado publicada en repositorio institucional (2 autoras)',
        segments: [
          { text: 'Márquez Moncada, C. M. y Méndez del Portal, M. R. (2018). ' },
          { text: 'Impacto de un programa de intervención para el desarrollo del juicio moral en estudiantes de secundaria', italic: true },
          { text: ' [Tesis de licenciatura, Universidad Femenina del Sagrado Corazón]. Repositorio institucional de la Universidad Femenina del Sagrado Corazón. http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/502/MARQUEZ%20Moncada_MENDEZ%20Del%20Portal_2018.pdf?sequence=4&isAllowed=y' },
        ],
        inTextParenthetical: '(Márquez Moncada y Méndez del Portal, 2018)',
        inTextNarrative: 'Márquez Moncada y Méndez del Portal (2018)',
      },
      {
        subtype: 'Tesis doctoral en repositorio institucional',
        segments: [
          { text: 'Álvarez Taco, L. (2018). ' },
          { text: 'Calidad de vida, soporte social y autoeficacia para la adherencia al tratamiento en pacientes diagnosticadas con cáncer de mama', italic: true },
          { text: ' [Tesis doctoral, Universidad Femenina del Sagrado Corazón]. Repositorio institucional de la Universidad Femenina del Sagrado Corazón. http://repositorio.unife.edu.pe/repositorio/bitstream/handle/20.500.11955/463/Alvarez%20Taco_2018.pdf?sequence=6&isAllowed=y' },
        ],
        inTextParenthetical: '(Álvarez Taco, 2018)',
        inTextNarrative: 'Álvarez Taco (2018)',
      },
      {
        subtype: 'Tesis de pregrado no publicada (impresa / archivo)',
        segments: [
          { text: 'Quintanilla Paulet, M. F. (1971). ' },
          { text: 'Maduración psicológica y maduración de la fe en el adolescente', italic: true },
          { text: ' [Tesis de bachiller no publicada]. Universidad Femenina del Sagrado Corazón.' },
        ],
        inTextParenthetical: '(Quintanilla Paulet, 1971)',
        inTextNarrative: 'Quintanilla Paulet (1971)',
      },
      {
        subtype: 'Tesis de una base de datos de acceso cerrado',
        note: 'Cuando la base de datos requiere suscripción o inicio de sesión, no se coloca URL.',
        segments: [
          { text: 'McCartin, E. (2003). ' },
          { text: 'An exploration of the life experiences of deaf persons after receiving cochlear implants', italic: true },
          { text: ' (Publication N.° 3086709) [Doctoral dissertation, George Mason University]. ProQuest Digital Dissertation Publication.' },
        ],
        inTextParenthetical: '(McCartin, 2003)',
        inTextNarrative: 'McCartin (2003)',
      },
    ],
  },

  // ===========================================================================
  // 5. PÁGINA WEB
  // ===========================================================================
  {
    id: 'web',
    title: 'Páginas Web y Sitios Web',
    shortTitle: 'Página Web',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Cómo citar y referenciar artículos o páginas informativas de internet (portales de universidades, ministerios, asociaciones, ONG o blogs) que no son revistas científicas ni periódicos.',
    calloutNote:
      'Fórmula simple: Autor. (Fecha). Título de la página en cursiva. Nombre del sitio web. URL. Solo recuerda 2 reglas fáciles: 1) Como las webs no tienen número de página, en la cita del texto usa el número de párrafo (párr. 4) o la sección; 2) Si el autor institucional es el mismo dueño del sitio web (ej. OMS, UNIFÉ, APA), NO repitas el nombre del sitio antes de la URL.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Sin número de página (usa párr.)',
        description:
          'Las páginas web no tienen páginas numeradas, por eso después del año se indica el número de párrafo (párr.) contando desde el inicio o dentro de una sección.',
        parenthetical: {
          prefix: 'Sobre el acompañamiento estudiantil se establece que ',
          quoteOrText:
            '“la orientación universitaria acompaña el proyecto académico y personal desde el ingreso”',
          citation: ' (Ministerio de Educación del Perú [Minedu], 2024, párr. 3).',
          note: 'También puedes agregar la sección antes del párrafo: (Minedu, 2024, sección Lineamientos, párr. 3).',
        },
        narrative: {
          leadIn: 'Según el Ministerio de Educación del Perú (Minedu, 2024), ',
          quoteOrText:
            '“la orientación universitaria acompaña el proyecto académico y personal desde el ingreso”',
          citationSuffix: ' (párr. 3).',
          note: 'Se escribe «párr.» (con tilde y punto) en lugar de «p.». En las citas siguientes solo escribes Minedu (2024).',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Párrafo independiente con sangría izquierda de 1.27 cm y sin comillas. El punto final va antes del paréntesis.',
        parenthetical: {
          prefix: 'En el portal oficial de la institución se explica el propósito de sus lineamientos:',
          quoteOrText:
            'El estilo de publicaciones académicas no se limita a un conjunto de reglas tipográficas, sino que constituye un estándar internacional orientado a garantizar la claridad expositiva, la atribución honesta de las ideas consultadas y la verificación precisa de cada fuente por parte de los lectores.',
          citation: ' (American Psychological Association [APA], 2020, párr. 2)',
          note: 'Si la institución tiene sigla conocida, inclúyela entre corchetes [APA] en la primera mención.',
        },
        narrative: {
          leadIn:
            'La American Psychological Association (APA, 2020) explica el objetivo central de sus normas:',
          quoteOrText:
            'El estilo de publicaciones académicas no se limita a un conjunto de reglas tipográficas, sino que constituye un estándar internacional orientado a garantizar la claridad expositiva, la atribución honesta de las ideas consultadas y la verificación precisa de cada fuente por parte de los lectores.',
          citationSuffix: ' (párr. 2)',
          note: 'Si citas otro apartado de la misma página más adelante, usa solo APA (2020, párr. 5).',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Con año o sin fecha (s.f.)',
        description:
          'Redacta la idea con tus propias palabras indicando autor y año. Si la página web no muestra fecha de publicación ni actualización, coloca «s.f.» (sin fecha).',
        parenthetical: {
          quoteOrText:
            'Para formular un proyecto de tesis cualitativa con rigor es indispensable delimitar el objeto de estudio antes de elegir las técnicas de campo',
          citation: ' (Martínez, s.f.).',
          note: 'Si mencionas un sitio web completo en general («revisamos el portal de la UNIFÉ (https://www.unife.edu.pe)»), solo se pone la URL en el texto y NO va en Referencias.',
        },
        narrative: {
          leadIn: 'Martínez (s.f.) explica en su guía digital que ',
          quoteOrText:
            'delimitar con claridad el fenómeno estudiado orienta de manera coherente la recolección y el análisis cualitativo.',
          citationSuffix: '',
          note: 'Nunca uses el año de «© Copyright 2026» del pie de página general del sitio si la página específica no tiene fecha propia: en ese caso usa (s.f.).',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (persona)',
        ruleSummary: 'Lleva el nombre del sitio web antes de la URL.',
        parentheticalCitation: '(Martínez, s.f.)',
        narrativeCitation: 'Martínez (s.f.)',
        referenceExample: [
          { text: 'Martínez, M. (s.f.). ' },
          { text: 'Cómo hacer un buen proyecto de tesis con metodología cualitativa', italic: true },
          { text: '. Universidad Simón Bolívar. http://prof.usb.ve/miguelm/proyectotesis.html' },
        ],
      },
      {
        countLabel: '2 autores',
        ruleSummary: 'Unidos con «y» en español tanto en cita como en referencia.',
        parentheticalCitation: '(Arias y Huamaní, 2014)',
        narrativeCitation: 'Arias y Huamaní (2014)',
        referenceExample: [
          { text: 'Arias, D. y Huamaní, J. (2014). ' },
          { text: 'Pautas prácticas para la citación académica en línea', italic: true },
          { text: '. Portal de Investigación Formativa. https://repositorio.ejemplo.edu.pe/pautas-citacion' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'En el texto: Primer apellido + «et al.». En la referencia: todos hasta 20 con «y».',
        parentheticalCitation: '(Caballero et al., 2020)',
        narrativeCitation: 'Caballero et al. (2020)',
        referenceExample: [
          { text: 'Caballero, C., Duche, B. y Arias, D. (2020). ' },
          { text: 'Guía digital sobre competencia investigativa', italic: true },
          { text: '. Red Académica Peruana. https://redacademica.ejemplo.pe/guia-investigacion' },
        ],
      },
      {
        countLabel: 'Autor corporativo = Dueño del sitio web',
        ruleSummary: 'Como la institución y el sitio se llaman igual, se OMITE repetir el nombre del sitio.',
        parentheticalCitation: '1.ª: (Organización Mundial de la Salud [OMS], 2023) · Sig.: (OMS, 2023)',
        narrativeCitation: '1.ª: Organización Mundial de la Salud (OMS, 2023) · Sig.: OMS (2023)',
        referenceExample: [
          { text: 'Organización Mundial de la Salud. (2023). ' },
          { text: 'Salud mental: fortalecer nuestra respuesta', italic: true },
          { text: '. https://www.who.int/es/news-room/fact-sheets/detail/mental-health-strengthening-our-response' },
        ],
      },
      {
        countLabel: 'Autor corporativo ≠ Sitio web',
        ruleSummary: 'Si el autor institucional publica en un portal distinto (ej. Gob.pe), SÍ se escribe el nombre del portal.',
        parentheticalCitation: '1.ª: (Ministerio de Educación del Perú [Minedu], 2024)',
        narrativeCitation: '1.ª: Ministerio de Educación del Perú (Minedu, 2024)',
        referenceExample: [
          { text: 'Ministerio de Educación del Perú. (14 de marzo de 2024). ' },
          { text: 'Lineamientos para la tutoría y orientación educativa', italic: true },
          { text: '. Plataforma Digital Única del Estado Peruano. https://www.gob.pe/minedu' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula paso a paso para una Página Web',
      tokens: [
        {
          label: '1. Autor(es)',
          template: 'Apellido, N. / Institución',
          punctuationAfter: '. ',
          detail: 'Quien escribió la página (persona o entidad). Si no hay autor, el título pasa al inicio.',
        },
        {
          label: '2. Fecha',
          template: '(Año) / (Día de mes de año) / (s.f.)',
          punctuationAfter: '. ',
          detail: 'Usa la fecha que aparece en la nota o página. Si no tiene fecha visible, escribe (s.f.).',
        },
        {
          label: '3. Título de la página',
          template: 'Título de la página web',
          italic: true,
          punctuationAfter: '. ',
          detail: 'Siempre va en cursiva y solo con mayúscula inicial.',
        },
        {
          label: '4. Sitio web (condicional)',
          template: 'Nombre del sitio web',
          punctuationAfter: '. ',
          detail: 'Sin cursiva. SOLO se escribe si es distinto del autor; si el autor es dueño del sitio, se omite.',
        },
        {
          label: '5. URL',
          template: 'https://...',
          detail: 'Enlace directo sin punto al final. No pongas «Recuperado de», salvo en páginas que cambian cada día.',
        },
      ],
      visualRules: [
        'Regla fácil del nombre del sitio: ¿El autor es la misma institución que el dueño de la web (ej. UNIFÉ en unife.edu.pe, OMS en who.int)? Entonces NO repitas el nombre del sitio antes de la URL.',
        'La cursiva en Páginas Web va en el TÍTULO de la página (al revés que en periódicos como El Comercio o El Mundo, donde la cursiva va en el nombre del diario).',
        'Si citas datos que cambian todo el tiempo (tipo de cambio, clima, portada en vivo), agrega fecha de consulta: Recuperado el 10 de noviembre de 2025 de https://...',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Caso 1: Autor persona (SÍ incluye el nombre del sitio web) + Sin fecha (s.f.)',
        note: 'Como el autor (Martínez, M.) no es el mismo que el portal (Universidad Simón Bolívar), sí se escribe el nombre del sitio antes de la URL.',
        segments: [
          { text: 'Martínez, M. (s.f.). ' },
          { text: 'Cómo hacer un buen proyecto de tesis con metodología cualitativa', italic: true },
          { text: '. Universidad Simón Bolívar. http://prof.usb.ve/miguelm/proyectotesis.html' },
        ],
        inTextParenthetical: '(Martínez, s.f.)',
        inTextNarrative: 'Martínez (s.f.)',
      },
      {
        subtype: 'Caso 2: Institución dueña de la web (NO repite el nombre del sitio)',
        note: 'American Psychological Association es tanto el autor como el dueño del sitio apa.org; por eso después del título en cursiva va directo la URL.',
        segments: [
          { text: 'American Psychological Association. (2020). ' },
          { text: 'About APA', italic: true },
          { text: '. https://www.apa.org/about/' },
        ],
        inTextParenthetical: '(American Psychological Association [APA], 2020)',
        inTextNarrative: 'American Psychological Association (APA, 2020)',
      },
      {
        subtype: 'Caso 3: Institución publicada en otro portal estatal o educativo',
        note: 'Aquí el autor (Ministerio de Educación del Perú) publica dentro de otro portal (Plataforma Digital Única del Estado Peruano), por lo que sí se coloca el nombre del sitio.',
        segments: [
          { text: 'Ministerio de Educación del Perú. (14 de marzo de 2024). ' },
          { text: 'Lineamientos para la tutoría y orientación educativa', italic: true },
          { text: '. Plataforma Digital Única del Estado Peruano. https://www.gob.pe/minedu' },
        ],
        inTextParenthetical: '(Ministerio de Educación del Perú [Minedu], 2024)',
        inTextNarrative: 'Ministerio de Educación del Perú (Minedu, 2024)',
      },
      {
        subtype: 'Caso 4: Página con cifras que cambian constantemente (lleva Recuperado el...)',
        note: 'Solo cuando el contenido cambia diariamente (estadísticas en vivo, cotizaciones, climas) se añade «Recuperado el [día] de [mes] de [año] de».',
        segments: [
          { text: 'Banco Central de Reserva del Perú. (2025). ' },
          { text: 'Tipo de cambio interbancario promedio', italic: true },
          { text: '. Recuperado el 10 de noviembre de 2025 de https://estadisticas.bcrp.gob.pe/' },
        ],
        inTextParenthetical: '(Banco Central de Reserva del Perú [BCRP], 2025)',
        inTextNarrative: 'Banco Central de Reserva del Perú (BCRP, 2025)',
      },
    ],
    extraGuidance: {
      title: 'Guía rápida para no confundirte en Página Web',
      items: [
        {
          heading: '1. ¿Cuándo SÍ o NO pongo el nombre del sitio web?',
          detail:
            'Si quien firma es una persona (Martínez, M.) o publica en un portal ajeno (Minedu en Gob.pe), SÍ escribe el nombre del sitio. Si el autor es la misma institución dueña de la web (OMS, APA, UNIFÉ), NO lo repitas y pon directo la URL.',
        },
        {
          heading: '2. ¿Mencionaste toda la web en general?',
          detail:
            'Si solo escribes «La encuesta se aplicó mediante Google Forms (https://forms.google.com)» o «Consultamos la web de la UNIFÉ (https://www.unife.edu.pe)», va solo en el texto y NO en la lista de Referencias.',
        },
        {
          heading: '3. ¿Es página web o noticia de diario (El Mundo, El Comercio)?',
          detail:
            'En Página Web el título de la página va en CURSIVA. En diarios o periódicos web (El Comercio, El Mundo, La República), usa la pestaña «Noticias en Línea», donde la cursiva va en el nombre del diario.',
        },
      ],
    },
  },

  // ===========================================================================
  // 6. NOTICIAS EN LÍNEA Y PERIÓDICO FÍSICO
  // ===========================================================================
  {
    id: 'noticias',
    title: 'Noticias en Línea y Periódico Físico',
    shortTitle: 'Noticias en Línea y Periódico Físico',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Citación y referenciación de artículos periodísticos impresos (diarios físicos con número de página) y noticias publicadas en portales informativos en línea.',
    calloutNote:
      'En diarios impresos y noticias en línea se coloca la fecha completa en formato español (día de mes de año), p. ej. (15 de marzo de 2013). El título de la noticia va sin cursiva y el nombre del periódico va en cursiva. En periódico físico se añade la página (, p. A13.); en noticia en línea se coloca la URL sin punto al final.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Si proviene de un periódico físico, se indica la página (p. A13). Si es una noticia en línea sin paginación, se indica el número de párrafo (párr.).',
        parenthetical: {
          prefix: 'En su testimonio periodístico, la entrevistada recordó que ',
          quoteOrText:
            '“la perseverancia familiar fue decisiva para culminar la carrera de Derecho pese a las limitaciones iniciales”',
          citation: ' (Silva Nole, 2013, p. A13).',
          note: 'En diarios impresos se mantiene la letra de la sección junto al número de página (p. A13, p. B4).',
        },
        narrative: {
          leadIn: 'Torralba (2020) reflexiona en su columna digital que ',
          quoteOrText:
            '“el diálogo público exige argumentación serena y apertura ética frente al pluralismo contemporáneo”',
          citationSuffix: ' (párr. 4).',
          note: 'En noticias en línea se utiliza el número de párrafo en lugar de página.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Bloque separado del párrafo principal con sangría de 1.27 cm a la izquierda, sin comillas y con punto antes del paréntesis.',
        parenthetical: {
          prefix: 'El artículo editorial publicado en el diario nacional planteó el siguiente análisis coyuntural:',
          quoteOrText:
            'La construcción de una convivencia democrática sólida requiere fortalecer las instituciones educativas, promover espacios de escucha ciudadana en todo el país y garantizar el acceso equitativo a la información verificada como condición indispensable para la toma de decisiones responsables.',
          citation: ' (Velit Granda, 2013, p. A18)',
          note: 'El punto final va antes del paréntesis; no se coloca punto después.',
        },
        narrative: {
          leadIn:
            'Según el reporte de RPP Noticias (2024) sobre alfabetización digital escolar, las cifras muestran un cambio progresivo:',
          quoteOrText:
            'Los programas de capacitación docente implementados durante el último año escolar permitieron ampliar la cobertura tecnológica en escuelas rurales, incorporando guías pedagógicas adaptadas al contexto regional y fortaleciendo el acompañamiento continuo en lectura comprensiva.',
          citationSuffix: ' (párr. 6)',
          note: 'Cuando el autor de una noticia digital es el propio medio informativo, se cita el nombre del medio.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Hecho noticioso o columna',
        description:
          'Resume información periodística o datos de actualidad citando al periodista o medio y el año de publicación.',
        parenthetical: {
          quoteOrText:
            'La evaluación nacional de lectura evidenció avances sostenidos en comprensión inferencial en estudiantes de secundaria urbana',
          citation: ' (Andina, 2024).',
          note: 'En el texto solo se coloca el año, aunque en la lista de referencias figure la fecha completa (día de mes de año).',
        },
        narrative: {
          leadIn: 'Velit Granda (2013) sostuvo en prensa escrita que ',
          quoteOrText:
            'los procesos de reconciliación social demandan políticas educativas sostenidas en valores cívicos.',
          citationSuffix: '',
          note: 'No es necesario incluir el nombre del diario dentro de la cita parentética o narrativa.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Periodista / Columnista)',
        ruleSummary: 'Apellido en cita; Apellido, Inicial(es). y fecha exacta en referencia.',
        parentheticalCitation: '(Silva Nole, 2013)',
        narrativeCitation: 'Silva Nole (2013)',
        referenceExample: [
          { text: 'Silva Nole, L. (15 de marzo de 2013). Cumplí mi sueño de ser abogada. ' },
          { text: 'El Comercio', italic: true },
          { text: ', p. A13.' },
        ],
      },
      {
        countLabel: '2 autores (Coautores del reportaje)',
        ruleSummary: 'Unidos con "y" en español tanto en cita como en referencia.',
        parentheticalCitation: '(Paredes y Quispe, 2023)',
        narrativeCitation: 'Paredes y Quispe (2023)',
        referenceExample: [
          { text: 'Paredes, F. y Quispe, A. (10 de agosto de 2023). Educación superior y acreditación de calidad en Lima. ' },
          { text: 'La República', italic: true },
          { text: '. https://larepublica.pe/sociedad/educacion-acreditacion-lima' },
        ],
      },
      {
        countLabel: '3 a 20 autores (Equipo de investigación periodística)',
        ruleSummary: 'Primer autor + "et al." desde la 1.ª cita; todos hasta 20 con "y" en la referencia.',
        parentheticalCitation: '(Salas et al., 2024)',
        narrativeCitation: 'Salas et al. (2024)',
        referenceExample: [
          { text: 'Salas, R., Medina, J. y Vega, P. (22 de octubre de 2024). Informe especial sobre bibliotecas escolares rurales. ' },
          { text: 'El Comercio', italic: true },
          { text: '. https://elcomercio.pe/peru/informe-bibliotecas-rurales' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En cita: Primer autor + "et al.". En referencia: 19 primeros autores, ". . ." y último autor.',
        parentheticalCitation: '(Ramos et al., 2024)',
        narrativeCitation: 'Ramos et al. (2024)',
        referenceExample: [
          {
            text: 'Ramos, T., Torres, E., Paredes, F., Flores, C., Castro, M., Quispe, A., Salas, R., Medina, J., Vega, P., Ortiz, L., Reyes, S., Luna, V., Díaz, K., Navarro, F., Silva, B., Cruz, N., León, I., Soto, B., Mendoza, O., . . . Gómez, M. (4 de mayo de 2024). Red nacional de cronistas por la infancia. ',
          },
          { text: 'Diario Oficial El Peruano', italic: true },
          { text: '. https://elperuano.pe/noticia-red-cronistas' },
        ],
      },
      {
        countLabel: 'Autor corporativo / Agencia de noticias',
        ruleSummary: 'Cuando la nota no lleva firma de periodista, el autor es la agencia o medio informativo.',
        parentheticalCitation: '(Agencia Peruana de Noticias Andina [Andina], 2024) · Sig.: (Andina, 2024)',
        narrativeCitation: 'Agencia Peruana de Noticias Andina (Andina, 2024) · Sig.: Andina (2024)',
        referenceExample: [
          { text: 'Agencia Peruana de Noticias Andina. (14 de noviembre de 2024). Universidades peruanas fortalecen repositorios de investigación. https://andina.pe/agencia/noticia-repositorios-investigacion.aspx' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para periódico físico y noticia en línea',
      tokens: [
        {
          label: 'Autor',
          template: 'Apellido, N.',
          punctuationAfter: ' ',
          detail: 'Periodista que firma la nota (o nombre de la agencia/medio si no tiene firma).',
        },
        {
          label: 'Fecha exacta',
          template: '(15 de marzo de 2013)',
          punctuationAfter: '. ',
          detail: 'Formato día de mes de año en español.',
        },
        {
          label: 'Título de la noticia',
          template: 'Título de la noticia (sin cursiva)',
          punctuationAfter: '. ',
          detail: 'Sin cursiva ni comillas. Estilo de oración.',
        },
        {
          label: 'Nombre del periódico',
          template: 'El Comercio',
          italic: true,
          punctuationAfter: '',
          detail: 'En cursiva (se omite si el nombre del medio ya fue colocado como autor corporativo).',
        },
        {
          label: 'Página (físico) o URL (en línea)',
          template: ', p. A13. / . https://...',
          detail: 'Si es periódico físico: coma + p. A13 y punto. Si es noticia en línea: punto + URL sin punto final.',
        },
      ],
      visualRules: [
        'Diferencia clave: el periódico físico termina con el número de página (, p. A13. o , pp. A13-A14.), mientras que la noticia en línea termina con la URL directa sin punto final.',
        'Si una noticia en línea aparece en un sitio web de noticias independiente (como BBC Mundo o CNN en Español) y no tiene versión impresa diaria, el título de la noticia va en cursiva y el nombre del sitio web sin cursiva.',
        'Si la nota periodística no especifica autor personal, se inicia la referencia por el título de la noticia (solo si el medio no asume la autoría institucional).',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Periódico físico (diario impreso)',
        segments: [
          { text: 'Silva Nole, L. (15 de marzo de 2013). Cumplí mi sueño de ser abogada. ' },
          { text: 'El Comercio', italic: true },
          { text: ', p. A13.' },
        ],
        inTextParenthetical: '(Silva Nole, 2013)',
        inTextNarrative: 'Silva Nole (2013)',
      },
      {
        subtype: 'Periódico físico (columna de opinión)',
        segments: [
          { text: 'Velit Granda, J. (19 de marzo de 2013). La hora de la reconciliación. ' },
          { text: 'El Comercio', italic: true },
          { text: ', p. A18.' },
        ],
        inTextParenthetical: '(Velit Granda, 2013)',
        inTextNarrative: 'Velit Granda (2013)',
      },
      {
        subtype: 'Noticia en línea (edición digital de diario: El Mundo)',
        note: 'Aunque se consulte por internet, al ser un periódico (El Mundo), el título va sin cursiva y el nombre del diario va en cursiva.',
        segments: [
          { text: 'García, R. (12 de febrero de 2024). La lectura comprensiva mejora el rendimiento escolar en secundaria. ' },
          { text: 'El Mundo', italic: true },
          { text: '. https://www.elmundo.es/educacion/2024/02/12/lectura-comprensiva-secundaria.html' },
        ],
        inTextParenthetical: '(García, 2024)',
        inTextNarrative: 'García (2024)',
      },
      {
        subtype: 'Noticia en línea (edición digital de diario: El Español)',
        segments: [
          { text: 'Torralba, J. M. (26 de noviembre de 2020). ¿Dónde estamos los cristianos? ' },
          { text: 'El Español', italic: true },
          { text: '. https://www.elespanol.com/opinion/tribunas/20201126/cristianos/538566140_12.html' },
        ],
        inTextParenthetical: '(Torralba, 2020)',
        inTextNarrative: 'Torralba (2020)',
      },
    ],
    extraGuidance: {
      title: '¡Cuidado! Noticia en diario digital (El Mundo) vs. Sitio web de noticias vs. Página web',
      items: [
        {
          heading: '1. Diario en línea (El Mundo, El Comercio, El País)',
          detail:
            'Aunque tenga URL web, se referencia como publicación periódica: Fecha completa (día de mes de año). Título SIN CURSIVA. Nombre del diario en CURSIVA. https://...',
        },
        {
          heading: '2. Sitio web solo de noticias (BBC Mundo, CNN)',
          detail:
            'Si es un portal informativo sin periódico diario impreso, sigue la pauta de página web en APA 7: Título en CURSIVA. Nombre del sitio sin cursiva. https://...',
        },
        {
          heading: '3. Periódico físico impreso',
          detail:
            'Mantiene el título sin cursiva y el diario en cursiva, pero en lugar de URL termina con coma y la página exacta de la edición impresa (, p. A13.).',
        },
      ],
    },
  },

  // ===========================================================================
  // 7. DICCIONARIO
  // ===========================================================================
  {
    id: 'diccionario',
    title: 'Diccionario, Tesauro y Enciclopedia',
    shortTitle: 'Diccionario',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Pautas para citar definiciones y entradas consultadas en diccionarios en línea (RAE, APA Dictionary), diccionarios impresos especializados y enciclopedias.',
    calloutNote:
      'En diccionarios en línea de actualización continua (como el Diccionario de la lengua española de la RAE o el APA Dictionary of Psychology) que no indican fecha fija por entrada, se utiliza (s.f.) y se incluye la fecha de recuperación antes de la URL: Recuperado el [día] de [mes] de [año] de [URL].',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Definición literal (< 40 palabras)',
        description:
          'Se reproduce la definición exacta entre comillas. En diccionarios en línea sin páginas, se cita autor y año (o s.f.). En diccionarios impresos, se añade la página.',
        parenthetical: {
          prefix: 'Desde el punto de vista lexicográfico, la investigación se define como la acción de ',
          quoteOrText:
            '“realizar actividades intelectuales y experimentales de modo sistemático con el propósito de aumentar los conocimientos sobre una determinada materia”',
          citation: ' (Real Academia Española [RAE], 2024, definición 3).',
          note: 'Cuando una entrada tiene varias acepciones numeradas, es útil indicar el número de definición.',
        },
        narrative: {
          leadIn: 'La Real Academia Española (RAE, 2024) define el término investigar como ',
          quoteOrText:
            '“indagar para aclarar la conducta de ciertas personas sospechosas de actuar ilegalmente”',
          citationSuffix: ' (definición 2).',
          note: 'En las menciones siguientes dentro del mismo trabajo se escribe únicamente RAE (2024).',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: 'Entrada enciclopédica extensa (≥ 40 palabras)',
        description:
          'Para definiciones conceptuales amplias de diccionarios especializados o enciclopedias de 40 o más palabras, con sangría de 1.27 cm y sin comillas.',
        parenthetical: {
          prefix: 'En el diccionario especializado sobre educación inclusiva se precisa el alcance del concepto:',
          quoteOrText:
            'La educación bilingüe intercultural constituye un enfoque pedagógico integral que reconoce la lengua materna de los estudiantes como vehículo legítimo de construcción cognitiva, promoviendo paralelamente el aprendizaje de una segunda lengua y la valoración crítica de las diversas tradiciones culturales presentes en la comunidad escolar.',
          citation: ' (Sánchez Tafur y Luna García, 2019, p. 64)',
          note: 'El punto final precede al paréntesis y no se colocan comillas.',
        },
        narrative: {
          leadIn:
            'Al abordar el concepto de metacognición, la American Psychological Association (APA, s.f.) detalla su significado psicológico:',
          quoteOrText:
            'Metacognition refers to the awareness of one’s own cognitive processes, including the ability to monitor comprehension, select appropriate problem-solving strategies, evaluate learning outcomes, and regulate mental effort across different academic or everyday tasks.',
          citationSuffix: ' (párr. 1)',
          note: 'Cuando la obra de consulta en línea no presenta fecha fija, se indica s.f. en la cita.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Síntesis conceptual',
        description:
          'Se explica el significado del término con palabras propias manteniendo el crédito al diccionario o enciclopedia consultada.',
        parenthetical: {
          quoteOrText:
            'El tesauro educativo clasifica los descriptores temáticos mediante relaciones jerárquicas que facilitan la recuperación precisa de literatura científica',
          citation: ' (UNESCO, 2023).',
          note: 'Conviene emplear diccionarios y tesauros académicos para delimitar las palabras clave de una tesis.',
        },
        narrative: {
          leadIn: 'Según el diccionario de Sánchez Tafur y Luna García (2019), ',
          quoteOrText:
            'la inclusión lingüística en el aula peruana implica garantizar el respeto a las variantes regionales y lenguas originarias.',
          citationSuffix: '',
          note: 'En diccionarios impresos de autoría individual se aplica la regla estándar de 1 o 2 autores con "y".',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Entrada firmada o diccionario de autor)',
        ruleSummary: 'Frecuente en enciclopedias académicas con entradas firmadas por un especialista.',
        parentheticalCitation: '(Ferrater Mora, 2004)',
        narrativeCitation: 'Ferrater Mora (2004)',
        referenceExample: [
          { text: 'Ferrater Mora, J. (2004). Epistemología. En ' },
          { text: 'Diccionario de filosofía', italic: true },
          { text: ' (Tomo II, pp. 1041-1046). Ariel.' },
        ],
      },
      {
        countLabel: '2 autores',
        ruleSummary: 'Unidos con "y" en español tanto en cita como en referencia.',
        parentheticalCitation: '(Sánchez Tafur y Luna García, 2019)',
        narrativeCitation: 'Sánchez Tafur y Luna García (2019)',
        referenceExample: [
          { text: 'Sánchez Tafur, C. y Luna García, R. E. (2019). ' },
          { text: 'Diccionario básico de educación e inclusión lingüística peruana', italic: true },
          { text: '. Universidad Femenina del Sagrado Corazón.' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'Primer autor + "et al." en el texto; todos hasta 20 autores con "y" en la referencia.',
        parentheticalCitation: '(Laplanche et al., 2004)',
        narrativeCitation: 'Laplanche et al. (2004)',
        referenceExample: [
          { text: 'Laplanche, J., Pontalis, J. B. y Lagache, D. (2004). ' },
          { text: 'Diccionario de psicoanálisis', italic: true },
          { text: ' (6.ª ed.). Paidós.' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En cita: Primer autor + "et al.". En referencia: primeros 19, ". . ." y último autor.',
        parentheticalCitation: '(Alvar et al., 2020)',
        narrativeCitation: 'Alvar et al. (2020)',
        referenceExample: [
          {
            text: 'Alvar, M., Bosque, I., Blecua, J. M., Company, C., Gutiérrez, S., Lázaro, F., López, H., Moreno, F., Pascual, J. A., Rojo, G., Salvador, G., Seco, M., Senabre, R., Vallejo, F., Varela, S., Veiga, A., Villanueva, D., Yllera, A., Zamora, A., . . . Zorraquino, M. A. (2020). ',
          },
          { text: 'Gran enciclopedia lingüística hispánica', italic: true },
          { text: '. Espasa.' },
        ],
      },
      {
        countLabel: 'Autor corporativo (RAE / APA / UNESCO)',
        ruleSummary: 'Es el caso más común en diccionarios en línea; sigla entre corchetes en la 1.ª cita.',
        parentheticalCitation: '1.ª: (Real Academia Española [RAE], 2024) · Sig.: (RAE, 2024)',
        narrativeCitation: '1.ª: Real Academia Española (RAE, 2024) · Sig.: RAE (2024)',
        referenceExample: [
          { text: 'Real Academia Española. (2024). Investigación. En ' },
          { text: 'Diccionario de la lengua española', italic: true },
          { text: ' (23.ª ed., versión 23.7). https://dle.rae.es/investigación' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para entrada en diccionario o enciclopedia',
      tokens: [
        {
          label: 'Autor o Institución',
          template: 'Real Academia Española',
          punctuationAfter: '. ',
          detail: 'Entidad responsable (o autor de la entrada).',
        },
        {
          label: 'Fecha',
          template: '(2024) / (s.f.)',
          punctuationAfter: '. ',
          detail: 'Año de la edición o (s.f.) si es un diccionario digital de actualización continua.',
        },
        {
          label: 'Término consultado',
          template: 'Término o entrada',
          punctuationAfter: '. ',
          detail: 'Sin cursiva, tal como aparece en la entrada del diccionario.',
        },
        {
          label: 'Obra de referencia',
          template: 'En Diccionario de la lengua española (23.ª ed.)',
          italic: true,
          punctuationAfter: '. ',
          detail: 'El título del diccionario va en cursiva; la edición entre paréntesis sin cursiva.',
        },
        {
          label: 'Recuperación y URL / Editorial',
          template: 'Recuperado el 10 de mayo de 2026 de https://...',
          detail: 'Solo se incluye "Recuperado el..." si el diccionario es en línea sin fecha fija (s.f.). En impresos va la Editorial.',
        },
      ],
      visualRules: [
        'Al igual que en un capítulo de libro editado, el título de la entrada (término) va sin cursiva y el nombre del diccionario va en cursiva.',
        'Si se cita el diccionario completo (no una entrada individual), el título del diccionario va directamente después del año y en cursiva.',
        'Para entradas de Wikipedia (obra de referencia colaborativa en línea), se usa el enlace permanente ("Enlace permanente") con fecha de la versión archivada.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Diccionario en línea con edición y año (RAE)',
        segments: [
          { text: 'Real Academia Española. (2024). Investigación. En ' },
          { text: 'Diccionario de la lengua española', italic: true },
          { text: ' (23.ª ed., versión 23.7). https://dle.rae.es/investigación' },
        ],
        inTextParenthetical: '(Real Academia Española [RAE], 2024)',
        inTextNarrative: 'Real Academia Española (RAE, 2024)',
      },
      {
        subtype: 'Diccionario en línea sin fecha fija (con fecha de recuperación)',
        segments: [
          { text: 'American Psychological Association. (s.f.). Metacognition. En ' },
          { text: 'APA Dictionary of Psychology', italic: true },
          { text: '. Recuperado el 15 de octubre de 2025 de https://dictionary.apa.org/metacognition' },
        ],
        inTextParenthetical: '(American Psychological Association [APA], s.f.)',
        inTextNarrative: 'American Psychological Association (APA, s.f.)',
      },
      {
        subtype: 'Diccionario especializado impreso',
        segments: [
          { text: 'Sánchez Tafur, C. y Luna García, R. E. (2019). ' },
          { text: 'Diccionario básico de educación e inclusión lingüística peruana', italic: true },
          { text: '. Universidad Femenina del Sagrado Corazón.' },
        ],
        inTextParenthetical: '(Sánchez Tafur y Luna García, 2019)',
        inTextNarrative: 'Sánchez Tafur y Luna García (2019)',
      },
    ],
  },

  // ===========================================================================
  // 8. LEYES Y NORMAS LEGALES
  // ===========================================================================
  {
    id: 'leyes',
    title: 'Leyes y Normas Legales',
    shortTitle: 'Leyes y Normas Legales',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Citación y referenciación de la Constitución Política, leyes orgánicas y ordinarias, decretos legislativos, decretos supremos y resoluciones administrativas adaptadas al contexto jurídico peruano en APA 7.',
    calloutNote:
      'En normas legales los títulos oficiales NO llevan cursiva (en la referencia, la cursiva se aplica únicamente al Diario Oficial El Peruano si se consigna). En el texto se cita por el nombre oficial de la norma y el año, indicando el artículo específico (art. o arts.).',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Se reproduce literalmente el texto del artículo entre comillas y se precisa el número de artículo (art.) en lugar de página cuando la norma es extensa.',
        parenthetical: {
          prefix: 'Respecto a la finalidad de la educación superior, la ley establece que ',
          quoteOrText:
            '“la educación tiene como finalidad el desarrollo integral de la persona humana”',
          citation: ' (Constitución Política del Perú, 1993, art. 13).',
          note: 'Cuando se cita un artículo constitucional o legal, se usa la abreviatura "art." en minúscula dentro del paréntesis.',
        },
        narrative: {
          leadIn: 'El artículo 3 de la Ley N.° 30220 (2014) define a la universidad como ',
          quoteOrText:
            '“una comunidad académica orientada a la investigación y a la docencia, que brinda una formación humanista, científica y tecnológica”',
          citationSuffix: '.',
          note: 'Si el artículo ya se mencionó en la oración narrativa y no hay paginación, basta cerrar con el punto tras las comillas.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Para transcribir un artículo completo o varios incisos normativos de 40 palabras o más, se usa sangría izquierda de 1.27 cm sin comillas.',
        parenthetical: {
          prefix: 'Sobre el derecho fundamental a la educación intercultural y el rol del Estado, la Carta Magna dispone:',
          quoteOrText:
            'El Estado promueve el estudio y el conocimiento de los derechos humanos. Garantiza el derecho de los pueblos indígenas y las comunidades campesinas y nativas a recibir una educación bilingüe e intercultural acorde con sus características culturales, preservando las diversas manifestaciones lingüísticas y promoviendo la integración nacional con respeto a la diversidad.',
          citation: ' (Constitución Política del Perú, 1993, art. 17)',
          note: 'El punto final precede a la cita parentética del artículo.',
        },
        narrative: {
          leadIn:
            'De acuerdo con el Decreto Legislativo N.° 1412 (2018), la gobernanza digital en la administración pública comprende lo siguiente:',
          quoteOrText:
            'La gobernanza digital es el conjunto de procesos, estructuras, herramientas y normas que permiten dirigir, evaluar y supervisar el uso estratégico de las tecnologías digitales en las entidades del Estado, asegurando la interoperabilidad entre plataformas públicas, la seguridad de la información ciudadana y la transparencia institucional en los servicios prestados.',
          citationSuffix: ' (art. 7)',
          note: 'Se indica el artículo específico entre paréntesis al cierre del bloque.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Interpretación jurídica',
        description:
          'Se explica el alcance de la disposición normativa con palabras propias, citando siempre la norma y el año de promulgación.',
        parenthetical: {
          quoteOrText:
            'Las universidades peruanas deben implementar unidades de investigación encargadas de promover la producción científica docente y estudiantil conforme a estándares éticos',
          citation: ' (Ley N.° 30220, 2014, art. 48).',
          note: 'Es recomendable incluir siempre el artículo para precisión jurídica, incluso en paráfrasis.',
        },
        narrative: {
          leadIn: 'Conforme al Decreto Supremo N.° 012-2020-MINEDU (2020), ',
          quoteOrText:
            'la Política Nacional de Educación Superior y Técnico-Productiva orienta la articulación de las instituciones hacia la calidad formativa y la investigación.',
          citationSuffix: '',
          note: 'En las menciones subsecuentes de decretos o resoluciones se mantiene la denominación abreviada clara.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Jurista o comentarista)',
        ruleSummary: 'Cuando se cita doctrina jurídica o comentarios de un autor sobre la ley.',
        parentheticalCitation: '(Rubio Correa, 2017)',
        narrativeCitation: 'Rubio Correa (2017)',
        referenceExample: [
          { text: 'Rubio Correa, M. (2017). ' },
          { text: 'El sistema jurídico. Introducción al Derecho', italic: true },
          { text: ' (11.ª ed.). Fondo Editorial de la Pontificia Universidad Católica del Perú.' },
        ],
      },
      {
        countLabel: '2 autores (Codificadores / Juristas)',
        ruleSummary: 'Dos autores unidos por "y" en español tanto en el texto como en la referencia.',
        parentheticalCitation: '(Landa Arroyo y Velazco Lozada, 2015)',
        narrativeCitation: 'Landa Arroyo y Velazco Lozada (2015)',
        referenceExample: [
          { text: 'Landa Arroyo, C. y Velazco Lozada, A. (2015). ' },
          { text: 'Constitución Política del Perú de 1993: concordada y comentada', italic: true },
          { text: '. Fondo Editorial PUCP.' },
        ],
      },
      {
        countLabel: '3 a 20 autores (Comisión o doctrina colectiva)',
        ruleSummary: 'Primer autor + "et al." desde la 1.ª cita; hasta 20 autores en referencia con "y".',
        parentheticalCitation: '(Fernández Sessarego et al., 2018)',
        narrativeCitation: 'Fernández Sessarego et al. (2018)',
        referenceExample: [
          { text: 'Fernández Sessarego, C., Espinoza Espinoza, J. y Morales Hervias, R. (2018). ' },
          { text: 'Comentarios al Código Civil peruano', italic: true },
          { text: '. Gaceta Jurídica.' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En cita: Primer autor + "et al.". En referencia: primeros 19 autores, ". . ." y el último.',
        parentheticalCitation: '(García Toma et al., 2020)',
        narrativeCitation: 'García Toma et al. (2020)',
        referenceExample: [
          {
            text: 'García Toma, V., Eguiguren, F., Landa, C., Abad, S., Blume, E., Espinosa-Saldaña, E., Quiroga, A., Hakansson, C., Bernales, E., Castillo, L., Cairo, O., Sosa, J., Díaz, J., Huerta, L., Mesía, C., Álvarez, E., Urviola, O., Sardón, J., Ferrero, A., . . . Gutiérrez, W. (2020). ',
          },
          { text: 'Tratado de Derecho Constitucional comparado', italic: true },
          { text: '. Palestra Editores.' },
        ],
      },
      {
        countLabel: 'Autor corporativo (Entidad emisora de la norma)',
        ruleSummary:
          'En leyes y normas legales peruanas, el autor institucional es el órgano emisor (Congreso, Ministerio) o se inicia por el título oficial de la norma.',
        parentheticalCitation: 'Norma: (Ley N.° 30220, 2014) · Entidad: (Ministerio de Educación [Minedu], 2020)',
        narrativeCitation: 'Norma: Ley N.° 30220 (2014) · Entidad: Ministerio de Educación (Minedu, 2020)',
        referenceExample: [
          { text: 'Congreso de la República del Perú. (9 de julio de 2014). Ley N.° 30220, Ley Universitaria. ' },
          { text: 'Diario Oficial El Peruano', italic: true },
          { text: '. https://www.leyes.congreso.gob.pe/Documentos/Leyes/30220.pdf' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para normas legales publicadas en diario oficial o portal del Estado',
      tokens: [
        {
          label: 'Entidad emisora o Título',
          template: 'Congreso de la República del Perú',
          punctuationAfter: '. ',
          detail: 'Órgano que promulga la norma (o título oficial directo en el caso de la Constitución).',
        },
        {
          label: 'Fecha de publicación',
          template: '(9 de julio de 2014)',
          punctuationAfter: '. ',
          detail: 'Formato español día de mes de año; en la Constitución basta el año (1993).',
        },
        {
          label: 'Número y denominación oficial',
          template: 'Ley N.° 30220, Ley Universitaria',
          punctuationAfter: '. ',
          detail: 'Sin cursiva en materiales legales según APA 7.',
        },
        {
          label: 'Diario oficial / Fuente',
          template: 'Diario Oficial El Peruano',
          italic: true,
          punctuationAfter: '. ',
          detail: 'El diario oficial va en cursiva. Si se consulta en portal institucional, indicar entidad/URL.',
        },
        {
          label: 'URL oficial',
          template: 'https://www.leyes.congreso.gob.pe/...',
          detail: 'Enlace directo al texto legal oficial sin punto al final.',
        },
      ],
      visualRules: [
        'En APA 7, los títulos de leyes, constituciones y decretos NO se escriben en cursiva en la referencia ni en el texto.',
        'La cursiva recae únicamente sobre el medio de publicación periódica (p. ej., Diario Oficial El Peruano) o sobre el título de libros/códigos comentados por juristas.',
        'En la cita en el texto no es obligatorio colocar el órgano emisor si se identifica directamente con el nombre de la norma: (Ley N.° 28044, 2003, art. 9).',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Constitución Política',
        segments: [
          { text: 'Constitución Política del Perú [Const.]. (1993). 29 de diciembre de 1993 (Perú). https://www.congreso.gob.pe/Docs/files/constitucion/constitucion-politica-1993.pdf' },
        ],
        inTextParenthetical: '(Constitución Política del Perú, 1993, art. 13)',
        inTextNarrative: 'Constitución Política del Perú (1993, art. 13)',
      },
      {
        subtype: 'Ley promulgada por el Congreso',
        segments: [
          { text: 'Congreso de la República del Perú. (9 de julio de 2014). Ley N.° 30220, Ley Universitaria. ' },
          { text: 'Diario Oficial El Peruano', italic: true },
          { text: '. https://www.leyes.congreso.gob.pe/Documentos/Leyes/30220.pdf' },
        ],
        inTextParenthetical: '(Ley N.° 30220, 2014)',
        inTextNarrative: 'Ley N.° 30220 (2014)',
      },
      {
        subtype: 'Decreto Supremo',
        segments: [
          { text: 'Ministerio de Educación. (31 de agosto de 2020). Decreto Supremo N.° 012-2020-MINEDU, que aprueba la Política Nacional de Educación Superior y Técnico-Productiva. ' },
          { text: 'Diario Oficial El Peruano', italic: true },
          { text: '. https://busquedas.elperuano.pe/normaslegales/decreto-supremo-n-012-2020-minedu/' },
        ],
        inTextParenthetical: '(Decreto Supremo N.° 012-2020-MINEDU, 2020)',
        inTextNarrative: 'Decreto Supremo N.° 012-2020-MINEDU (2020)',
      },
      {
        subtype: 'Resolución Ministerial o Directoral',
        segments: [
          { text: 'Ministerio de Salud. (18 de noviembre de 2021). Resolución Ministerial N.° 1234-2021-MINSA, Documento Técnico de Orientaciones en Salud Mental. Plataforma Digital Única del Estado Peruano. https://www.gob.pe/institucion/minsa/normas-legales/' },
        ],
        inTextParenthetical: '(Resolución Ministerial N.° 1234-2021-MINSA, 2021)',
        inTextNarrative: 'Ministerio de Salud (2021)',
      },
    ],
  },

  // ===========================================================================
  // 9. REDES SOCIALES
  // ===========================================================================
  {
    id: 'redes',
    title: 'Redes Sociales (YouTube, TikTok, Facebook, Instagram, X)',
    shortTitle: 'Redes Sociales',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Lineamientos oficiales de APA 7 para citar publicaciones, videos cortos, imágenes, perfiles y cuentas institucionales en plataformas digitales.',
    calloutNote:
      'La fecha exacta usa formato español (3 de diciembre de 2019). En publicaciones puntuales NO se coloca "Recuperado de"; únicamente se incluye "Recuperado el [fecha] de [URL]" en perfiles o páginas de inicio que cambian constantemente (p. ej. páginas de Facebook o perfiles de Instagram/LinkedIn).',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Menos de 40 palabras',
        description:
          'Se cita el texto de la publicación o tuit entre comillas. Para videos (YouTube o TikTok), se incluye la marca de tiempo (minuto:segundo) en lugar de página.',
        parenthetical: {
          prefix: 'Sobre el uso riguroso de las normas lingüísticas en la escritura formal se recordó que ',
          quoteOrText:
            '“los términos extranjeros no adaptados al español deben escribirse en cursiva o entre comillas si no van en cursiva”',
          citation: ' (Real Academia Española [RAE], 2023).',
          note: 'En publicaciones sin paginación basta el autor y año; en videos se agrega el tiempo: (Medina, 2016, 2:15).',
        },
        narrative: {
          leadIn: 'En su video formativo, Medina (2016) precisa que ',
          quoteOrText:
            '“el consentimiento informado protege tanto la integridad del participante como la validez ética del investigador”',
          citationSuffix: ' (1:42).',
          note: 'En citas textuales de videos de YouTube o TikTok se coloca el minuto y segundo exacto de inicio de la frase.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: '40 palabras o más',
        description:
          'Cuando se transcribe una publicación extensa (por ejemplo, un post largo de Facebook, Instagram o la transcripción de un video de YouTube/TikTok) de 40 o más palabras.',
        parenthetical: {
          prefix: 'En el comunicado oficial emitido en su página institucional, la universidad detalló:',
          quoteOrText:
            'Nuestro programa de posgrado abre su convocatoria anual orientada a profesionales de diversas disciplinas interesados en fortalecer sus competencias investigativas, promoviendo proyectos interdisciplinarios con impacto social, asesoría metodológica personalizada y acceso abierto al repositorio académico institucional para la difusión científica.',
          citation: ' (Universidad Femenina del Sagrado Corazón [UNIFÉ], 2020)',
          note: 'Bloque con sangría de 1.27 cm, sin comillas y punto antes del paréntesis.',
        },
        narrative: {
          leadIn:
            'En un testimonio publicado en Instagram, Rieu (2019) compartió el siguiente mensaje con sus seguidores:',
          quoteOrText:
            'Deeply saddened to hear of Sister Leona’s passing. She was 105 years old and my oldest and biggest fan in Maastricht, attending concerts across the decades with unwavering joy, warmth, and encouragement for every musician on stage during our summer performances.',
          citationSuffix: ' (párr. 1)',
          note: 'Si el texto de la publicación contiene varios párrafos, puede indicarse el número de párrafo.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Mención de contenido digital',
        description:
          'Se resume el contenido de un video, hilo o publicación digital acreditando al creador o cuenta oficial.',
        parenthetical: {
          quoteOrText:
            'La Universidad de Lovaina destacó su posicionamiento entre las cincuenta mejores universidades a nivel mundial en rankings académicos internacionales',
          citation: ' (KU Leuven, 2020).',
          note: 'No se incluye el @usuario en la cita dentro del texto; el @usuario va únicamente en la lista de referencias.',
        },
        narrative: {
          leadIn: 'Según explica la cuenta oficial de UNIFÉ (2024) en TikTok, ',
          quoteOrText:
            'las postulantes pueden consultar el cronograma de admisión directamente desde la plataforma virtual de la universidad.',
          citationSuffix: '',
          note: 'En citas de redes sociales no es necesario escribir el nombre de la red social dentro del paréntesis.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Persona con @usuario)',
        ruleSummary: 'En X, Instagram y TikTok se agrega [@usuario] después de la inicial; en YouTube/Facebook si se conoce el nombre real, se usa Apellido, N.',
        parentheticalCitation: '(Rieu, 2019)',
        narrativeCitation: 'Rieu (2019)',
        referenceExample: [
          { text: 'Rieu, A. [@andrerieu]. (3 de diciembre de 2019). ' },
          { text: 'Deeply saddened to hear of Sister Leona’s passing. She was 105 years old and my oldest and biggest fan in Maastricht', italic: true },
          { text: ' [Fotografía]. Instagram. https://www.instagram.com/p/B5nbrD7iDCY/' },
        ],
      },
      {
        countLabel: '2 autores (Co-creadores / Canal conjunto)',
        ruleSummary: 'Ambos autores unidos por "y" en español. Si comparten un único canal, se cita a los creadores.',
        parentheticalCitation: '(Arias y Cangalalaya, 2022)',
        narrativeCitation: 'Arias y Cangalalaya (2022)',
        referenceExample: [
          { text: 'Arias, D. y Cangalalaya, L. (14 de mayo de 2022). ' },
          { text: 'Cómo redactar el planteamiento del problema en APA 7', italic: true },
          { text: ' [Video]. YouTube. https://www.youtube.com/watch?v=ejemploAPA7' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'En el texto "et al." desde la primera vez; en la referencia todos los autores hasta 20 con "y".',
        parentheticalCitation: '(Morales et al., 2023)',
        narrativeCitation: 'Morales et al. (2023)',
        referenceExample: [
          { text: 'Morales, A., Torres, L. y Paredes, C. (10 de agosto de 2023). ' },
          { text: 'Estrategias de lectura crítica universitaria en redes', italic: true },
          { text: ' [Video]. TikTok. https://www.tiktok.com/@lecturacritica/video/7200000000' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En texto: Primer autor + "et al.". En referencia: primeros 19, ". . ." y último autor.',
        parentheticalCitation: '(Vargas et al., 2024)',
        narrativeCitation: 'Vargas et al. (2024)',
        referenceExample: [
          {
            text: 'Vargas, R., Ruiz, M., Díaz, E., Vega, P., Ortiz, S., Luna, A., Castro, B., Flores, C., Quispe, D., Paredes, F., Ramos, G., Medina, H., Silva, I., Cruz, J., León, K., Soto, L., Navarro, N., Mendoza, O., Gómez, Q., . . . Salazar, Z. (5 de junio de 2024). ',
          },
          { text: 'Manifiesto de investigadores jóvenes iberoamericanos por la ciencia abierta', italic: true },
          { text: ' [Publicación]. X. https://x.com/cienciaabierta/status/180000000000' },
        ],
      },
      {
        countLabel: 'Autor corporativo / Cuenta institucional',
        ruleSummary: 'Nombre oficial de la institución (y [@usuario] en X/Instagram/TikTok si aplica).',
        parentheticalCitation: '1.ª: (Real Academia Española [RAE], 2023) · Sig.: (RAE, 2023)',
        narrativeCitation: '1.ª: Real Academia Española (RAE, 2023) · Sig.: RAE (2023)',
        referenceExample: [
          { text: 'KU Leuven. (2 de setiembre de 2020). ' },
          { text: 'KU Leuven ranks among the 50 best universities worldwide', italic: true },
          { text: ' [Imagen adjunta]. Facebook. https://www.facebook.com/KULeuven/posts/4998647346827554' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para publicaciones de redes sociales',
      tokens: [
        {
          label: 'Autor y @usuario',
          template: 'Apellido, N. [@usuario]',
          punctuationAfter: '. ',
          detail: 'En X, Instagram y TikTok se incluye [@usuario]. Si es grupo o canal de YouTube sin nombre personal, solo el nombre del grupo.',
        },
        {
          label: 'Fecha exacta',
          template: '(3 de diciembre de 2019)',
          punctuationAfter: '. ',
          detail: 'Fecha exacta en formato español (día de mes de año). En perfiles continuos se usa (s.f.).',
        },
        {
          label: 'Contenido o Título',
          template: 'Primeras 20 palabras del texto o título del video',
          italic: true,
          punctuationAfter: ' ',
          detail: 'En cursiva. Hasta las primeras 20 palabras tal como aparecen (sin alterar ortografía).',
        },
        {
          label: 'Formato entre corchetes',
          template: '[Video] / [Tuit] / [Fotografía] / [Imagen adjunta]',
          punctuationAfter: '. ',
          detail: 'Sin cursiva. Describe la forma del contenido publicado.',
        },
        {
          label: 'Sitio y URL',
          template: 'YouTube. https://...',
          detail: 'Nombre de la red social seguido de punto y URL (agregar "Recuperado el..." solo en perfiles/páginas de inicio).',
        },
      ],
      visualRules: [
        'Si el nombre real del autor y el nombre de usuario en YouTube o TikTok no coinciden o solo se conoce el seudónimo, se coloca el nombre del canal tal como figura.',
        'Los hashtags (#), emojis o enlaces dentro de las primeras 20 palabras se cuentan dentro del límite.',
        'En Facebook, Instagram o LinkedIn, cuando se referencia la página principal o perfil completo (no una publicación puntual), se usa (s.f.) y "Recuperado el [día] de [mes] de [año] de [URL]".',
      ],
    },
    referenceExamples: [
      {
        subtype: 'YouTube (Video)',
        segments: [
          { text: 'Medina, C. (26 de setiembre de 2016). ' },
          { text: 'Ética en la investigación', italic: true },
          { text: ' [Video]. YouTube. https://www.youtube.com/watch?v=Yh_ZRXHkYZM' },
        ],
        inTextParenthetical: '(Medina, 2016)',
        inTextNarrative: 'Medina (2016)',
      },
      {
        subtype: 'TikTok (Video corto)',
        segments: [
          { text: 'Universidad Femenina del Sagrado Corazón [@unife.oficial]. (18 de abril de 2024). ' },
          { text: 'Conoce los beneficios de nuestras carreras acreditadas en el campus La Molina', italic: true },
          { text: ' [Video]. TikTok. https://www.tiktok.com/@unife.oficial/video/7359000000000000000' },
        ],
        inTextParenthetical: '(Universidad Femenina del Sagrado Corazón [UNIFÉ], 2024)',
        inTextNarrative: 'Universidad Femenina del Sagrado Corazón (UNIFÉ, 2024)',
      },
      {
        subtype: 'Facebook (Publicación puntual)',
        segments: [
          { text: 'KU Leuven. (2 de setiembre de 2020). ' },
          { text: 'KU Leuven ranks among the 50 best universities worldwide', italic: true },
          { text: ' [Imagen adjunta]. Facebook. https://www.facebook.com/KULeuven/posts/4998647346827554' },
        ],
        inTextParenthetical: '(KU Leuven, 2020)',
        inTextNarrative: 'KU Leuven (2020)',
      },
      {
        subtype: 'Facebook (Página de inicio — requiere fecha de recuperación)',
        segments: [
          { text: 'KU Leuven. (s.f.). ' },
          { text: 'Inicio', italic: true },
          { text: ' [Página de Facebook]. Facebook. Recuperado el 8 de enero de 2020 de https://www.facebook.com/KULeuven/' },
        ],
        inTextParenthetical: '(KU Leuven, s.f.)',
        inTextNarrative: 'KU Leuven (s.f.)',
      },
      {
        subtype: 'Instagram (Foto / Publicación)',
        segments: [
          { text: 'Rieu, A. [@andrerieu]. (3 de diciembre de 2019). ' },
          { text: 'Deeply saddened to hear of Sister Leona’s passing. She was 105 years old and my oldest and biggest fan in Maastricht', italic: true },
          { text: ' [Fotografía]. Instagram. https://www.instagram.com/p/B5nbrD7iDCY/' },
        ],
        inTextParenthetical: '(Rieu, 2019)',
        inTextNarrative: 'Rieu (2019)',
      },
      {
        subtype: 'X (antes Twitter — Publicación / Tuit)',
        segments: [
          { text: 'Real Academia Española [@RAEinforma]. (12 de octubre de 2023). ' },
          { text: 'Consultas lingüísticas: el conector español "y" sustituye al signo "&" en las listas de referencias redactadas en español', italic: true },
          { text: ' [Tuit]. X. https://x.com/RAEinforma/status/1712400000000000000' },
        ],
        inTextParenthetical: '(Real Academia Española [RAE], 2023)',
        inTextNarrative: 'Real Academia Española (RAE, 2023)',
      },
    ],
  },

  // ===========================================================================
  // 10. RECURSOS AUDIOVISUALES Y ARTÍSTICOS
  // ===========================================================================
  {
    id: 'audiovisual',
    title: 'Recursos Audiovisuales y Artísticos',
    shortTitle: 'Recursos Audiovisuales y Artísticos',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Guía para citar y referenciar partituras musicales, videos y películas, pinturas u obras de arte en museos, fotografías, charlas TED y diapositivas.',
    calloutNote:
      'Se especifica el rol creativo entre paréntesis cuando corresponde —(Director)., (Productor).— y el formato entre corchetes después del título en cursiva —[Película], [Fotografía], [Pintura], [Partitura], [Diapositivas de PowerPoint]—.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Diálogo, letra o audio (< 40 palabras)',
        description:
          'Para material audiovisual (película, charla TED, video o pódcast), se indica el minuto y segundo exacto en que aparece la frase citada.',
        parenthetical: {
          prefix: 'En su intervención sobre accesibilidad educativa, el expositor enfatizó que ',
          quoteOrText:
            '“la lengua de señas brinda a la niñez sorda el derecho pleno a desarrollarse cognitiva y socialmente desde los primeros años”',
          citation: ' (DiMarco, 2018, 3:45).',
          note: 'Para citas de audio o video sin páginas, usar el formato minutos:segundos (ej. 3:45 o 1:05:12).',
        },
        narrative: {
          leadIn: 'DiMarco (2018) subraya que ',
          quoteOrText:
            '“la lengua de señas brinda a la niñez sorda el derecho pleno a desarrollarse cognitiva y socialmente desde los primeros años”',
          citationSuffix: ' (3:45).',
          note: 'En pinturas, fotografías o partituras sin texto verbal, se describe o analiza la obra mediante paráfrasis.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: 'Transcripción extensa (≥ 40 palabras)',
        description:
          'Se emplea cuando se transcribe un parlamento cinematográfico, una estrofa extensa o un fragmento amplio de una conferencia audiovisual.',
        parenthetical: {
          prefix: 'En la secuencia central del largometraje, la protagonista reflexiona sobre la dignidad y la esperanza en los siguientes términos:',
          quoteOrText:
            'A veces pensamos que nuestra historia queda definida por las heridas del pasado o por la incertidumbre frente a lo que vendrá; sin embargo, cada decisión cotidiana abre una posibilidad nueva para reconstruir los vínculos familiares, perdonar con libertad y devolverle sentido al presente compartido con los demás.',
          citation: ' (Gómez Monteverde, 2006, 48:10)',
          note: 'Sangría de 1.27 cm, sin comillas, con el punto antes del paréntesis.',
        },
        narrative: {
          leadIn:
            'En la conferencia grabada, Van Nuys (2008) desarrolla una síntesis detallada sobre la comunicación temprana en infantes:',
          quoteOrText:
            'Cuando los padres incorporan gestos visuales consistentes desde los primeros meses de vida, fortalecen la atención conjunta, reducen la frustración comunicativa antes de la aparición del habla articulada y estimulan la comprensión simbólica temprana en un clima afectivo de seguridad.',
          citationSuffix: ' (12:30)',
          note: 'Colocar la marca de tiempo donde comienza el fragmento transcrito.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis y descripción visual',
        ruleBadge: 'Pinturas, fotografías y partituras',
        description:
          'Ideal para analizar composiciones plásticas, partituras musicales, fotografías documentales o recursos visuales insertados como Figura en el texto.',
        parenthetical: {
          quoteOrText:
            'La fotografía documental registra la indumentaria tradicional y la coreografía ceremonial de las pallas en la provincia de Dos de Mayo como expresión viva del folclore huanuqueño',
          citation: ' (Rivera Godoy, 2010).',
          note: 'Si se reproduce la imagen en el documento como Figura, además de la referencia final se incluye una Nota de atribución de derechos debajo de la figura.',
        },
        narrative: {
          leadIn: 'En la partitura de ',
          quoteOrText:
            'El cóndor pasa, Alomía Robles (1913) articula motivos pentatónicos andinos con estructuras formales de zarzuela.',
          citationSuffix: '',
          note: 'Para obras de arte en museo (pinturas, esculturas), se cita al artista y el año de creación.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Director / Artista / Compositor / Fotógrafo)',
        ruleSummary: 'Se añade rol entre paréntesis solo en directores/productores audiovisuales; en artistas/fotógrafos/compositores no lleva rol.',
        parentheticalCitation: '(Gómez Monteverde, 2006)',
        narrativeCitation: 'Gómez Monteverde (2006)',
        referenceExample: [
          { text: 'Gómez Monteverde, A. (Director). (2006). ' },
          { text: 'Bella', italic: true },
          { text: ' [Película]. Metanoia Films.' },
        ],
      },
      {
        countLabel: '2 autores (Codirectores / Dúo artístico)',
        ruleSummary: 'Unidos por "y" en español tanto en la cita como en la referencia.',
        parentheticalCitation: '(Coen y Coen, 2007)',
        narrativeCitation: 'Coen y Coen (2007)',
        referenceExample: [
          { text: 'Coen, J. (Director) y Coen, E. (Director). (2007). ' },
          { text: 'Sin lugar para los débiles', italic: true },
          { text: ' [Película]. Miramax Films; Paramount Vantage.' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'En cita: primer apellido + "et al.". En referencia: todos hasta 20 autores con "y".',
        parentheticalCitation: '(Allers et al., 1994)',
        narrativeCitation: 'Allers et al. (1994)',
        referenceExample: [
          { text: 'Allers, R. (Director), Minkoff, R. (Director) y Hahn, D. (Productor). (1994). ' },
          { text: 'El rey león', italic: true },
          { text: ' [Película]. Walt Disney Pictures.' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En cita: Primer autor + "et al.". En referencia: 19 primeros, ". . ." y el último creador.',
        parentheticalCitation: '(Lasseter et al., 2019)',
        narrativeCitation: 'Lasseter et al. (2019)',
        referenceExample: [
          {
            text: 'Lasseter, J., Docter, P., Stanton, A., Unkrich, L., Bird, B., Scanlon, D., Cooley, J., Andrews, M., Chapman, B., Purcell, S., Sohn, P., Peterson, B., Sweet, M., Rivera, J., Fee, B., Domee, S., Casarosa, E., Molina, A., Del Carmen, R., . . . Morris, J. (Productores). (2019). ',
          },
          { text: 'Antología visual de animación contemporánea', italic: true },
          { text: ' [Serie documental]. Pixar Animation Studios.' },
        ],
      },
      {
        countLabel: 'Autor corporativo (Canal / Estudio / Institución)',
        ruleSummary: 'Cuando una organización produce o sube el recurso sin autor personal acreditado.',
        parentheticalCitation: '(TED, 2016) · (Enix Tutorials, 2019)',
        narrativeCitation: 'TED (2016) · Enix Tutorials (2019)',
        referenceExample: [
          { text: 'TED. (21 de julio de 2016). ' },
          { text: 'Deaf children need sign language | Drisana Levitzke-Gray | TEDxSouthBank', italic: true },
          { text: ' [Video]. YouTube. https://www.youtube.com/watch?v=ou1Me-4GzuE' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para medios audiovisuales y obras artísticas independientes',
      tokens: [
        {
          label: 'Creador (Rol si aplica)',
          template: 'Apellido, N. (Director)',
          punctuationAfter: '. ',
          detail: 'Director en películas; Productor en pódcast; sin rol en pinturas, fotografías y partituras.',
        },
        {
          label: 'Fecha',
          template: '(2006)',
          punctuationAfter: '. ',
          detail: 'Año de creación/estreno, o fecha completa (día de mes de año) en charlas TED y videos web.',
        },
        {
          label: 'Título de la obra',
          template: 'Título de la obra',
          italic: true,
          punctuationAfter: ' ',
          detail: 'En cursiva.',
        },
        {
          label: 'Descripción de formato',
          template: '[Película] / [Pintura] / [Partitura] / [Fotografía]',
          punctuationAfter: '. ',
          detail: 'Entre corchetes y SIN cursiva.',
        },
        {
          label: 'Productora / Museo / URL',
          template: 'Museo o Compañía productora, Ciudad. https://...',
          detail: 'Productora en cine; Museo y ciudad en pinturas; URL si fue consultada en línea (sin punto final).',
        },
      ],
      visualRules: [
        'Partituras musicales: Compositor, N. (Año). Título de la obra [Partitura]. Editorial musical (o URL si proviene de archivo digital).',
        'Pinturas y esculturas: Artista, N. (Año). Título de la obra [Pintura]. Nombre del Museo, Ciudad, País. URL (si se vio en el sitio web del museo).',
        'Imágenes / Fotografías de internet sin título: se coloca una descripción concisa entre corchetes [Fotografía de...] sin cursiva en el lugar del título.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Partitura musical',
        segments: [
          { text: 'Alomía Robles, D. (1913). ' },
          { text: 'El cóndor pasa', italic: true },
          { text: ' [Partitura]. Archivo Musical de la Biblioteca Nacional del Perú. https://repositoriodigital.bnp.gob.pe/bnp/partitura-el-condor-pasa' },
        ],
        inTextParenthetical: '(Alomía Robles, 1913)',
        inTextNarrative: 'Alomía Robles (1913)',
      },
      {
        subtype: 'Película o video cinematográfico',
        segments: [
          { text: 'Gómez Monteverde, A. (Director). (2006). ' },
          { text: 'Bella', italic: true },
          { text: ' [Película]. Metanoia Films.' },
        ],
        inTextParenthetical: '(Gómez Monteverde, 2006)',
        inTextNarrative: 'Gómez Monteverde (2006)',
      },
      {
        subtype: 'Pintura / Obra de arte en museo',
        segments: [
          { text: 'Sabogal, J. (1925). ' },
          { text: 'Varayoc de Chincheros', italic: true },
          { text: ' [Pintura]. Museo de Arte de Lima, Lima, Perú. https://mali.pe/coleccion/varayoc-de-chincheros' },
        ],
        inTextParenthetical: '(Sabogal, 1925)',
        inTextNarrative: 'Sabogal (1925)',
      },
      {
        subtype: 'Fotografía / Imagen en línea',
        segments: [
          { text: 'Rivera Godoy, E. (2010). ' },
          { text: 'Pallas de Marías. Dos de Mayo. Huánuco', italic: true },
          { text: ' [Fotografía]. Compañía Folclórica del Perú "INKA FOLK S.A.C. http://inkafolk.blogspot.com/2010/08/las-pallas-de-huanuco.html' },
        ],
        inTextParenthetical: '(Rivera Godoy, 2010)',
        inTextNarrative: 'Rivera Godoy (2010)',
      },
      {
        subtype: 'Charla TED (web de TED)',
        segments: [
          { text: 'DiMarco, N. (junio de 2018). ' },
          { text: 'Why we need to make education more accessible to the deaf', italic: true },
          { text: ' [Video]. Conferencias TED. https://www.ted.com/talks/nyle_dimarco_why_we_need_to_make_education_more_accessible_to_the_deaf' },
        ],
        inTextParenthetical: '(DiMarco, 2018)',
        inTextNarrative: 'DiMarco (2018)',
      },
    ],
  },

  // ===========================================================================
  // 11. CITAS MÚLTIPLES, CITA DE CITAS, ENTREVISTAS Y COMUNICACIONES PERSONALES
  // ===========================================================================
  {
    id: 'citas_especiales',
    title: 'Citas Múltiples, Cita de Citas y Entrevistas',
    shortTitle: 'Citas Múltiples y Especiales',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Reglas para citar varios autores de distintos libros en una misma cita, obras del mismo autor en un mismo año (a, b, c), fuentes secundarias (cita de cita), entrevistas realizadas por ti y entrevistas publicadas.',
    calloutNote:
      'Reglas esenciales: 1) Dos libros distintos en un mismo paréntesis van en orden alfabético separados por punto y coma «;» y cada uno tiene su propia entrada en Referencias. 2) Si un mismo autor tiene varias obras en el mismo año, se usa a, b, c en minúscula según el orden alfabético del título. 3) En «Cita de cita», en Referencias solo va la fuente secundaria leída; y en «Comunicación personal» (entrevistas privadas o correos) NO va en Referencias.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Cita de cita + Múltiples obras',
        description:
          'Cuando un autor cita a otro dentro de su obra (fuente secundaria) se usa «citado por». Cuando citas dos autores distintos o un mismo autor con varias obras del mismo año, se distinguen con «;» o con letras «a, b, c».',
        parenthetical: {
          prefix: 'La función reguladora del lenguaje infantil organiza progresivamente la conducta ',
          quoteOrText:
            '“mediante la interiorización de signos lingüísticos compartidos en el entorno familiar”',
          citation: ' (Lozano Alcobendas, 2004, citado por Cruz-Aldrete, 2017, p. 45).',
          note: 'En Referencias solo va Cruz-Aldrete (2017). Si citas dos autores de distintos libros en una paráfrasis o idea conjunta: (Frankl, 1998; García Vilcapoma, 2004).',
        },
        narrative: {
          leadIn: 'Al respecto, Moores (citado por Sánchez, 1990) señaló que ',
          quoteOrText:
            '“el periodo crítico responde tanto a factores madurativos como a la exposición lingüística temprana”',
          citationSuffix: ' (p. 112).',
          note: 'Si citas al mismo autor con dos obras del mismo año: Según Martínez (2006a), “...” (p. 125), criterio ampliado en Martínez (2006b).',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: 'Entrevista propia / Cita dentro de bloque',
        description:
          'Ejemplo de transcripción de una entrevista directa realizada por ti (comunicación personal, ≥ 40 palabras) o de una cita secundaria extensa.',
        parenthetical: {
          prefix: 'Al ser entrevistada sobre los retos de la educación inclusiva universitaria, la especialista explicó:',
          quoteOrText:
            'El acompañamiento psicopedagógico en el primer año universitario no debe limitarse a nivelar contenidos académicos, sino que exige diseñar rutas flexibles de evaluación, capacitar a los docentes en accesibilidad curricular y generar espacios de escucha activa con las estudiantes.',
          citation: ' (A. de la Puente Jiménez, comunicación personal, 18 de enero, 2018)',
          note: 'Lleva inicial(es) y apellido del entrevistado, «comunicación personal» y la fecha exacta. No va en la Lista de Referencias.',
        },
        narrative: {
          leadIn:
            'Davidovich et al. (2005) citan el planteamiento de Bronfenbrenner sobre el desarrollo moral en contextos educativos:',
          quoteOrText:
            'Bronfenbrenner (1962, citado en Cortés, 2002), a partir de la teoría del desarrollo moral planteada por Kohlberg, establece cinco tipos de carácter moral, explicados por las características sociales que repercuten en el desarrollo y en la convivencia escolar cotidiana de los estudiantes.',
          citationSuffix: ' (p. 127)',
          note: 'Según el Manual de Trabajo (2021), en este caso la obra que va en Referencias es la fuente principal consultada (Davidovich et al., 2005).',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Varios libros / Mismo año (a, b, c) / Entrevistas',
        description:
          'Muy común al sintetizar varios autores en el marco teórico, obras del mismo autor en un mismo año (a, b, c) o testimonios de una comunicación personal.',
        parenthetical: {
          quoteOrText:
            'Diversos estudios destacan que la motivación personal y la planificación algorítmica del aprendizaje fortalecen la autonomía universitaria',
          citation: ' (Frankl, 1998; García Vilcapoma, 2004; Martínez, 2006a, 2006b).',
          note: 'Los distintos libros van ordenados alfabéticamente y separados por punto y coma «;». Para el mismo autor en el mismo año se agrega a, b, c: (Martínez, 2006a, 2006b).',
        },
        narrative: {
          leadIn: 'Frankl (1998) y García Vilcapoma (2004) coinciden en que ',
          quoteOrText:
            'la claridad de metas orienta la conducta; asimismo, A. de la Puente Jiménez (comunicación personal, 18 de enero, 2018) confirma esta observación en el trabajo tutorial.',
          citationSuffix: '',
          note: 'En Referencias irán Frankl (1998) y García Vilcapoma (2004) por separado; la comunicación personal NO va en Referencias.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '2 autores de distintos libros en una misma cita',
        ruleSummary: 'En paréntesis: orden alfabético y «;». En Referencias: dos entradas separadas en orden A–Z.',
        parentheticalCitation: '(Frankl, 1998; García Vilcapoma, 2004)',
        narrativeCitation: 'Frankl (1998) y García Vilcapoma (2004)',
        referenceExample: [
          { text: 'Frankl, V. (1998). ' },
          { text: 'El hombre en busca de sentido', italic: true },
          { text: '. Herder.' },
        ],
        additionalReferences: [
          [
            { text: 'García Vilcapoma, G. (2004). ' },
            { text: 'Manual de algoritmos', italic: true },
            { text: '. Universidad Femenina del Sagrado Corazón.' },
          ],
        ],
      },
      {
        countLabel: 'Mismo autor en un mismo año (a, b, c)',
        ruleSummary: 'Se ordenan las obras alfabéticamente por su título y se añaden letras minúsculas a, b, c al año.',
        parentheticalCitation: '(Martínez, 2006a) · juntas: (Martínez, 2006a, 2006b)',
        narrativeCitation: 'Martínez (2006a) · juntas: Martínez (2006a, 2006b)',
        referenceExample: [
          { text: 'Martínez, M. (2006a). La investigación cualitativa (síntesis conceptual). ' },
          { text: 'Revista de Investigación en Psicología, 9', italic: true },
          { text: '(1), 123-146.' },
        ],
        additionalReferences: [
          [
            { text: 'Martínez, M. (2006b). Validez y confiabilidad en la metodología cualitativa. ' },
            { text: 'Paradigma, 27', italic: true },
            { text: '(2), 7-33.' },
          ],
        ],
      },
      {
        countLabel: 'Cita de cita (1 autor original y 1 secundario)',
        ruleSummary: 'Se nombra al autor original (con año si se conoce) + «citado por» / «citado en» + autor leído y año.',
        parentheticalCitation: '(Lozano Alcobendas, 2004, citado por Cruz-Aldrete, 2017)',
        narrativeCitation: 'Lozano Alcobendas (2004, citado por Cruz-Aldrete, 2017)',
        referenceExample: [
          { text: 'Cruz-Aldrete, M. (2017). ' },
          { text: 'Manos a la obra: lengua de señas, comunidad sorda y educación', italic: true },
          { text: '. Universidad Autónoma del Estado de Morelos. (Solo se referencia la fuente que sí leíste).' },
        ],
      },
      {
        countLabel: 'Cita de cita sin año de fuente original',
        ruleSummary: 'Si desconoces el año de la obra primaria, se omite y solo va el año de la fuente secundaria.',
        parentheticalCitation: '(Moores, citado por Sánchez, 1990)',
        narrativeCitation: 'Moores (citado por Sánchez, 1990)',
        referenceExample: [
          { text: 'Sánchez, C. (1990). ' },
          { text: 'La increíble y triste historia de la sordera', italic: true },
          { text: '. Ceprosord. (No se incluye a Moores en la lista de referencias).' },
        ],
      },
      {
        countLabel: 'Entrevista realizada por ti (Comunicación personal)',
        ruleSummary: 'Entrevistas privadas, correos, llamadas o clases: inicial del nombre + apellido + fecha exacta.',
        parentheticalCitation: '(A. de la Puente Jiménez, comunicación personal, 18 de enero, 2018)',
        narrativeCitation: 'A. de la Puente Jiménez (comunicación personal, 18 de enero, 2018)',
        referenceExample: [
          { text: 'NO se incluye en la Lista de Referencias (solo existe en la cita dentro del texto, porque no es un documento recuperable por otros lectores).' },
        ],
      },
      {
        countLabel: 'Entrevista a participantes de tu propia tesis',
        ruleSummary: 'Entrevistas de campo o grupos focales de tu investigación: se protegen con códigos o seudónimos.',
        parentheticalCitation: '«...» (Participante 3, entrevista de campo)',
        narrativeCitation: 'Según el testimonio del Participante 3 en la entrevista...',
        referenceExample: [
          { text: 'NO se cita como comunicación personal ni va en la Lista de Referencias; forma parte de tus datos primarios presentados en el capítulo de Resultados.' },
        ],
      },
      {
        countLabel: 'Entrevista publicada (Prensa, YouTube o Podcast)',
        ruleSummary: 'Cuando entrevistas o diálogos están publicados en un medio accesible, SÍ van en Referencias.',
        parentheticalCitation: '(Silva Nole, 2013) / (DiMarco, 2018)',
        narrativeCitation: 'Silva Nole (2013) / DiMarco (2018)',
        referenceExample: [
          { text: 'Silva Nole, L. (15 de marzo de 2013). Cumplí mi sueño de ser abogada [Entrevista]. ' },
          { text: 'El Comercio', italic: true },
          { text: ', p. A13.' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmulas rápidas para Citas Múltiples, Cita de citas y Entrevistas',
      tokens: [
        {
          label: 'Varios libros en 1 cita',
          template: '(Autor 1, Año; Autor 2, Año)',
          punctuationAfter: ' · ',
          detail: 'Orden alfabético según el primer apellido y separados por punto y coma (;). En Referencias va una entrada por cada libro.',
        },
        {
          label: 'Mismo autor y año',
          template: 'Autor (2020a, 2020b, 2020c)',
          punctuationAfter: ' · ',
          detail: 'Se ordenan las obras alfabéticamente por su título y se añaden letras a, b, c al año tanto en cita como en Referencias.',
        },
        {
          label: 'Cita de cita (en texto)',
          template: 'Autor original (Año, citado por Autor leído, Año)',
          punctuationAfter: ' · ',
          detail: 'En Referencias solo va el Autor leído (fuente secundaria). Conviene buscar la obra original cuando sea posible.',
        },
        {
          label: 'Comunicación personal',
          template: '(N. Apellido, comunicación personal, día de mes, año)',
          detail: 'Para correos, llamadas o entrevistas privadas no publicadas. Solo va en el texto; NO va en Referencias.',
        },
      ],
      visualRules: [
        'Dos o más autores de libros diferentes en una sola cita siempre van en orden alfabético separados por punto y coma (;), nunca por coma ni por «y» dentro del paréntesis.',
        'Para diferenciar obras de un mismo autor y año (2020a, 2020b, 2020c), ordena los títulos de la A a la Z y conserva esa misma letra en todo tu trabajo.',
        'En cita de citas (fuentes secundarias), nunca coloques en tu Lista de Referencias a un autor cuyo libro o artículo original no hayas leído directamente.',
        'En comunicaciones personales, el nombre lleva la inicial antes del apellido (ej. A. de la Puente Jiménez) y la fecha exacta; nunca van en la Lista de Referencias.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Dos autores de distintos libros en una misma cita (2 referencias separadas)',
        note: 'En el texto se citan juntos con «;» en orden alfabético; en la Lista de Referencias cada libro conserva su propia entrada independiente.',
        segments: [
          { text: 'Frankl, V. (1998). ' },
          { text: 'El hombre en busca de sentido', italic: true },
          { text: '. Herder.' },
        ],
        additionalReferences: [
          [
            { text: 'García Vilcapoma, G. (2004). ' },
            { text: 'Manual de algoritmos', italic: true },
            { text: '. Universidad Femenina del Sagrado Corazón.' },
          ],
        ],
        inTextParenthetical: '(Frankl, 1998; García Vilcapoma, 2004)',
        inTextNarrative: 'Frankl (1998) y García Vilcapoma (2004)',
      },
      {
        subtype: 'Mismo autor en un mismo año (a, b, c ordenados alfabéticamente por título)',
        note: 'Según el orden alfabético del título («About…» = a, «Publication…» = b, «Style…» = c), las letras minúsculas se mantienen iguales en cita y referencia.',
        segments: [
          { text: 'American Psychological Association. (2020a). ' },
          { text: 'About APA', italic: true },
          { text: '. https://www.apa.org/about/' },
        ],
        additionalReferences: [
          [
            { text: 'American Psychological Association. (2020b). ' },
            { text: 'Publication Manual of the American Psychological Association', italic: true },
            { text: ' (7.ª ed.). https://doi.org/10.1037/0000165-000' },
          ],
          [
            { text: 'American Psychological Association. (2020c). ' },
            { text: 'Style and grammar guidelines', italic: true },
            { text: '. https://apastyle.apa.org/style-grammar-guidelines' },
          ],
        ],
        inTextParenthetical: '(APA, 2020a, 2020b, 2020c)',
        inTextNarrative: 'APA (2020a, 2020b, 2020c)',
      },
      {
        subtype: 'Fuente secundaria (lo único que se coloca en Referencias en una cita de cita)',
        note: 'Si en el texto citaste «(Lozano Alcobendas, 2004, citado por Cruz-Aldrete, 2017)», aquí solo pones a Cruz-Aldrete.',
        segments: [
          { text: 'Cruz-Aldrete, M. (2017). ' },
          { text: 'Manos a la obra: lengua de señas, comunidad sorda y educación', italic: true },
          { text: '. Universidad Autónoma del Estado de Morelos.' },
        ],
        inTextParenthetical: '(Lozano Alcobendas, 2004, citado por Cruz-Aldrete, 2017)',
        inTextNarrative: 'Lozano Alcobendas (2004, citado por Cruz-Aldrete, 2017)',
      },
      {
        subtype: 'Entrevista publicada en video o podcast (SÍ lleva referencia)',
        note: 'Cuando la entrevista está disponible públicamente en línea, se referencia según la plataforma.',
        segments: [
          { text: 'Van Nuys, D. (Productor). (25 de enero de 2008). ' },
          { text: 'Sign language for babies (#134)', italic: true },
          { text: ' [Episodio de podcast de audio]. En ' },
          { text: 'Shrink Rap Radio', italic: true },
          { text: '. http://shrinkrapradio.com/134-sign-language-for-babies/' },
        ],
        inTextParenthetical: '(Van Nuys, 2008)',
        inTextNarrative: 'Van Nuys (2008)',
      },
    ],
    extraGuidance: {
      title: 'Resumen claro: ¿Cómo citar y qué va en Referencias?',
      items: [
        {
          heading: 'Varios libros o mismo autor/año (a, b, c)',
          detail:
            'Libros distintos en 1 cita: se ordenan A–Z con «;» y cada libro va aparte en Referencias. Mismo autor y año: se asigna 2020a, 2020b, 2020c según el orden alfabético del título y todas van en Referencias.',
        },
        {
          heading: 'Cita de cita vs. Comunicación personal',
          detail:
            'En Cita de cita («citado por...»), solo va en Referencias la obra secundaria que sí leíste. En entrevistas privadas o correos («comunicación personal»), NO va en Referencias.',
        },
        {
          heading: 'Entrevistas de tesis vs. Entrevistas publicadas',
          detail:
            '1) A tus participantes de tesis: se presentan en Resultados (ej. Participante 1) y NO van en Referencias. 2) Publicadas en diarios, YouTube o podcast: SÍ van en Referencias.',
        },
      ],
    },
  },

  // ===========================================================================
  // 11. TABLAS Y FIGURAS
  // ===========================================================================
  {
    id: 'tablas_figuras',
    title: 'Tablas y Figuras',
    shortTitle: 'Tablas y Figuras',
    sourceAttribution: MANUAL_UNIFE_ATTRIBUTION,
    subtitle:
      'Guía completa para citar en el texto, titular con número y cursiva, redactar notas al pie (tomado o adaptado de) y referenciar tablas o figuras según las normas APA 7.',
    calloutNote:
      'Toda tabla o figura se numera consecutivamente (Tabla 1, Tabla 2; Figura 1, Figura 2) en negrita y con su título en cursiva arriba del gráfico o tabla. Si la tabla o figura es elaboración propia con datos propios, NO requiere nota de fuente ni entrada en referencias; si se toma o adapta de otro autor, lleva Nota de fuente al pie y entrada completa en la lista de referencias.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Mención en el texto',
        description:
          'En el cuerpo del trabajo siempre se menciona la tabla o figura por su número exacto (en minúscula dentro de la oración: "en la tabla 1" / "en la figura 2"). Nunca usar "en la tabla siguiente" o "arriba".',
        parenthetical: {
          prefix: 'Los puntajes de comprensión y autoeficacia muestran diferencias significativas según el grupo evaluado ',
          quoteOrText:
            '“con un coeficiente positivo entre la variable emocional y el rendimiento académico”',
          citation: ' (véase la Tabla 1; Gutiérrez-García y Landeros-Velázquez, 2018, p. 11).',
          note: 'Al pie de la tabla tomada de otro autor se escribe: Nota. Tomado de [Título o autor], año, p. X.',
        },
        narrative: {
          leadIn: 'Como se observa en la Figura 3 (APA Style, 2019a), ',
          quoteOrText:
            'los promedios de decisión bajo riesgo alto presentan menor dispersión en adultos jóvenes que en adolescentes',
          citationSuffix: '.',
          note: 'En el texto se remite directamente a "la Tabla 1" o "la Figura 3" y en la nota al pie se da el crédito completo.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: 'Nota de pie de tabla o figura',
        description:
          'Debajo de la tabla o figura reproducida o adaptada de otra fuente se coloca la palabra "Nota." en cursiva seguida de punto, con la explicación general, atribución de fuente y notas de probabilidad.',
        parenthetical: {
          prefix: 'Ejemplo oficial de Nota al pie debajo de una figura o tabla tomada de otra fuente:',
          quoteOrText:
            'Nota. El mapa no incluye datos de Puerto Rico. Adaptado de 2017 Poverty Rate in the United States, por U.S. Census Bureau, 2017 (https://www.census.gov/library/visualizations/2018/comm/acs-poverty-map.html). En el dominio público.',
          citation: ' (APA Style, 2019c)',
          note: 'Orden estricto de las notas al pie de tabla/figura: 1.° Nota general, 2.° Fuente (De / Adaptado de), 3.° Notas específicas (a, b), 4.° Notas de probabilidad (*p < .05).',
        },
        narrative: {
          leadIn:
            'De acuerdo con el Manual de Trabajo (2021), la nota de atribución de una figura reproducida se redacta así debajo de la imagen:',
          quoteOrText:
            'Nota. De Table components [Imagen de una tabla], por APA Style, 2019, Style and Grammar Guidelines (https://apastyle.apa.org/style-grammar-guidelines/tables-figures/tables). Copyright por American Psychological Association.',
          citationSuffix: '',
          note: 'Si el investigador elaboró la tabla con sus propios datos recolectados en campo, no coloca "Fuente: Elaboración propia".',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Interpretación de datos visuales',
        description:
          'Al explicar una tabla o figura en el texto, se resaltan los hallazgos clave sin repetir todos los números de las celdas.',
        parenthetical: {
          quoteOrText:
            'En la tabla 2 se aprecia que los ítems de la escala superan el criterio psicométrico de homogeneidad establecido',
          citation: ' (Medrano et al., 2019, p. 24).',
          note: 'Si una tabla solo presenta nota de probabilidad (*p < .05), puede colocarse sin la palabra "Nota.".',
        },
        narrative: {
          leadIn: 'En la Figura 5 (Consensus_Flowchart.svg, 2011), ',
          quoteOrText:
            'el diagrama de flujo sintetiza las etapas de revisión editorial hasta alcanzar un consenso final.',
          citationSuffix: '',
          note: 'Toda tabla o figura reproducida o adaptada de internet debe incluirse también en la Lista de Referencias al final.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Creador del gráfico / tabla)',
        ruleSummary: 'En nota al pie: "por Nombre Inicial Apellido, Año". En referencia: "Apellido, N. (Año).".',
        parentheticalCitation: '(Lab, 2010)',
        narrativeCitation: 'Lab (2010)',
        referenceExample: [
          { text: 'Lab. (2010). ' },
          { text: 'Distribución de laboratorio', italic: true },
          { text: ' [Dibujo]. Universidad de Granada. http://www.ugr.es/~andyk/lab/dist.jpg' },
        ],
      },
      {
        countLabel: '2 autores',
        ruleSummary: 'Unidos con "y" en español tanto en la nota de fuente como en la lista de referencias.',
        parentheticalCitation: '(Gutiérrez-García y Landeros-Velázquez, 2018)',
        narrativeCitation: 'Gutiérrez-García y Landeros-Velázquez (2018)',
        referenceExample: [
          { text: 'Gutiérrez-García, A. y Landeros-Velázquez, M. (2018). Autoeficacia académica y ansiedad, como incidente crítico, en mujeres y hombres universitarios. ' },
          { text: 'Revista Costarricense de Psicología, 37', italic: true },
          { text: '(1), 1-25. http://dx.doi.org/10.22544/rcps.v37i01.01' },
        ],
      },
      {
        countLabel: '3 a 20 autores',
        ruleSummary: 'Primer autor + "et al." en texto y nota al pie; todos hasta 20 autores en la referencia con "y".',
        parentheticalCitation: '(Medrano et al., 2019)',
        narrativeCitation: 'Medrano et al. (2019)',
        referenceExample: [
          { text: 'Medrano, L., Franco, P., Flores-Kanter, P. y Mustaca, A. (2019). Intolerancia a la frustración y estrategias cognitivas de regulación emocional en la predicción de la agresividad. ' },
          { text: 'Suma Psicológica, 26', italic: true },
          { text: '(1), 19-27. https://www.redalyc.org/articulo.oa?id=1342/134261262003' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+)',
        ruleSummary: 'En texto y nota: Primer autor + "et al.". En referencia: primeros 19, ". . ." y último autor.',
        parentheticalCitation: '(Fiorentini et al., 2015)',
        narrativeCitation: 'Fiorentini et al. (2015)',
        referenceExample: [
          {
            text: 'Fiorentini, L., Arismendi, M., Vanotti, S., Vernis, S., Garcea, O., Yorio, A., Castro, B., Flores, C., Quispe, D., Paredes, F., Ramos, G., Medina, H., Silva, I., Cruz, J., León, K., Soto, L., Navarro, N., Mendoza, O., Gómez, Q., . . . Salazar, Z. (2015). Alteración de la formación de conceptos. ',
          },
          { text: 'Revista Neuropsicología Latinoamericana, 7', italic: true },
          { text: '(1), 1-11.' },
        ],
      },
      {
        countLabel: 'Autor corporativo (APA Style / CK-12 / INEI)',
        ruleSummary: 'Muy frecuente en mapas estadísticos, gráficos oficiales e infografías institucionales.',
        parentheticalCitation: '(APA Style, 2019a)',
        narrativeCitation: 'APA Style (2019a)',
        referenceExample: [
          { text: 'APA Style. (2019a). ' },
          { text: 'Sample bar graph', italic: true },
          { text: ' [Gráfico]. Style and grammar guidelines. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-figures#bar' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula para referenciar una tabla o figura tomada de otra fuente',
      tokens: [
        {
          label: 'Autor o Institución',
          template: 'APA Style',
          punctuationAfter: '. ',
          detail: 'Autor o entidad creadora de la tabla o figura.',
        },
        {
          label: 'Año',
          template: '(2019)',
          punctuationAfter: '. ',
          detail: 'Año de publicación del recurso visual.',
        },
        {
          label: 'Título de la tabla o figura',
          template: 'Table components',
          italic: true,
          punctuationAfter: ' ',
          detail: 'En cursiva. Si no tiene título, describir entre corchetes.',
        },
        {
          label: 'Tipo visual entre corchetes',
          template: '[Imagen de una tabla] / [Gráfico] / [Mapa] / [Diagrama]',
          punctuationAfter: '. ',
          detail: 'Sin cursiva. Precisa la naturaleza del recurso visual.',
        },
        {
          label: 'Fuente y URL',
          template: 'Style and grammar guidelines. https://...',
          detail: 'Nombre del sitio/revista/libro donde aparece y URL directa sin punto final.',
        },
      ],
      visualRules: [
        'Caso 1 — Datos propios de tu tesis o estudio: lleva Número en negrita (Tabla 1), Título en cursiva arriba y Nota general si requiere aclarar abreviaturas. NO lleva "Elaboración propia" ni entrada en referencias.',
        'Caso 2 — Tabla o figura tomada de un libro o artículo: al pie lleva Nota. Tomado de Título de la obra (p. X), por N. Apellido, Año, Editorial o URL. Además, el libro o artículo completo va en la lista de referencias.',
        'Caso 3 — Tabla o figura adaptada (modificada por ti): al pie lleva Nota. Adaptado de... y la fuente original va en la lista de referencias.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'Imagen de una tabla (Manual UNIFÉ)',
        segments: [
          { text: 'APA Style. (2019d). ' },
          { text: 'Table components', italic: true },
          { text: ' [Imagen de una tabla]. Style and grammar guidelines. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/tables' },
        ],
        inTextParenthetical: '(APA Style, 2019d)',
        inTextNarrative: 'APA Style (2019d)',
      },
      {
        subtype: 'Gráfico estadístico en línea',
        segments: [
          { text: 'APA Style. (2019a). ' },
          { text: 'Sample bar graph', italic: true },
          { text: ' [Gráfico]. Style and grammar guidelines. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-figures#bar' },
        ],
        inTextParenthetical: '(APA Style, 2019a)',
        inTextNarrative: 'APA Style (2019a)',
      },
      {
        subtype: 'Diagrama de flujo con licencia abierta',
        segments: [
          { text: 'Consensus_Flowchart.svg. (2011). ' },
          { text: 'File: Diagrama de flujo Consenso.svg', italic: true },
          { text: ' [Diagrama]. Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Diagrama_de_flujo_Consenso.svg' },
        ],
        inTextParenthetical: '(Consensus_Flowchart.svg, 2011)',
        inTextNarrative: 'Consensus_Flowchart.svg (2011)',
      },
      {
        subtype: 'Dibujo o plano académico',
        segments: [
          { text: 'Lab. (2010). ' },
          { text: 'Distribución de laboratorio', italic: true },
          { text: ' [Dibujo]. Universidad de Granada. http://www.ugr.es/~andyk/lab/dist.jpg' },
        ],
        inTextParenthetical: '(Lab, 2010)',
        inTextNarrative: 'Lab (2010)',
      },
    ],
  },

  // ===========================================================================
  // 12. INTELIGENCIA ARTIFICIAL
  // ===========================================================================
  {
    id: 'ia',
    title: 'Inteligencia Artificial y Modelos de Lenguaje',
    shortTitle: 'Inteligencia Artificial',
    sourceAttribution: APA_OFFICIAL_ATTRIBUTION,
    subtitle:
      'Lineamiento oficial actualizado de APA Style (blog oficial de Timothy McAdoo) adaptado al español para citar ChatGPT y herramientas de inteligencia artificial generativa.',
    calloutNote:
      'Como los modelos de IA generativa no figuraban en el manual de 2020 de la Dra. Hilda Figueroa, se aplica la estructura oficial vigente de apastyle.apa.org: Empresa creadora. (Año). Nombre del modelo (versión) [Modelo de lenguaje de gran tamaño]. URL.',
    inTextExamples: [
      {
        id: 'corta',
        label: 'Cita textual corta',
        ruleBadge: 'Prompt + respuesta (< 40 palabras)',
        description:
          'Según la guía oficial de APA Style (How to cite ChatGPT), como cada sesión genera una respuesta irrepetible para otros lectores, se debe indicar el prompt exacto utilizado y citar a la empresa creadora y el año.',
        parenthetical: {
          prefix:
            'Al consultar con el prompt “¿La división entre hemisferio izquierdo y derecho es real o una metáfora?”, la respuesta generada precisó que ',
          quoteOrText:
            '“aunque ambos hemisferios presentan cierta especialización funcional, afirmar que una persona es estrictamente de cerebro izquierdo o derecho resulta una simplificación excesiva”',
          citation: ' (OpenAI, 2026).',
          note: 'El autor en la cita es la empresa desarrolladora del algoritmo (OpenAI, Anthropic, Google), nunca "ChatGPT".',
        },
        narrative: {
          leadIn:
            'Cuando se ingresó el prompt “¿La división entre hemisferio izquierdo y derecho es real o una metáfora?”, OpenAI (2026) generó un texto que señala que ',
          quoteOrText:
            '“aunque ambos hemisferios presentan cierta especialización funcional, afirmar que una persona es estrictamente de cerebro izquierdo o derecho resulta una simplificación excesiva”',
          citationSuffix: '.',
          note: 'Conviene explicar en la sección de Método o Introducción cómo se utilizó exactamente la herramienta de IA.',
        },
      },
      {
        id: 'bloque',
        label: 'Cita textual en bloque',
        ruleBadge: 'Respuesta extensa (≥ 40 palabras)',
        description:
          'Si el fragmento generado por la IA tiene 40 o más palabras, se coloca en bloque independiente con sangría de 1.27 cm, sin comillas, y si es muy largo se remite al Apéndice A.',
        parenthetical: {
          prefix:
            'Ante la indicación “Explica tres criterios metodológicos para evaluar la validez de una rúbrica cualitativa”, la herramienta generó el siguiente desarrollo:',
          quoteOrText:
            'Para evaluar la validez de una rúbrica cualitativa se recomienda verificar primero la pertinencia conceptual de sus descriptores frente a los objetivos del estudio; segundo, someter los niveles de desempeño a juicio de expertos disciplinares; y tercero, realizar una aplicación piloto para comprobar la consistencia interpretativa entre distintos evaluadores.',
          citation: ' (OpenAI, 2026; véase Apéndice A para la transcripción completa)',
          note: 'APA Style recomienda incluir la conversación completa en un Apéndice o material suplementario cuando el texto generado es extenso.',
        },
        narrative: {
          leadIn:
            'Al solicitar mediante prompt una síntesis sobre análisis temático reflexivo, OpenAI (2026) produjo la siguiente explicación:',
          quoteOrText:
            'Para evaluar la validez de una rúbrica cualitativa se recomienda verificar primero la pertinencia conceptual de sus descriptores frente a los objetivos del estudio; segundo, someter los niveles de desempeño a juicio de expertos disciplinares; y tercero, realizar una aplicación piloto para comprobar la consistencia interpretativa entre distintos evaluadores.',
          citationSuffix: ' (véase Apéndice A)',
          note: 'Cuando las respuestas completas van en el Apéndice A, se hace la remisión correspondiente en el cuerpo del texto.',
        },
      },
      {
        id: 'parafrasis',
        label: 'Paráfrasis',
        ruleBadge: 'Asistencia o lluvia de ideas',
        description:
          'Si se resume o reformula el texto generado por la IA (por ejemplo, para estructurar categorías iniciales o revisar conceptos), se acredita igualmente a la empresa creadora y el año.',
        parenthetical: {
          quoteOrText:
            'Al explorar posibles categorías de análisis mediante el prompt “Sugiere dimensiones para estudiar la motivación lectora universitaria”, se identificaron ejes vinculados con la autoeficacia, el interés intrínseco y el entorno académico',
          citation: ' (OpenAI, 2026).',
          note: 'Aun en paráfrasis, se recomienda transparentar el prompt empleado para garantizar la trazabilidad metodológica.',
        },
        narrative: {
          leadIn: 'Tras utilizar la herramienta generativa para contrastar enfoques teóricos, OpenAI (2026) ',
          quoteOrText:
            'propuso diferenciar entre factores motivacionales internos y condiciones institucionales de lectura.',
          citationSuffix: '',
          note: 'Nunca presentar texto generado por IA como producción intelectual propia sin atribución explícita.',
        },
      },
    ],
    authorRules: [
      {
        countLabel: '1 autor (Empresa creadora del modelo)',
        ruleSummary:
          'Es el estándar oficial de APA 7 para herramientas de IA: el autor es la organización o empresa desarrolladora del modelo.',
        parentheticalCitation: '(OpenAI, 2026)',
        narrativeCitation: 'OpenAI (2026)',
        referenceExample: [
          { text: 'OpenAI. (2026). ' },
          { text: 'ChatGPT', italic: true },
          { text: ' (versión GPT-4o) [Modelo de lenguaje de gran tamaño]. https://chat.openai.com' },
        ],
      },
      {
        countLabel: '2 autores (Colaboración de dos entidades o investigadores)',
        ruleSummary:
          'Cuando un modelo o software de IA abierto es publicado conjuntamente por dos empresas o autores, unidos con "y" en español.',
        parentheticalCitation: '(Mistral AI y Hugging Face, 2025)',
        narrativeCitation: 'Mistral AI y Hugging Face (2025)',
        referenceExample: [
          { text: 'Mistral AI y Hugging Face. (2025). ' },
          { text: 'Mistral Large', italic: true },
          { text: ' (versión 2.1) [Modelo de lenguaje de gran tamaño]. https://huggingface.co/mistralai' },
        ],
      },
      {
        countLabel: '3 a 20 autores (Equipo creador de modelo / paper técnico)',
        ruleSummary:
          'Si se cita el sistema o modelo desarrollado por un equipo acreditado de 3 a 20 autores: "et al." en texto; todos en referencia con "y".',
        parentheticalCitation: '(Touvron et al., 2024)',
        narrativeCitation: 'Touvron et al. (2024)',
        referenceExample: [
          { text: 'Touvron, H., Lavril, T., Izacard, G., Martinet, X., Lachaux, M. y Lample, G. (2024). ' },
          { text: 'LLaMA', italic: true },
          { text: ' (versión 3.1) [Modelo de lenguaje de gran tamaño]. Meta AI. https://llama.meta.com' },
        ],
      },
      {
        countLabel: 'Más de 20 autores (21+ investigadores en modelo fundacional)',
        ruleSummary:
          'En cita: Primer autor + "et al.". En referencia: 19 primeros autores, ". . ." y último autor.',
        parentheticalCitation: '(Vaswani et al., 2023)',
        narrativeCitation: 'Vaswani et al. (2023)',
        referenceExample: [
          {
            text: 'Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A., Kaiser, L., Polosukhin, I., Brown, T., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P., Neelakantan, A., Shyam, P., Sastry, G., Askell, A., Agarwal, S., . . . Sutskever, I. (2023). ',
          },
          { text: 'Arquitectura Transformer abierta', italic: true },
          { text: ' (versión 1.0) [Modelo de lenguaje de gran tamaño]. https://arxiv.org/abs/1706.03762' },
        ],
      },
      {
        countLabel: 'Autor corporativo (Plataforma institucional / IA)',
        ruleSummary:
          'Cuando el nombre de la empresa y el propietario coinciden, no se repite el nombre de la empresa en el elemento Fuente: va directo la URL.',
        parentheticalCitation: '(Anthropic, 2026) · (Google, 2026)',
        narrativeCitation: 'Anthropic (2026) · Google (2026)',
        referenceExample: [
          { text: 'Google. (2026). ' },
          { text: 'Gemini', italic: true },
          { text: ' (versión 2.5 Pro) [Modelo de lenguaje de gran tamaño]. https://gemini.google.com' },
        ],
      },
    ],
    formula: {
      summaryLabel: 'Fórmula oficial APA 7 actualizada para Inteligencia Artificial',
      tokens: [
        {
          label: 'Empresa creadora',
          template: 'OpenAI',
          punctuationAfter: '. ',
          detail: 'Nombre oficial de la empresa u organización desarrolladora.',
        },
        {
          label: 'Año',
          template: '(2026)',
          punctuationAfter: '. ',
          detail: 'Año de la versión utilizada entre paréntesis.',
        },
        {
          label: 'Nombre del modelo',
          template: 'ChatGPT',
          italic: true,
          punctuationAfter: ' ',
          detail: 'Título del software/modelo en cursiva.',
        },
        {
          label: 'Versión',
          template: '(versión GPT-4o)',
          punctuationAfter: ' ',
          detail: 'Entre paréntesis y SIN cursiva. Puede ser versión de modelo o fecha (p. ej. versión del 14 de marzo).',
        },
        {
          label: 'Descriptor entre corchetes',
          template: '[Modelo de lenguaje de gran tamaño]',
          punctuationAfter: '. ',
          detail: 'Descripción del tipo de sistema entre corchetes y sin cursiva (o [IA generativa] para generadores de imagen).',
        },
        {
          label: 'URL',
          template: 'https://chat.openai.com',
          detail: 'Dirección web oficial donde se accede al modelo, sin punto al final.',
        },
      ],
      visualRules: [
        'De acuerdo con el blog oficial de APA Style (McAdoo, "How to cite ChatGPT"), el descriptor [Modelo de lenguaje de gran tamaño] traduce fielmente [Large language model].',
        'No se coloca punto ni coma después del título en cursiva antes del paréntesis de versión: ChatGPT (versión GPT-4o) [Modelo de lenguaje de gran tamaño].',
        'Como la empresa creadora ya figura en el elemento Autor (OpenAI, Google, Anthropic), no se repite como editorial antes de la URL.',
      ],
    },
    referenceExamples: [
      {
        subtype: 'ChatGPT — Modelo oficial vigente',
        segments: [
          { text: 'OpenAI. (2026). ' },
          { text: 'ChatGPT', italic: true },
          { text: ' (versión GPT-4o) [Modelo de lenguaje de gran tamaño]. https://chat.openai.com' },
        ],
        inTextParenthetical: '(OpenAI, 2026)',
        inTextNarrative: 'OpenAI (2026)',
      },
      {
        subtype: 'ChatGPT — Formato con fecha de versión (Blog oficial APA Style en español)',
        note: 'Equivalente en español al ejemplo base de Timothy McAdoo en apastyle.apa.org/blog/how-to-cite-chatgpt.',
        segments: [
          { text: 'OpenAI. (2023). ' },
          { text: 'ChatGPT', italic: true },
          { text: ' (versión del 14 de marzo) [Modelo de lenguaje de gran tamaño]. https://chat.openai.com/chat' },
        ],
        inTextParenthetical: '(OpenAI, 2023)',
        inTextNarrative: 'OpenAI (2023)',
      },
      {
        subtype: 'Gemini (Google)',
        segments: [
          { text: 'Google. (2026). ' },
          { text: 'Gemini', italic: true },
          { text: ' (versión 2.5 Pro) [Modelo de lenguaje de gran tamaño]. https://gemini.google.com' },
        ],
        inTextParenthetical: '(Google, 2026)',
        inTextNarrative: 'Google (2026)',
      },
      {
        subtype: 'Claude (Anthropic)',
        segments: [
          { text: 'Anthropic. (2026). ' },
          { text: 'Claude', italic: true },
          { text: ' (versión 3.7 Sonnet) [Modelo de lenguaje de gran tamaño]. https://claude.ai' },
        ],
        inTextParenthetical: '(Anthropic, 2026)',
        inTextNarrative: 'Anthropic (2026)',
      },
    ],
    extraGuidance: {
      title: 'Recomendaciones éticas y de transparencia de APA Style para uso de IA',
      items: [
        {
          heading: '1. ¿Por qué no se cita como comunicación personal?',
          detail:
            'Aunque la respuesta es única para tu sesión, APA Style indica que el texto fue generado por un modelo de software y no por una persona humana; por ello SÍ debe incluirse en la lista de referencias acreditando a la empresa desarrolladora.',
        },
        {
          heading: '2. Registro del prompt en el texto',
          detail:
            'Describe siempre en el Método (o al introducir la cita) el prompt exacto que escribiste y explica qué parte del análisis, edición o borrador recibió asistencia de la herramienta.',
        },
        {
          heading: '3. Uso de Apéndices (Apéndice A)',
          detail:
            'Si la conversación con ChatGPT supera un párrafo o contiene varios intercambios clave, incluye la transcripción íntegra en un Apéndice y remite a él en la cita: (OpenAI, 2026; véase Apéndice A).',
        },
      ],
    },
  },
];
