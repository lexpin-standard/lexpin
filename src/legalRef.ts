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
 *   ref      = jur ":" act "@" edition [ ":" lang ] [ "/" path ] [ "!" reading ] [ "#q=" digest ]
 *   jur      = an ISO 3166-1 code in lower case ("pt"), a region of one ("pt-20"), "eu", or "int"
 *              (an agreement between States)
 *   act      = name | kind "." year "." id [ "." extra ]        (see THE ACT PART below)
 *   edition  = YYYY-MM-DD, the day the text states for itself, or "orig" (as first published)
 *   lang     = a BCP 47 code in lower case, written only when it is not the act's default
 *   path     = segment *( "/" segment );  segment = kind "_" label [ ".." label ]
 *   reading  = "a-contrario"
 *   digest   = the first 16 hex characters of the SHA-256 of the quote, normalised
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

  // From the right: the digest, then the reading. Each has its own separator.
  let quoteDigest: string | undefined;
  const hash = rest.indexOf('#');
  if (hash >= 0) {
    const tail = rest.slice(hash + 1);
    if (!tail.startsWith('q=') || !DIGEST.test(tail.slice(2))) return bad('digest', tail);
    quoteDigest = tail.slice(2);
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
      ...(quoteDigest !== undefined ? { quoteDigest } : {}),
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
    (ref.quoteDigest !== undefined ? `#q=${ref.quoteDigest}` : '');
  const back = parseLegalRef(text);
  if (!back.ok) throw new Error(`not a legal reference (${back.error} at "${back.at}"): ${text}`);
  return text;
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
 * THE ONE NORMALISATION, for a quote and for the text it is looked for in: Unicode NFC, a run of
 * white space reads as one space, nothing else changes.
 */
export function normaliseQuoteText(text: string): string {
  return text.normalize('NFC').replace(/\s+/g, ' ').trim();
}

// The digest a reference carries after `#q=` is `quoteDigest` of `./quoteDigest.ts`: it needs a hash function of the
// platform, and this file needs none, so a checker that runs in a browser can read and write references.

/** How often the quote is in a text, both normalised. `1` is the only good answer for a pinned quote. */
export function countQuote(placeText: string, quote: LegalQuote): number {
  const hay = normaliseQuoteText(placeText);
  const needle = normaliseQuoteText(`${quote.prefix ?? ''} ${quote.exact} ${quote.suffix ?? ''}`);
  if (needle.length === 0) return 0;
  let n = 0;
  for (let i = hay.indexOf(needle); i >= 0; i = hay.indexOf(needle, i + 1)) n++;
  return n;
}
