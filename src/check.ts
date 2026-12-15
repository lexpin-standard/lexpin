/**
 * THE CHECK OF A PLACE (LexPin v0, clause 6): the words a reference points at, so that a quote is looked for INSIDE
 * the place it names, never in a whole file and never by a character range.
 *
 * This entry reads no file and loads no platform module: the caller hands it a LIBRARY (`PlaceLibrary`), which says
 * which kinds of act a jurisdiction has, which editions an act has, and gives an edition's text. A resolver that
 * holds the law on disk, in a database or behind a web service binds its own library; the rules of the check are
 * here, once.
 *
 * THE ORDER OF THE REFUSALS: the kind of the act (`act_kind_not_in_register`, LEXPIN-5-06), then the act
 * (`act_not_in_register`), then the edition (`edition_not_in_register`), then the place (`place_not_on_disk`,
 * `place_not_in_text`), then, when the check is given a day, the edition's in-force period (`edition_not_in_force`,
 * `in_force_not_known`; LEXPIN-6-05). A reference always names its edition: `parseLegalRef` refuses one with none.
 *
 * A CHECK WITH A DAY (`{ on: 'YYYY-MM-DD' }`) says whether the edition named was the act's text on that day, by the
 * period the library states for it (LEXPIN-5-03): in force when the period holds the day; not in force before its
 * first day, after its last day, or when a correction replaced it from its first day (`period: 'none'`); not known
 * when the library states no period, or when the period is open and the day is after the day its register last
 * checked it. It checks the edition, never each provision: a part that applies from another day says so in its words.
 *
 * HOW FAR A PLACE IS NARROWED depends on the form of the edition's text, and the answer always says how far it went
 * (`narrowedBy`: the count of leading path segments the text is cut down to):
 *   - `eu_articles` (an act of the EU as articles, annexes and recitals): to the ARTICLE, the ANNEX or the RECITAL.
 *     A point of an annex that starts a line with "(n)" (`annexesWithPoints`) is cut out too (`annexPointsOf`).
 *   - `pt_civa_entries` (entries keyed by article, número, alínea and sub-alínea, and by an item of a list or an
 *     annex): to the deepest of those the reference names. INFORMATIVE: this is the first resolver's own parse of
 *     Portugal's VAT Code (`art53.n2.a`, `art9.27`, `lista_I.2.27`), and no specification defines its keys. Another
 *     resolver binds `whole`, `eu_articles` or `path_entries`.
 *   - `path_entries` (the entries form of no one act): each entry is keyed by its place, written as a LexPin path
 *     (`art_256`, `art_256/par_ii/pnt_3`), so the key grammar is LexPin's own. Down the path while there are entries
 *     at or under the place named so far (a place with no entry of its own and entries under it is passed through).
 *     A segment of a kind that no entry at that level has (a container before an article, a sentence, the words
 *     before a list) stops the narrowing, so the text stays at the last place found; a segment of a kind the entries
 *     have there, with a label none of them has, is not in the text, except under a place whose parts the binder could
 *     not all key (`partsNotAllKeyed`): there it stops the narrowing too. A place's text is its own words, then each
 *     of its parts' texts (after the place's words printed just before that part, `before`), the parts in the order
 *     of their first keys, then the words that follow its parts and belong to it (`after`).
 *   - `whole` (an act kept as one text): the whole text, `narrowedBy` 0. The place is not checked: never a false
 *     "not in text". An edition that holds only one place of an act (`holdsOnly`) answers for that place and refuses
 *     any other.
 * A COPY OF SOME PLACES. An edition whose text holds only some places of the act, each whole (`holdsOnlyPlaces`: the
 * articles a parse kept), refuses a path that is not one of them nor inside one (the act as a whole, a place that
 * holds one of them, a range) as `place_not_on_disk`, never as `place_not_in_text`: the place may be in the law and
 * not in the copy. A container the held places do not write (LEXPIN-4-14: an article numbered across the act may be
 * written with its chapter) is left out of the path for this; the container is not checked (`narrowedBy` 0).
 * A place that the form reaches and does not have is an ERROR (`place_not_in_text`). A deeper segment the form does
 * not reach (a sentence, a sub-paragraph) is not an error: the text stays at the last place found.
 */
