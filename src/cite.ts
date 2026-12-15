/**
 * THE READER OF PRINTED CITATIONS: a text in, the place each citation in it names, as a LexPin, out.
 *
 *   readCitations('isento ao abrigo do art. 53.º, n.º 2, do CIVA',
 *     { acts: [{ work: 'pt:civa', names: ['CIVA'] }], editionOf: () => '2026-05-20' })
 *   → [{ printed: 'art. 53.º, n.º 2, do CIVA', ok: true, refs: ['pt:civa@2026-05-20/art_53/par_2'] }]
 *
 * THE EDITION COMES FROM THE CALLER. A LexPin always names its edition (LexPin v0, LEXPIN-4-01), and the words of a
 * citation never say which text they mean: the caller knows the day of the text that cites (a ruling's day, the day an
 * answer was given) and so the edition in force on it (a resolver's register, LEXPIN-5-03). It passes it as
 * `editionOf`. With no edition for the act, the citation gives no reference (`edition_needed`): never a guess. It
gives the places it read instead (`places`: the work and the path, which are not a reference), for a check that asks
only which place a text cites and not which text (a citation check against the places a writer read).
 *
 * Who needs it: anyone who must check a citation that a person or a program wrote as text (an answer of a language
 * model, a ruling, a letter). The reader gives the reference; the check (step 2) then looks at the law.
 *
 * WHAT IT READS. The citation forms of the Portuguese and the English text of the law, in either order, and the forms
 * of Spain («artículo 20, apartado uno, número 22.º», «artículo 20 bis»), Ireland («section 46(1)(a)»), Poland
 * («art. 87 ust. 6e pkt 4 lit. c»), Germany («§ 13 Abs. 1 Nr. 1 Buchstabe a Satz 4», a sentence being counted) and Malta
 * («paragraph (c) of sub-article (6)», «paragrafu (ċ) tas-subartikolu (6)», «Act III of 2026», «Cap. 12») and the
 * Netherlands («artikel 9, tweede lid, onderdeel b», «eerste, vierde tot en met achtste en tiende lid», «onder ii») and
 * Italy («art. 7-ter, comma 1, lettera a), del D.P.R. 26 ottobre 1972, n. 633», «quarto comma», «n. 18)») and France
 * («au a du 1° du II de l'article 1517 du code général des impôts», «article L. 136-1», «article 199 undecies B»,
 * «première phrase du deuxième alinéa», «loi n° 2020-1721 du 29 décembre 2020», «au 1 du même article 287»):
 *   - from the widest part to the smallest: «art. 53.º, n.º 2, alínea a), do CIVA», «Article 2(1)(a) of Directive
 *     2006/112/EC», «Article 54(1), second subparagraph», «CIVA, art. 53.º»;
 *   - from the smallest part to the widest: «a alínea a) do n.º 2 do artigo 53.º do CIVA», «point (a) of Article 2(1)»,
 *     «the second subparagraph of Article 54(1)», «verba 2.27 da Lista I do CIVA»;
 *   - a list or a range at one level: «artigos 53.º e 54.º», «n.ºs 1 a 3», «points (a) and (b)» (one reference for each
 *     item of a list; a range is one reference with `..`);
 *   - an act cited by its number alone: «Decreto-Lei n.º 102/2008» is the whole act.
 * A citation is read the same whatever its spelling: the case, the full stop, the ordinal mark (`53.º`, `53º`, `53`),
 * the spaces, the accents (`alínea`, `alinea`) and the short words (`artigo`, `art.`, `art.º`, `artº`; `n.º`, `nº`,
 * `n.`, `n`; `alínea`, `al.`). Each part takes its label by the label rule (LexPin v0, Annex A), so `53.º-A`, `53-A`
 * and `53A` of an act that prints `53.º-A` are all `53-a`.
 *
 * WHAT IT DOES NOT DO. It does not know which acts exist: the caller passes the names the texts print for each act
 * (`acts`) and the words of each kind of numbered act (`kinds`), the data of the registers (LexPin v0, clause 5). It
 * reads no file and loads no platform module. It does not check that the place exists: that is the check of step 2.
 * When it cannot be sure, it says why (`CITATION_REASONS`) and gives no reference: it never guesses. So a year of
 * two digits is refused unless the kind's data says how to read it (`CitedKind.twoDigitYears`).
 *
 * WHAT IT DOES NOT READ YET: the citation forms of the other languages; France's «R*» articles (read, refused with
 * `label`: the label rule has no form for «*» yet) and an alinéa between two divisions («au 1° du deuxième alinéa du
 * I»: not read); an article inside an annex («artigo 5.º do anexo I»: `place_order`); a número and an alínea after commas with no word
 * («art. 2.º, 1, a)»: the reader stops after the article and gives `act_not_named`, never a guess).
 *
 * Its conformance vectors: `vectors/citation-vectors.json` (`@lexpin-standard/lexpin/citation-vectors`).
 */
import { formatLegalActKey, formatLegalRef, legalRefLabel, type LegalRef, type LegalRefKind, type LegalRefSegment } from './legalRef.js';

/** An act that texts cite by a name: a code (`pt:civa`), or a numbered act with a short name (`eu:dir.2006.112`). */
export interface CitedAct {
  /** The act, as a reference names it without a place: `pt:civa`, `eu:dir.2006.112`. */
  work: string;
  /** The names the texts print for it. Case, accents and spaces do not matter: `CIVA`, `Código do IVA`. */
  names: readonly string[];
  /**
   * How the act prints an article put in later, after its number: `-` (the default; Portugal's `53.º-A`) or nothing
   * (the European Union's `45a`). It decides the label, whatever form the citation prints.
   */
  letterJoin?: '-' | '';
  /** The act has two series of annexes (the CIVA's `Lista I` and `Anexo A`): an annex label keeps its word (LEXPIN-4-12). */
  annexWordKept?: boolean;
  /**
   * A list letter that a text of the act in another language prints differently from the act's default language,
   * with the label of the default language's letter (LEXPIN-4-12): Malta's English text prints `(c)` where the
   * Maltese text, the default, prints `(ċ)`, so `{ c: 'c-dot' }`.
   */
  listLetters?: Readonly<Record<string, string>>;
}

/**
 * How a kind of numbered act prints its number and its year: `number/year` (Portugal: `n.º 102/2008`),
 * `year/number` (a Directive: `2006/112`), or `eu` (an act of the European Union: `No 282/2011` is number and year,
 * `2024/1624` is year and number).
 */
export type CitedNumberOrder = 'number/year' | 'year/number' | 'eu' | 'gazette' | 'of-year' | 'name' | 'date-number' | 'year-number';

/** A kind of numbered act, with the words the texts print for it. */
export interface CitedKind {
  /** The jurisdiction of its acts: `pt`, `eu`. */
  jur: string;
  /** The kind, as the register names it: `dl`, `dir`. */
  kind: string;
  /** Its words: `Decreto-Lei`, `DL`; `Directive`, `Diretiva`. */
  words: readonly string[];
  order: CitedNumberOrder;
  /**
   * Order `gazette` only: the Part of the gazette that this kind is (Germany's «BGBl. 2024 I Nr. 387» is the act
   * number 387 of 2024 in Part `I`). The words, the year, the Part, then «Nr.» and the number give the whole act; a
   * page («BGBl. I S. 1782», the form before 2023) gives no key, since a page may be inside an act
   * (`gazette_page`).
   */
  gazettePart?: string;
  /** Words that may stand before the kind's word: `Council`, `Commission`. */
  issuers?: readonly string[];
  /**
   * A mark after the year that names the jurisdiction (Portugal's Regions: `/A` is `pt-20`, `/M` is `pt-30`). When it
   * is given, a number without such a mark is not read as this kind.
   */
  suffixJur?: Readonly<Record<string, string>>;
  /** As `CitedAct.letterJoin`, for every act of the kind. */
  letterJoin?: '-' | '';
  /**
   * Order `of-year`: the number, then «of» (Maltese «tal-») and the year: «L.N. 89 of 2012». `roman`: the number is
   * a Roman numeral, «Act III of 2026». Order `name`: the words and a number give a NAME, not a numbered key:
   * «Cap. 12» is `mt:cap-12`, «S.L. 382.02» is `mt:sl-382-2` (each part of the number without its leading zeros).
   * Order `date-number`: the date the act was made, then its number: «decreto del Presidente della Repubblica 26
   * ottobre 1972, n. 633», and the short form «D.P.R. n. 633 del 1972»; the year is the date's.
   * Order `year-number`: France's «loi n° 2020-1721 du 29 décembre 2020», the year, a hyphen and the number, then the
   * date. A year of two digits («n° 85-695 du 11 juillet 1985») is the date's year when its last two digits are the
   * printed ones; with no date it is refused (`year_two_digits`) unless `twoDigitYears` says how to read it. A number
   * whose year is not the date's is not read: the reader does not choose between them.
   */
  roman?: boolean;
  /**
   * Order `name` only: a long form, read only with its words after the number, which lift the doubt: «Chapter 451 of
   * the Laws of Malta» is `mt:cap-451`, while «Chapter 451» alone is a chapter of which text? and is not read.
   */
  longForms?: ReadonlyArray<{ before: string; after: string }>;
  /**
   * How to read a year of two digits. Unset: it is refused (`year_two_digits`), because it can be a guess (in Portugal
   * «198/90» is the official form of an act of 1990, and «102/08» a common short form of one of 2008). `nineteen`: only
   * where the register knows that every two-digit year of the kind is 19xx (the European Union's acts used two digits
   * until 1998).
   */
  twoDigitYears?: 'nineteen';
}

export interface CiteOptions {
  acts?: readonly CitedAct[];
  kinds?: readonly CitedKind[];
  /** The act a citation means when it names none, or says «deste Código», «of this Directive»: a work, `pt:civa`. */
  contextAct?: string;
  /**
   * The edition a citation means for a work: the text that the caller's document cites, as a resolver's register gives
   * it (the edition in force on the document's day, LEXPIN-5-03). With none, the citation gives no reference.
   */
  editionOf?: (work: string) => string | undefined;
}

/** Why a citation gives no reference. A closed list. */
export const CITATION_REASONS = Object.freeze([
  /** A place, and no act: none named, and no `contextAct`. */
  'act_not_named',
  /** A place, then the name of an act that the caller's data does not have. */
  'act_unknown',
  /** A part of an article, and no article, annex or recital: «nos termos do n.º 2». */
  'place_incomplete',
  /** The parts are in no order a citation uses. */
  'place_order',
  /** A list at more than one level: «n.ºs 1 e 2 dos artigos 3.º e 4.º». */
  'several_lists',
  /**
   * The caller names no edition for the act (`editionOf`): a citation's words do not say which text, and a LexPin names
   * one. The citation gives its `places` instead.
   */
  'edition_needed',
  /** An act's number with a year of two digits, which the kind's data does not say how to read. */
  'year_two_digits',
  /** A gazette cited by its page: the page may be inside an act, so only the State's record gives the act. */
  'gazette_page',
  /** An act's number in Roman numerals that is not written the one usual way («IIII», «VX», «IC»): a typo is no number. */
  'roman_numeral',
  /** A part whose printed label gives no label by the label rule. */
  'label',
] as const);
export type CitationReason = (typeof CITATION_REASONS)[number];

