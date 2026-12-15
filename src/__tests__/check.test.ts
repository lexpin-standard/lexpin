/**
 * THE CHECK OF A PLACE (`../check.ts`) over a small library made here: the order of the refusals, how far each form
 * of text is narrowed, a point of an annex, an edition that holds one place, the count of a quote, and the check with
 * a day (LEXPIN-6-05).
 *
 * An implementation's own register and law texts run through the same functions, through a library of its own. The
 * periods of the editions here are made for the test; a register's periods come with the words of the law (LEXPIN-5-03).
 */
import { describe, it, expect } from 'vitest';
import {
  PLACE_TEXT_ERRORS, actKindNotInRegister, annexPointsOf, inForceOn, isCivaEntriesText, isEuArticlesText, isPathEntriesText, placeTextOf, quoteAtPlace,
  quoteFoundAtPlace, type LibraryEdition, type PlaceLibrary,
} from '../check.js';
import { parseLegalRef, type LegalRef } from '../legalRef.js';
import { digestOfNormalised, quotePartOf } from '../quoteDigest.js';

const ref = (text: string): LegalRef => {
  const parsed = parseLegalRef(text);
  if (!parsed.ok) throw new Error(`${text}: ${parsed.error}`);
  return parsed.ref;
};

/** An act that prints one annex and no number for it (Directive 2003/49/EC's «ANNEX»): its parse keeps it as `annex`. */
const ONE_ANNEX: LibraryEdition = {
  id: '2013-07-01',
  whole: () => 'the whole Directive 2003/49',
  form: {
    form: 'eu_articles',
    annexesWithPoints: [],
    parsed: () => ({
      articles: { art_3: { content: 'Article 3 Definitions.' } },
      annexes: { annex: { content: 'List of companies covered by Article 3(a) of the Directive' } },
    }),
  },
};
/** Two annexes, one of them kept as `annex`: no counted label (the act numbers an annex). */
const ANNEX_AND_NUMBERED: LibraryEdition = {
  id: '2013-07-02',
  whole: () => 'an act with two annexes',
  form: {
    form: 'eu_articles',
    annexesWithPoints: [],
    parsed: () => ({ articles: {}, annexes: { annex: { content: 'Annex.' }, annex_II: { content: 'ANNEX II' } } }),
  },
};

const DIRECTIVE: LibraryEdition = {
  id: '2025-04-14',
  whole: () => 'the whole Directive',
  form: {
    form: 'eu_articles',
    annexesWithPoints: ['iii'],
    parsed: () => ({
      articles: { art_44: { content: 'Article 44 The place of supply of services to a taxable person.' }, art_45: { content: 'Article 45 To a non-taxable person.' } },
      annexes: { annex_III: { content: 'ANNEX III\n(1) foodstuffs;\n(2) water;\n_______\n(1) A footnote.' } },
      recitals: { recital_1: { content: '(1) A recital.' } },
    }),
  },
  // An open period: no later text known on the day its register last checked.
  period: { from: '2025-04-14', checkedOn: '2026-12-04' },
};
const CIVA: LibraryEdition = {
  id: '2026-05-20',
  whole: () => 'the whole CIVA',
  form: {
    form: 'pt_civa_entries',
    parsed: () => ({
      entries: {
        'art53.n1': { content: '1 - Beneficiam da isenção.' },
        'art53.n2.a': { content: 'a) A alínea a.' },
        'art53.n2.b': { content: 'b) A alínea b.' },
        'art9.27': { content: '27) As operações.' },
        'lista_I.2.27': { content: '2.27 - Produtos.' },
      },
    }),
  },
  // A period with a last day, checked after it: final (LEXPIN-5-03).
  period: { from: '2026-05-25', to: '2026-12-31', checkedOn: '2027-01-15' },
};
const WHOLE: LibraryEdition = { id: 'orig', whole: () => 'Artigo 1.º Um texto. Artigo 2.º Outro.', form: { form: 'whole' } };
const ONE_PLACE: LibraryEdition = { id: '2024-01-01', whole: () => 'Artículo 9, apartado uno.', form: { form: 'whole' }, holdsOnly: 'art_9/par_uno' };
/** A code kept as entries keyed by their places (`path_entries`), as a parse of the whole act. */
const WHOLE_CODE: LibraryEdition = {
  id: '2026-12-07',
  whole: () => 'the two articles kept',
  form: {
    form: 'path_entries',
    parsed: () => ({
      entries: {
        art_256: { content: 'Article 256' },
        'art_256/par_i': { content: 'I. Sont soumises à la taxe les livraisons.' },
        'art_256/par_ii': { content: 'II. Est assimilé à une livraison :' },
        'art_256/par_ii/pnt_1': { content: '1° Le transfert.' },
        'art_256/par_ii/pnt_3': { content: '3° La remise.' },
        'art_l112-2': { content: "L'entreprise s'entend de l'entité." },
      },
    }),
  },
};
/** The same entries, as a parse that kept only those two articles of the code: another article is not on disk. */
const CODE: LibraryEdition = { ...WHOLE_CODE, id: '2027-01-01', holdsOnlyPlaces: ['art_256', 'art_l112-2'] };
/**
 * A parse that could not key one part of article 257 (a mark printed «1 ter», of no sort, between «1.» and «2.»): its
 * words are the article's, kept where the act prints them (the `before` of «2.»), and the article is listed as a place
 * whose parts are not all keyed.
 */