import { countQuote, findQuoteIn, legalRefWork, parseLegalActKey, parseLegalPath, quoteWordsOf, type LegalQuote, type LegalRef, type LegalRefSegment, type QuoteFound } from './legalRef.js';

/** Why a place has no text. A closed list, in the order the check refuses. */
export const PLACE_TEXT_ERRORS = Object.freeze([
  /** The jurisdiction has a closed list of kinds of act, and the kind of the reference's numbered act key is not in it. */
  'act_kind_not_in_register',
  /** The register has no row for the reference's `jur:act`. */
  'act_not_in_register',
  /** The reference names an edition the register does not hold. */
  'edition_not_in_register',
  /** The edition holds only one place of the act, or only some places, and the path is not one of them nor inside one. */
  'place_not_on_disk',
  /** The parsed text reaches this depth and has no such place. */
  'place_not_in_text',
  /** A check with a day: the edition was not the act's text on that day (or a correction replaced it from its first day). */
  'edition_not_in_force',
  /** A check with a day: the library states no period for the edition, or its period is open and the day is after its last check. */
  'in_force_not_known',
] as const);
export type PlaceTextError = (typeof PLACE_TEXT_ERRORS)[number];

export type PlaceText =
  | {
    ok: true;
    text: string;
    /** The edition the text is of: the one the reference names. */
    edition: string;
    /** How many leading segments of the path the text is narrowed by. Equal to the path's length: the exact place. */
    narrowedBy: number;
    /** A check with a day: the day, and the period it used (for an open one, with the day it was last checked). */
    inForce?: { on: string; period: InForcePeriod };
  }
  | { ok: false; error: PlaceTextError; at: string };

/** One part of a parsed text: its words. */
export interface ParsedPart { content: string }

/**
 * The form `eu_articles`: `{ articles: { art_44 }, annexes: { annex_III }, recitals?: { recital_1 } }`. An act that
 * prints one annex and no number for it keeps it as `annex` (the only key of `annexes`); its place is `anx_1`, a
 * counted label (LEXPIN-4-13).
 */
export interface EuArticlesText {
  articles: Readonly<Record<string, ParsedPart>>;
  annexes?: Readonly<Record<string, ParsedPart>>;
  recitals?: Readonly<Record<string, ParsedPart>>;
}

/** The form `pt_civa_entries`: `{ entries: { 'art53.n2.a', 'art9.27', 'art58-A.n1', 'lista_I.2.27', 'anexo_A.I' } }`. */
export interface CivaEntriesText {
  entries: Readonly<Record<string, ParsedPart>>;
}

const isRecord = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v);
const isParts = (v: unknown): v is Record<string, ParsedPart> =>
  isRecord(v) && Object.values(v).every((p) => isRecord(p) && typeof p.content === 'string');

/** A parsed text of the form `eu_articles`, as the check reads it. A caller holds its file to this before it binds it. */
export function isEuArticlesText(v: unknown): v is EuArticlesText {
  return isRecord(v) && isParts(v.articles) && (v.annexes === undefined || isParts(v.annexes)) && (v.recitals === undefined || isParts(v.recitals));
}

/** A parsed text of the form `pt_civa_entries`, as the check reads it. */
export function isCivaEntriesText(v: unknown): v is CivaEntriesText {
  return isRecord(v) && isParts(v.entries);
}

/**
 * An entry of `path_entries`: its own words; the words after its parts that are its own; and the words of the place
 * above printed just before it, which are that place's and not its own (each absent when none).
 */
export interface PathEntry {
  content: string;
  after?: string;
  before?: string;
}

