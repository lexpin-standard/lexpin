/**
 * THE CHECK OF A PLACE (`../check.ts`) over a small library made here: the order of the refusals, how far each form
 * of text is narrowed, a point of an annex, an edition that holds one place, and the count of a quote.
 *
 * An implementation's own register and law texts run through the same functions, through a library of its own.
 */
import { describe, it, expect } from 'vitest';
import {
  PLACE_TEXT_ERRORS, actKindNotInRegister, annexPointsOf, isCivaEntriesText, isEuArticlesText, placeTextOf, quoteAtPlace,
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
};
const WHOLE: LibraryEdition = { id: 'orig', whole: () => 'Artigo 1.º Um texto. Artigo 2.º Outro.', form: { form: 'whole' } };
const ONE_PLACE: LibraryEdition = { id: '2024-01-01', whole: () => 'Artículo 9, apartado uno.', form: { form: 'whole' }, holdsOnly: 'art_9/par_uno' };

const LIBRARY: PlaceLibrary = {
  kindsOf: (jur) => (jur === 'pt' ? new Set(['dl', 'lei']) : undefined),
  editionOf: (work, edition) => {
    const editions: Record<string, LibraryEdition[]> = {
      'eu:dir.2006.112': [DIRECTIVE], 'pt:civa': [CIVA], 'pt:dl.2008.102': [WHOLE], 'es:l.1992.37': [ONE_PLACE],
      'pt:lei.2020.1': [WHOLE, { ...WHOLE, id: '2021-01-01' }],
    };
    const all = editions[work];
    if (all === undefined) return 'act_not_in_register';
    if (edition === undefined) return all.length === 1 ? all[0]! : 'edition_needed';
    return all.find((e) => e.id === edition) ?? 'edition_not_in_register';
  },
};
const place = (text: string) => placeTextOf(ref(text), LIBRARY);

describe('the refusals, in their order: the kind, the act, the edition, the place', () => {
  it('a kind its jurisdiction does not have, before anything else', () => {
    expect(place('pt:madeup.2020.1/art_1')).toEqual({ ok: false, error: 'act_kind_not_in_register', at: 'madeup' });
    expect(actKindNotInRegister(ref('pt:dl.2008.102'), LIBRARY)).toBeNull();
    // A jurisdiction with no list of kinds is never refused this way; a code cited by a name neither.
    expect(actKindNotInRegister(ref('de:madeup.2020.1'), LIBRARY)).toBeNull();
    expect(actKindNotInRegister(ref('pt:civa'), LIBRARY)).toBeNull();
  });

  it('then an act the library does not hold, then an edition', () => {
    expect(place('pt:lei.1999.1')).toEqual({ ok: false, error: 'act_not_in_register', at: 'pt:lei.1999.1' });
    expect(place('pt:lei.2020.1')).toEqual({ ok: false, error: 'edition_needed', at: 'pt:lei.2020.1' });
    expect(place('pt:civa@2001-01-01/art_53')).toEqual({ ok: false, error: 'edition_not_in_register', at: '2001-01-01' });
  });

  it('then the place', () => {
    expect(place('pt:civa/art_99')).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_99' });
    expect(place('pt:civa/art_53/par_9')).toEqual({ ok: false, error: 'place_not_in_text', at: 'par_9' });
    expect(place('es:l.1992.37/art_10')).toEqual({ ok: false, error: 'place_not_on_disk', at: 'art_10' });
  });

  it('the list is the one array, in that order', () => {
    expect([...PLACE_TEXT_ERRORS]).toEqual([
      'act_kind_not_in_register', 'act_not_in_register', 'edition_needed', 'edition_not_in_register', 'place_not_on_disk', 'place_not_in_text',
    ]);
  });
});

describe('how far a place is narrowed', () => {
  it('an act of the EU: to the article, the annex and its point, the recital', () => {
    expect(place('eu:dir.2006.112/art_44')).toMatchObject({ ok: true, text: 'Article 44 The place of supply of services to a taxable person.', narrowedBy: 1, edition: '2025-04-14' });
    expect(place('eu:dir.2006.112/anx_iii/pnt_2')).toMatchObject({ ok: true, text: '(2) water;', narrowedBy: 2 });
    expect(place('eu:dir.2006.112/anx_iii/pnt_3')).toEqual({ ok: false, error: 'place_not_in_text', at: 'pnt_3' });
    expect(place('eu:dir.2006.112/rct_1')).toMatchObject({ ok: true, narrowedBy: 1 });
    // A paragraph of an article is not cut out: the text stays at the article, and says so.
    expect(place('eu:dir.2006.112/art_44/par_1')).toMatchObject({ ok: true, narrowedBy: 1 });
  });

  it('the CIVA\'s entries: to the article, the número, the alínea, an item of a list', () => {
    expect(place('pt:civa/art_53')).toMatchObject({ ok: true, text: '1 - Beneficiam da isenção.\na) A alínea a.\nb) A alínea b.', narrowedBy: 1 });
    expect(place('pt:civa/art_53/par_2/pnt_b')).toMatchObject({ ok: true, text: 'b) A alínea b.', narrowedBy: 3 });
    expect(place('pt:civa/art_9/par_27')).toMatchObject({ ok: true, text: '27) As operações.', narrowedBy: 2 });
    expect(place('pt:civa/anx_lista-i/pnt_2.27')).toMatchObject({ ok: true, text: '2.27 - Produtos.', narrowedBy: 2 });
  });

  it('an act kept as one text: the whole text, the place not checked, never a false "not in text"', () => {
    expect(place('pt:dl.2008.102/art_99')).toMatchObject({ ok: true, narrowedBy: 0, edition: 'orig' });
  });

  it('an edition that holds one place answers for that place', () => {
    expect(place('es:l.1992.37/art_9/par_uno/pnt_1')).toMatchObject({ ok: true, narrowedBy: 2 });
  });
});

describe('a quote at its place', () => {
  it('is counted inside the place, not in the whole text', () => {
    expect(quoteAtPlace(ref('pt:civa/art_53/par_2/pnt_a'), { exact: 'A alínea a.' }, LIBRARY)).toEqual({ ok: true, count: 1, edition: '2026-05-20', narrowedBy: 3 });
    expect(quoteAtPlace(ref('pt:civa/art_53/par_2/pnt_b'), { exact: 'A alínea a.' }, LIBRARY)).toMatchObject({ ok: true, count: 0 });
    expect(quoteAtPlace(ref('pt:civa/art_99'), { exact: 'x' }, LIBRARY)).toEqual({ ok: false, error: 'place_not_in_text', at: 'art_99' });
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