const FOLDED_CODE: LibraryEdition = {
  id: '2025-01-01',
  whole: () => 'article 257',
  form: {
    form: 'path_entries',
    parsed: () => ({
      entries: {
        art_257: { content: 'Article 257' },
        'art_257/par_1': { content: '1. Premier.' },
        'art_257/par_2': { content: '2. Deuxième.', before: '1 ter Une partie sans sorte.' },
        'art_257/par_2/pnt_a': { content: 'a) Un point.' },
      },
      partsNotAllKeyed: ['art_257'],
    }),
  },
};
/** A parse that could not key an article (its number gives no label): the top is a place whose parts are not all keyed. */
const TOP_FOLDED: LibraryEdition = {
  id: '2025-01-02',
  whole: () => 'Article 1\nArticle sans numéro',
  form: { form: 'path_entries', parsed: () => ({ entries: { art_1: { content: 'Article 1' } }, partsNotAllKeyed: [''] }) },
};
/**
 * Two parts of article 300 print the same mark «2°» (and the second has a «b)»): neither is keyed, as the label does
 * not tell them apart, so their words are the article's, kept where the act prints them (between «1°» and «3°»: the
 * `before` of «3°»).
 */
const TWINS: LibraryEdition = {
  id: '2025-01-03',
  whole: () => 'article 300',
  form: {
    form: 'path_entries',
    parsed: () => ({
      entries: {
        art_300: { content: 'Article 300' },
        'art_300/pnt_1': { content: '1° Le premier.' },
        'art_300/pnt_3': { content: '3° Le troisième.', before: '2° Le premier deuxième.\n2° Le second deuxième.\nb) Son point b.' },
      },
      partsNotAllKeyed: ['art_300'],
    }),
  },
};
/**
 * Article 301 ends its list with an alinéa that is not its last term's (fiche 3.2.2): the parse keeps it as the
 * article's `after`, and «II.» ends its own list the same way. Article 303 prints between its 2° and its 4° a part
 * the binder could not key («3°, 3° bis (Abrogés)», a list of marks): its words are the `before` of the 4°, and a
 * last part with no key (also unkeyed) is the article's `after`, ahead of its own words after its parts.
 */
const AFTER: LibraryEdition = {
  id: '2025-01-04',
  whole: () => 'article 301',
  form: {
    form: 'path_entries',
    parsed: () => ({
      entries: {
        art_301: { content: 'Article 301 : sont visés :', after: "Un décret fixe les conditions de l'article." },
        'art_301/pnt_1': { content: '1° Le premier ;' },
        'art_301/pnt_2': { content: '2° Le second :' },
        'art_301/pnt_2/pnt_a': { content: 'a) Son point a.' },
        art_302: { content: 'Article 302' },
        'art_302/par_ii': { content: 'II. Sont exonérés :', after: 'Ces exonérations ne valent que pour un an.' },
        'art_302/par_ii/pnt_1': { content: '1° Les uns ;' },
        'art_302/par_ii/pnt_2': { content: '2° Les autres.' },
        art_303: { content: 'Article 303 : sont exonérés :', after: '5°, 5° bis (Abrogés).\nLe présent article vaut pour tous.' },
        'art_303/pnt_1': { content: '1° Les uns ;' },
        'art_303/pnt_2': { content: '2° Les autres ;' },
        'art_303/pnt_4': { content: '4° Les derniers.', before: '3°, 3° bis (Abrogés) ;' },
      },
      partsNotAllKeyed: ['art_303'],
    }),
  },
};
/** Copies that hold two articles next to each other, and one paragraphe of an article. */
/**
 * A `before` one level down, and one on a part that has parts of its own: article 400's «I bis» (not keyed) is printed
 * between «I.» and «II.», and the «2°, 2° bis (Abrogés)» of «II.» between its «1°» and «3°».
 */
const DEEP_BEFORE: LibraryEdition = {
  id: '2025-01-05',
  whole: () => 'article 400',
  form: {
    form: 'path_entries',
    parsed: () => ({
      entries: {
        art_400: { content: 'Article 400' },
        'art_400/par_1': { content: 'I. Premier.' },
        'art_400/par_2': { content: 'II. Sont visés :', before: 'I bis. Une partie sans clé.' },
        'art_400/par_2/pnt_1': { content: '1° Le un ;' },
        'art_400/par_2/pnt_3': { content: '3° Le trois.', before: '2°, 2° bis (Abrogés) ;' },
      },
      partsNotAllKeyed: ['art_400', 'art_400/par_2'],
    }),
  },
};
/** Keys not written in the act's order: a place's own words come first, then each part with all of its keys, the parts in the order of their first keys. */
const KEYS_OUT_OF_ORDER: LibraryEdition = {
  id: '2025-01-06',
  whole: () => 'article 1',
  form: {
    form: 'path_entries',
    parsed: () => ({
      entries: {
        'art_1/pnt_1': { content: 'p1' },
        art_1: { content: 'A1' },
        'art_1/pnt_2': { content: 'p2' },
        'art_1/pnt_1/pnt_a': { content: 'p1a' },
      },
    }),
  },
};
const NEXT_HELD: LibraryEdition = { ...WHOLE_CODE, id: '2027-01-02', holdsOnlyPlaces: ['art_256', 'art_257'] };
const PART_HELD: LibraryEdition = { ...WHOLE_CODE, id: '2027-01-03', holdsOnlyPlaces: ['art_256/par_ii'] };
/** A library edition that is not well made: each throws, as a fault of the library. */
const BOTH_HELD: LibraryEdition = { ...WHOLE_CODE, id: '2020-01-01', holdsOnly: 'art_256', holdsOnlyPlaces: ['art_256'] };
const NONE_HELD: LibraryEdition = { ...WHOLE_CODE, id: '2020-01-02', holdsOnlyPlaces: [] };
const BAD_HELD: LibraryEdition = { ...WHOLE_CODE, id: '2020-01-03', holdsOnlyPlaces: ['art_L256'] };
const RANGE_HELD: LibraryEdition = { ...WHOLE_CODE, id: '2020-01-04', holdsOnlyPlaces: ['art_256..257'] };
/** A text that a rectification replaced from its own first day: it has no period. */
const RECTIFIED: LibraryEdition = { ...WHOLE, period: 'none' };

