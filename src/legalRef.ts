/**
 * ============================================================================
 * ONE REFERENCE FOR A PLACE IN A LEGAL TEXT: the string, its parts, and the two functions that
 * read and write it.
 * ============================================================================
 *
 * LexPin v0, step 1. One string combines the jurisdiction, the act, its edition and language, the
 * place inside the act (article, paragraph, point) and, where exact words matter, a digest of a
 * quote. Two choices shape it: (1) short act keys in ONE register, with the official ids as
 * columns; (2) exact words are pinned by a QUOTE checked inside the named place, never by a
 * character range.
 *
 * THE STRING
 *
 *   ref      = jur ":" act "@" edition [ ":" lang ] [ "/" path ] [ "!" reading ] [ "#q=" quote ]
 *   jur      = an ISO 3166-1 code in lower case ("pt"), a region of one ("pt-20"), "eu", or "int"
 *              (an agreement between States)
 *   act      = name | kind "." year "." id [ "." extra ]        (see THE ACT PART below)
 *   edition  = YYYY-MM-DD, the day the text states for itself, or "orig" (as first published)
 *   lang     = a BCP 47 code in lower case, written only when it is not the act's default
 *   path     = segment *( "/" segment );  segment = kind "_" label [ ".." label ]
 *   reading  = "a-contrario"
 *   quote    = first [ ".." last ] ":" digest: the first and the last word of the quote, normalised (lower case,
 *              in UTF-8 as they are: the one part of a reference outside ASCII), and the first 16 hex characters of
 *              the SHA-256 of the normalised quote (`normaliseQuoteText`, LexPin v0 clause 4.7)
 *
 *   pt:civa@2026-05-20/anx_lista-i/pnt_2.27          CIVA Lista I verba 2.27, the edition of 20-05-2026
 *   pt:civa@2026-05-20/art_6/par_6/pnt_a!a-contrario CIVA Art. 6.º n.º 6 a), a contrario
 *   eu:dir.2006.112@2025-04-14/art_54/par_1/sub_2    Directive 2006/112/EC Art. 54(1), second subparagraph
 *   pt:portaria.2023.87.s2@orig                      Portaria n.º 87/2023 (2.ª Série), as first published
 *
 * THE ACT PART HAS FIXED POSITIONS, so that a reference parses by fixed rules for every Member
 * State of the European Union and for the Union's own bodies. Two forms, told apart by the dots:
 *   - a NAME, one field: a code that people cite by name (`civa`, `ustg`, `cgi`). The register says
 *     which act made it.
 *   - a NUMBERED act, three or four fields in ONE order for every jurisdiction:
 *       1. kind   what sort of act, and for an EU body or an authority who issued it: `lei`, `dl`,
 *                 `portaria`, `at-oc`, `dir`, `reg`, `reg-impl`, `ec-notes`, `cjeu`. A closed list per
 *                 jurisdiction, in the register.
 *       2. year   four digits: the year of the act.
 *       3. id     the act's own number in that year, as the law prints it by the label rule
 *                 (`87`, `10-a`, `394-b`). Where the law gives an act NO number (Belgium and
 *                 Luxembourg cite a law by its date), the month and day, `07-03`.
 *       4. extra  only when the law itself needs it to tell two acts apart: a series (`s2`).
 *   THE YEAR COMES FIRST because it is the one thing every act of every State has. A number is not:
 *   so "kind, year" is always there and always in the same place, and the EU's own identifiers
 *   (ELI `dir/2006/112`, CELEX `32006L0112`) use the same order. Portugal prints "87/2023"; the
 *   reference writes `2023.87`, and the one renderer per State prints it back the State's way.
 *   The day of an act ("de 10 de outubro") is not in the string: kind, year and id name the act;
 *   the day is a column of the register.
 *
 * EVERY REFERENCE NAMES ITS EDITION (LexPin v0, LEXPIN-4-01, 4 December 2026): `jur:act` and the
 * edition are required. A law's text changes over time (a place gets new words, moves, is repealed),
 * so a string with no edition names no one text, and it is refused (`edition_needed`). The act key
 * alone (`pt:civa`) names an act, as a register row does: it is no reference, and
 * `parseLegalWork` reads it. Each optional part has its own separator, so a part that is left out
 * cannot be read as another. ONE SPELLING PER REFERENCE: every part is lower case and in one
 * order, so two strings name the same place only when they are equal. `formatLegalRef(parse(s))`
 * gives `s` back, and that is tested.
 *
 * WHAT THIS FILE DOES NOT KNOW: which acts exist (the register), and what a path means in one act
 * (that act's resolver). It is the grammar only, with no file read and no clock.
 *
 * WHAT IS BUILT ON A STANDARD: the path style `art_1/par_2` and the
 * kind codes are the EU Publications Office's (ELI, and its subdivision table); `@` for the version
 * date and `:lang` after it are Akoma Ntoso's and URN:LEX's; counting an unnumbered part is Akoma
 * Ntoso's rule; the quote is the W3C Web Annotation `TextQuoteSelector`.
 */
/**
 * THE KINDS OF A PATH SEGMENT. A closed list. One kind per level of the law's own numbering,
 * across legal systems: a Portuguese número, a German Absatz and an Italian comma are all `par`.
 */
export const LEGAL_REF_KINDS = Object.freeze([
  /** The basic numbered unit: Article, artigo, artículo, §, section. */
  'art',
  /** A numbered division of it: paragraph, número, apartado, Absatz, comma, subsection. */
  'par',
  /** An UNNUMBERED block, counted: the EU's subparagraph, a Spanish párrafo, a French alinéa. */
  'sub',
  /** A labelled item at any depth: point, alínea, subalínea, verba, letra, Nummer, Buchstabe. */
  'pnt',
  /** A dash item, counted: indent, guion, tiret. */
  'ind',
  /** A sentence, counted: Satz, periodo. */
  'snt',
  /** The words before a list, counted: introductory wording, corpo, caput. */
  'int',
  /** An annex, a list, a schedule: Annex III, Lista I, Anlage 3. */
  'anx',
  /** A recital. */
  'rct',
  /** A protocol of a treaty. */
  'prot',
  /** Containers, written only when the numbering restarts inside them. */
  'part', 'tit', 'cpt', 'sct',
  /** A page or a footnote, for a document that has nothing else. */
  'pg', 'fn',
  /** The words after a list, in the sentence the list is part of, counted: the EU's closing part, część wspólna. */
  'wrp',
  /** A citation of the preamble, counted: "Having regard to ...". */
  'cit',
  /** A subsection under a section: a container, written only when the numbering restarts inside it. */
  'ssct',
  /**
   * A provision an act numbers outside its articles, in a series of its own: a Spanish disposición adicional,
   * transitoria, derogatoria or final. Each label keeps the word of its series, as the act prints four series apart
   * (LEXPIN-4-12): «Disposición adicional sexta» is `dsp_adicional-sexta`, «Disposición derogatoria» `dsp_derogatoria`.
   * Added 2026-12-14, at the end, so no kind before it moves.
   */
  'dsp',
] as const);
export type LegalRefKind = (typeof LEGAL_REF_KINDS)[number];