/**
 * The form `path_entries`: `{ entries: { 'art_256': ..., 'art_256/par_ii': ..., 'art_256/par_ii/pnt_3': ... } }`. Each
 * key is a place written as a LexPin path (clause 4's segments, no range); an entry holds its own words only (its
 * parts are entries of their own). Words that follow its parts and belong to it, not to its last part (the alinéas
 * after the last term of a list that France's drafting guide ties to the place above, fiche 3.2.2), are its `after`.
 * So the text of a place is its own words, then each of its parts' texts, the parts in the order of their first keys,
 * then its `after`, joined by a line end (with keys written in the act's order, that is the act's order). Words of a place printed between two of its parts (a part the binder could not key,
 * below) are the `before` of the part that follows them: they are the place's words, so they are in its text, just
 * before that part's, and never in that part's own text. A `before` is held by the entry of the part that follows: a
 * part that has no entry of its own (a place passed through, its parts' entries only) is given one, with empty words
 * (`content: ''`), to hold it; on the first entry under that part it would be that entry's place's, not this one's.
 *
 * WHAT A BINDER MUST KEEP. The entries are read in the order their keys are written, and a binder writes them in the
 * act's order (a JSON reader that does not keep the order of an object's keys cannot bind this form). Where some
 * parts of a kind are entries under a place, the check takes every part of that kind under it to be one: a label
 * none of them has is `place_not_in_text`. A part the binder could not key (a mark of no sort, a range or a list of
 * marks, two parts under one place that print the same label: neither of the two is keyed, as the label does not tell
 * them apart) has its words kept under a place that has a key, where the act prints them: with the place's own words
 * when no keyed part comes before it, as the `before` of the next keyed part, or else in the place's `after`, ahead of
 * the words that follow its parts. That place is then listed in `partsNotAllKeyed`, and a label not found under it
 * stops the narrowing there, never refused.
 */
export interface PathEntriesText {
  entries: Readonly<Record<string, PathEntry>>;
  /** The places (`''` for the top) under which not every part is an entry of its own. */
  partsNotAllKeyed?: readonly string[];
}

/** A key of `path_entries`, or a held place (`holdsOnlyPlaces`): a path of clause 4, with no range. */
function isPathKey(key: string): boolean {
  const read = parseLegalPath(key);
  return read.ok && read.path.every((s) => s.to === undefined);
}

/** The entries of `path_entries`: each its own words, and its `after` and `before` when it has them, as text. */
const isPathParts = (v: unknown): v is Record<string, PathEntry> =>
  isRecord(v) && Object.values(v).every((p) => isRecord(p) && typeof p.content === 'string'
    && (p.after === undefined || typeof p.after === 'string') && (p.before === undefined || typeof p.before === 'string'));

/** A parsed text of the form `path_entries`, as the check reads it: every key a path. */
export function isPathEntriesText(v: unknown): v is PathEntriesText {
  return isRecord(v) && isPathParts(v.entries) && Object.keys(v.entries).every(isPathKey)
    && (v.partsNotAllKeyed === undefined
      || (Array.isArray(v.partsNotAllKeyed) && v.partsNotAllKeyed.every((p) => typeof p === 'string' && (p === '' || isPathKey(p)))));
}

/** The text of an edition, in the form the check narrows. Each is read only when it is needed. */
export type EditionForm =
  | { form: 'eu_articles'; parsed: () => EuArticlesText; annexesWithPoints?: readonly string[] }
  | { form: 'pt_civa_entries'; parsed: () => CivaEntriesText }
  | { form: 'path_entries'; parsed: () => PathEntriesText }
  | { form: 'whole' };

/** One edition of an act, as a library gives it. */
export interface LibraryEdition {
  /** The edition part of a reference: `2026-05-20`, or `orig`. */
  id: string;
  /** The whole text of the edition. */
  whole: () => string;
  form: EditionForm;
  /** Set when the edition holds only one place of the act: that place's path (`art_9/par_1`). */
  holdsOnly?: string;
  /**
   * Set when the edition's text holds only some places of the act, each whole: their paths (`art_256`, `art_l112-2`).
   * A path that is not one of them nor inside one (the act as a whole, a place that holds one of them, a range) is not
   * on disk (`place_not_on_disk`); a path inside one is read by the form (a container the held places do not write is
   * left out first, LEXPIN-4-14). At least one place, each a path with no range, and not with `holdsOnly`: the check
   * throws a `TypeError` otherwise (a fault of the library, not an answer). Each is a place the form reaches: a held
   * place the text lacks is answered `place_not_in_text`, so the library keeps the list and the text together.
   */
  holdsOnlyPlaces?: readonly string[];
  /**
   * The days its words were the act's text in force (LEXPIN-5-03). `none`: a correction replaced it from its own first
   * day. Not set: the library states no period, so a check with a day answers `in_force_not_known`.
   */
  period?: InForcePeriod | 'none';
}