const LIBRARY: PlaceLibrary = {
  kindsOf: (jur) => (jur === 'pt' ? new Set(['dl', 'lei']) : undefined),
  editionOf: (work, edition) => {
    const editions: Record<string, LibraryEdition[]> = {
      'eu:dir.2006.112': [DIRECTIVE], 'eu:dir.2003.49': [ONE_ANNEX, ANNEX_AND_NUMBERED], 'pt:civa': [CIVA], 'pt:dl.2008.102': [WHOLE], 'es:l.1992.37': [ONE_PLACE],
      'fr:cibs': [CODE, WHOLE_CODE, FOLDED_CODE, TOP_FOLDED, TWINS, AFTER, DEEP_BEFORE, KEYS_OUT_OF_ORDER, NEXT_HELD, PART_HELD, BOTH_HELD, NONE_HELD, BAD_HELD, RANGE_HELD],
      'pt:lei.2020.1': [RECTIFIED, { ...WHOLE, id: '2021-01-01', period: { from: '2021-01-06' } }],
    };
    const all = editions[work];
    if (all === undefined) return 'act_not_in_register';
    return all.find((e) => e.id === edition) ?? 'edition_not_in_register';
  },
};
const place = (text: string, on?: string) => placeTextOf(ref(text), LIBRARY, on === undefined ? {} : { on });