const KIND_SET: ReadonlySet<string> = new Set(LEGAL_REF_KINDS);
export function isLegalRefKind(v: string): v is LegalRefKind {
  return KIND_SET.has(v);
}

/**
 * THE COUNTED KINDS: the law does not print a number for these, a reader counts them. The count
 * moves when a block is put in before it, so a count holds only in the edition the reference names
 * (every reference names one). And the label of a counted kind is the count: a whole number
 * from 1 (`sub_2`, `int_1`), so any other label is refused (`sub_a`).
 *
 * `int`, `wrp` and `cit` are counted since 2026-11-30: the law prints no label for the words before or
 * after a list or for a citation of a preamble, and the grammar takes no segment without a label.
 */
export const COUNTED_LEGAL_REF_KINDS: ReadonlySet<LegalRefKind> = new Set<LegalRefKind>(['sub', 'ind', 'snt', 'int', 'wrp', 'cit']);
const COUNT = /^[1-9][0-9]*$/;

export interface LegalRefSegment {
  kind: LegalRefKind;
  /** What the text prints, by the label rule (`legalRefLabel`): `58-a`, `2.27`, `lista-i`. */
  label: string;
  /** The last label of a range: `pnt_27..31` is `{ kind: 'pnt', label: '27', to: '31' }`. */
  to?: string;
}

export const LEGAL_REF_READINGS = Object.freeze(['a-contrario'] as const);
export type LegalRefReading = (typeof LEGAL_REF_READINGS)[number];

/** A reference, as data. `formatLegalRef` writes its one string. */
export interface LegalRef {
  /** `pt`, `pt-20`, `eu`, `int`. */
  jur: string;
  /** The act part, without the jurisdiction: `civa`, or `dl.2023.87`. `parseLegalActKey` reads its positions. */
  act: string;
  /** The day the text states for itself, or `orig`. Every reference names one (LEXPIN-4-01). */
  edition: string;
  /** Only when it is not the act's default language. */
  lang?: string;
  /** From the widest part to the smallest. Empty: the whole act. */
  path: LegalRefSegment[];
  reading?: LegalRefReading;
  /**
   * The first and the last word of the exact words meant at that place, normalised (`quoteWordsOf`): with
   * `quoteDigest`, what a reference carries after `#q=`. Both or neither.
   */
  quoteWords?: QuoteWords;
  /** `quoteDigest` of the exact words meant at that place. The words themselves are kept beside the reference. */
  quoteDigest?: string;
}

/** Why a string is not a reference. A closed list, so a caller can say which part is wrong. */
export const LEGAL_REF_ERRORS = Object.freeze([
  'empty', 'work', 'jurisdiction', 'act', 'edition', 'language', 'path', 'kind', 'label', 'range', 'reading', 'digest',
  'edition_needed',
] as const);
export type LegalRefError = (typeof LEGAL_REF_ERRORS)[number];

export type LegalRefParse =
  | { ok: true; ref: LegalRef }
  | { ok: false; error: LegalRefError; at: string };

const JUR = /^(?:[a-z]{2}(?:-[a-z0-9]{1,3})?|int)$/;
const SLUG = '[a-z0-9]+(?:-[a-z0-9]+)*';
const ACT_NAME = new RegExp(`^${SLUG}$`);
const ACT_NUMBERED = new RegExp(`^(${SLUG})\\.([12][0-9]{3})\\.(${SLUG})(?:\\.(${SLUG}))?$`);
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const LANG = /^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/;
const LABEL = /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/;
const DIGEST = /^[0-9a-f]{16}$/;

/** The act part of a reference, as data. See THE ACT PART in the header. */
export type LegalActKey =
  /** A code cited by name: `civa`. */
  | { form: 'named'; name: string }
  /** `kind.year.id[.extra]`: `dl.2023.87` is `{ kind: 'dl', year: 2023, id: '87' }`. */
  | { form: 'numbered'; kind: string; year: number; id: string; extra?: string };

/** Read the act part by its positions. Null when it is neither form. */
export function parseLegalActKey(act: string): LegalActKey | null {
  if (ACT_NAME.test(act)) return { form: 'named', name: act };
  const m = ACT_NUMBERED.exec(act);
  if (!m) return null;
  return { form: 'numbered', kind: m[1]!, year: Number(m[2]), id: m[3]!, ...(m[4] !== undefined ? { extra: m[4] } : {}) };
}

/** Write the act part. Throws on parts the grammar does not take. */
export function formatLegalActKey(key: LegalActKey): string {
  const text = key.form === 'named' ? key.name : `${key.kind}.${key.year}.${key.id}${key.extra !== undefined ? `.${key.extra}` : ''}`;
  if (parseLegalActKey(text) === null) throw new Error(`not an act key: ${text}`);
  return text;
}

