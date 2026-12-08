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
  PLACE_TEXT_ERRORS, actKindNotInRegister, annexPointsOf, inForceOn, isCivaEntriesText, isEuArticlesText, placeTextOf, quoteAtPlace,
  type LibraryEdition, type PlaceLibrary,
} from '../check.js';
import { parseLegalRef, type LegalRef } from '../legalRef.js';

const ref = (text: string): LegalRef => {
  const parsed = parseLegalRef(text);
  if (!parsed.ok) throw new Error(`${text}: ${parsed.error}`);
  return parsed.ref;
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
/** A text that a rectification replaced from its own first day: it has no period. */
const RECTIFIED: LibraryEdition = { ...WHOLE, period: 'none' };

const LIBRARY: PlaceLibrary = {
  kindsOf: (jur) => (jur === 'pt' ? new Set(['dl', 'lei']) : undefined),
  editionOf: (work, edition) => {
    const editions: Record<string, LibraryEdition[]> = {
      'eu:dir.2006.112': [DIRECTIVE], 'pt:civa': [CIVA], 'pt:dl.2008.102': [WHOLE], 'es:l.1992.37': [ONE_PLACE],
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
  });

  it('an annex\'s points end where a number repeats (the footnotes) and at a ruled line', () => {
    expect([...annexPointsOf('ANNEX\n(1) one;\n(2) two;\n_____\n(1) note.')]).toEqual([['1', '(1) one;'], ['2', '(2) two;']]);
  });
});