describe('the refusals, in their order: the kind, the act, the edition, the place', () => {
  it('a kind its jurisdiction does not have, before anything else', () => {
    expect(place('pt:madeup.2020.1@orig/art_1')).toEqual({ ok: false, error: 'act_kind_not_in_register', at: 'madeup' });
    expect(actKindNotInRegister(ref('pt:dl.2008.102@orig'), LIBRARY)).toBeNull();
    // A jurisdiction with no list of kinds is never refused this way; a code cited by a name neither.
    expect(actKindNotInRegister(ref('de:madeup.2020.1@orig'), LIBRARY)).toBeNull();
    expect(actKindNotInRegister(ref('pt:civa@2026-05-20'), LIBRARY)).toBeNull();
  });

  it('then an act the library does not hold, then an edition it does not hold', () => {
    expect(place('pt:lei.1999.1@orig')).toEqual({ ok: false, error: 'act_not_in_register', at: 'pt:lei.1999.1' });
    expect(place('pt:civa@2001-01-01/art_53')).toEqual({ ok: false, error: 'edition_not_in_register', at: '2001-01-01' });
  });

  it('a reference names its edition before any check: the reader refuses one with none, so no library is asked to guess', () => {
    expect(parseLegalRef('pt:lei.2020.1')).toEqual({ ok: false, error: 'edition_needed', at: 'pt:lei.2020.1' });
    expect(PLACE_TEXT_ERRORS).not.toContain('edition_needed');
  });

  it('then the place', () => {
    expect(place('pt:civa@2026-05-20/art_99')).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_99' });
    expect(place('pt:civa@2026-05-20/art_53/par_9')).toEqual({ ok: false, error: 'place_not_in_text', at: 'par_9' });
    expect(place('es:l.1992.37@2024-01-01/art_10')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_10' });
  });

  it('the list is the one array, in that order: the two errors of a check with a day come last', () => {
    expect([...PLACE_TEXT_ERRORS]).toEqual([
      'act_kind_not_in_register', 'act_not_in_register', 'edition_not_in_register', 'place_not_on_disk', 'place_not_in_text',
      'edition_not_in_force', 'in_force_not_known',
    ]);
  });
});

describe('how far a place is narrowed', () => {
  it('an act of the EU: to the article, the annex and its point, the recital', () => {
    expect(place('eu:dir.2006.112@2025-04-14/art_44')).toMatchObject({ ok: true, text: 'Article 44 The place of supply of services to a taxable person.', narrowedBy: 1, edition: '2025-04-14' });
    expect(place('eu:dir.2006.112@2025-04-14/anx_iii/pnt_2')).toMatchObject({ ok: true, text: '(2) water;', narrowedBy: 2 });
    expect(place('eu:dir.2006.112@2025-04-14/anx_iii/pnt_3')).toEqual({ ok: false, error: 'place_not_in_text', at: 'pnt_3' });
    expect(place('eu:dir.2006.112@2025-04-14/rct_1')).toMatchObject({ ok: true, narrowedBy: 1 });
    // A paragraph of an article is not cut out: the text stays at the article, and says so.
    expect(place('eu:dir.2006.112@2025-04-14/art_44/par_1')).toMatchObject({ ok: true, narrowedBy: 1 });
  });

  it('the CIVA\'s entries: to the article, the número, the alínea, an item of a list', () => {
    expect(place('pt:civa@2026-05-20/art_53')).toMatchObject({ ok: true, text: '1 - Beneficiam da isenção.\na) A alínea a.\nb) A alínea b.', narrowedBy: 1 });
    expect(place('pt:civa@2026-05-20/art_53/par_2/pnt_b')).toMatchObject({ ok: true, text: 'b) A alínea b.', narrowedBy: 3 });
    expect(place('pt:civa@2026-05-20/art_9/par_27')).toMatchObject({ ok: true, text: '27) As operações.', narrowedBy: 2 });
    expect(place('pt:civa@2026-05-20/anx_lista-i/pnt_2.27')).toMatchObject({ ok: true, text: '2.27 - Produtos.', narrowedBy: 2 });
  });

  it('an act kept as one text: the whole text, the place not checked, never a false "not in text"', () => {
    expect(place('pt:dl.2008.102@orig/art_99')).toMatchObject({ ok: true, narrowedBy: 0, edition: 'orig' });
  });

  it('an edition that holds one place answers for that place', () => {
    expect(place('es:l.1992.37@2024-01-01/art_9/par_uno/pnt_1')).toMatchObject({ ok: true, narrowedBy: 2 });
  });

  it('`eu_articles`: an act that numbers none of its annexes has its one annex at `anx_1`, a counted label (LEXPIN-4-13)', () => {
    expect(place('eu:dir.2003.49@2013-07-01/anx_1')).toMatchObject({ ok: true, narrowedBy: 1, text: 'List of companies covered by Article 3(a) of the Directive' });
    expect(place('eu:dir.2003.49@2013-07-01/anx_2')).toEqual({ ok: false, error: 'place_not_in_text', at: 'anx_2' });
    // The act prints no «I»: a label that is not the count is no place of it.
    expect(place('eu:dir.2003.49@2013-07-01/anx_i')).toEqual({ ok: false, error: 'place_not_in_text', at: 'anx_i' });
    // Where the act numbers an annex, no annex is counted: `anx_1` is the annex numbered 1, here none.
    expect(place('eu:dir.2003.49@2013-07-02/anx_1')).toEqual({ ok: false, error: 'place_not_in_text', at: 'anx_1' });
    expect(place('eu:dir.2003.49@2013-07-02/anx_ii')).toMatchObject({ ok: true, text: 'ANNEX II' });
  });

  it('entries keyed by their places (`path_entries`): to the deepest place that has an entry, its parts with it', () => {
    expect(place('fr:cibs@2026-12-07/art_256')).toMatchObject({
      ok: true, narrowedBy: 1,
      text: 'Article 256\nI. Sont soumises à la taxe les livraisons.\nII. Est assimilé à une livraison :\n1° Le transfert.\n3° La remise.',
    });
    expect(place('fr:cibs@2026-12-07/art_256/par_ii')).toMatchObject({ ok: true, narrowedBy: 2, text: 'II. Est assimilé à une livraison :\n1° Le transfert.\n3° La remise.' });
    expect(place('fr:cibs@2026-12-07/art_256/par_ii/pnt_3')).toMatchObject({ ok: true, narrowedBy: 3, text: '3° La remise.' });
  });

  it('`path_entries`: a label the entries do not have at a level they reach is not in the text', () => {
    expect(place('fr:cibs@2026-12-07/art_256/par_ii/pnt_2')).toEqual({ ok: false, error: 'place_not_in_text', at: 'pnt_2' });
    expect(place('fr:cibs@2026-12-07/art_256/par_iii')).toEqual({ ok: false, error: 'place_not_in_text', at: 'par_iii' });
    expect(place('fr:cibs@2026-12-07/art_257')).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_257' });
  });

  it('`path_entries`: a kind no entry has at that level, or a range, is not reached: the text stays at the last place found', () => {
    // The article has entries of kind `par` only: the words before them (`int`) are not cut out.
    expect(place('fr:cibs@2026-12-07/art_256/int_1')).toMatchObject({ ok: true, narrowedBy: 1 });
    // An article kept as one entry: its paragraph is not cut out, and never "not in text".
    expect(place('fr:cibs@2026-12-07/art_l112-2/par_1')).toMatchObject({ ok: true, narrowedBy: 1, text: "L'entreprise s'entend de l'entité." });
    expect(place('fr:cibs@2026-12-07/art_256/par_i..ii')).toMatchObject({ ok: true, narrowedBy: 1 });
  });

  it('a copy of some places (`holdsOnlyPlaces`): a path under none of them is not on disk, never "not in text"', () => {
    expect(place('fr:cibs@2027-01-01/art_256/par_ii/pnt_1')).toMatchObject({ ok: true, narrowedBy: 3, text: '1° Le transfert.' });
    expect(place('fr:cibs@2027-01-01/art_257')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_257' });
    // The act as a whole is not on disk either: the copy holds two of its articles.
    expect(place('fr:cibs@2027-01-01')).toEqual({ ok: false, error: 'place_not_on_disk', at: '' });
    // Under a held place, the form decides: a label it reaches and does not have is not in the text.
    expect(place('fr:cibs@2027-01-01/art_256/par_ii/pnt_2')).toEqual({ ok: false, error: 'place_not_in_text', at: 'pnt_2' });
  });

  it('a held place is held whole: a range over held places and a place that holds one are not on disk', () => {
    // Both articles are held, each whole: a range over them is still not a held place.
    expect(place('fr:cibs@2027-01-02/art_256')).toMatchObject({ ok: true, narrowedBy: 1 });
    expect(place('fr:cibs@2027-01-02/art_256..257')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_256..257' });
    // Only a paragraphe of article 256 is held: the article that holds it is not on disk, a point under it is read.
    expect(place('fr:cibs@2027-01-03/art_256')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_256' });
    expect(place('fr:cibs@2027-01-03/art_256/par_i')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_256/par_i' });
    expect(place('fr:cibs@2027-01-03/art_256/par_ii/pnt_1')).toMatchObject({ ok: true, narrowedBy: 3, text: '1° Le transfert.' });
    // `art_25` is no prefix of `art_256`: segments are compared whole.
    expect(place('fr:cibs@2027-01-01/art_25')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_25' });
  });

  it('a container the held places do not write is left out (LEXPIN-4-14): the reference is valid, the container not checked', () => {
    expect(place('fr:cibs@2027-01-01/cpt_2/art_256')).toEqual({ ok: true, text: 'the two articles kept', edition: '2027-01-01', narrowedBy: 0 });
    expect(place('fr:cibs@2027-01-01/tit_1/cpt_2/art_256/par_ii')).toMatchObject({ ok: true, narrowedBy: 0 });
    // The article under the container is still one the copy holds, or not on disk; a container alone holds the act's places.
    expect(place('fr:cibs@2027-01-01/cpt_2/art_257')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'cpt_2/art_257' });
    expect(place('fr:cibs@2027-01-01/cpt_2')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'cpt_2' });
    // The same for an edition that holds one place only.
    expect(place('es:l.1992.37@2024-01-01/tit_1/art_9/par_uno')).toMatchObject({ ok: true, narrowedBy: 0 });
    expect(place('es:l.1992.37@2024-01-01/tit_1/art_10')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'tit_1/art_10' });
  });

  it('a library that states its held places wrongly is a fault, not an answer: the check throws', () => {
    expect(() => place('fr:cibs@2020-01-01/art_256')).toThrow(/holdsOnly and holdsOnlyPlaces are both set/);
    expect(() => place('fr:cibs@2020-01-02/art_256')).toThrow(/holdsOnlyPlaces is empty/);
    expect(() => place('fr:cibs@2020-01-03/art_256')).toThrow(/a held place is not a path with no range: "art_L256"/);
    expect(() => place('fr:cibs@2020-01-04/art_256')).toThrow(/a held place is not a path with no range: "art_256..257"/);
    // A fault is a TypeError, every time it is asked (the list is not taken as read after a throw).
    expect(() => place('fr:cibs@2020-01-03/art_256')).toThrow(TypeError);
  });

  it('`path_entries`: under a place whose parts are not all keyed, a label not found stops the narrowing, never refused', () => {
    // «1 ter» could not be keyed: its words are in the article, so a path to it is answered at the article.
    expect(place('fr:cibs@2025-01-01/art_257/par_1-ter')).toMatchObject({ ok: true, narrowedBy: 1 });
    expect((place('fr:cibs@2025-01-01/art_257/par_1-ter') as { text: string }).text).toContain('1 ter Une partie sans sorte.');
    // Where the act prints it: between «1.» and «2.», in the article's text, and in neither part's.
    expect(place('fr:cibs@2025-01-01/art_257')).toMatchObject({ ok: true, text: 'Article 257\n1. Premier.\n1 ter Une partie sans sorte.\n2. Deuxième.\na) Un point.' });
    // The parts that were keyed are still cut out, and the listed place covers itself only, not its parts.
    expect(place('fr:cibs@2025-01-01/art_257/par_2')).toMatchObject({ ok: true, narrowedBy: 2, text: '2. Deuxième.\na) Un point.' });
    expect(place('fr:cibs@2025-01-01/art_257/par_2/pnt_b')).toEqual({ ok: false, error: 'place_not_in_text', at: 'pnt_b' });
    expect(place('fr:cibs@2025-01-01/art_258')).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_258' });
  });

  it('`path_entries`: the top listed (an article not keyed): an article not found is answered by the whole text', () => {
    expect(place('fr:cibs@2025-01-02/art_2')).toEqual({ ok: true, text: 'Article 1\nArticle sans numéro', edition: '2025-01-02', narrowedBy: 0 });
    expect(place('fr:cibs@2025-01-02/art_1')).toMatchObject({ ok: true, narrowedBy: 1, text: 'Article 1' });
  });

  it('`path_entries`: two parts that print one label are neither keyed: a path to either, or under either, is answered at their place', () => {
    const second = place('fr:cibs@2025-01-03/art_300/pnt_2');
    expect(second).toMatchObject({ ok: true, narrowedBy: 1 });
    expect((second as { text: string }).text).toContain('2° Le premier deuxième.');
    expect((second as { text: string }).text).toContain('2° Le second deuxième.');
    expect(place('fr:cibs@2025-01-03/art_300/pnt_2/pnt_b')).toMatchObject({ ok: true, narrowedBy: 1 });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-03/art_300/pnt_2'), { exact: 'Le second deuxième.' }, LIBRARY)).toMatchObject({ ok: true, count: 1, narrowedBy: 1 });
    // A reference that holds a digest with no words is no reference of this version (LEXPIN-4-17): refused, never read as one with no `#q=`.
    const digestAlone = { ...ref('fr:cibs@2025-01-03/art_300/pnt_2'), quoteDigest: digestOfNormalised('le second deuxième') };
    expect(() => quoteAtPlace(digestAlone, { exact: 'Le second deuxième.' }, LIBRARY)).toThrow(TypeError);
    expect(place('fr:cibs@2025-01-03/art_300/pnt_3')).toMatchObject({ ok: true, narrowedBy: 2, text: '3° Le troisième.' });
    expect(place('fr:cibs@2025-01-03/art_300')).toMatchObject({
      ok: true, text: 'Article 300\n1° Le premier.\n2° Le premier deuxième.\n2° Le second deuxième.\nb) Son point b.\n3° Le troisième.',
    });
  });

  it('`path_entries`: the words after a place\'s parts (`after`) end its text, and are in none of its parts', () => {
    expect(place('fr:cibs@2025-01-04/art_301')).toMatchObject({
      ok: true, narrowedBy: 1,
      text: "Article 301 : sont visés :\n1° Le premier ;\n2° Le second :\na) Son point a.\nUn décret fixe les conditions de l'article.",
    });
    expect(place('fr:cibs@2025-01-04/art_301/pnt_2')).toMatchObject({ ok: true, narrowedBy: 2, text: '2° Le second :\na) Son point a.' });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-04/art_301/pnt_2'), { exact: 'Un décret fixe' }, LIBRARY)).toMatchObject({ ok: true, count: 0 });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-04/art_301'), { exact: "a) Son point a.\nUn décret fixe les conditions de l'article." }, LIBRARY)).toMatchObject({ ok: true, count: 1 });
    // A paragraphe's `after` is in its text, after its parts, and in the article's, before the next article.
    expect(place('fr:cibs@2025-01-04/art_302/par_ii')).toMatchObject({ ok: true, narrowedBy: 2, text: 'II. Sont exonérés :\n1° Les uns ;\n2° Les autres.\nCes exonérations ne valent que pour un an.' });
    expect(place('fr:cibs@2025-01-04/art_302')).toMatchObject({ ok: true, narrowedBy: 1, text: 'Article 302\nII. Sont exonérés :\n1° Les uns ;\n2° Les autres.\nCes exonérations ne valent que pour un an.' });
    expect(place('fr:cibs@2025-01-04/art_302/par_ii/pnt_2')).toMatchObject({ ok: true, narrowedBy: 3, text: '2° Les autres.' });
  });

  it('`path_entries`: words printed between two parts (`before`) are in the place\'s text where the act prints them, and in neither part', () => {
    expect(place('fr:cibs@2025-01-04/art_303')).toMatchObject({
      ok: true, narrowedBy: 1,
      text: 'Article 303 : sont exonérés :\n1° Les uns ;\n2° Les autres ;\n3°, 3° bis (Abrogés) ;\n4° Les derniers.\n5°, 5° bis (Abrogés).\nLe présent article vaut pour tous.',
    });
    expect(place('fr:cibs@2025-01-04/art_303/pnt_4')).toMatchObject({ ok: true, narrowedBy: 2, text: '4° Les derniers.' });
    expect(place('fr:cibs@2025-01-04/art_303/pnt_2')).toMatchObject({ ok: true, narrowedBy: 2, text: '2° Les autres ;' });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-04/art_303'), { exact: '2° Les autres ;\n3°, 3° bis (Abrogés) ;\n4° Les derniers.' }, LIBRARY)).toMatchObject({ ok: true, count: 1 });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-04/art_303/pnt_4'), { exact: '3° bis' }, LIBRARY)).toMatchObject({ ok: true, count: 0 });
    // The part with no key: its label stops the narrowing at the article, never refused.
    expect(place('fr:cibs@2025-01-04/art_303/pnt_3')).toMatchObject({ ok: true, narrowedBy: 1 });
  });

  it('`path_entries`: a `before` one level down, or on a part that has parts, is its place\'s and never the part\'s', () => {
    expect(place('fr:cibs@2025-01-05/art_400')).toMatchObject({
      ok: true, narrowedBy: 1,
      text: 'Article 400\nI. Premier.\nI bis. Une partie sans clé.\nII. Sont visés :\n1° Le un ;\n2°, 2° bis (Abrogés) ;\n3° Le trois.',
    });
    // «II.»'s text holds the words printed between its own parts, and not the article's words printed before it.
    expect(place('fr:cibs@2025-01-05/art_400/par_2')).toMatchObject({ ok: true, narrowedBy: 2, text: 'II. Sont visés :\n1° Le un ;\n2°, 2° bis (Abrogés) ;\n3° Le trois.' });
    expect(place('fr:cibs@2025-01-05/art_400/par_2/pnt_3')).toMatchObject({ ok: true, narrowedBy: 3, text: '3° Le trois.' });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-05/art_400/par_2'), { exact: 'I bis' }, LIBRARY)).toMatchObject({ ok: true, count: 0 });
    expect(quoteAtPlace(ref('fr:cibs@2025-01-05/art_400'), { exact: 'I bis' }, LIBRARY)).toMatchObject({ ok: true, count: 1 });
  });

  it('`path_entries`: keys out of the act\'s order give the place\'s own words, then each part whole, in the order of their first keys', () => {
    expect(place('fr:cibs@2025-01-06/art_1')).toMatchObject({ ok: true, narrowedBy: 1, text: 'A1\np1\np1a\np2' });
    expect(place('fr:cibs@2025-01-06/art_1/pnt_1')).toMatchObject({ ok: true, narrowedBy: 2, text: 'p1\np1a' });
  });
});