function isRealDay(v: string): boolean {
  const m = DAY.exec(v);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

const bad = (error: LegalRefError, at: string): LegalRefParse => ({ ok: false, error, at });

/**
 * Read a reference. Strict: one spelling, lower case, the parts in their one order. A string that
 * is nearly right is refused with the part that is wrong, never repaired.
 */
export function parseLegalRef(input: string): LegalRefParse {
  if (typeof input !== 'string' || input.length === 0) return bad('empty', '');
  let rest = input;

  // From the right: the quote, then the reading. Each has its own separator.
  let quote: QuotePart | undefined;
  const hash = rest.indexOf('#');
  if (hash >= 0) {
    const tail = rest.slice(hash + 1);
    const read = tail.startsWith('q=') ? parseQuotePart(tail.slice(2)) : null;
    if (read === null || !read.ok) return bad('digest', tail);
    quote = read.quote;
    rest = rest.slice(0, hash);
  }
  let reading: LegalRefReading | undefined;
  const bang = rest.indexOf('!');
  if (bang >= 0) {
    const tail = rest.slice(bang + 1);
    const known = LEGAL_REF_READINGS.find((r) => r === tail);
    if (!known) return bad('reading', tail);
    reading = known;
    rest = rest.slice(0, bang);
  }

  // The path starts at the first "/".
  const slash = rest.indexOf('/');
  const pathText = slash >= 0 ? rest.slice(slash + 1) : null;
  const head = slash >= 0 ? rest.slice(0, slash) : rest;

  // The work, then "@" with the edition and the language.
  const at = head.indexOf('@');
  const work = at >= 0 ? head.slice(0, at) : head;
  const colon = work.indexOf(':');
  if (colon < 0) return bad('work', work);
  const jur = work.slice(0, colon);
  const act = work.slice(colon + 1);
  if (!JUR.test(jur)) return bad('jurisdiction', jur);
  if (parseLegalActKey(act) === null) return bad('act', act);

  // Every reference names its edition: with none, or with `@` and a language only, it names no one text.
  if (at < 0) return bad('edition_needed', work);
  const version = head.slice(at + 1);
  const sep = version.indexOf(':');
  const editionText = sep >= 0 ? version.slice(0, sep) : version;
  const langText = sep >= 0 ? version.slice(sep + 1) : null;
  if (editionText === '') return bad('edition_needed', version);
  if (editionText !== 'orig' && !isRealDay(editionText)) return bad('edition', editionText);
  const edition = editionText;
  let lang: string | undefined;
  if (langText !== null) {
    if (!LANG.test(langText)) return bad('language', langText);
    lang = langText;
  }

  let path: LegalRefSegment[] = [];
  if (pathText !== null) {
    const read = parseLegalPath(pathText);
    if (!read.ok) return read;
    path = read.path;
  }
  return {
    ok: true,
    ref: {
      jur, act, edition,
      ...(lang !== undefined ? { lang } : {}),
      path,
      ...(reading !== undefined ? { reading } : {}),
      ...(quote !== undefined ? { quoteWords: quote.words, quoteDigest: quote.digest } : {}),
    },
  };
}

export type LegalPathParse =
  | { ok: true; path: LegalRefSegment[] }
  | { ok: false; error: LegalRefError; at: string };

/**
 * Read the path part of a reference alone (`art_256/par_ii/pnt_3`, without the `/` that starts it): clause 4's
 * segments, the same rules and errors as `parseLegalRef`. For a resolver that keys a text by its places.
 */
export function parseLegalPath(pathText: string): LegalPathParse {
  if (pathText === '') return { ok: false, error: 'path', at: pathText };
  const path: LegalRefSegment[] = [];
  for (const part of pathText.split('/')) {
    const under = part.indexOf('_');
    if (under <= 0) return { ok: false, error: 'path', at: part };
    const kind = part.slice(0, under);
    if (!isLegalRefKind(kind)) return { ok: false, error: 'kind', at: kind };
    const labels = part.slice(under + 1).split('..');
    if (labels.length > 2) return { ok: false, error: 'range', at: part };
    if (!labels.every((l) => LABEL.test(l))) return { ok: false, error: 'label', at: part };
    if (COUNTED_LEGAL_REF_KINDS.has(kind) && !labels.every((l) => COUNT.test(l))) return { ok: false, error: 'label', at: part };
    if (labels.length === 2 && labels[0] === labels[1]) return { ok: false, error: 'range', at: part };
    path.push({ kind, label: labels[0]!, ...(labels.length === 2 ? { to: labels[1]! } : {}) });
  }
  return { ok: true, path };
}

/** Write a reference as its one string. Throws on a reference that the grammar does not take: a writer never emits one. */
export function formatLegalRef(ref: LegalRef): string {
  const text =
    `${ref.jur}:${ref.act}` +
    `@${ref.edition}${ref.lang !== undefined ? `:${ref.lang}` : ''}` +
    (ref.path.length > 0 ? `/${ref.path.map((s) => `${s.kind}_${s.label}${s.to !== undefined ? `..${s.to}` : ''}`).join('/')}` : '') +
    (ref.reading !== undefined ? `!${ref.reading}` : '') +
    (ref.quoteDigest !== undefined || ref.quoteWords !== undefined ? `#q=${writeQuotePart(ref.quoteWords, ref.quoteDigest)}` : '');
  const back = parseLegalRef(text);
  if (!back.ok) throw new Error(`not a legal reference (${back.error} at "${back.at}"): ${text}`);
  // A writer writes the one spelling of these parts: the string must read back to them, not to others (a label
  // `6/pnt_b` would read as two segments, a word `a..b` as two words, a word `n%C3%A3o` as `não`).
  if (!sameRef(back.ref, ref)) throw new Error(`not a legal reference of these parts (it reads back to others): ${text}`);
  return text;
}

/** Do two references hold the same parts (an absent part and one set to undefined are the same)? */
function sameRef(a: LegalRef, b: LegalRef): boolean {
  return a.jur === b.jur && a.act === b.act && a.edition === b.edition && a.lang === b.lang && a.reading === b.reading
    && a.path.length === b.path.length && a.path.every((s, i) => s.kind === b.path[i]!.kind && s.label === b.path[i]!.label && s.to === b.path[i]!.to)
    && a.quoteWords?.first === b.quoteWords?.first && a.quoteWords?.last === b.quoteWords?.last && a.quoteDigest === b.quoteDigest;
}

/** `pt:civa`: the act a reference is in, the key of the register of acts. */
export function legalRefWork(ref: Pick<LegalRef, 'jur' | 'act'>): string {
  return `${ref.jur}:${ref.act}`;
}

/** Why a string is not an act key: the errors of its two parts. */
export type LegalWorkError = Extract<LegalRefError, 'empty' | 'work' | 'jurisdiction' | 'act'>;
export type LegalWorkParse =
  | { ok: true; work: Pick<LegalRef, 'jur' | 'act'> }
  | { ok: false; error: LegalWorkError; at: string };

/**
 * Read an ACT KEY: `jur:act` and nothing more (`pt:civa`, `pt:dl.2023.87`), as a register row and the census name an
 * act. An act key names an act through all its editions, so it is no reference (LEXPIN-4-01): a string with an edition,
 * a place, a reading or a digest is refused (`work`), as is one the grammar's two parts do not take.
 */
export function parseLegalWork(input: string): LegalWorkParse {
  if (typeof input !== 'string' || input.length === 0) return { ok: false, error: 'empty', at: '' };
  if (/[@/!#]/.test(input)) return { ok: false, error: 'work', at: input };
  const colon = input.indexOf(':');
  if (colon < 0) return { ok: false, error: 'work', at: input };
  const jur = input.slice(0, colon);
  const act = input.slice(colon + 1);
  if (!JUR.test(jur)) return { ok: false, error: 'jurisdiction', at: jur };
  if (parseLegalActKey(act) === null) return { ok: false, error: 'act', at: act };
  return { ok: true, work: { jur, act } };
}

/** A Greek letter by its name. `ς` is the end form of `σ`; `ϛ ϟ ϡ` are the old numeral letters. */
export const GREEK_LABEL: Readonly<Record<string, string>> = Object.freeze({
  α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', ζ: 'zeta', η: 'eta', θ: 'theta', ι: 'iota', κ: 'kappa',
  λ: 'lambda', μ: 'mu', ν: 'nu', ξ: 'xi', ο: 'omicron', π: 'pi', ρ: 'rho', σ: 'sigma', ς: 'sigma', τ: 'tau',
  υ: 'upsilon', φ: 'phi', χ: 'chi', ψ: 'psi', ω: 'omega', ϛ: 'stigma', ϟ: 'koppa', ϡ: 'sampi',
});

/** The Bulgarian alphabet, each letter with a Latin spelling no other letter has. */
export const CYRILLIC_LABEL: Readonly<Record<string, string>> = Object.freeze({
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n',
  о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sht', ъ: 'ae', ь: 'ye',
  ю: 'yu', я: 'ya',
});

/**
 * A LIST LETTER WITH A MARK IS ANOTHER LETTER. Spain letters its points a), b), ... n), ñ), o) (Ley 37/1992 has a
 * point "ñ)"); Slovenia has c) and č). In a word a mark is spelling, and it is dropped ("Único" is "unico"). On a
 * label of one or two letters it makes another letter, so the mark is written by its name after the letter: "ñ" is
 * "n-tilde", never "n". The names of the marks the alphabets of the EU's languages use, by combining character.
 */
export const LATIN_MARK_LABEL: Readonly<Record<string, string>> = Object.freeze({
  '\u0300': 'grave', '\u0301': 'acute', '\u0302': 'circumflex', '\u0303': 'tilde', '\u0304': 'macron', '\u0306': 'breve',
  '\u0307': 'dot', '\u0308': 'diaeresis', '\u030a': 'ring', '\u030b': 'double-acute', '\u030c': 'caron', '\u0326': 'comma',
  '\u0327': 'cedilla', '\u0328': 'ogonek',
});

/** The letters of those alphabets that Unicode does not write as a letter and a mark, each by a name. */
export const LATIN_LETTER_LABEL: Readonly<Record<string, string>> = Object.freeze({
  đ: 'd-stroke', ł: 'l-stroke', ø: 'o-stroke', ħ: 'h-stroke', æ: 'ae-letter', œ: 'oe-letter', ß: 'sharp-s',
});

/**
 * A LATIN LETTER THAT UNICODE DOES NOT WRITE AS A LETTER AND A MARK, IN A WORD: its base letter, by a closed table
 * (Poland's «Uchwała» is `uchwala`, Germany's «Maßgabe» `massgabe`, Denmark's «Særregler» `saerregler`). In a word a
 * mark is spelling, and so is the stroke of such a letter. As a LIST letter the same letter keeps its name
 * (`LATIN_LETTER_LABEL`: «ł)» is `l-stroke`), because there it is another letter than «l)». A letter that is not in
 * this table and has no decomposition still gives no label: nothing is dropped because it has no mark.
 */
export const LATIN_WORD_LETTER: Readonly<Record<string, string>> = Object.freeze({
  ł: 'l', ø: 'o', đ: 'd', ħ: 'h', ı: 'i', ŀ: 'l', ß: 'ss', æ: 'ae', œ: 'oe', þ: 'th', ð: 'd',
});
/** The compatibility form of `ŀ`: NFKD writes it as `l` and a middle dot, which is also how the letter is often typed. */
const L_MIDDLE_DOT = /l\u00b7/g;
/** A text of one or two letters that holds a letter of the word table with no name as a list letter: a list letter with no label. */
const UNNAMED_LIST_LETTER = /^[\s([]*(?:(?:[a-z][\u0300-\u036f]*|[đłøħæœßþðı]|l\u00b7)){1,2}['’′]?[\s)\].:;,]*$/u;
const HAS_UNNAMED_LETTER = /[þðı]|l\u00b7/u;

/** A word (decomposed): its combining marks removed, and each letter of the word table written as its base letter. */
function wordLetters(decomposed: string): string {
  const plain = decomposed.replace(/[\u0300-\u036f]/g, '').replace(L_MIDDLE_DOT, 'l');
  let out = '';
  for (const ch of plain) out += Object.hasOwn(LATIN_WORD_LETTER, ch) ? LATIN_WORD_LETTER[ch]! : ch;
  return out;
}

/** One or two letters (decomposed), each with its marks, between the brackets and the punctuation a label is printed with. */
const LIST_LETTER = /^([\s([]*)((?:[a-z][\u0300-\u036f]*|[đłøħæœß]){1,2})(['’′]?[\s)\].:;,]*)$/u;
const LIST_LETTER_PIECE = /[a-z][\u0300-\u036f]*|[đłøħæœß]/gu;

/**
 * A decomposed text that is a list letter with a mark: the mark written by name ("n" + tilde is "n-tilde", "đ" is
 * "d-stroke", "dž" is "d-z-caron"). A letter written by a name is joined to its neighbours by "-"; two plain letters
 * stay together ("ch"). Null when the text is not such a letter: the caller then drops the marks, as in a word.
 * A mark with no name stays in the text, so the label rule gives no label: it is never guessed.
 */
function listLetterWithMarks(decomposed: string): string | null {
  const m = LIST_LETTER.exec(decomposed);
  if (!m) return null;
  const pieces = m[2]!.match(LIST_LETTER_PIECE)!;
  if (pieces.every((piece) => piece.length === 1 && !Object.hasOwn(LATIN_LETTER_LABEL, piece))) return null;
  let out = '';
  let lastWasNamed = false;
  for (const piece of pieces) {
    const special = Object.hasOwn(LATIN_LETTER_LABEL, piece) ? LATIN_LETTER_LABEL[piece]! : undefined;
    const named = special !== undefined || piece.length > 1;
    // ONE LETTER, ONE LABEL: Romanian's ș and ț (comma below) are also printed ş and ţ (cedilla), the form of older
    // texts. On `s` and `t` a cedilla is read as the comma, so a point printed either way has one reference.
    const marks = [...piece.slice(1)].map((mark) => (mark === '\u0327' && (piece[0] === 's' || piece[0] === 't') ? '\u0326' : mark));
    const written = special ?? [piece[0]!, ...marks.map((mark) => (Object.hasOwn(LATIN_MARK_LABEL, mark) ? LATIN_MARK_LABEL[mark]! : mark))].join(named ? '-' : '');
    out += (out !== '' && (named || lastWasNamed) ? '-' : '') + written;
    lastWasNamed = named;
  }
  return `${m[1]}${out}${m[3]}`;
}

function latinise(text: string, table: Readonly<Record<string, string>>): string {
  let out = '';
  let lastWasMapped = false;
  for (const ch of text) {
    const mapped = Object.hasOwn(table, ch) ? table[ch] : undefined;
    out += mapped !== undefined ? `${lastWasMapped ? '-' : ''}${mapped}` : ch;
    lastWasMapped = mapped !== undefined;
  }
  return out;
}

/**
 * THE LABEL RULE: a label is what the text prints, in lower case and ASCII, without ordinal marks
 * and without the punctuation that closes it; a space becomes "-".
 *
 *   "58.º-A" -> "58-a"     "§ 13b" -> "13b"     "283 bis" -> "283-bis"     "Uno." -> "uno"
 *   "a')"    -> "a-prime"  "1°"    -> "1"       "Lista I" -> "lista-i"     "5.5.2." -> "5.5.2"
 *   "a´)"    -> "a-prime"
 *   "(a)"    -> "a"        "2.º"   -> "2"       "aa)"     -> "aa"          "III"    -> "iii"
 *   "§ 1er." -> "1"        "Ier"   -> "i"       "1.1.4/1" -> "1.1.4-1"     "3:40a"  -> "3-40a"
 *
 * GREEK AND CYRILLIC LETTERS (Greece, Cyprus and Bulgaria number points with their own letters) are
 * written in Latin letters by a fixed table in which no two letters get the same spelling: a Greek
 * letter by its name ("α΄" -> "alpha", "στ΄" -> "sigma-tau"), a Cyrillic letter by `CYRILLIC_LABEL`
 * ("б)" -> "b", "ч)" -> "ch"). Two such letters in a row are joined by "-" ("αα" -> "alpha-alpha"),
 * so "цх" (`c-h`) and "ч" (`ch`) stay apart.
 *
 * A LATIN LIST LETTER WITH A MARK keeps the mark, by name ("ñ)" -> "n-tilde", "č)" -> "c-caron", "đ)" ->
 * "d-stroke"): `LATIN_MARK_LABEL`, `LATIN_LETTER_LABEL`. In a word the mark is dropped ("Único" -> "unico"), and a
 * letter that Unicode does not write as a letter and a mark is written as its base letter, by a closed table
 * ("Uchwała" -> "uchwala", "Maßgabe" -> "massgabe"): `LATIN_WORD_LETTER`. A list letter that has no name
 * (Icelandic "þ)") gives no label, and so does any letter that is in no table.
 *
 * It is a rule about what the LAW prints. It never makes a label out of a position ("the second
 * thing the parser saw"): a counted kind (`sub`, `ind`, `snt`) takes the count as the law's own
 * readers count it. Null when nothing printable is left, or a character stays that the grammar
 * does not take: the caller then has no label, never a guessed one.
 */
const FRENCH_FIRST = /(^|[^\p{L}\p{N}])(1|I)(?:er|re|ère|ᵉʳ|ʳᵉ)(?![\p{L}\p{N}])/gu;

export function legalRefLabel(printed: string): string | null {
  // Ordinal marks first ("58.º", "1.ª", "1°"): NFKD would turn "º" into the letter "o".
  let s = printed.replace(/\.?[º°ª]/g, '');
  // French writes the ordinal mark of "first" in letters: "Article 1er", "§ 1er", "Titre Ier", "Section 1re". It is a
  // mark as "º" is: Belgium prints "§ 1." and "§ 1er." in one code, and its Dutch text prints "§ 1".
  s = s.replace(FRENCH_FIRST, '$1$2').normalize('NFC').toLowerCase();
  // The mark after a Greek numeral letter ("α΄", often typed "α'") is not part of the label.
  if (/[\u0370-\u03ff]/.test(s)) s = s.replace(/['’′ʹ΄´]/g, '');
  // Any other text: the spacing acute "´" (U+00B4) is a prime. Spain's texts print «a´)» beside «a')»; NFKD would make
  // it a space and a combining mark, and "a´)" would be "a", the label of "a)" before it.
  else s = s.replace(/\u00b4/g, "'");
  // Cyrillic before the marks are taken off: "й" is its own letter, not "и" with a mark.
  s = latinise(s, CYRILLIC_LABEL);
  s = s.normalize('NFKD');
  // A list letter with a mark is another letter ("ñ" after "n"): its mark is written by name. In a word it is dropped.
  const listLetter = listLetterWithMarks(s);
  // A list letter of the word table that has no name ("þ)") gives no label: it is another letter than "th)".
  if (listLetter === null && UNNAMED_LIST_LETTER.test(s) && HAS_UNNAMED_LETTER.test(s)) return null;
  s = listLetter ?? wordLetters(s);
  s = latinise(s, GREEK_LABEL);
  s = s.trim();
  s = s.replace(/[§¶]/g, ' ');
  // A prime after a label (Spain's a'), b')) is part of the label; say it in ASCII.
  s = s.replace(/['’′]/g, '-prime');
  // Punctuation that opens or closes a label.
  s = s.replace(/^[\s([]+/, '').replace(/[\s)\].:;,]+$/, '');
  // A slash and a colon inside a number are separators the grammar keeps for itself: Belgium numbers what is put in
  // later with a slash ("Art. 1.1.4/1", "§ 3/1"), the Netherlands an article by its chapter and a colon ("3:40").
  s = s.replace(/[\s/:]+/g, '-').replace(/-{2,}/g, '-').replace(/\.-/g, '-');
  return LABEL.test(s) ? s : null;
}

/**
 * EXACT WORDS: a quote, kept beside the reference and looked for inside the place
 * the reference names. Never a character range: a range moves each time a file is extracted again,
 * and it fails without a sign (it still points at something).
 */
export interface LegalQuote {
  /** The words, as the text has them. */
  exact: string;
  /** Words just before and just after, when `exact` alone is not unique in the place. */
  prefix?: string;
  suffix?: string;
}

/**
 * THE ONE NORMALISATION (LexPin v0, LEXPIN-4-16, algorithm `lexpin-q1`), for a quote and for the text it is looked for
 * in. Loose on purpose (the editor, 13 December 2026: changing one T to a t made two references unequal): the case, the
 * form of a quotation mark, an apostrophe or a dash, white space next to punctuation, and what stands before the first
 * word and after the last one do not count. Letters, digits and accents do: `informação` is not `informacao`.
 *
 *   1. The Latin ligatures U+FB00 to U+FB06 to their letters (`ﬁ` is `fi`) and the full-width forms U+FF01 to U+FF5E to
 *      ASCII (`LIGATURES_AND_FULL_WIDTH`); then Unicode NFC. Not NFKC: it makes `107³` `1073` and `9.º` `9.o`, another
 *      place (the editor, 13 December 2026), so every other compatibility character stays as it is.
 *   2. Lower case: the default lower-case mapping, with no language rule (`toLowerCase`); then NFC again, as a lower-case
 *      letter can join a mark that its capital does not (`Ϊ` and an acute are `ΐ` once lower case).
 *   3. One form for each quotation mark, apostrophe and dash: U+0027, U+02BC, U+2018, U+2019 and U+201B between two
 *      word characters other than U+02BC are an apostrophe, U+0027; anywhere else a quotation mark, U+0022. U+02BC is
 *      a letter, but not for this test: so the steps give their own answer back (`aʼʼb` is `a""b`, as `a''b` is).
 *      Every other quotation mark (`QUOTATION_MARKS`) is U+0022, and every dash and minus (`DASHES`) U+002D.
 *   4. White space next to punctuation (general category P) is removed; each other run of white space is one space.
 *   5. What comes before the first word and after the last word is removed.
 *
 * White space is the 25 code points of q1 since 7 December 2026 (`WHITE_SPACE`, ECMAScript's `\s`); a word character
 * is a letter, a mark or a digit (general categories L, M, N); a word is a run of them. A text with no word normalises
 * to '' and has no fingerprint (`quoteWordsOf` gives null). The steps take Unicode 17.0.0's data. On an engine of
 * Unicode 16.0.0, `UNICODE_17_ADDED` gives the word characters, the punctuation and the lower-case letters of 17.0.0;
 * NFC and the condition Final_Sigma are the engine's own, so a text with a code point first assigned in 17.0.0 can
 * still normalise otherwise there (a mark 17.0.0 gives a combining class, a letter it makes cased). An engine older
 * than 16.0.0 lacks the code points of 16.0.0 too. Every text of a code point assigned before 16.0.0 normalises the
 * same on all of them.
 *
 * Each step takes a time that grows with the length of the text, never faster: white space and the ends are found
 * code point by code point, never by an expression that looks back over a run.
 */
export function normaliseQuoteText(text: string): string {
  return withinTheWords(text
    .replace(MAPPED_IN_17, (c) => UNICODE_17_ADDED.mappings[c] ?? c)
    .replace(FOLDED, (c) => LIGATURES_AND_FULL_WIDTH[c] ?? c)
    .normalize('NFC')
    .toLowerCase()
    .normalize('NFC')
    .replace(SINGLE_MARK_OUTSIDE_A_WORD, '"')
    .replace(SINGLE_MARK, "'")
    .replace(OTHER_QUOTATION_MARK, '"')
    .replace(DASH, '-')
    // Step 4: a run of white space next to punctuation is removed, any other run is one space. Each run is read once,
    // with the one code point before it and the one after it.
    .replace(SPACE_RUN, (run: string, at: number, whole: string) =>
      PUNCTUATION_AT_END.test(whole.slice(Math.max(0, at - 2), at)) || PUNCTUATION_AT_START.test(whole.slice(at + run.length, at + run.length + 2)) ? '' : ' '));
}

/** Step 5: from the first word character to the last one, each found once, from the start and from the end. */
function withinTheWords(text: string): string {
  const start = text.search(FIRST_WORD_CHARACTER);
  if (start < 0) return '';
  let end = text.length;
  for (;;) {
    const low = text.charCodeAt(end - 1);
    const width = low >= 0xdc00 && low <= 0xdfff && end - 2 >= start && isHighSurrogate(text.charCodeAt(end - 2)) ? 2 : 1;
    if (ONE_WORD.test(text.slice(end - width, end))) return text.slice(start, end);
    end -= width;
  }
}

function isHighSurrogate(unit: number): boolean {
  return unit >= 0xd800 && unit <= 0xdbff;
}

/**
 * WHAT UNICODE 17.0.0 ADDS FOR THE STEPS, over Unicode 16.0.0 (an engine may hold either; Node 25 holds 17.0.0).
 * Each is a code point that 17.0.0 assigns for the first time: letters, marks and digits; one punctuation
 * mark; and the lower-case mappings of some of them (U+A7CE, U+A7D2, U+A7D4 and U+16EA0 to U+16EB8). NFC is the
 * same in both. Read from Node 25 (ICU 78.2, Unicode 17.0.0) against Python's
 * `unicodedata` 16.0.0, every code point, 13 December 2026. The spec lists them in the NOTE of LEXPIN-4-16.
 */
export const UNICODE_17_ADDED = Object.freeze({
  version: '17.0.0',
  /** Letters, marks and digits (general categories L, M, N) first assigned in 17.0.0. */
  word: Object.freeze([
    [0x088f, 0x088f], [0x0c5c, 0x0c5c], [0x0cdc, 0x0cdc], [0x1acf, 0x1add], [0x1ae0, 0x1aeb], [0xa7ce, 0xa7cf], [0xa7d2, 0xa7d2],
    [0xa7d4, 0xa7d4], [0xa7f1, 0xa7f1], [0x10940, 0x10959], [0x10ec5, 0x10ec7], [0x10efa, 0x10efb], [0x11b60, 0x11b67],
    [0x11db0, 0x11ddb], [0x11de0, 0x11de9], [0x16ea0, 0x16eb8], [0x16ebb, 0x16ed3], [0x16ff2, 0x16ff6], [0x187f8, 0x187ff],
    [0x18d09, 0x18d1e], [0x18d80, 0x18df2], [0x1e6c0, 0x1e6de], [0x1e6e0, 0x1e6f5], [0x1e6fe, 0x1e6ff], [0x2b73a, 0x2b73f],
    [0x2cea2, 0x2cead], [0x323b0, 0x33479],
  ].map((r) => Object.freeze(r) as readonly [number, number])),
  /** Punctuation (general category P) first assigned in 17.0.0. */
  punctuation: Object.freeze([Object.freeze([0x10ed0, 0x10ed0]) as readonly [number, number]]),
  /** The lower-case mappings of code points first assigned in 17.0.0, as one character to its lower-case letter. */
  mappings: Object.freeze({
    '\ua7ce': '\ua7cf', '\ua7d2': '\ua7d3', '\ua7d4': '\ua7d5',
    ...Object.fromEntries(Array.from({ length: 0x19 }, (_, i) => [String.fromCodePoint(0x16ea0 + i), String.fromCodePoint(0x16ebb + i)])),
  }) as Readonly<Record<string, string>>,
});

const classOf = (ranges: ReadonlyArray<readonly [number, number]>): string =>
  ranges.map(([a, b]) => (a === b ? `\\u{${a.toString(16)}}` : `\\u{${a.toString(16)}}-\\u{${b.toString(16)}}`)).join('');

/** White space (LEXPIN-4-16): 25 code points and no other, what ECMAScript's `\s` matches since its edition of 2016. */
export const WHITE_SPACE: ReadonlyArray<readonly [number, number]> = Object.freeze([
  [0x09, 0x0d], [0x20, 0x20], [0xa0, 0xa0], [0x1680, 0x1680], [0x2000, 0x200a], [0x2028, 0x2029], [0x202f, 0x202f],
  [0x205f, 0x205f], [0x3000, 0x3000], [0xfeff, 0xfeff],
].map((r) => Object.freeze(r) as readonly [number, number]));
/**
 * The ligatures and the full-width forms step 1 folds (LEXPIN-4-16 step 1), each to its letters: the seven Latin
 * ligatures U+FB00 to U+FB06 to the letters of their compatibility decomposition (`ﬀ ﬁ ﬂ ﬃ ﬄ ﬅ ﬆ` are `ff fi fl ffi
 * ffl st st`), and U+FF01 to U+FF5E to U+0021 to U+007E. Nothing else.
 */
export const LIGATURES_AND_FULL_WIDTH: Readonly<Record<string, string>> = Object.freeze({
  '\ufb00': 'ff', '\ufb01': 'fi', '\ufb02': 'fl', '\ufb03': 'ffi', '\ufb04': 'ffl', '\ufb05': 'st', '\ufb06': 'st',
  ...Object.fromEntries(Array.from({ length: 0x5e }, (_, i) => [String.fromCharCode(0xff01 + i), String.fromCharCode(0x21 + i)])),
});
/**
 * The quotation marks step 3 makes U+0022 wherever they are (LEXPIN-4-16 step 3 c): with `SINGLE_MARKS` (less U+02BC),
 * the code points Unicode 17.0.0 gives the property Quotation_Mark. U+FF02 and U+FF07 are ASCII after step 1.
 */
export const QUOTATION_MARKS: ReadonlyArray<readonly [number, number]> = Object.freeze([
  [0x22, 0x22], [0xab, 0xab], [0xbb, 0xbb], [0x201a, 0x201a], [0x201c, 0x201f], [0x2039, 0x203a], [0x2e42, 0x2e42],
  [0x300c, 0x300f], [0x301d, 0x301f], [0xfe41, 0xfe44], [0xff62, 0xff63],
].map((r) => Object.freeze(r) as readonly [number, number]));
/** The marks step 3 reads by their place: an apostrophe U+0027 inside a word, a quotation mark U+0022 elsewhere. */
export const SINGLE_MARKS: ReadonlyArray<readonly [number, number]> = Object.freeze([
  [0x27, 0x27], [0x2bc, 0x2bc], [0x2018, 0x2019], [0x201b, 0x201b],
].map((r) => Object.freeze(r) as readonly [number, number]));
/** The dashes and the minus step 3 makes U+002D (LEXPIN-4-16 step 3 d). U+FF0D is ASCII after step 1. */
export const DASHES: ReadonlyArray<readonly [number, number]> = Object.freeze([
  [0x2010, 0x2015], [0x2212, 0x2212], [0xfe58, 0xfe58], [0xfe63, 0xfe63],
].map((r) => Object.freeze(r) as readonly [number, number]));

const SPACE = classOf(WHITE_SPACE);
const PUNCTUATION = `\\p{P}${classOf(UNICODE_17_ADDED.punctuation)}`;
const WORD = `\\p{L}\\p{M}\\p{N}${classOf(UNICODE_17_ADDED.word)}`;
const SINGLE = classOf(SINGLE_MARKS);
const FOLDED = /[\ufb00-\ufb06\uff01-\uff5e]/g;
const MAPPED_IN_17 = new RegExp(`[${Object.keys(UNICODE_17_ADDED.mappings).map((c) => `\\u{${c.codePointAt(0)!.toString(16)}}`).join('')}]`, 'gu');
/**
 * A single mark with no word character just before it or just after it (step 3 a). U+02BC is a letter, and one of the
 * single marks, so beside a mark it counts as no word character.
 */
const SINGLE_MARK_OUTSIDE_A_WORD = new RegExp(`(?:(?<![${WORD}])|(?<=\\u{2bc}))[${SINGLE}]|[${SINGLE}](?:(?![${WORD}])|(?=\\u{2bc}))`, 'gu');
const SINGLE_MARK = new RegExp(`[${SINGLE}]`, 'gu');
const OTHER_QUOTATION_MARK = new RegExp(`[${classOf(QUOTATION_MARKS)}]`, 'gu');
const DASH = new RegExp(`[${classOf(DASHES)}]`, 'gu');
const SPACE_RUN = new RegExp(`[${SPACE}]+`, 'gu');
const PUNCTUATION_AT_END = new RegExp(`[${PUNCTUATION}]$`, 'u');
const PUNCTUATION_AT_START = new RegExp(`^[${PUNCTUATION}]`, 'u');
const FIRST_WORD_CHARACTER = new RegExp(`[${WORD}]`, 'u');
const WORD_RUN = new RegExp(`[${WORD}]+`, 'gu');
const ONE_WORD = new RegExp(`^[${WORD}]+$`, 'u');
const WORD_AT_END = new RegExp(`[${WORD}]$`, 'u');
const WORD_AT_START = new RegExp(`^[${WORD}]`, 'u');

/** Is this one code point a word character (a letter, a mark or a digit of Unicode 17.0.0)? */
export function isQuoteWordCharacter(c: string): boolean {
  return ONE_WORD.test(c) && [...c].length === 1;
}
const ONE_PUNCTUATION = new RegExp(`^[${PUNCTUATION}]$`, 'u');
/** Is this one code point punctuation (general category P of Unicode 17.0.0)? */
export function isQuotePunctuation(c: string): boolean {
  return ONE_PUNCTUATION.test(c);
}

/** The first and the last word of a quote (LEXPIN-4-17). `last` is absent for a quote of one word. */
export interface QuoteWords {
  readonly first: string;
  readonly last?: string;
}

/** The words of a quote, normalised: its first and its last. Null for a quote with no word (it has no fingerprint). */
export function quoteWordsOf(text: string): QuoteWords | null {
  const words = normaliseQuoteText(text).match(WORD_RUN);
  if (words === null) return null;
  return words.length === 1 ? { first: words[0]! } : { first: words[0]!, last: words[words.length - 1]! };
}

/**
 * A word as a reference carries it, read (LEXPIN-4-17): the word itself, in UTF-8, as the normalised quote has it
 * (`não`). A reference may reach a reader as part of an address, with a word percent-encoded (`n%C3%A3o`): the reader
 * decodes it first, and the decoded word is the one spelling. Null when it is not a word: bytes that are no UTF-8, a
 * character that is no letter, mark or digit, or a word that normalising changes (`Não` with its upper-case letter).
 */
export function readQuoteWord(written: string): string | null {
  let word = written;
  if (written.includes('%')) {
    try {
      word = decodeURIComponent(written);
    } catch {
      return null;
    }
  }
  return word !== '' && ONE_WORD.test(word) && normaliseQuoteText(word) === word ? word : null;
}

/** What a reference carries after `#q=`, as data: the quote's first and last word, and its digest. */
export interface QuotePart {
  readonly words: QuoteWords;
  readonly digest: string;
}

export type QuotePartParse = { ok: true; quote: QuotePart } | { ok: false; at: string };

/**
 * Read what follows `#q=` (`first..last:digest`, or `word:digest` for a quote of one word). The digest alone is
 * refused: a reference carries the words with it (LEXPIN-4-17).
 */
export function parseQuotePart(text: string): QuotePartParse {
  const colon = text.indexOf(':');
  if (colon < 0) return { ok: false, at: text };
  const digest = text.slice(colon + 1);
  if (!DIGEST.test(digest)) return { ok: false, at: digest };
  const ends = text.slice(0, colon).split('..');
  if (ends.length > 2) return { ok: false, at: text.slice(0, colon) };
  const words: string[] = [];
  for (const written of ends) {
    const word = readQuoteWord(written);
    if (word === null) return { ok: false, at: written };
    words.push(word);
  }
  return { ok: true, quote: { words: words.length === 1 ? { first: words[0]! } : { first: words[0]!, last: words[1]! }, digest } };
}

/** Write what follows `#q=`. Throws on words or a digest the grammar does not take: a writer never emits one. */
export function formatQuotePart(quote: QuotePart): string {
  const text = writeQuotePart(quote.words, quote.digest);
  const back = parseQuotePart(text);
  if (!back.ok) throw new Error(`not a quote of a reference (at "${back.at}"): ${text}`);
  // The one spelling: the words read back as themselves (`a..b` is two words, `n%C3%A3o` is read as `não`).
  if (back.quote.words.first !== quote.words.first || back.quote.words.last !== quote.words.last || back.quote.digest !== quote.digest) {
    throw new Error(`not a quote of a reference (it reads back to other words): ${text}`);
  }
  return text;
}

function writeQuotePart(words: QuoteWords | undefined, digest: string | undefined): string {
  const written = words === undefined ? '' : `${words.first}${words.last !== undefined ? `..${words.last}` : ''}`;
  return `${written}:${digest ?? ''}`;
}

// The digest a reference carries after `#q=` is `quoteDigest` of `./quoteDigest.ts`: it needs a hash function of the
// platform, and this file needs none, so a checker that runs in a browser can read and write references.

/**
 * How often the quote is in a text, both normalised, at whole words: a find counts only where it starts at the start
 * of a word of the text and ends at the end of one (`point a` is not in `appoint ab`). `1` is the only good answer
 * for a pinned quote; a quote with no word is never found.
 */
export function countQuote(placeText: string, quote: LegalQuote): number {
  const hay = normaliseQuoteText(placeText);
  const needle = normaliseQuoteText(`${quote.prefix ?? ''} ${quote.exact} ${quote.suffix ?? ''}`);
  if (needle.length === 0) return 0;
  let n = 0;
  for (let i = hay.indexOf(needle); i >= 0; i = hay.indexOf(needle, i + 1)) if (atWholeWords(hay, i, i + needle.length)) n++;
  return n;
}

function atWholeWords(text: string, start: number, end: number): boolean {
  return !WORD_AT_END.test(text.slice(Math.max(0, start - 2), start)) && !WORD_AT_START.test(text.slice(end, end + 2));
}

/** What a search of a text for a reference's quote found (LEXPIN-6-04 b): the words once, none, or more than once. */
export type QuoteFound =
  | { readonly found: 'once'; readonly words: string }
  | { readonly found: 'none' }
  | { readonly found: 'several' };

/**
 * FIND A QUOTE BY THE REFERENCE ALONE (LEXPIN-6-04 b): each part of the normalised text that starts at a word equal to
 * the quote's first word and ends at a word equal to its last one (for a quote of one word, that word) is a candidate;
 * its digest (`digestOf`, the platform's SHA-256 of normalised words: `digestOfNormalised` of the quote-digest entry)
 * is compared with the reference's. One candidate with that digest: found, with the words. None: not found. Two or
 * more: found more than once (the search stops at the second). Each candidate costs one digest, so a search is for
 * the text of a place, not of a whole library.
 */
export function findQuoteIn(placeText: string, quote: QuotePart, digestOf: (normalised: string) => string): QuoteFound {
  const hay = normaliseQuoteText(placeText);
  const tokens = [...hay.matchAll(WORD_RUN)].map((m) => ({ text: m[0], start: m.index!, end: m.index! + m[0].length }));
  const { first, last } = quote.words;
  let hit: string | null = null;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i]!.text !== first) continue;
    const ends = last === undefined ? [i] : tokens.flatMap((t, j) => (j > i && t.text === last ? [j] : []));
    for (const j of ends) {
      const span = hay.slice(tokens[i]!.start, tokens[j]!.end);
      if (digestOf(span) !== quote.digest) continue;
      if (hit !== null) return { found: 'several' };
      hit = span;
    }
  }
  return hit === null ? { found: 'none' } : { found: 'once', words: hit };
}