/** An edition's in-force period, each day `YYYY-MM-DD` (LEXPIN-5-03). */
export interface InForcePeriod {
  /** The first day its words were the act's text in force. */
  from: string;
  /** The last day, when a later change or the act's end is known. */
  to?: string;
  /**
   * Its check day (LEXPIN-5-03): the day up to which its register's last check of the act's changes reaches, for a
   * period with a last day or without one. The period is certain up to this day and no further: a last day not after it
   * is final; a last day after it, or none, can still move. Not set: no check gives one.
   */
  checkedOn?: string;
  /** A period that needs no check: a judgment's, whose words no later act changes (LEXPIN-5-03). Certain wholly. */
  needsNoCheck?: true;
}

/** What a check may be given besides the reference (LEXPIN-6-05). */
export interface PlaceCheckOptions {
  /** A day, `YYYY-MM-DD`: the check also says whether the edition was the act's text on that day. */
  on?: string;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
function isDay(v: string): boolean {
  if (!DAY.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

/**
 * Whether an edition with this period was the act's text on a day (LEXPIN-6-05), by its conditions in their order; the
 * first that holds is the answer:
 *   1. the edition has no period (`none`: a correction replaced it from its own first day; or its first day comes after
 *      a last day not after its check day): `edition_not_in_force`;
 *   2. a last day not after its check day, and the day is after that last day: `edition_not_in_force`;
 *   3. no period stated, or no first day: `in_force_not_known`;
 *   4. the day is before the first day: `edition_not_in_force`;
 *   5. the day is not after its check day, or the period needs no check (a judgment): `in_force`;
 *   6. else (after the check day, or no check day): `in_force_not_known`.
 * A last day after the check day decides nothing: a change published after the check can still move it. Days are
 * `YYYY-MM-DD`, so they compare as strings.
 */
export function inForceOn(period: InForcePeriod | 'none' | undefined, day: string): 'in_force' | 'edition_not_in_force' | 'in_force_not_known' {
  if (!isDay(day)) throw new TypeError(`not a day: ${day}`);
  if (period === 'none') return 'edition_not_in_force';
  if (period === undefined) return 'in_force_not_known';
  const { to, checkedOn } = period;
  const from: string | undefined = period.from;
  const finalTo = to !== undefined && checkedOn !== undefined && to <= checkedOn;
  if (finalTo && from !== undefined && from > to) return 'edition_not_in_force';
  if (finalTo && day > to) return 'edition_not_in_force';
  if (from === undefined) return 'in_force_not_known';
  if (day < from) return 'edition_not_in_force';
  if (period.needsNoCheck === true || (checkedOn !== undefined && day <= checkedOn)) return 'in_force';
  return 'in_force_not_known';
}

/** What a resolver knows: the registers and the texts. */
export interface PlaceLibrary {
  /** The closed list of the kinds of act of a jurisdiction, or undefined when it has none yet. */
  kindsOf(jur: string): ReadonlySet<string> | undefined;
  /** The edition of an act that a reference names (`work` is `jur:act`). */
  editionOf(work: string, edition: string): LibraryEdition | 'act_not_in_register' | 'edition_not_in_register';
}

const segmentText = (s: LegalRefSegment): string => `${s.kind}_${s.label}${s.to !== undefined ? `..${s.to}` : ''}`;

type Narrowed = { text: string; narrowedBy: number } | { error: PlaceTextError; at: string };

const ANNEX_POINT_HEAD = /^\s*\(([0-9]+[a-z]?)\)\s/;
const RULED_LINE = /^\s*_{5,}\s*$/;
/** A line that holds only a mark of the consolidation ("▼M32", "▼B"): which act gave the words that follow. */
const CONSOLIDATION_MARK = /^\s*[▼►◄]\S*\s*$/;

/**
 * The numbered points of an annex whose points start a line with "(n)", in the annex's order, each with its own words.
 * Annex III of the VAT Directive: "(1) Foodstuffs ...", "(10c) ...", and so on to "(29)". Three facts of that text the
 * cut respects: a deleted point leaves a ruled line and no head (point 14); the annex's footnotes come last and are
 * numbered from (1) again, so the list ends where a number repeats; and a ruled line ends the last point before them.
 */
export function annexPointsOf(annexContent: string): ReadonlyMap<string, string> {
  const lines = annexContent.split('\n');
  const heads: Array<{ label: string; line: number }> = [];
  for (const [i, line] of lines.entries()) {
    const m = ANNEX_POINT_HEAD.exec(line);
    if (!m) continue;
    if (heads.some((h) => h.label === m[1])) break;
    heads.push({ label: m[1]!, line: i });
  }
  const points = new Map<string, string>();
  heads.forEach((head, k) => {
    const own = lines.slice(head.line, k + 1 < heads.length ? heads[k + 1]!.line : lines.length);
    const ruled = own.findIndex((line) => RULED_LINE.test(line));
    points.set(head.label, (ruled >= 0 ? own.slice(0, ruled) : own).filter((line) => !CONSOLIDATION_MARK.test(line)).join('\n'));
  });
  return points;
}

function narrowEuArticles(
  parsedOf: () => EuArticlesText, segments: readonly LegalRefSegment[], whole: () => string, annexesWithPoints: readonly string[],
): Narrowed {
  // A title, a chapter or a section before the article narrows nothing: an article's number is unique in the act.
  const at = segments.findIndex((s) => s.kind === 'art' || s.kind === 'anx' || s.kind === 'rct');
  if (at < 0) return { text: whole(), narrowedBy: 0 };
  const segment = segments[at]!;
  if (segment.to !== undefined) return { text: whole(), narrowedBy: 0 };
  const parsed = parsedOf();
  const [group, key] = segment.kind === 'art' ? [parsed.articles, `art_${segment.label}`]
    : segment.kind === 'anx' ? [parsed.annexes, euAnnexKeyOf(parsed.annexes, segment.label)]
      : [parsed.recitals, `recital_${segment.label}`];
  const content = group !== undefined && Object.prototype.hasOwnProperty.call(group, key) ? group[key]!.content : null;
  if (content === null) return { error: 'place_not_in_text', at: segmentText(segment) };
  const point = segments[at + 1];
  if (segment.kind === 'anx' && annexesWithPoints.includes(segment.label) && point?.kind === 'pnt' && point.to === undefined) {
    const words = annexPointsOf(content).get(point.label);
    if (words === undefined) return { error: 'place_not_in_text', at: segmentText(point) };
    return { text: words, narrowedBy: at + 2 };
  }
  return { text: content, narrowedBy: at + 1 };
}

/** The key of an annex of `eu_articles`: `annex_III` for `anx_iii`; `annex` for `anx_1` where the act prints one annex and no number for it (LEXPIN-4-13). */
function euAnnexKeyOf(annexes: EuArticlesText['annexes'], label: string): string {
  const keys = annexes === undefined ? [] : Object.keys(annexes);
  return label === '1' && keys.length === 1 && keys[0] === 'annex' ? 'annex' : `annex_${label.toUpperCase()}`;
}

const CIVA_ARTICLE = /^([0-9]+)(?:-([a-z]))?$/;
const CIVA_ANNEX = /^(lista|anexo)-([a-z]+)$/;

/** An article with números has no entry of its own: a place exists when an entry has its key, or a key under it. */
function narrowCivaEntries(parsedOf: () => CivaEntriesText, segments: readonly LegalRefSegment[], whole: () => string): Narrowed {
  if (segments.length === 0) return { text: whole(), narrowedBy: 0 };
  const { entries } = parsedOf();
  const keys = Object.keys(entries);
  const has = (key: string): boolean => Object.prototype.hasOwnProperty.call(entries, key) || keys.some((k) => k.startsWith(`${key}.`));

  const first = segments[0]!;
  if (first.to !== undefined) return { text: whole(), narrowedBy: 0 };
  let key: string;
  if (first.kind === 'art') {
    const m = CIVA_ARTICLE.exec(first.label);
    if (!m) return { error: 'place_not_in_text', at: segmentText(first) };
    key = `art${m[1]}${m[2] !== undefined ? `-${m[2].toUpperCase()}` : ''}`;
  } else if (first.kind === 'anx') {
    const m = CIVA_ANNEX.exec(first.label);
    if (!m) return { error: 'place_not_in_text', at: segmentText(first) };
    key = `${m[1]}_${m[2]!.toUpperCase()}`;
  } else {
    // A chapter or a section: the entries do not index them.
    return { text: whole(), narrowedBy: 0 };
  }
  if (!has(key)) return { error: 'place_not_in_text', at: segmentText(first) };

  let narrowedBy = 1;
  for (const segment of segments.slice(1)) {
    if (segment.to !== undefined || (segment.kind !== 'par' && segment.kind !== 'pnt')) break;
    // A número is `.n2` in most articles; the items of Art. 9.º are printed "27)" and keyed `.27`.
    const next = segment.kind === 'par' ? [`${key}.n${segment.label}`, `${key}.${segment.label}`] : [`${key}.${segment.label}`];
    const found = next.find(has);
    if (found === undefined) return { error: 'place_not_in_text', at: segmentText(segment) };
    key = found;
    narrowedBy++;
  }
  const text = keys.filter((k) => k === key || k.startsWith(`${key}.`)).map((k) => entries[k]!.content).join('\n');
  return { text, narrowedBy };
}

/**
 * `path_entries`: down the path while entries are keyed at or under the place so far. At each level, the kinds of the
 * entries there say what the form reaches: a segment of another kind (or a range) stops the narrowing, and a segment
 * of a kind they have, with a label none of them has, is not in the text (under a place of `partsNotAllKeyed`, it
 * stops the narrowing).
 */
function narrowPathEntries(parsedOf: () => PathEntriesText, segments: readonly LegalRefSegment[], whole: () => string): Narrowed {
  if (segments.length === 0) return { text: whole(), narrowedBy: 0 };
  const { entries, partsNotAllKeyed = [] } = parsedOf();
  const keys = Object.keys(entries);
  /** The segments right under a place ('' for the top), as `kind_label`. */
  const childrenOf = (key: string): string[] => {
    const prefix = key === '' ? '' : `${key}/`;
    const depth = key === '' ? 0 : key.split('/').length;
    return [...new Set(keys.filter((k) => k.startsWith(prefix) && k.split('/').length > depth).map((k) => k.split('/')[depth]!))];
  };
  let key = '';
  let narrowedBy = 0;
  for (const segment of segments) {
    const children = childrenOf(key);
    if (segment.to !== undefined || !children.some((c) => c.startsWith(`${segment.kind}_`))) break;
    const next = `${segment.kind}_${segment.label}`;
    if (!children.includes(next)) {
      if (partsNotAllKeyed.includes(key)) break;
      return { error: 'place_not_in_text', at: segmentText(segment) };
    }
    key = key === '' ? next : `${key}/${next}`;
    narrowedBy++;
  }
  if (narrowedBy === 0) return { text: whole(), narrowedBy: 0 };
  return { text: placeTextIn(entries, keys.filter((k) => k === key || k.startsWith(`${key}/`)), key), narrowedBy };
}

/**
 * The text of a place of `path_entries` from the keys at and under it (in the order they are written): its own words
 * (a place with no entry of its own has none), each part's text in the order of its first key (after that part's
 * `before`, which is this place's), then its `after`.
 */
function placeTextIn(entries: Readonly<Record<string, PathEntry>>, under: readonly string[], at: string): string {
  const own = Object.prototype.hasOwnProperty.call(entries, at) ? entries[at]! : undefined;
  const depth = at.split('/').length;
  const parts = [...new Set(under.filter((k) => k.split('/').length > depth).map((k) => k.split('/')[depth]!))];
  const pieces = own === undefined ? [] : [own.content];
  for (const part of parts) {
    const next = `${at}/${part}`;
    const before = Object.prototype.hasOwnProperty.call(entries, next) ? entries[next]!.before : undefined;
    if (before !== undefined && before !== '') pieces.push(before);
    pieces.push(placeTextIn(entries, under.filter((k) => k === next || k.startsWith(`${next}/`)), next));
  }
  if (own?.after !== undefined && own.after !== '') pieces.push(own.after);
  return pieces.join('\n');
}

/** The kinds of a container (LEXPIN-4-14). */
const CONTAINER_KINDS: ReadonlySet<string> = new Set(['part', 'tit', 'cpt', 'sct', 'ssct']);
const isContainer = (segment: string): boolean => CONTAINER_KINDS.has(segment.slice(0, segment.indexOf('_')));

/**
 * A path's segments as a held place writes them: its leading containers left out, unless the held place starts with
 * one (LEXPIN-4-14: an article numbered across the act is written without its chapter, and with it the reference is
 * still valid).
 */
function asHeldPlacesWrite(named: readonly string[], held: readonly string[]): readonly string[] {
  if (held.length > 0 && isContainer(held[0]!)) return named;
  const first = named.findIndex((s) => !isContainer(s));
  return first < 0 ? [] : named.slice(first);
}

/** Whether a path is a held place or a place under one (`holdsOnlyPlaces`), and whether a container was left out. */
function underAHeldPlace(path: readonly LegalRefSegment[], held: readonly string[]): { under: boolean; containerLeftOut: boolean } {
  const named = path.map(segmentText);
  let containerLeftOut = false;
  const under = held.some((place) => {
    const parts = place.split('/');
    const read = asHeldPlacesWrite(named, parts);
    const hit = read.length >= parts.length && parts.every((p, i) => read[i] === p);
    if (hit && read.length < named.length) containerLeftOut = true;
    return hit;
  });
  return { under, containerLeftOut };
}

/** The held-place lists already read (a library keeps one list per edition; each is read once). */
const HELD_LISTS_READ = new WeakSet<readonly string[]>();

/**
 * The kind of a numbered act key when its jurisdiction has a closed list of kinds and the kind is not in it; null
 * otherwise (a code cited by a name, a kind of the list, a jurisdiction with no list of kinds).
 */
export function actKindNotInRegister(ref: Pick<LegalRef, 'jur' | 'act'>, library: Pick<PlaceLibrary, 'kindsOf'>): string | null {
  const kinds = library.kindsOf(ref.jur);
  const key = parseLegalActKey(ref.act);
  if (kinds === undefined || key === null || key.form !== 'numbered') return null;
  return kinds.has(key.kind) ? null : key.kind;
}

/** The text of the place a reference names. See the header for how far a place is narrowed, and for a check with a day. */
export function placeTextOf(ref: LegalRef, library: PlaceLibrary, options: PlaceCheckOptions = {}): PlaceText {
  if (options.on !== undefined && !isDay(options.on)) throw new TypeError(`not a day: ${options.on}`);
  const work = legalRefWork(ref);
  const unknownKind = actKindNotInRegister(ref, library);
  if (unknownKind !== null) return { ok: false, error: 'act_kind_not_in_register', at: unknownKind };
  const edition = library.editionOf(work, ref.edition);
  if (edition === 'act_not_in_register') return { ok: false, error: 'act_not_in_register', at: work };
  if (edition === 'edition_not_in_register') return { ok: false, error: 'edition_not_in_register', at: ref.edition };

  if (edition.holdsOnlyPlaces !== undefined) {
    if (edition.holdsOnly !== undefined) throw new TypeError(`${work}@${edition.id}: holdsOnly and holdsOnlyPlaces are both set`);
    if (!HELD_LISTS_READ.has(edition.holdsOnlyPlaces)) {
      if (edition.holdsOnlyPlaces.length === 0) throw new TypeError(`${work}@${edition.id}: holdsOnlyPlaces is empty`);
      const wrong = edition.holdsOnlyPlaces.find((p) => !isPathKey(p));
      if (wrong !== undefined) throw new TypeError(`${work}@${edition.id}: a held place is not a path with no range: "${wrong}"`);
      HELD_LISTS_READ.add(edition.holdsOnlyPlaces);
    }
  }
  const held = edition.holdsOnlyPlaces === undefined ? null : underAHeldPlace(ref.path, edition.holdsOnlyPlaces);
  let narrowed: Narrowed;
  if (edition.holdsOnly !== undefined) {
    const place = edition.holdsOnly.split('/');
    const named = ref.path.map(segmentText);
    const read = asHeldPlacesWrite(named, place);
    if (read.length < place.length || place.some((p, i) => read[i] !== p)) {
      return { ok: false, error: 'place_not_on_disk', at: named.join('/') };
    }
    // A container left out is not checked: the place is then not narrowed (LEXPIN-4-14).
    narrowed = { text: edition.whole(), narrowedBy: read.length < named.length ? 0 : place.length };
  } else if (held !== null && !held.under) {
    return { ok: false, error: 'place_not_on_disk', at: ref.path.map(segmentText).join('/') };
  } else if (held !== null && held.containerLeftOut) {
    // A container left out is not checked: the place is then not narrowed (LEXPIN-4-14).
    narrowed = { text: edition.whole(), narrowedBy: 0 };
  } else if (edition.form.form === 'eu_articles') {
    narrowed = narrowEuArticles(edition.form.parsed, ref.path, edition.whole, edition.form.annexesWithPoints ?? []);
  } else if (edition.form.form === 'pt_civa_entries') {
    narrowed = narrowCivaEntries(edition.form.parsed, ref.path, edition.whole);
  } else if (edition.form.form === 'path_entries') {
    narrowed = narrowPathEntries(edition.form.parsed, ref.path, edition.whole);
  } else {
    narrowed = { text: edition.whole(), narrowedBy: 0 };
  }
  if ('error' in narrowed) return { ok: false, error: narrowed.error, at: narrowed.at };
  if (options.on !== undefined) {
    const inForce = inForceOn(edition.period, options.on);
    if (inForce !== 'in_force') return { ok: false, error: inForce, at: `${work}@${edition.id} on ${options.on}` };
    // In force: the period is a stated one (`inForceOn` answers `in_force` for no other).
    return { ok: true, text: narrowed.text, edition: edition.id, narrowedBy: narrowed.narrowedBy, inForce: { on: options.on, period: edition.period as InForcePeriod } };
  }
  return { ok: true, text: narrowed.text, edition: edition.id, narrowedBy: narrowed.narrowedBy };
}

export type QuoteAtPlace =
  | { ok: true; count: number; edition: string; narrowedBy: number; sameWords?: boolean }
  | { ok: false; error: PlaceTextError; at: string };

/**
 * How often a quote is in the place a reference names (`countQuote`: both sides normalised the one way, found at whole
 * words). `count` 1 is the only good answer for a pinned quote; 0 says the words are not there, 2 or more that the
 * quote needs a `prefix` or a `suffix`, or a narrower place. Where the reference carries `#q=`, `sameWords` says
 * whether the first and the last word of `exact` are the ones it carries (LEXPIN-6-04 a); its digest is the caller's
 * to compare (`quoteDigest`), as this entry loads no hash. Throws a `TypeError` for a reference that holds a digest
 * with no words, or words with no digest: no reference of this version is so (LEXPIN-4-17), and it is never read as one
 * with no `#q=`.
 */
export function quoteAtPlace(ref: LegalRef, quote: LegalQuote, library: PlaceLibrary, options: PlaceCheckOptions = {}): QuoteAtPlace {
  if ((ref.quoteWords === undefined) !== (ref.quoteDigest === undefined)) throw new TypeError('the reference holds a digest with no words, or words with no digest: it is no reference of LexPin v0');
  const place = placeTextOf(ref, library, options);
  if (!place.ok) return place;
  const count = countQuote(place.text, quote);
  if (ref.quoteWords === undefined) return { ok: true, count, edition: place.edition, narrowedBy: place.narrowedBy };
  const words = quoteWordsOf(quote.exact);
  const sameWords = words !== null && words.first === ref.quoteWords.first && words.last === ref.quoteWords.last;
  return { ok: true, count, edition: place.edition, narrowedBy: place.narrowedBy, sameWords };
}

export type QuoteFoundAtPlace =
  | ({ ok: true; edition: string; narrowedBy: number } & QuoteFound)
  | { ok: false; error: PlaceTextError; at: string };

/**
 * THE QUOTE OF A REFERENCE FOUND FROM THE REFERENCE ALONE (LEXPIN-6-04 b): the place's text cut as `placeTextOf` cuts
 * it, then each part of it from a word equal to the reference's first word to a word equal to its last word whose
 * digest is the reference's. `found: 'once'` gives the words found (normalised); `none` and `several` are not quoted.
 * `digestOf` is the platform's SHA-256 of normalised words (`digestOfNormalised` of the quote-digest entry), so this
 * entry loads no hash. Throws a `TypeError` for a reference that carries no `#q=`: there is nothing to find by.
 */
export function quoteFoundAtPlace(ref: LegalRef, library: PlaceLibrary, digestOf: (normalised: string) => string, options: PlaceCheckOptions = {}): QuoteFoundAtPlace {
  if (ref.quoteWords === undefined || ref.quoteDigest === undefined) throw new TypeError('the reference carries no #q=: there is no quote to find by it');
  const place = placeTextOf(ref, library, options);
  if (!place.ok) return place;
  return { ok: true, edition: place.edition, narrowedBy: place.narrowedBy, ...findQuoteIn(place.text, { words: ref.quoteWords, digest: ref.quoteDigest }, digestOf) };
}