describe('a quote at its place', () => {
  it('is counted inside the place, not in the whole text', () => {
    expect(quoteAtPlace(ref('pt:civa@2026-05-20/art_53/par_2/pnt_a'), { exact: 'A alínea a.' }, LIBRARY)).toEqual({ ok: true, count: 1, edition: '2026-05-20', narrowedBy: 3 });
    expect(quoteAtPlace(ref('pt:civa@2026-05-20/art_53/par_2/pnt_b'), { exact: 'A alínea a.' }, LIBRARY)).toMatchObject({ ok: true, count: 0 });
    expect(quoteAtPlace(ref('pt:civa@2026-05-20/art_99'), { exact: 'x' }, LIBRARY)).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_99' });
  });

  it('with a day, the quote is only counted in an edition that was in force on it', () => {
    expect(quoteAtPlace(ref('pt:civa@2026-05-20/art_53/par_2/pnt_a'), { exact: 'A alínea a.' }, LIBRARY, { on: '2026-06-01' })).toEqual({ ok: true, count: 1, edition: '2026-05-20', narrowedBy: 3 });
    expect(quoteAtPlace(ref('pt:civa@2026-05-20/art_53/par_2/pnt_a'), { exact: 'A alínea a.' }, LIBRARY, { on: '2027-01-01' })).toMatchObject({ ok: false, error: 'edition_not_in_force' });
  });

  it('is found loosely (case, punctuation at the ends) and at whole words only', () => {
    expect(quoteAtPlace(ref('eu:dir.2006.112@2025-04-14/art_44'), { exact: '«THE PLACE OF SUPPLY»' }, LIBRARY)).toMatchObject({ ok: true, count: 1 });
    // `place of suppl` ends inside the word `supply`: not found.
    expect(quoteAtPlace(ref('eu:dir.2006.112@2025-04-14/art_44'), { exact: 'place of suppl' }, LIBRARY)).toMatchObject({ ok: true, count: 0 });
  });

  it('with the quote given and a reference that carries `#q=`: whether its first and last words are the reference\'s (LEXPIN-6-04 a)', () => {
    const words = 'The place of supply of services';
    const pinned = ref(`eu:dir.2006.112@2025-04-14/art_44#q=${quotePartOf(words)!}`);
    expect(quoteAtPlace(pinned, { exact: words }, LIBRARY)).toEqual({ ok: true, count: 1, edition: '2025-04-14', narrowedBy: 1, sameWords: true });
    expect(quoteAtPlace(pinned, { exact: 'place of supply of services' }, LIBRARY)).toMatchObject({ ok: true, count: 1, sameWords: false });
    // A reference with no `#q=` answers as before, with no `sameWords`.
    expect(quoteAtPlace(ref('eu:dir.2006.112@2025-04-14/art_44'), { exact: words }, LIBRARY)).toEqual({ ok: true, count: 1, edition: '2025-04-14', narrowedBy: 1 });
  });
});