/** A place a citation names, read with no edition: its work (`pt:civa`) and its path. Not a reference: a reference names its edition. */
export interface CitedPlace {
  work: string;
  path: readonly LegalRefSegment[];
}

/**
 * One citation found in a text: where it is, what it prints, and its references or why there is none. With no edition
 * (`edition_needed`), the places it read (one for each item of its list), each checked as a reference's path is.
 */
export type Citation =
  | { start: number; end: number; printed: string; ok: true; refs: readonly string[] }
  | { start: number; end: number; printed: string; ok: false; reason: 'edition_needed'; places: readonly CitedPlace[] }
  | { start: number; end: number; printed: string; ok: false; reason: Exclude<CitationReason, 'edition_needed'> };

// ---------------------------------------------------------------------------------------------------------------
// The text is read in a folded copy of the same length: lower case, no accents. Every label is taken from the
// original text at the same place, so the label rule sees what the text prints.

function fold(text: string): string {
  let out = '';
  for (const ch of text) {
    const base = ch.normalize('NFD').charAt(0).toLowerCase();
    out += ch.length === 1 && base.length === 1 ? base : ch;
  }
  return out;
}

/** A sticky regular expression over the folded text. */
const at = (source: string): RegExp => new RegExp(source, 'uy');
const NOT_LETTER = '(?![\\p{L}])';
const NOT_WORD = '(?![\\p{L}\\p{N}])';
/**
 * A run of spaces, never more than nine: a citation never has more, and an unbounded run beside an optional mark makes
 * a regular expression try every split of a long run of spaces (a text of spaces would stall the reader).
 */
const _ = '\\s{0,9}';
const __ = '\\s{1,9}';
const escape = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** A phrase as a pattern: its words joined by any run of spaces, a hyphen read as a space or a hyphen. */
const phrase = (words: string): string =>
  fold(words).trim().split(/[\s-]+/).filter((w) => w !== '').map(escape).join(`(?:${_}-${_}|${__})`);

const TOP = 1, PAR = 2, SUB = 3, PNT = 4, SUBPNT = 5, IND = 6;
/** A sentence (Germany's «Satz»): it belongs to the part before it, at any level, so it sets no level of its own. */
const SNT = 0;

/** A label as printed: a number with an optional letter put in later, or a text the label rule reads as it is. */
type Raw = { num: string; letter?: string; marked?: boolean } | { text: string };
interface Item { from: Raw; to?: Raw }
interface Seg { kind: LegalRefKind; level: number; items: Item[]; word?: string }
type Phrase = Seg[];

/**
 * The Latin words for a part put in later, after its number: Spain's «artículo 20 bis», France's «article 199 undecies»
 * and «223 sexdecies» (France counts on to «quatertricies»). Never before a number: «§§ 13 bis 15» is a range.
 */
const LATIN = '(?:bis|ter|quater|quinquies|sexies|septies|octies|nonies|decies|undecies|duodecies|terdecies|quaterdecies|quinquiesdecies|sexiesdecies|septiesdecies|octiesdecies|noviesdecies|vicies' +
  '|quindecies|sexdecies|septdecies|octodecies|novodecies|unvicies|duovicies|tervicies|quatervicies|quinvicies|sexvicies|septvicies|octovicies|novovicies|tricies|untricies|duotricies|tertricies|quatertricies)';
const NUM = at(`(\\d+)(?:${_}\\.?${_}[º°]s?|\\.o${NOT_LETTER})?(?:${_}[-‐‑–]${_}([a-z]{1,2}|${LATIN})${NOT_WORD}|([a-z]{1,3})${NOT_WORD}|${__}(${LATIN})${NOT_WORD}(?!${_}\\d))?`);
/** A list letter: «(a)», «a)», or a single letter alone («alínea a do n.º 1»). */
const LETTER = at(`(?:\\(${_}([a-z]{1,4}['’′]?)${_}\\)|([a-z]{1,4}['’′]?)${_}\\)|([a-z])${NOT_WORD})`);
/** A list letter after the first of a list: only with its bracket, so «a) e o artigo» never reads «o» as a letter. */
const LETTER_CLOSED = at(`(?:\\(${_}([a-z]{1,4}['’′]?)${_}\\)|([a-z]{1,4}['’′]?)${_}\\))`);
/** Germany's «Doppelbuchstabe aa»: two letters alone. */
const TWO_LETTERS = at(`([a-z]{1,2})${NOT_WORD}`);
/** Spain's apartados by their number in words: «apartado uno», «apartado dos». */
const NUMBER_WORD = at(`(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieci[a-z]+|veinte|veinti[a-z]+|treinta)${NOT_WORD}`);
/** A Roman numeral alone, as a subalínea is often cited: «subalínea ii do n.º 1». */
const ROMAN = at(`([ivxlc]{1,5})${NOT_WORD}`);
/** A number with dots, each part with a letter put in later: a verba «2.27», a Polish «pkt 1a», a German «Nummer 3a». */
const DOTTED = at(`(\\d+[a-z]{0,2}(?:\\.\\d+[a-z]{0,2})*)${NOT_WORD}`);
const LIST_JOIN = at(`${_}(?:,|\\s(?:e|y|et|and|und|ou|or|oder|u|jew|en)\\s)${_}`);
const RANGE_JOIN = at(`${_}(?:[-–]|\\s(?:a|to|ate|bis|al|tot${__}en${__}met)\\s)${_}`);

const ART_WORD = at(`(?:artigos?|articulos?|articles?|articol[oi]|artikolu|artikli|artikelen|artikel|sections?|§§?|arts?(?:${_}\\.${_}[º°]s?|${_}[º°]s?|\\.)?)${NOT_LETTER}`);
const PAR_WORD = at(`(?:(numer[oi]s?)|comm[ai]|n${_}\\.${_}[º°]${_}s?|n${_}[º°]${_}s?|n\\.os?${NOT_LETTER}|n${_}\\.?(?=${_}\\d)|paragraphs?|para\\.|par\\.|subsections?|sub-?articles?|subartikolu|subartikoli|paragrafu|paragrafi|leden|lid|ust\\.|ustepy?|abs\\.|absatz(?:es)?|absatze)${NOT_LETTER}`);
const APARTADO_WORD = at(`apartados?${NOT_LETTER}`);
/**
 * Spain's disposiciones (LexPin Table 1, `dsp`): «disposición adicional sexta», «disposiciones transitorias primera y
 * segunda», «disposición derogatoria única», «disposición final 2.ª», «disposición adicional primera bis». The label
 * keeps the word of the series (LEXPIN-4-12): `dsp_adicional-sexta`. The ordinal is read as the cite prints it, word
 * for word: the acts print one ordinal in more than one form («vigésima primera», «vigesimoprimera», «vigésimo
 * primera»: all three are in the State journal's consolidated texts), so only the check over the act's text says which
 * form an act prints; the reader never writes one form for another. A tens word joined to «octava» drops one o
 * («decimoctava», «vigesimoctava»). A series word with no ordinal is the disposición an act prints with no number
 * («disposición derogatoria», LEXPIN-4-12), in the singular only: «las disposiciones finales» names no one place. A
 * word after the series word that starts as an ordinal and is none («vigesimoctavo», «decimonovenísima») or a number
 * that is none gives no label (`label`): the disposición with no number is never guessed in its place.
 */