describe('a quote found from the reference alone (LEXPIN-6-04 b)', () => {
  const found = (text: string) => quoteFoundAtPlace(ref(text), LIBRARY, digestOfNormalised);

  it('finds the words from the first word to the last whose digest is the reference\'s, and gives them', () => {
    const q = quotePartOf('the place of supply of services');
    expect(found(`eu:dir.2006.112@2025-04-14/art_44#q=${q!}`)).toEqual({ ok: true, edition: '2025-04-14', narrowedBy: 1, found: 'once', words: 'the place of supply of services' });
    // One word: that word, once in the place.
    expect(found(`eu:dir.2006.112@2025-04-14/art_44#q=${quotePartOf('taxable')!}`)).toMatchObject({ ok: true, found: 'once', words: 'taxable' });
  });

  it('none: words that are not at the place, or words of another place', () => {
    expect(found(`eu:dir.2006.112@2025-04-14/art_44#q=${quotePartOf('the place of demand of services')!}`)).toMatchObject({ ok: true, found: 'none' });
    expect(found(`eu:dir.2006.112@2025-04-14/art_45#q=${quotePartOf('the place of supply of services')!}`)).toMatchObject({ ok: true, found: 'none' });
  });

  it('several: words that are at the place more than once', () => {
    expect(found(`fr:cibs@2025-01-03/art_300#q=${quotePartOf('second')!}`)).toMatchObject({ ok: true, found: 'once' });
    const twice = quoteFoundAtPlace(ref(`pt:civa@2026-05-20/art_53/par_2#q=${quotePartOf('alínea')!}`), LIBRARY, digestOfNormalised);
    expect(twice).toMatchObject({ ok: true, found: 'several' });
  });

  it('refuses as the place check does, and throws for a reference with no `#q=`', () => {
    expect(found(`pt:civa@2026-05-20/art_99#q=${quotePartOf('x')!}`)).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_99' });
    expect(() => quoteFoundAtPlace(ref('pt:civa@2026-05-20/art_53'), LIBRARY, digestOfNormalised)).toThrow(TypeError);
  });
});