const DSP_WORD = at(`disposici(?:on|ones)${__}(adicional(?:es)?|transitorias?|final(?:es)?|derogatorias?)${NOT_LETTER}`);
const DSP_UNIT = '(?:primer|segund|tercer|cuart|quint|sext|septim|setim|octav|noven)a';
const DSP_TENS_STEM = '(?:decim|vigesim|trigesim|cuadragesim|quincuagesim|sexagesim|septuagesim|octogesim|nonagesim|centesim)';
const DSP_TENS = `${DSP_TENS_STEM}[ao]`;
const DSP_ORDINAL = at(`(?:unica|undecima|duodecima|${DSP_TENS_STEM}octava|${DSP_TENS}(?:${_}${DSP_TENS})?(?:${_}${DSP_UNIT})?|${DSP_UNIT}|\\d+(?:${_}\\.?${_}[ªº°])?)(?:${__}${LATIN})?${NOT_WORD}`);
/** A word that starts as an ordinal of a disposición, or a number: after a series word, it is read as one or refused. */
const DSP_ORDINAL_LIKE = at(`${_}(?:unic|undecim|duodecim|${DSP_TENS_STEM}|primer|segund|tercer|cuart|quint|sext|septim|setim|octav|noven|\\d)[\\p{L}\\p{N}]*`);
const PNT_WORD = at(`(?:alineas?|als?${_}\\.|points?|letras?|letter[ae]|pkt|punkt[a-z]{0,2}|lit\\.|litera|nr\\.|nummer[n]?|buchstaben?|onderdelen|onderdeel|letter|sub(?=${__}[a-z0-9]))${NOT_LETTER}`);
const DOUBLE_LETTER_WORD = at(`doppelbuchstaben?${NOT_LETTER}`);
const SNT_WORD = at(`(?:satz|satze)${NOT_LETTER}`);
const SUBPNT_WORD = at(`(?:subalineas?|subal${_}\\.|sub-?paragraphs?|subparagrafu|subparagrafi|onder(?=${__}[ivx]{1,5}${NOT_WORD}))${NOT_LETTER}`);
/** The Netherlands' «onder a» and «onder 1°»: a point under the part before it («eerste lid, onder a», «onderdeel b, onder 1°»). */
const ONDER_WORD = at(`onder(?=${__}(?:[a-z]|\\d+${_}°)${NOT_WORD})${NOT_LETTER}`);
const VERBA_WORD = at(`verbas?${NOT_LETTER}`);
const ANNEX = at(`(lista|anexo|annex|schedule|bijlage)${NOT_LETTER}${_}([ivxlc]+|\\d+|[a-z])${NOT_WORD}`);
const RECITAL_WORD = at(`(?:recitals?|considerandos?)${NOT_LETTER}`);
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const ORDINALS_PT = ['primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'setimo', 'oitavo', 'nono', 'decimo'];
/** The Netherlands' ordinals, first to thirtieth, folded («tweeëntwintigste» is «tweeentwintigste»). */
const ORDINALS_NL = [
  'eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde', 'zevende', 'achtste', 'negende', 'tiende',
  'elfde', 'twaalfde', 'dertiende', 'veertiende', 'vijftiende', 'zestiende', 'zeventiende', 'achttiende', 'negentiende', 'twintigste',
  'eenentwintigste', 'tweeentwintigste', 'drieentwintigste', 'vierentwintigste', 'vijfentwintigste', 'zesentwintigste',
  'zevenentwintigste', 'achtentwintigste', 'negenentwintigste', 'dertigste',
];
const ORDINAL_NL = at(`(${[...ORDINALS_NL].sort((a, b) => b.length - a.length).join('|')})${NOT_LETTER}`);
/** «tweede lid», «eerste en zevende lid», «eerste, vierde tot en met achtste en tiende lid»: the ordinals before the word. */
const LID_AFTER = at(`${__}(?:lid|leden)${NOT_LETTER}`);
/** Italy's ordinals, first to twentieth: «quarto comma», «primo periodo». */
const ORDINALS_IT = [
  'primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo', 'nono', 'decimo',
  'undicesimo', 'dodicesimo', 'tredicesimo', 'quattordicesimo', 'quindicesimo', 'sedicesimo', 'diciassettesimo', 'diciottesimo', 'diciannovesimo', 'ventesimo',
];
const ORDINAL_IT = at(`(${[...ORDINALS_IT].sort((a, b) => b.length - a.length).join('|')})${NOT_LETTER}`);
const COMMA_AFTER = at(`${__}(?:comma|commi)${NOT_LETTER}`);
/**
 * The ordinals that stand before a paragraph's word, each language with its word, and what they cite. A Dutch «lid»
 * is numbered in the text, so «tweede lid» is `par_2`. An Italian comma cited by a word ordinal («primo comma») is an
 * unnumbered comma: counted, `sub_1`, so it needs an edition (LEXPIN-4-13); «comma 1» is `par_1`. The form of the
 * cite says which; the reader never guesses.
 */
const ORDINAL_PARS: ReadonlyArray<{ ordinal: RegExp; list: readonly string[]; after: RegExp; counted: boolean }> = [
  { ordinal: ORDINAL_NL, list: ORDINALS_NL, after: LID_AFTER, counted: false },
  { ordinal: ORDINAL_IT, list: ORDINALS_IT, after: COMMA_AFTER, counted: true },
];
/** France's ordinals, first to twelfth, each form with its number: «premier alinéa», «première phrase», «second alinéa». */
const ORDINALS_FR: Readonly<Record<string, number>> = Object.freeze({
  premier: 1, premiere: 1, deuxieme: 2, second: 2, seconde: 2, troisieme: 3, quatrieme: 4, cinquieme: 5, sixieme: 6,
  septieme: 7, huitieme: 8, neuvieme: 9, dixieme: 10, onzieme: 11, douzieme: 12,
});
const COUNTED = at(`(${[...ORDINALS, ...ORDINALS_PT, ...ORDINALS_NL, ...ORDINALS_IT, ...Object.keys(ORDINALS_FR)].sort((a, b) => b.length - a.length).join('|')})${__}(subparagraph|paragrafo|alinea|indent|travessao|gedachtestreepje|periodo|phrase|volzin)${NOT_LETTER}`);
const COMPACT = at(`${_}\\(${_}([0-9]+[a-z]?|[a-z]{1,4})${_}\\)`);
const SLASHED = at(`${_}/${_}(?:([0-9]{1,3})(?![\\p{N}])|([a-z])${_}\\))`);
/** What stands between two parts of one citation. */
/** Malta's «of the», joined to its noun: «tas-subartikolu», «tal-artikolu», «ta'». */
const MALTESE_OF = `ta[a-z]?-${_}|ta['’]${_}`;
/** Italy's «of the» and «to the» joined to a word that starts with a vowel: «dell'articolo», «all'articolo». */
const ITALIAN_OF = `(?:dell|all)['’]${_}`;
/** France's «of the» before a word that starts with a vowel, «de l'article», and «du même article 287» (`SAME_ARTICLE`). */
const FRENCH_OF = `de${__}l['’]${_}|du${__}meme${__}(?=art)`;
const PART_JOIN = at(`${_}(?:,${_})?(?:${FRENCH_OF}|(?:do|da|dos|das|del|della|dello|dei|delle|degli|de${__}la|de|des|der|du|of${__}the|of|van${__}het|van${__}de|van)${__}|${MALTESE_OF}|${ITALIAN_OF})?`);
/** A title of an act in words, up to the bracket that names it: «Value Added Tax Act (». Run on the original text. */
const TITLE_THEN_BRACKET = at(`(?:\\p{Lu}[\\p{L}'’-]*(?:${__}[\\p{L}'’-]+){0,14}${_})?\\(${_}`);
const CLOSE_BRACKET = at(`${_}\\)`);
/** After a phrase such as «of the Code»: the title goes on («of Organization», «de Processo»), so it names another act. */
const TITLE_GOES_ON = /^\s{1,9}(?:of|on|for|and|de|do|da|dos|das|del|des|der|e|y)\s{1,9}\p{Lu}/u;
/** What stands between the place and the act. */
const ACT_JOIN = at(`${_}(?:,${_})?(?:de${__}l['’]${_}|(?:do|da|dos|das|no|na|ao|aos|del|della|dello|dei|delle|degli|al|alla|allo|ai|alle|de${__}la|de${__}los|de|des|der|du|of${__}the|of|in${__}the|in|to${__}the|to|van${__}het|van${__}de|van)${__}|${MALTESE_OF}|${ITALIAN_OF})?`);
/**
 * Another act named in small letters by its kind, which the data does not hold: Portuguese «da lei geral tributária»,
 * «do código civil»; Dutch «van de richtlijn kapitaalvereisten», «van de wet»; Italian «del codice di procedura
 * civile», «della legge»; French «du code de commerce», «de la loi». Never the context act.
 */
const SMALL_ACT_WORD = at(
  `(?:lei|decreto-lei|portaria|codigo|regulamento|diretiva` +
  `|richtlijn|verordening|wet|wetboek|besluit|regeling|uitvoeringsregeling|uitvoeringsbesluit|beschikking` +
  `|codice|legge|decreto(?:-legge)?|regio${__}decreto|regolamento|direttiva|trattato|testo${__}unico` +
  `|code|loi|decret|ordonnance|reglement|directive|traite|arrete)${NOT_LETTER}`,
);
const CONTEXT = at(
  `${_}(?:,${_})?(?:(?:deste|desta|neste|nesta|do${__}presente|da${__}presente)${__}` +
  `(?:codigo|diploma|lei|decreto-lei|decreto|regulamento|diretiva|estatuto|regime|portaria)` +
  `|of${__}(?:this|the)${__}(?:directive|regulation|act|code|decision|law)` +
  `|van${__}(?:deze|dit)${__}(?:wet|wetboek|besluit|regeling|richtlijn|verordening|beschikking)` +
  `|(?:del|della|dello)${__}present[ei]${__}(?:decreto|legge|testo${__}unico|codice|regolamento)` +
  `|(?:du${__}present|de${__}la${__}presente)${__}(?:code|loi|decret|ordonnance|arrete|reglement|directive))${NOT_LETTER}`,
);
/**
 * A phrase that points back to an act named EARLIER in the text, never to the text's own act: «do referido diploma»,
 * «do mesmo Código», «of that Directive», «of the said Act», «van die wet». Its noun is kept: «that Directive» is the
 * last directive named, not the last act.
 */
const EARLIER_OTHERS =
  `(?:do|da)${__}(?:mesmo|referido|citado|mesma|referida|citada)${__}` +
  `(codigo|diploma|lei|decreto-lei|decreto|regulamento|diretiva|estatuto|regime|portaria)` +
  `|of${__}(?:that|the${__}same|the${__}said|the${__}aforementioned)${__}(directive|regulation|act|code|decision|law)` +
  `|van${__}(?:die|dat|dezelfde|hetzelfde|voornoemde|genoemde)${__}(wet|wetboek|besluit|regeling|richtlijn|verordening|beschikking)` +
  `|(?:del|della|dello)${__}(?:stess[oa]|medesim[oa]|citat[oa]|suddett[oa]|predett[oa]|suindicat[oa])${__}(decreto|legge|regolamento|codice|direttiva)` +
  `|(?:del|della|dello)${__}(decreto|legge|regolamento|codice|direttiva)${__}(?:medesim[oa]|stess[oa]|citat[oa]|suddett[oa]|predett[oa])`;
/** France's: «du même code», «dudit code», «de ladite ordonnance», «de la loi précitée». Read by `mentionedEarlier`. */
const EARLIER_FRENCH =
  `(?:du${__}meme|dudit)${__}(code|decret|reglement|arrete)|(?:de${__}la${__}meme|de${__}ladite)${__}(loi|ordonnance|directive)` +
  `|du${__}(code|decret|reglement)${__}(?:precite|susvise|susmentionne)|de${__}la${__}(loi|ordonnance|directive)${__}(?:precitee|susvisee|susmentionnee)`;
const EARLIER = at(`${_}(?:,${_})?(?:${EARLIER_OTHERS}|${EARLIER_FRENCH})${NOT_LETTER}`);
/** How many of `EARLIER`'s groups come before France's: a noun from a later group is French. */
const EARLIER_FRENCH_FROM = new RegExp(`(?:${EARLIER_OTHERS})|`, 'u').exec('')!.length - 1;
/** The nouns of a code: «do mesmo Código», «du même code» take only an act cited by its name, never a numbered act. */
const CODE_NOUNS: ReadonlySet<string> = new Set(['codigo', 'code', 'codice', 'wetboek']);
/** The kind of EU act a noun of `EARLIER` asks for; none for a noun any act may answer («Act», «diploma», «wet»). */
const EARLIER_EU_KIND: Readonly<Record<string, RegExp>> = {
  directive: /^eu:dir\./, diretiva: /^eu:dir\./, richtlijn: /^eu:dir\./, direttiva: /^eu:dir\./,
  regulation: /^eu:reg/, regulamento: /^eu:reg/, verordening: /^eu:reg/, reglement: /^eu:reg/,
  decision: /^eu:dec/,
};

/** The EU's and Portugal's marks between a kind's word and its number: `(EU)`, `No`, `n.º`. */
const NUMBER_MARK = `(?:\\(${_}(?:eu|ue|ce|ec|eec|cee)(?:${_},${_}euratom)?${_}\\)${_})?((?:n${_}\\.?${_}[º°]|n\\.o|no\\.?|nr\\.?|number)${_})?`;
const NUMBER = `(\\d+(?:${_}[-‐–]${_}[a-z]{1,2})?)${_}/${_}(\\d{2,4})(?:${_}/${_}([a-z]{1,8}))?${NOT_WORD}`;

interface Act { work: string; letterJoin: '-' | ''; annexWordKept: boolean; listLetters?: Readonly<Record<string, string>> }
interface Grammar {
  names: Array<{ re: RegExp; act: Act }>;
  kinds: Array<{ re: RegExp; kind: CitedKind }>;
  /** The caller's data of each act, by its work: an act found by its number or its bracket takes it too. */
  data: ReadonlyMap<string, CitedAct>;
}

/** An act by its work, with the caller's data of it where there is some, else the kind's. */
function actOfWork(g: Grammar, work: string, kind: CitedKind): Act {
  const data = g.data.get(work);
  return {
    work, letterJoin: data?.letterJoin ?? kind.letterJoin ?? '-', annexWordKept: data?.annexWordKept === true,
    ...(data?.listLetters !== undefined ? { listLetters: data.listLetters } : {}),
  };
}

function grammarOf(options: CiteOptions): Grammar {
  const names = (options.acts ?? []).flatMap((a) => a.names.map((n) => ({
    length: n.length,
    re: at(`${phrase(n)}${NOT_WORD}`),
    act: { work: a.work, letterJoin: a.letterJoin ?? '-', annexWordKept: a.annexWordKept === true, ...(a.listLetters !== undefined ? { listLetters: a.listLetters } : {}) },
  })));
  names.sort((a, b) => b.length - a.length);
  const kinds = (options.kinds ?? []).flatMap((k) => {
    const words = [...k.words].sort((a, b) => b.length - a.length).map(phrase).join('|');
    const issuers = (k.issuers ?? []).map(phrase).join('|');
    if (k.order === 'of-year') {
      // «Act III of 2026», «L.N. 89 of 2012», «Att III tal-2026», «A.L. 89 tal-2012».
      return [{ re: at(`(?:${words})${NOT_LETTER}${_}(${k.roman === true ? '[ivxlcdm]+' : '\\d+'})${NOT_WORD}${_}(?:of${__}|tal-)(\\d{4})${NOT_WORD}`), kind: k }];
    }
    if (k.order === 'name') {
      // «Cap. 12», «Kap. 517», «S.L. 382.02», «S.L.406.12»; and a long form, «Chapter 451 of the Laws of Malta».
      return [
        { re: at(`(?:${words})${_}(\\d+)(?:\\.(\\d+))?${NOT_WORD}`), kind: k },
        ...(k.longForms ?? []).map((l) => ({ re: at(`${phrase(l.before)}${__}(\\d+)(?:\\.(\\d+))?${__}${phrase(l.after)}${NOT_WORD}`), kind: k })),
      ];
    }
    if (k.order === 'date-number') {
      // «decreto del Presidente della Repubblica 26 ottobre 1972, n. 633», «D.P.R. n. 633 del 1972».
      return [{
        re: at(`(?:${words})${NOT_LETTER}${_}(?:\\d{1,2}(?:${_}[º°])?${__}(?:${IT_MONTHS})${__}(\\d{4})${_},?${_}n${_}\\.?${_}(\\d+)|n${_}\\.?${_}(\\d+)${__}(?:del${__}|dell['’]${_})(\\d{4}))${NOT_WORD}`),
        kind: k,
      }];
    }
    if (k.order === 'year-number') {
      // «loi n° 2020-1721 du 29 décembre 2020», «décret n° 85-695 du 11 juillet 1985», «ordonnance n° 2019-1234».
      return [{
        re: at(`(?:${words})${NOT_LETTER}${_}(?:n${_}\\.?${_}[º°o]s?${_}\\.?${_}|no${_}\\.${_})?(\\d{2}|\\d{4})${_}-${_}(\\d{1,5})${NOT_WORD}(?:${_},?${_}du${__}\\d{1,2}(?:${_}(?:er|[º°]))?${__}(?:${FR_MONTHS})${__}(\\d{4})${NOT_WORD})?`),
        kind: k,
      }];
    }
    if (k.order === 'gazette') {
      if (k.gazettePart === undefined) return [];
      // «BGBl. 2024 I Nr. 387»: year, Part, number. «BGBl. I S. 1782», «BGBl. 1992 II S. 1251»: a page.
      const part = escape(fold(k.gazettePart));
      return [{ re: at(`(?:${words})${_}(?:(\\d{4})${__})?${part}${NOT_WORD}${_}(?:(?:nr\\.|nummer)${_}(\\d+)|(?:s\\.|seite)${_}(\\d+))${NOT_WORD}`), kind: k }];
    }
    return [{ re: at(`${issuers !== '' ? `(?:(?:${issuers})${__})?` : ''}(?:${words})${NOT_LETTER}${_}${NUMBER_MARK}${NUMBER}`), kind: k }];
  });
  return { names: names.map(({ re, act }) => ({ re, act })), kinds, data: new Map((options.acts ?? []).map((a) => [a.work, a])) };
}

/** Italy's months, as an act's date prints them. */
const IT_MONTHS = 'gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre';
/** France's months, folded («février», «août», «décembre»). */
const FR_MONTHS = 'janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre';

/** Run a sticky expression at a position. */
function exec(re: RegExp, s: string, pos: number): RegExpExecArray | null {
  re.lastIndex = pos;
  return re.exec(s);
}

// ---------------------------------------------------------------------------------------------------------------
// The act.

/** What a number of an act can be refused for: the citation is found, and it gives the reason, never a key. */
type Refusal = 'year_two_digits' | 'gazette_page' | 'roman_numeral';
const isRefusal = (m: string | undefined): m is Refusal => m === 'year_two_digits' || m === 'gazette_page' || m === 'roman_numeral';
type ActAt = { act: Act; end: number } | { refused: Refusal; end: number };

function actAt(g: Grammar, f: string, pos: number): ActAt | null {
  for (const { re, act } of g.names) {
    const m = exec(re, f, pos);
    if (m) return { act, end: pos + m[0].length };
  }
  for (const { re, kind } of g.kinds) {
    const m = exec(re, f, pos);
    if (!m) continue;
    if (kind.order === 'of-year') {
      const number = kind.roman === true ? arabicOf(m[1]!) : Number(m[1]);
      if (number === null) return { refused: 'roman_numeral', end: pos + m[0].length };
      if (number < 1) continue;
      try {
        return { act: actOfWork(g, `${kind.jur}:${formatLegalActKey({ form: 'numbered', kind: kind.kind, year: Number(m[2]), id: String(number) })}`, kind), end: pos + m[0].length };
      } catch {
        continue;
      }
    }
    if (kind.order === 'date-number') {
      const year = Number(m[1] ?? m[4]);
      const id = String(Number(m[2] ?? m[3]));
      try {
        return { act: actOfWork(g, `${kind.jur}:${formatLegalActKey({ form: 'numbered', kind: kind.kind, year, id })}`, kind), end: pos + m[0].length };
      } catch {
        continue;
      }
    }
    if (kind.order === 'year-number') {
      const printed = m[1]!;
      const dated = m[3] !== undefined ? Number(m[3]) : undefined;
      let year: number;
      if (printed.length === 4) year = Number(printed);
      else if (dated !== undefined) year = dated;
      else if (kind.twoDigitYears === 'nineteen') year = 1900 + Number(printed);
      else return { refused: 'year_two_digits', end: pos + m[0].length };
      if (dated !== undefined && dated !== year) continue;
      if (printed.length === 2 && year % 100 !== Number(printed)) continue;
      try {
        return { act: actOfWork(g, `${kind.jur}:${formatLegalActKey({ form: 'numbered', kind: kind.kind, year, id: String(Number(m[2])) })}`, kind), end: pos + m[0].length };
      } catch {
        continue;
      }
    }
    if (kind.order === 'name') {
      const parts = [m[1]!, ...(m[2] !== undefined ? [m[2]] : [])].map((p) => String(Number(p)));
      if (parts.some((p) => p === '0')) continue;
      try {
        return { act: actOfWork(g, `${kind.jur}:${formatLegalActKey({ form: 'named', name: [kind.kind, ...parts].join('-') })}`, kind), end: pos + m[0].length };
      } catch {
        continue;
      }
    }
    if (kind.order === 'gazette') {
      const end = pos + m[0].length;
      if (m[3] !== undefined) return { refused: 'gazette_page', end };
      // A number is of 2023 or later, and it is always printed with its year.
      if (m[1] === undefined) continue;
      try {
        return { act: actOfWork(g, `${kind.jur}:${formatLegalActKey({ form: 'numbered', kind: kind.kind, year: Number(m[1]), id: m[2]! })}`, { ...kind, letterJoin: kind.letterJoin ?? '' }), end };
      } catch {
        continue;
      }
    }
    const marked = m[1] !== undefined;
    const numberFirst = kind.order === 'number/year' || (kind.order === 'eu' && marked);
    const idRaw = numberFirst ? m[2]! : m[3]!;
    const yearRaw = numberFirst ? m[3]! : m[2]!;
    if (!/^\d+$/.test(yearRaw) || (yearRaw.length !== 2 && yearRaw.length !== 4)) continue;
    if (yearRaw.length === 2 && kind.twoDigitYears !== 'nineteen') return { refused: 'year_two_digits', end: pos + m[0].length };
    const year = yearRaw.length === 2 ? 1900 + Number(yearRaw) : Number(yearRaw);
    let jur = kind.jur;
    if (kind.suffixJur !== undefined) {
      const suffix = m[4]?.toUpperCase();
      const region = suffix !== undefined ? kind.suffixJur[suffix] : undefined;
      if (region === undefined) continue;
      jur = region;
    }
    // The id by the label rule: «10-A» is `10-a`.
    const id = legalRefLabel(idRaw.replace(/\s+/g, ''));
    if (id === null) continue;
    let act: string;
    try {
      act = formatLegalActKey({ form: 'numbered', kind: kind.kind, year, id });
    } catch {
      continue;
    }
    return { act: actOfWork(g, `${jur}:${act}`, kind), end: pos + m[0].length };
  }
  return null;
}

/** A Roman numeral as a number, or null when it is not one written the usual way. */
function arabicOf(roman: string): number | null {
  const value: Record<string, number> = { i: 1, v: 5, x: 10, l: 50, c: 100, d: 500, m: 1000 };
  let n = 0;
  for (let i = 0; i < roman.length; i++) {
    const here = value[roman[i]!]!;
    const next = i + 1 < roman.length ? value[roman[i + 1]!]! : 0;
    n += here < next ? -here : here;
  }
  const back = (k: number): string => {
    const table: Array<[number, string]> = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']];
    let out = '';
    for (const [v, r] of table) while (k >= v) { out += r; k -= v; }
    return out;
  };
  return back(n) === roman ? n : null;
}

// ---------------------------------------------------------------------------------------------------------------
// The place.

function numAt(f: string, t: string, pos: number): { raw: Raw; end: number } | null {
  const m = exec(NUM, f, pos);
  if (!m) return null;
  const printed = m[2] ?? m[3] ?? m[4];
  // «article 1er», «1re»: France's ordinal mark of «first» (LexPin Annex A, step 1), no letter.
  const letter = m[1] === '1' && printed !== undefined && /^(?:er|re|ere)$/.test(printed) ? undefined : printed;
  const marked = /[º°]|\.o$/.test(m[0].slice(m[1]!.length, m[1]!.length + 4));
  return { raw: { num: m[1]!, ...(letter !== undefined ? { letter } : {}), ...(marked ? { marked } : {}) }, end: pos + m[0].length };
}

/**
 * France's article numbers, as the code's heading prints them (LEXPIN-4-12). A code's prefix: «L. 136-1», «L.136-1» and
 * «L 136-1» are all `l136-1`, the heading's «Article L136-1»; «LO», «R», «D» and «A» likewise, in capitals only. «R*»
 * («Article R*421-40») is read, and gives no label: the label rule has no form for «*» yet (`label`). A number of the
 * Code général des impôts: «1594-0 G», «199 undecies B», «223 WH bis», each Latin word or group of capitals after the
 * number a part of it (`199-undecies-b`); capitals only as the text prints them, so «articles 39 à 41» stays a range,
 * and only in a French citation (`FRENCH_ARTICLE_BEFORE`, or an act of France after it: `draftAt`), so «Article 95 EC»
 * of a judgment of the Court of Justice is no article «95 EC».
 * Without a prefix a hyphen is read only before «0» (every such heading of the code is «N-0»), so «articles 5-7» stays
 * a range. A number with nothing of this is left to `numAt`.
 */
const FR_PREFIX = at(`(?:(lo|l|r|d|a)(?:${_}\\.${_}|[ \\t]{0,3})(?=\\d)|(r)${_}\\*${_}(?=\\d))`);
const FR_NUMBER_PREFIXED = at(`\\d+(?:-\\d+)*${NOT_WORD}`);
const FR_NUMBER = at(`\\d+(?:-0)?${NOT_WORD}`);
const FR_PART = at(`[ \\t]{1,3}(${LATIN}|[a-z]{1,3})${NOT_WORD}(?![ \\t]{0,3}\\d)`);

function frenchNumberAt(f: string, t: string, pos: number, capitalsOk: boolean): { raw: Raw; end: number } | null {
  const p = exec(FR_PREFIX, f, pos);
  const letters = p?.[1] ?? p?.[2];
  const prefix = p && letters !== undefined && t.slice(pos, pos + letters.length) === letters.toUpperCase() ? `${letters.toUpperCase()}${p[2] !== undefined ? '*' : ''}` : '';
  const from = prefix !== '' ? pos + p![0].length : pos;
  const n = exec(prefix !== '' ? FR_NUMBER_PREFIXED : FR_NUMBER, f, from);
  if (!n) return null;
  let text = `${prefix}${n[0]}`;
  let end = from + n[0].length;
  let capitals = false;
  const parts: string[] = [];
  for (let q: RegExpExecArray | null; (q = exec(FR_PART, f, end)); ) {
    const start = end + q[0].indexOf(q[1]!);
    const printed = t.slice(start, start + q[1]!.length);
    const latin = new RegExp(`^${LATIN}$`).test(q[1]!) && printed === q[1];
    if (!latin && !(capitalsOk && /^[A-Z]{1,3}$/.test(printed))) break;
    capitals ||= !latin;
    parts.push(printed);
    end += q[0].length;
  }
  // Only what `numAt` would read otherwise: a prefix, a «-0», a group of capitals, or more than one word.
  if (prefix === '' && !n[0].includes('-') && !capitals && parts.length < 2) return null;
  text += parts.map((x) => ` ${x}`).join('');
  return { raw: { text }, end };
}

/** An article's number: France's forms, or any other. */
/**
 * The Netherlands' article numbers by chapter: the Algemene wet bestuursrecht numbers each article as its chapter, a
 * colon and its number («artikel 2:6», «artikel 7:1a», «4:18 tot en met 4:20»). The colon stands with no space between
 * two numbers, so it is read only there, and only where an article number stands. The label rule writes the colon as
 * a hyphen (`2-6`).
 */
const CHAPTER_NUMBER = at(`(\\d+:\\d+)([a-z]{1,2})?${NOT_WORD}(?!:)`);
function chapterNumberAt(f: string, t: string, pos: number): { raw: Raw; end: number } | null {
  const m = exec(CHAPTER_NUMBER, f, pos);
  return m ? { raw: { num: m[1]!, ...(m[2] !== undefined ? { letter: m[2] } : {}) }, end: pos + m[0].length } : null;
}

const articleNumberAt = (capitalsOk: boolean): LabelReader => (f, t, pos) => frenchNumberAt(f, t, pos, capitalsOk) ?? chapterNumberAt(f, t, pos) ?? numAt(f, t, pos);
/** «l'article», «des articles», «aux articles», «du même article»: the French words before an article. */
const FRENCH_ARTICLE_BEFORE = /(?:^|[^\p{L}])(?:l['’]|(?:des|aux|les|au|du|meme)\s{1,3})$/u;

/**
 * A number after the first of a list must carry the ordinal mark as the first one does: in «art. 2.º, 1, a)» the «1»
 * is the número, not a second article.
 */
function sameMarkAs(first: Raw, read: LabelReader = numAt): LabelReader {
  const marked = 'num' in first && first.marked === true;
  return (f, t, pos) => {
    const n = read(f, t, pos);
    // «articles 39 et 39 A», «articles L. 136-1 à L. 136-5»: after an unmarked number, one of France's.
    if (n && 'text' in n.raw) return marked ? null : n;
    return n && 'num' in n.raw && (n.raw.marked === true) === marked ? n : null;
  };
}

function lettersBy(re: RegExp): LabelReader {
  return (f, t, pos) => {
    const m = exec(re, f, pos);
    if (!m) return null;
    const folded = m[1] ?? m[2] ?? m[3]!;
    const start = pos + m[0].indexOf(folded);
    return { raw: { text: t.slice(start, start + folded.length) }, end: pos + m[0].length };
  };
}
const letterAt = lettersBy(LETTER);
const closedLetterAt = lettersBy(LETTER_CLOSED);
const romanAt = lettersBy(ROMAN);
const subLetterAt: LabelReader = (f, t, pos) => letterAt(f, t, pos) ?? romanAt(f, t, pos);
/** After «onder»: a letter («onder a») or a number with «°» («onder 1°»). */
const onderAt: LabelReader = (f, t, pos) => letterAt(f, t, pos) ?? numAt(f, t, pos);

function dottedAt(f: string, t: string, pos: number): { raw: Raw; end: number } | null {
  const m = exec(DOTTED, f, pos);
  return m ? { raw: { text: m[1]! }, end: pos + m[0].length } : null;
}

type LabelReader = (f: string, t: string, pos: number) => { raw: Raw; end: number } | null;

/** A list of labels at one level: «53.º», «53.º e 54.º», «1 a 3», «a) e b)». `next` reads each label after the first. */
function itemsAt(read: LabelReader, f: string, t: string, pos: number, nextOf?: LabelReader | ((first: Raw) => LabelReader)): { items: Item[]; end: number } | null {
  const first = read(f, t, pos);
  if (!first) return null;
  const next: LabelReader = nextOf === undefined ? read : nextOf.length === 1 ? (nextOf as (first: Raw) => LabelReader)(first.raw) : (nextOf as LabelReader);
  const items: Item[] = [{ from: first.raw }];
  let end = first.end;
  for (;;) {
    const range = exec(RANGE_JOIN, f, end);
    if (range && items[items.length - 1]!.to === undefined) {
      const to = next(f, t, end + range[0].length);
      if (to) {
        items[items.length - 1]!.to = to.raw;
        end = to.end;
        continue;
      }
    }
    const join = exec(LIST_JOIN, f, end);
    if (join) {
      const item = next(f, t, end + join[0].length);
      if (item) {
        items.push({ from: item.raw });
        end = item.end;
        continue;
      }
    }
    return { items, end };
  }
}

/** One part of a place at a position: its word and its labels. An article may carry its parts in brackets. */
function phraseAt(f: string, t: string, pos: number, frenchCapitals = false): { phrase: Phrase; end: number } | null {
  let m: RegExpExecArray | null;
  if ((m = exec(ART_WORD, f, pos))) {
    const before = f.slice(Math.max(0, pos - 8), pos);
    const read = articleNumberAt(frenchCapitals || FRENCH_ARTICLE_BEFORE.test(before));
    const list = itemsAt(read, f, t, skipSpace(f, pos + m[0].length), (first: Raw) => sameMarkAs(first, read));
    if (!list) return null;
    // «au 1 du même article 287»: the article named just before, of the act it was cited with (`sameArticles`).
    const phrase: Phrase = [{ kind: 'art', level: TOP, items: list.items, ...(/(?:^|[^\p{L}])meme\s{1,3}$/u.test(before) ? { word: 'same' } : {}) }];
    let end = list.end;
    // «Article 2(1)(a)(i)»: a number in brackets is the paragraph, a letter a point, a second letter a point in it.
    if (list.items.length === 1 && list.items[0]!.to === undefined) {
      let c: RegExpExecArray | null;
      while ((c = exec(COMPACT, f, end))) {
        const label = c[1]!;
        const start = end + c[0].indexOf(label);
        const printed = t.slice(start, start + label.length);
        const last = phrase[phrase.length - 1]!;
        if (/^\d/.test(label)) {
          if (last.level !== TOP) break;
          const n = /^(\d+)([a-z]?)$/.exec(label)!;
          phrase.push({ kind: 'par', level: PAR, items: [{ from: { num: n[1]!, ...(n[2] !== '' ? { letter: n[2] } : {}) } }] });
        } else {
          if (last.level >= SUBPNT) break;
          phrase.push({ kind: 'pnt', level: last.level === PNT ? SUBPNT : PNT, items: [{ from: { text: printed } }] });
        }
        end += c[0].length;
      }
      // «article 21(2) and (3)», «article 2009(a) or (b)»: more brackets of the last part's kind, joined as a list. A
      // bracket that has a deeper one right after it («(2) and (3)(a)») is not taken: it is no item of this list.
      const last = phrase[phrase.length - 1]!;
      if (phrase.length > 1 && last.items.length === 1) {
        let j: RegExpExecArray | null;
        while ((j = exec(LIST_JOIN, f, end))) {
          const c = exec(COMPACT, f, end + j[0].length);
          if (!c || /^\d/.test(c[1]!) !== (last.kind === 'par')) break;
          const after = end + j[0].length + c[0].length;
          if (exec(COMPACT, f, after)) break;
          const start = end + j[0].length + c[0].indexOf(c[1]!);
          const n = /^(\d+)([a-z]?)$/.exec(c[1]!);
          last.items.push({ from: n ? { num: n[1]!, ...(n[2] !== '' ? { letter: n[2] } : {}) } : { text: t.slice(start, start + c[1]!.length) } });
          end = after;
        }
      }
      // «art. 18.º/1/c)»: after the article, a slash and a number is the número, a slash and a letter the alínea.
      let sl: RegExpExecArray | null;
      while (phrase.length < 3 && (sl = exec(SLASHED, f, end))) {
        const last = phrase[phrase.length - 1]!;
        if (sl[1] !== undefined && last.level === TOP) phrase.push({ kind: 'par', level: PAR, items: [{ from: { num: sl[1] } }] });
        else if (sl[2] !== undefined && last.level < PNT) {
          const start = end + sl[0].indexOf(sl[2]);
          phrase.push({ kind: 'pnt', level: PNT, items: [{ from: { text: t.slice(start, start + sl[2].length) } }] });
        } else break;
        end += sl[0].length;
      }
    }
    return { phrase, end };
  }
  if ((m = exec(PAR_WORD, f, pos))) {
    // «commi da 325 a 334»: Italy's range opens with «da».
    const at0 = skipSpace(f, pos + m[0].length);
    const from = m[0].startsWith('comm') ? at0 + (exec(/da\s{1,9}(?=\d)/y, f, at0)?.[0].length ?? 0) : at0;
    const list = itemsAt(numAt, f, t, from) ?? itemsAt(bracketedNumberAt, f, t, from);
    // «numero 3)», «n. 18)»: a number closed by a bracket is Italy's point, never a paragraph. Not «n.º» (Portugal's
    // número), and not a bracket that closes one opened before the word: «(CIVA, art. 53.º, n.º 1)».
    const italian = m[1] !== undefined ? /^numer[oi]$/.test(m[1]) : /^n\s{0,9}\.?\s{0,9}$/.test(m[0]);
    if (list && italian && f[list.end] === ')' && list.items.length === 1 && !insideBracket(t, pos)) {
      return { phrase: [{ kind: 'pnt', level: PNT, items: list.items }], end: list.end + 1 };
    }
    // «paragraph (c)», «paragrafu (ċ)»: a paragraph lettered in brackets is a point (Malta, Ireland).
    const lettered = list === null && /^(?:paragraph|paragrafu|paragrafi)/.test(m[0]) ? itemsAt(closedLetterAt, f, t, from) : null;
    if (lettered) return { phrase: [{ kind: 'pnt', level: PNT, items: lettered.items }], end: lettered.end };
    // «n.º 102/2008» is the number of an act, never a paragraph.
    if (!list || /^\s{0,2}\/\s{0,2}\d/.test(f.slice(list.end, list.end + 6))) return null;
    // Spain's «número» is a point (artículo > apartado > número > letra); which act it is in is known only at the end.
    return { phrase: [{ kind: 'par', level: PAR, items: list.items, ...(m[1] !== undefined ? { word: 'numero' } : {}) }], end: list.end };
  }
  if ((m = exec(APARTADO_WORD, f, pos))) {
    const from = skipSpace(f, pos + m[0].length);
    const list = itemsAt(numAt, f, t, from) ?? itemsAt(lettersBy(NUMBER_WORD), f, t, from);
    return list ? { phrase: [{ kind: 'par', level: PAR, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(DSP_WORD, f, pos))) {
    // The series word as one disposición prints it: «adicionales» is the series «adicional».
    const series = m[1]!.replace(/(?:es|s)$/, '');
    const plural = m[1] !== series;
    const ordinalAt: LabelReader = (f2, t2, p2) => {
      const o = exec(DSP_ORDINAL, f2, p2);
      return o ? { raw: { text: `${series} ${t2.slice(p2, p2 + o[0].length)}` }, end: p2 + o[0].length } : null;
    };
    const list = itemsAt(ordinalAt, f, t, skipSpace(f, pos + m[0].length));
    if (list) return { phrase: [{ kind: 'dsp', level: TOP, items: list.items }], end: list.end };
    if (plural) return null;
    // An ordinal the reader does not know: no label (an empty one is refused, `label`), never the series' disposición.
    const unknown = exec(DSP_ORDINAL_LIKE, f, pos + m[0].length);
    if (unknown) return { phrase: [{ kind: 'dsp', level: TOP, items: [{ from: { text: '' } }] }], end: pos + m[0].length + unknown[0].length };
    return { phrase: [{ kind: 'dsp', level: TOP, items: [{ from: { text: series } }] }], end: pos + m[0].length };
  }
  if ((m = exec(DOUBLE_LETTER_WORD, f, pos))) {
    const list = itemsAt(lettersBy(TWO_LETTERS), f, t, skipSpace(f, pos + m[0].length));
    return list ? { phrase: [{ kind: 'pnt', level: PNT, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(SNT_WORD, f, pos))) {
    const list = itemsAt(numAt, f, t, skipSpace(f, pos + m[0].length));
    return list ? { phrase: [{ kind: 'snt', level: SNT, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(SUBPNT_WORD, f, pos))) {
    const list = itemsAt(subLetterAt, f, t, skipSpace(f, pos + m[0].length), closedLetterAt);
    return list ? { phrase: [{ kind: 'pnt', level: SUBPNT, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(ONDER_WORD, f, pos))) {
    const list = itemsAt(onderAt, f, t, skipSpace(f, pos + m[0].length));
    return list ? { phrase: [{ kind: 'pnt', level: SUBPNT, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(PNT_WORD, f, pos))) {
    const from = skipSpace(f, pos + m[0].length);
    const list = itemsAt(letterAt, f, t, from, closedLetterAt) ?? itemsAt(dottedAt, f, t, from) ?? itemsAt(bracketedNumberAt, f, t, from);
    return list ? { phrase: [{ kind: 'pnt', level: PNT, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(VERBA_WORD, f, pos))) {
    const list = itemsAt(dottedAt, f, t, skipSpace(f, pos + m[0].length));
    return list ? { phrase: [{ kind: 'pnt', level: PNT, items: list.items }], end: list.end } : null;
  }
  if ((m = exec(ANNEX, f, pos))) {
    const word = t.slice(pos, pos + m[1]!.length);
    const labelStart = pos + m[0].length - m[2]!.length;
    return { phrase: [{ kind: 'anx', level: TOP, items: [{ from: { text: t.slice(labelStart, pos + m[0].length) } }], word }], end: pos + m[0].length };
  }
  if ((m = exec(RECITAL_WORD, f, pos))) {
    const list = itemsAt(numAt, f, t, skipSpace(f, pos + m[0].length));
    return list ? { phrase: [{ kind: 'rct', level: TOP, items: list.items }], end: list.end } : null;
  }
  for (const { ordinal, list: words, after, counted } of ORDINAL_PARS) {
    if (!exec(ordinal, f, pos)) continue;
    const list = itemsAt(ordinalAt(ordinal, words), f, t, pos);
    const word = list ? exec(after, f, list.end) : null;
    if (list && word) return { phrase: [counted ? { kind: 'sub', level: SUB, items: list.items } : { kind: 'par', level: PAR, items: list.items }], end: list.end + word[0].length };
  }
  if ((m = exec(COUNTED, f, pos))) {
    const ordinal = m[1]!;
    const count = String((ORDINALS.indexOf(ordinal) + 1) || (ORDINALS_PT.indexOf(ordinal) + 1) || (ORDINALS_NL.indexOf(ordinal) + 1) || (ORDINALS_IT.indexOf(ordinal) + 1) || ORDINALS_FR[ordinal]!);
    // «primo periodo», «première phrase», «eerste volzin»: Italy's, France's and the Netherlands' sentence, counted.
    if (m[2] === 'periodo' || m[2] === 'phrase' || m[2] === 'volzin') return { phrase: [{ kind: 'snt', level: SNT, items: [{ from: { num: count } }] }], end: pos + m[0].length };
    const indent = m[2] === 'indent' || m[2] === 'travessao' || m[2] === 'gedachtestreepje';
    return { phrase: [{ kind: indent ? 'ind' : 'sub', level: indent ? IND : SUB, items: [{ from: { text: count } }] }], end: pos + m[0].length };
  }
  return frenchDivisionsAt(f, t, pos);
}

/**
 * France's divisions of an article, cited with no word, from the smallest to the widest and joined by «du»: «au a du 1°
 * du II de l'article 1517». Each is a label alone: a Roman numeral («II», «I bis»: two letters or more only in
 * capitals), a capital letter («A»), a number («2», «2 bis»), a number with «°» («1°», «3° septies»), a small letter
 * («a»). The first division under the article is its `par`, each deeper one a `pnt` (Table 1: `pnt` is a labelled item
 * at any depth; the label rule drops «°», so «1» and «1°» are both `1`). Read only where an article follows («de
 * l'article», «des articles», «du même article») or «du présent article» (the text's own article, not known here:
 * `place_incomplete`), so a lone letter of another language is never a division.
 *
 * The reader never adds a division that a cite leaves out: «au 2 de l'article 271» is `art_271/par_2`, though the code
 * prints its «2» under «I» and under «II». In the Code général des impôts 4 of 2,148 cites skip a division so (a count
 * over its text, LexPin's French register); only the place check over a text cut into its divisions refuses them.
 */
const FR_DIVISION = at(`(\\d+${_}°|\\d+|[ivxlc]{1,6}|[a-z])(?:[ \\t]{1,3}(${LATIN}))?${NOT_WORD}`);
const FR_DIVISION_JOIN = at(`${__}(?:du|de${__}la)${__}`);
const FR_ARTICLE_AHEAD = at(`${__}(?:de${__}l['’]${_}|des${__}|du${__}(?:present|meme)${__})articles?${NOT_LETTER}`);

const frenchDivisionAt: LabelReader = (f, t, pos) => {
  const m = exec(FR_DIVISION, f, pos);
  if (!m) return null;
  const head = t.slice(pos, pos + m[1]!.length);
  if (/^[ivxlc]{2,}$/.test(m[1]!) && head !== head.toUpperCase()) return null;
  return { raw: { text: t.slice(pos, pos + m[0].length) }, end: pos + m[0].length };
};

function frenchDivisionsAt(f: string, t: string, pos: number): { phrase: Phrase; end: number } | null {
  const lists: Item[][] = [];
  let at0 = pos;
  let end = pos;
  for (;;) {
    const list = itemsAt(frenchDivisionAt, f, t, at0);
    if (!list) break;
    lists.push(list.items);
    end = list.end;
    const join = exec(FR_DIVISION_JOIN, f, end);
    if (!join) break;
    at0 = end + join[0].length;
  }
  if (lists.length === 0 || !exec(FR_ARTICLE_AHEAD, f, end)) return null;
  // The widest first: the last division read is the article's own.
  return { phrase: lists.reverse().map((items, i) => ({ kind: i === 0 ? 'par' : 'pnt', level: PAR, items })), end };
}

/** An ordinal as the number it says: «tweede», «quarto». */
function ordinalAt(ordinal: RegExp, words: readonly string[]): LabelReader {
  return (f, _t, pos) => {
    const m = exec(ordinal, f, pos);
    return m ? { raw: { num: String(words.indexOf(m[1]!) + 1) }, end: pos + m[1]!.length } : null;
  };
}

/** Whether a bracket opened before a position, on its line and within 200 characters, is still open there. */
function insideBracket(t: string, pos: number): boolean {
  let depth = 0;
  for (let i = Math.max(0, pos - 200); i < pos; i++) {
    const c = t[i];
    if (c === '\n') depth = 0;
    else if (c === '(') depth++;
    else if (c === ')' && depth > 0) depth--;
  }
  return depth > 0;
}

function bracketedNumberAt(f: string, t: string, pos: number): { raw: Raw; end: number } | null {
  const m = exec(/\(\s{0,9}(\d+(?:\.\d+)*)\s{0,9}\)/y, f, pos);
  return m ? { raw: { text: m[1]! }, end: pos + m[0].length } : null;
}

function skipSpace(f: string, pos: number): number {
  return pos + (exec(/\s{0,9}/y, f, pos)?.[0].length ?? 0);
}

/** The parts of one place, joined by commas or «do», «of»: from where it starts to where the last part ends. */
function placeAt(f: string, t: string, pos: number, frenchCapitals = false): { phrases: Phrase[]; end: number } | null {
  const first = phraseAt(f, t, pos, frenchCapitals);
  if (!first) return null;
  const phrases = [first.phrase];
  let end = first.end;
  for (;;) {
    const join = exec(PART_JOIN, f, end);
    const next = join ? phraseAt(f, t, end + join[0].length, frenchCapitals) : null;
    if (!next) return { phrases, end };
    phrases.push(next.phrase);
    end = next.end;
  }
}

/** What follows the place: the act, a word that points back to the act of the text, or neither. */
type Missing = 'act_not_named' | 'act_unknown' | Refusal;
/** `noun`: an act named in the text that the data does not know, by its first word («code», «loi»); '' for a numbered one refused. */
type Tail = { act: Act; end: number } | { context: true; end: number } | { earlier: string; end: number } | { missing: Missing; end?: number; noun?: string };

function tailAt(g: Grammar, f: string, t: string, pos: number): Tail {
  const context = exec(CONTEXT, f, pos);
  const join = exec(ACT_JOIN, f, pos)!;
  const act = actAt(g, f, pos + join[0].length);
  if (act && 'refused' in act) return { missing: act.refused, end: act.end, noun: '' };
  if (act) return act;
  const earlier = exec(EARLIER, f, pos);
  if (earlier) {
    const group = earlier.slice(1).findIndex((g) => g !== undefined);
    return { earlier: `${group >= EARLIER_FRENCH_FROM ? 'fr:' : ''}${earlier[group + 1]!}`, end: pos + earlier[0].length };
  }
  // «article 9(1)(c) of the Value Added Tax Act (Cap. 406)»: a title in words, and the act's name in brackets after it.
  // The bracket names the act; the title's words need no data. Only words between (no number, no full stop). With no
  // title, the bracket alone: «zuletzt durch Artikel 5 (BGBl. 2024 I Nr. 387) geändert» is that act's article 5.
  const title = exec(TITLE_THEN_BRACKET, t, pos + join[0].length);
  if (title) {
    const inside = actAt(g, f, title.index + title[0].length);
    const close = inside ? exec(CLOSE_BRACKET, f, inside.end) : null;
    if (inside && close) return 'refused' in inside ? { missing: inside.refused, end: inside.end + close[0].length } : { act: inside.act, end: inside.end + close[0].length };
  }
  // «van de richtlijn kapitaalvereisten», «del codice civile»: another act, named by its kind in small letters.
  const small = join[0].trim() !== '' ? exec(SMALL_ACT_WORD, f, pos + join[0].length) : null;
  if (small && !context) return { missing: 'act_unknown', noun: small[0] };
  // «of the Code» is this act, but «of the Code of Organization and Civil Procedure» is the start of another's title.
  if (context && !TITLE_GOES_ON.test(t.slice(pos + context[0].length, pos + context[0].length + 40))) return { context: true, end: pos + context[0].length };
  // A name in capitals right after the place («do Código Civil», «CIVA») that the data does not have. Never across a
  // line break: a heading copied from the law («Artigo 53.º» and its title on the next line) names no act.
  if (!join[0].includes('\n') && /\p{Lu}/u.test(t.charAt(pos + join[0].length))) {
    return { missing: 'act_unknown', noun: /^\p{L}+/u.exec(f.slice(pos + join[0].length, pos + join[0].length + 30))?.[0] ?? '' };
  }
  return { missing: 'act_not_named' };
}

// ---------------------------------------------------------------------------------------------------------------
// From the parts to the references.

/**
 * A citation before its references. `missing`: the text names no act for it (`act` is then the caller's `contextAct`,
 * if any). `back`: it points back with «deste Código», «of this Directive».
 */
interface Draft { start: number; end: number; phrases: Phrase[]; act?: Act; missing?: Missing; back?: boolean; earlier?: string; same?: string; unknownAct?: string }

function labelOf(raw: Raw, seg: Seg, act: Act): string | null {
  if ('num' in raw) return legalRefLabel(raw.letter !== undefined ? `${raw.num}${act.letterJoin}${raw.letter}` : raw.num);
  if (seg.kind === 'anx' && act.annexWordKept && seg.word !== undefined) return legalRefLabel(`${seg.word} ${raw.text}`);
  const other = seg.kind === 'pnt' ? act.listLetters?.[raw.text.toLowerCase()] : undefined;
  return other ?? legalRefLabel(raw.text);
}

function resolve(d: Draft, act: Act | undefined, options: CiteOptions, t: string): Citation {
  const base = { start: d.start, end: d.end, printed: t.slice(d.start, d.end) };
  const fail = (reason: Exclude<CitationReason, 'edition_needed'>): Citation => ({ ...base, ok: false, reason });
  const jur = act?.work.slice(0, act.work.indexOf(':')) ?? '';
  const phrases = (jur === 'es' || jur.startsWith('es-'))
    ? d.phrases.map((p) => p.map((s) => (s.word === 'numero' ? { ...s, kind: 'pnt' as const, level: PNT } : s)))
    : d.phrases;
  // The order: from the widest part, or from the smallest. A sentence takes the level of the part before it.
  const levels: number[] = [];
  for (const p of phrases) levels.push(p[0]!.level === SNT ? (levels[levels.length - 1] ?? IND + 1) : p[0]!.level);
  const risingIn = (ls: readonly number[]): boolean => ls.every((l, i) => i === 0 || l >= ls[i - 1]!);
  const falling = levels.every((l, i) => i === 0 || l <= levels[i - 1]!);
  let ordered: Phrase[] | null = risingIn(levels) ? phrases : falling ? [...phrases].reverse() : null;
  // «o n.º 2, al. a), do artigo 9.º»: the parts rise from the widest, and the article named after them holds them.
  if (ordered === null && levels[levels.length - 1] === TOP && risingIn(levels.slice(0, -1))) ordered = [phrases[phrases.length - 1]!, ...phrases.slice(0, -1)];
  if (ordered === null) return fail('place_order');
  const path = ordered.flat();
  if (path.length > 0) {
    if (path[0]!.level !== TOP) return fail('place_incomplete');
    const ranked = path.filter((s) => s.level !== SNT);
    if (ranked.some((s, i) => i > 0 && (s.level < ranked[i - 1]!.level || s.level === TOP))) return fail('place_order');
  }
  if (act === undefined) return fail(d.missing ?? 'act_not_named');
  if (path.filter((s) => s.items.length > 1).length > 1) return fail('several_lists');
  const actKey = act.work.slice(act.work.indexOf(':') + 1);
  // One reference for each item of the one list.
  const listAt = path.findIndex((s) => s.items.length > 1);
  const choices = listAt < 0 ? [0] : path[listAt]!.items.map((_, i) => i);
  const places: LegalRefSegment[][] = [];
  for (const choice of choices) {
    const segments: LegalRefSegment[] = [];
    for (const [i, s] of path.entries()) {
      const item = s.items[i === listAt ? choice : 0]!;
      const label = labelOf(item.from, s, act);
      const to = item.to !== undefined ? labelOf(item.to, s, act) : undefined;
      if (label === null || to === null) return fail('label');
      segments.push({ kind: s.kind, label, ...(to !== undefined ? { to } : {}) });
    }
    places.push(segments);
  }
  // The place is read; the text it is in is the caller's to name (see the header). Each path is checked as a
  // reference's path, with or without an edition: the edition never changes which paths are well formed.
  const edition = options.editionOf?.(act.work);
  const refs: string[] = [];
  for (const segments of places) {
    const ref: LegalRef = { jur, act: actKey, edition: edition ?? 'orig', path: segments };
    try {
      refs.push(formatLegalRef(ref));
    } catch {
      return fail('label');
    }
  }
  if (edition === undefined) return { ...base, ok: false, reason: 'edition_needed', places: places.map((path) => ({ work: act.work, path })) };
  return { ...base, ok: true, refs };
}

function contextActOf(options: CiteOptions): Act | undefined {
  if (options.contextAct === undefined) return undefined;
  const data = (options.acts ?? []).find((a) => a.work === options.contextAct);
  return {
    work: options.contextAct, letterJoin: data?.letterJoin ?? '-', annexWordKept: data?.annexWordKept === true,
    ...(data?.listLetters !== undefined ? { listLetters: data.listLetters } : {}),
  };
}

/** A citation at a position: the place first and its act after it, or the act first and the place after it. */
function draftAt(g: Grammar, f: string, t: string, pos: number, options: CiteOptions): Draft | null {
  let place = placeAt(f, t, pos);
  if (place) {
    let tail = tailAt(g, f, t, place.end);
    // «art. 199 undecies B du CGI»: France's capitals after a number, read when an act of France follows them.
    if (!('act' in tail)) {
      const french = placeAt(f, t, pos, true);
      const frenchTail = french && french.end !== place.end ? tailAt(g, f, t, french.end) : null;
      if (french && frenchTail && 'act' in frenchTail && frenchTail.act.work.startsWith('fr:')) {
        place = french;
        tail = frenchTail;
      }
    }
    // «au 1 du même article 287»: of the act of the last citation of article 287 (`sameArticles`).
    const same = place.phrases.flat().find((s) => s.kind === 'art' && s.word === 'same');
    if (same && !('act' in tail) && !('context' in tail)) {
      const key = articleKeyOf(same.items[0]!.from);
      if (key !== null) return { start: pos, end: place.end, phrases: place.phrases, same: key, missing: 'act_unknown' };
    }
    if ('act' in tail) return { start: pos, end: tail.end, phrases: place.phrases, act: tail.act };
    // Its act is found once every citation of the text is read (`actsNamedEarlier`); none found, it is not known.
    if ('earlier' in tail) return { start: pos, end: tail.end, phrases: place.phrases, earlier: tail.earlier, missing: 'act_unknown' };
    const context = contextActOf(options);
    if ('context' in tail) {
      return { start: pos, end: tail.end, phrases: place.phrases, back: true, ...(context !== undefined ? { act: context } : { missing: 'act_not_named' as const }) };
    }
    const unknownAct = tail.noun !== undefined ? { unknownAct: tail.noun } : {};
    if (isRefusal(tail.missing)) return { start: pos, end: tail.end ?? place.end, phrases: place.phrases, missing: tail.missing, ...unknownAct };
    return { start: pos, end: place.end, phrases: place.phrases, ...(context !== undefined ? { act: context } : {}), missing: tail.missing, ...unknownAct };
  }
  const act = actAt(g, f, pos);
  if (!act) return null;
  // «CIVA, art. 53.º», «Directive 2006/112/EC, Article 44». Not when the place names an act of its own after it.
  const join = exec(/\s{0,9}(?:,\s{0,9})?/y, f, act.end)!;
  const after = placeAt(f, t, act.end + join[0].length);
  const own = (d: Omit<Draft, 'start' | 'end' | 'phrases'>, end: number, phrases: Phrase[]): Draft => ({ start: pos, end, phrases, ...d });
  const actOf = 'refused' in act ? { missing: act.refused } : { act: act.act };
  if (after && after.phrases[0]![0]!.level === TOP) {
    const tail = tailAt(g, f, t, after.end);
    if (!('act' in tail)) return own(actOf, after.end, after.phrases);
  }
  // An act cited by its number alone is the whole act; a name alone is a mention, not a citation.
  const numbered = g.kinds.some(({ re }) => exec(re, f, pos) !== null);
  return numbered ? own(actOf, act.end, []) : null;
}

/** An article's label, to find the article a «même article» points back to; null when it has none. */
function articleKeyOf(raw: Raw): string | null {
  return legalRefLabel('num' in raw ? (raw.letter !== undefined ? `${raw.num}-${raw.letter}` : raw.num) : raw.text);
}

/**
 * «l'article 287 du CGI … au 1 du même article 287»: «même article» takes the act of the nearest citation before it of
 * an article with the same label, whatever that act is (named, lent, of the context, or not known). With none, the
 * reader does not know the act (`act_unknown`): it never takes the last act named instead.
 */
function sameArticles(drafts: Draft[]): void {
  for (const [i, d] of drafts.entries()) {
    if (d.same === undefined) continue;
    for (let j = i - 1; j >= 0; j--) {
      const e = drafts[j]!;
      const keys = e.phrases.flat().filter((s) => s.kind === 'art').flatMap((s) => s.items.flatMap((it) => [it.from, ...(it.to ? [it.to] : [])]).map(articleKeyOf));
      if (!keys.includes(d.same)) continue;
      const { missing: _unknown, same: _same, ...rest } = d;
      void _unknown;
      void _same;
      drafts[i] = { ...rest, ...(e.act !== undefined ? { act: e.act } : {}), ...(e.missing !== undefined ? { missing: e.missing } : {}), ...(e.back === true ? { back: true } : {}) };
      break;
    }
  }
}

/**
 * «a alínea a) e a alínea b) do n.º 1 do artigo 2.º»: a place with no article, joined to one that has it, takes the
 * wider parts of that one. Unchanged when it has its article, or the other gives no wider part.
 */
function widerOf(own: readonly Phrase[], next: readonly Phrase[]): readonly Phrase[] {
  const level = (p: Phrase): number => p[0]!.level;
  if (own.some((p) => level(p) === TOP) || own.length === 0) return own;
  const narrowest = Math.min(...own.map(level).filter((l) => l !== SNT));
  // Only a place of the same make: «a alínea a) e a alínea b) do ...», never «a alínea a) e o artigo 5.º».
  if (!next.some((p) => level(p) === level(own[0]!))) return own;
  const wider = next.filter((p) => level(p) !== SNT && level(p) < narrowest);
  if (!wider.some((p) => level(p) === TOP)) return own;
  // The other's order: from the smallest part (its article last), or from the widest (its article first).
  return level(next[0]!) === TOP ? [...wider, ...own] : [...own, ...wider];
}

/**
 * Malta's article, joined to the word by a hyphen: «l-», «il-», «fl-», «fil-», «tal-», «mill-», «għall-», and the forms
 * before a sun letter («is-», «tas-»). A word after it is the start of a word: «fl-artikolu 5». A longer word before a
 * hyphen («Decreto-Lei», «sub-article») is no such article.
 */
const MALTESE_ARTICLE_BEFORE = /(?:^|[^\p{L}])(?:l|il|fl|fil|bl|bil|tal|mill|lill|ghall|għall|sal|mal|[a-zġħ]{0,4}[sdnrtxzżċc])-$/u;

/**
 * France's «de ladite ordonnance», «du même code», «de la loi précitée»: the act the text last NAMED WITH THAT WORD. The
 * reader finds the word before the citation («ordonnance»); the act is the one of the citation that holds it, when the
 * reader knows it. A word in no citation it read («l'ordonnance du 8 septembre 1945», which has no number), or in one
 * whose act it does not know, leaves it not known: never the last act of another kind. A code may be named by a short
 * name with no word «code» («CIBS»): «du même code» takes it when it is nearer than the word.
 */
function mentionedEarlier(drafts: Draft[], i: number, noun: string, f: string): Act | undefined {
  const d = drafts[i]!;
  const word = new RegExp(`(?<![\\p{L}])${escape(noun)}s?(?![\\p{L}])`, 'gu');
  let at = -1;
  for (const m of f.slice(0, d.start).matchAll(word)) at = m.index;
  if (CODE_NOUNS.has(noun)) {
    for (let j = i - 1; j >= 0; j--) {
      const e = drafts[j]!;
      if (e.end <= at) break;
      const named = e.act !== undefined && (e.missing === undefined || e.back === true) && !e.act.work.slice(e.act.work.indexOf(':') + 1).includes('.');
      if (named && e.start > at) return e.act;
    }
  }
  if (at < 0) return undefined;
  for (let j = i - 1; j >= 0; j--) {
    const e = drafts[j]!;
    if (e.end <= at) break;
    if (e.start <= at && at < e.end) return e.missing === undefined || e.missing === 'act_not_named' ? e.act : undefined;
  }
  return undefined;
}

/**
 * «Article 2 of Directive 2006/112/EC … Article 5 of that Directive»: a place that points back takes the nearest act
 * NAMED before it (by its name, its number or its bracket; never an act lent by context), of the kind its noun asks
 * for: «that Directive» a directive, «do mesmo Código» an act cited by its name (a code), never a numbered act. An act
 * the text names and the data does not know counts as named: «da lei geral tributária … da referida lei» is not known,
 * never the act named before it. With none, it stays `act_unknown`: the reader never guesses which act «the said Act»
 * is. France's forms go by the word the text names the act with (`mentionedEarlier`).
 */
function actsNamedEarlier(drafts: Draft[], f: string): void {
  // Each act named, in order; an act named that the data does not know is there too, by its noun, so «du même code»
  // after «du code monétaire et financier» is not known, never the code named before that one.
  const named: Array<{ act: Act } | { noun: string }> = [];
  const isCode = (a: Act): boolean => !a.work.slice(a.work.indexOf(':') + 1).includes('.');
  for (const [i, d] of drafts.entries()) {
    if (d.earlier?.startsWith('fr:') === true) {
      const act = mentionedEarlier(drafts, i, d.earlier.slice(3), f);
      if (act !== undefined) {
        const { missing: _unknown, ...rest } = d;
        void _unknown;
        drafts[i] = { ...rest, act };
      }
      continue;
    }
    if (d.earlier !== undefined) {
      const noun = d.earlier;
      const kind = EARLIER_EU_KIND[noun];
      const code = CODE_NOUNS.has(noun);
      const found = [...named].reverse().find((e) => {
        if ('noun' in e) return code ? CODE_NOUNS.has(e.noun) : !CODE_NOUNS.has(e.noun);
        if (code) return isCode(e.act);
        return kind === undefined || !e.act.work.startsWith('eu:') || kind.test(e.act.work);
      });
      if (found !== undefined && 'act' in found && (kind === undefined || kind.test(found.act.work))) {
        const { missing: _unknown, ...rest } = d;
        void _unknown;
        drafts[i] = { ...rest, act: found.act };
      }
      continue;
    }
    if (d.act !== undefined && d.missing === undefined && d.back !== true) named.push({ act: d.act });
    else if (d.unknownAct !== undefined) named.push({ noun: d.unknownAct });
  }
}

/** Read every citation of a text, in the order of the text. */
export function readCitations(text: string, options: CiteOptions = {}): Citation[] {
  const g = grammarOf(options);
  const f = fold(text);
  const drafts: Draft[] = [];
  for (let pos = 0; pos < f.length; pos++) {
    // A citation starts at the start of a word («Lei» inside «Decreto-Lei» is no start), or of a number (France's «2°
    // du I de l'article 257» has no word before its divisions).
    if (!(/[\p{L}\p{N}]/u.test(f[pos]!) || f[pos] === '§') || (pos > 0 && /[\p{L}\p{N}-]/u.test(f[pos - 1]!) && !MALTESE_ARTICLE_BEFORE.test(f.slice(Math.max(0, pos - 7), pos)))) continue;
    // «BGBl. 2024 I Nr. 387»: the gazette's number is no point, even when no data names the gazette.
    if (/bgbl\.?\s{0,3}(?:\d{4}\s{1,3})?i{1,2}\s{0,3}$/u.test(f.slice(Math.max(0, pos - 20), pos))) continue;
    const d = draftAt(g, f, text, pos, options);
    if (d) {
      drafts.push(d);
      pos = d.end - 1;
    }
  }
  actsNamedEarlier(drafts, f);
  // «o artigo 5.º e o artigo 6.º do CIVA»: a place with no act takes the act of the next citation it is joined to.
  for (let i = drafts.length - 2; i >= 0; i--) {
    const d = drafts[i]!;
    const next = drafts[i + 1]!;
    // A «même article» lends nothing: its act is found after this pass (`sameArticles`).
    if (d.missing !== 'act_not_named' || d.back === true || next.same !== undefined) continue;
    // The next one's act, or its reason when its act is not known («e o artigo 3.º do Código Civil»): never the
    // context act for a place joined to a citation of another act.
    const lends = next.missing === undefined ? next.act !== undefined : next.missing === 'act_unknown' || isRefusal(next.missing);
    if (!lends) continue;
    const between = text.slice(d.end, next.start);
    if (between.length <= 24 && /^\s*(?:,|e|y|et|and|und|ou|or|en|u|jew)?\s*(?:à\s+)?(?:(?:o|a|os|as|the|el|la|los|las|het|de|il|lo|i|gli|le|les|au|aux)\s+|l['’])?$/iu.test(between)) {
      const { missing: _named, act: _context, ...rest } = d;
      void _named;
      void _context;
      const phrases = [...widerOf(d.phrases, next.phrases)];
      drafts[i] = next.missing === undefined ? { ...rest, act: next.act!, phrases } : { ...rest, missing: next.missing, phrases };
    }
  }
  sameArticles(drafts);
  return drafts.map((d) => resolve(d, d.missing === 'act_unknown' || isRefusal(d.missing) ? undefined : d.act, options, text));
}