/**
 * THE CHECK WITH A DAY (LEXPIN-6-05): whether the edition named was the act's text on that day, by its period. It
 * checks the edition, never each provision. A period is open when no later text is known; the day its register last
 * checked it bounds what the check can say.
 */
describe('a check with a day', () => {
  it('in force when the period holds the day, its first and its last day included; the answer states the period it used', () => {
    expect(place('pt:civa@2026-05-20/art_53/par_2/pnt_b', '2026-05-25')).toMatchObject({ ok: true, inForce: { on: '2026-05-25', period: { from: '2026-05-25', to: '2026-12-31', checkedOn: '2027-01-15' } } });
    expect(place('pt:civa@2026-05-20/art_53/par_2/pnt_b', '2026-12-31')).toMatchObject({ ok: true });
    // Without a day the answer says nothing of a period.
    expect(place('pt:civa@2026-05-20/art_53/par_2/pnt_b')).not.toHaveProperty('inForce');
  });

  it('not in force before the first day or after the last day: the text\'s own day is not its first day', () => {
    // The edition states 2026-05-20 for itself; its words were the act's text from 2026-05-25.
    expect(place('pt:civa@2026-05-20/art_53', '2026-05-20')).toEqual({ ok: false, error: 'edition_not_in_force', at: 'pt:civa@2026-05-20 on 2026-05-20' });
    expect(place('pt:civa@2026-05-20/art_53', '2027-01-01')).toEqual({ ok: false, error: 'edition_not_in_force', at: 'pt:civa@2026-05-20 on 2027-01-01' });
  });

  it('an open period: in force up to the day its register last checked it, not known after; never "in force" by default', () => {
    expect(place('eu:dir.2006.112@2025-04-14/art_44', '2026-12-04')).toMatchObject({ ok: true, inForce: { period: { from: '2025-04-14', checkedOn: '2026-12-04' } } });
    expect(place('eu:dir.2006.112@2025-04-14/art_44', '2026-12-05')).toEqual({ ok: false, error: 'in_force_not_known', at: 'eu:dir.2006.112@2025-04-14 on 2026-12-05' });
    const noCheck = { ...LIBRARY, editionOf: () => ({ ...DIRECTIVE, period: { from: '2025-04-14' } }) };
    expect(placeTextOf(ref('eu:dir.2006.112@2025-04-14/art_44'), noCheck, { on: '2025-05-01' })).toMatchObject({ ok: false, error: 'in_force_not_known' });
  });

  it('an edition with no stated period is not known; one a rectification replaced from its first day was never in force', () => {
    expect(place('pt:dl.2008.102@orig/art_1', '2010-01-01')).toMatchObject({ ok: false, error: 'in_force_not_known' });
    expect(place('pt:lei.2020.1@orig', '2020-06-01')).toMatchObject({ ok: false, error: 'edition_not_in_force' });
    expect(place('pt:lei.2020.1@2021-01-01', '2021-01-05')).toMatchObject({ ok: false, error: 'edition_not_in_force' });
  });

  it('the place is checked first: a place not in the text is that, whatever the day', () => {
    expect(place('pt:civa@2026-05-20/art_99', '2027-01-01')).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_99' });
  });

  it('a day is a real calendar day, or the check throws: a caller never passes a guess', () => {
    expect(() => place('pt:civa@2026-05-20/art_53', '2026-02-30')).toThrow(/not a day/);
    expect(() => inForceOn({ from: '2026-01-01' }, '20260101')).toThrow(/not a day/);
    expect(inForceOn({ from: '2026-01-01', to: '2026-06-30', checkedOn: '2026-07-01' }, '2026-06-30')).toBe('in_force');
    expect(inForceOn('none', '2026-06-30')).toBe('edition_not_in_force');
    expect(inForceOn(undefined, '2026-06-30')).toBe('in_force_not_known');
  });

  it('a period is certain up to its check day and no further (LEXPIN-5-03): a last day decides only when the check reached it', () => {
    // A last day and no check day: no day is known, inside the period or after it.
    expect(inForceOn({ from: '2025-01-01', to: '2025-03-28' }, '2025-02-01')).toBe('in_force_not_known');
    expect(inForceOn({ from: '2025-01-01', to: '2025-03-28' }, '2025-03-29')).toBe('in_force_not_known');
    // ... but before the first day it was never in force.
    expect(inForceOn({ from: '2025-01-01', to: '2025-03-28' }, '2024-12-31')).toBe('edition_not_in_force');
    // A check day before the last day: in force up to it, not known after it, and the last day decides nothing yet.
    const early = { from: '2025-01-01', to: '2025-03-28', checkedOn: '2025-02-15' };
    expect(inForceOn(early, '2025-02-15')).toBe('in_force');
    expect(inForceOn(early, '2025-02-16')).toBe('in_force_not_known');
    expect(inForceOn(early, '2025-03-29')).toBe('in_force_not_known');
    // A last day not after its check day: final.
    const late = { from: '2025-01-01', to: '2025-03-28', checkedOn: '2025-03-28' };
    expect(inForceOn(late, '2025-03-28')).toBe('in_force');
    expect(inForceOn(late, '2025-03-29')).toBe('edition_not_in_force');
    // A first day after a final last day: the edition never was the act's text in force.
    expect(inForceOn({ from: '2025-05-01', to: '2025-04-30', checkedOn: '2025-06-01' }, '2025-05-01')).toBe('edition_not_in_force');
    // A judgment's period needs no check: in force from its first day on.
    expect(inForceOn({ from: '2025-05-01', needsNoCheck: true }, '2030-01-01')).toBe('in_force');
    expect(inForceOn({ from: '2025-05-01', needsNoCheck: true }, '2025-04-30')).toBe('edition_not_in_force');
  });
});

describe('the shapes of the parsed texts', () => {
  it('hold what the check reads, and refuse a part with no words', () => {
    expect(isEuArticlesText({ articles: { art_1: { content: 'x' } } })).toBe(true);
    expect(isEuArticlesText({ articles: { art_1: {} } })).toBe(false);
    expect(isEuArticlesText({ annexes: {} })).toBe(false);
    expect(isCivaEntriesText({ entries: { 'art1.n1': { content: 'x' } } })).toBe(true);
    expect(isCivaEntriesText({ entries: [] })).toBe(false);
    expect(isPathEntriesText({ entries: { art_256: { content: 'x' }, 'art_256/par_ii/pnt_3': { content: 'y' }, 'anx_ii/pnt_1': { content: 'z' } } })).toBe(true);
    // Every key a path: kinds of LexPin, each with a label, no range.
    expect(isPathEntriesText({ entries: { art256: { content: 'x' } } })).toBe(false);
    expect(isPathEntriesText({ entries: { xyz_1: { content: 'x' } } })).toBe(false);
    expect(isPathEntriesText({ entries: { 'art_1/par_': { content: 'x' } } })).toBe(false);
    expect(isPathEntriesText({ entries: { 'art_1..3': { content: 'x' } } })).toBe(false);
    // An entry's `after`, when it has one, is text.
    expect(isPathEntriesText({ entries: { art_1: { content: 'x', after: 'y' } } })).toBe(true);
    expect(isPathEntriesText({ entries: { art_1: { content: 'x', after: 3 } } })).toBe(false);
    expect(isPathEntriesText({ entries: { art_1: { content: 'x', after: null } } })).toBe(false);
    // And its `before`.
    expect(isPathEntriesText({ entries: { art_1: { content: 'x' }, 'art_1/pnt_2': { content: 'y', before: 'z' } } })).toBe(true);
    expect(isPathEntriesText({ entries: { art_1: { content: 'x', before: 3 } } })).toBe(false);
    // A label is clause 4's: lower case, no space, no `_`; a counted kind's label is a number.
    expect(isPathEntriesText({ entries: { 'art_L112-2': { content: 'x' } } })).toBe(false);
    expect(isPathEntriesText({ entries: { 'art_1 bis': { content: 'x' } } })).toBe(false);
    expect(isPathEntriesText({ entries: { 'art_1/sub_a': { content: 'x' } } })).toBe(false);
    // The places whose parts are not all keyed: '' (the top) or paths.
    expect(isPathEntriesText({ entries: { art_1: { content: 'x' } }, partsNotAllKeyed: ['', 'art_1'] })).toBe(true);
    expect(isPathEntriesText({ entries: { art_1: { content: 'x' } }, partsNotAllKeyed: ['art_X'] })).toBe(false);
    expect(isPathEntriesText({ entries: { art_1: { content: 'x' } }, partsNotAllKeyed: 'art_1' })).toBe(false);
  });

  it('an annex\'s points end where a number repeats (the footnotes) and at a ruled line', () => {
    expect([...annexPointsOf('ANNEX\n(1) one;\n(2) two;\n_____\n(1) note.')]).toEqual([['1', '(1) one;'], ['2', '(2) two;']]);
  });
});
