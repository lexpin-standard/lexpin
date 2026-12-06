/**
 * THE READER OF PRINTED CITATIONS, held to its conformance vectors (`../../vectors/citation-vectors.json`).
 *
 * The vectors are the answers in no programming language: a text, and the citations an implementation must find in
 * it. This test holds this implementation to each of them, and holds the file whole: each reason of the closed list
 * is the module's, each reference a vector gives is well formed, and one place written in many ways gives one
 * reference.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';
import { CITATION_REASONS, readCitations, type CitedAct, type CitedKind } from '../cite.js';
import { parseLegalRef } from '../legalRef.js';

interface Found { printed: string; refs?: string[]; reason?: string }
interface Case { text: string; note?: string; context_act?: string; found: Found[] }
interface Vectors {
  format: string;
  reasons: string[];
  data: { acts: CitedAct[]; kinds: CitedKind[]; editions: Record<string, string> };
  cases: Case[];
}

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vectors/citation-vectors.json');
const vectors = JSON.parse(fs.readFileSync(FILE, 'utf8')) as Vectors;
const optionsOf = (c: Case) => ({
  acts: vectors.data.acts,
  kinds: vectors.data.kinds,
  editionOf: (work: string) => vectors.data.editions[work],
  ...(c.context_act !== undefined ? { contextAct: c.context_act } : {}),
});
/** What the reader gives, in the vectors' own shape. */
const asFound = (text: string, c: Case): Found[] =>
  readCitations(text, optionsOf(c)).map((x) => (x.ok ? { printed: x.printed, refs: [...x.refs] } : { printed: x.printed, reason: x.reason }));

describe('the citation vectors', () => {
  it('are the format this reader reads', () => {
    expect(vectors.format).toBe('lexpin-citation-vectors/v0');
  });

  it('list the reasons of the module, in its order', () => {
    expect(vectors.reasons).toEqual([...CITATION_REASONS]);
  });

  it('give each reason at least once (`label`: France\'s «R*», which the label rule has no form for yet)', () => {
    const given = new Set(vectors.cases.flatMap((c) => c.found.map((f) => f.reason).filter((r) => r !== undefined)));
    expect(CITATION_REASONS.filter((r) => !given.has(r))).toEqual([]);
  });

  it('give only well-formed references', () => {
    for (const c of vectors.cases) for (const f of c.found) for (const r of f.refs ?? []) expect(parseLegalRef(r).ok, r).toBe(true);
  });

  for (const [i, c] of vectors.cases.entries()) {
    it(`case ${i + 1}: ${JSON.stringify(c.text)}${c.note !== undefined ? ` (${c.note})` : ''}`, () => {
      expect(asFound(c.text, c)).toEqual(c.found);
    });
  }
});

describe('one place, written in many ways, is one reference', () => {
  it('every vector noted so gives pt:civa/art_53/par_2, and its whole text is the citation', () => {
    const same = vectors.cases.filter((c) => c.note === 'one place, written in many ways');
    expect(same.length).toBeGreaterThan(15);
    for (const c of same) expect(asFound(c.text, c), c.text).toEqual([{ printed: c.text, refs: ['pt:civa@2026-05-20/art_53/par_2'] }]);
  });
});

describe('with no edition, a citation gives no reference and the places it read', () => {
  const civa = { acts: [{ work: 'pt:civa', names: ['CIVA'] }] };

  it('one place: its work and its path, never a reference', () => {
    expect(readCitations('art. 53.º, n.º 2, do CIVA', civa)).toEqual([{
      start: 0, end: 25, printed: 'art. 53.º, n.º 2, do CIVA', ok: false, reason: 'edition_needed',
      places: [{ work: 'pt:civa', path: [{ kind: 'art', label: '53' }, { kind: 'par', label: '2' }] }],
    }]);
  });

  it('a list: one place for each item, as one reference for each item with an edition', () => {
    const [c] = readCitations('artigos 53.º e 54.º do CIVA', civa);
    expect(c?.ok === false && c.reason === 'edition_needed' ? c.places.map((p) => p.path[0]?.label) : null).toEqual(['53', '54']);
    const [withEdition] = readCitations('artigos 53.º e 54.º do CIVA', { ...civa, editionOf: () => '2026-05-20' });
    expect(withEdition?.ok ? withEdition.refs : null).toEqual(['pt:civa@2026-05-20/art_53', 'pt:civa@2026-05-20/art_54']);
  });

  it('the edition changes no other answer: a reason the place gives comes first', () => {
    for (const text of ['nos termos do n.º 2 do CIVA', 'n.ºs 1 e 2 dos artigos 3.º e 4.º do CIVA']) {
      const without = readCitations(text, civa).map((c) => (c.ok ? 'ok' : c.reason));
      const withEdition = readCitations(text, { ...civa, editionOf: () => '2026-05-20' }).map((c) => (c.ok ? 'ok' : c.reason));
      expect(without, text).toEqual(withEdition);
      expect(without, text).not.toContain('edition_needed');
    }
  });
});

describe('the time it takes grows with the length of the text, never faster', () => {
  // A long run of spaces next to an optional mark once made a pattern try every split of the run: a text of spaces
  // stalled the reader (each doubling took four times as long). A citation never has more than nine spaces in a row.
  const spaces = ' '.repeat(100_000);
  for (const [name, text] of [
    ['after an article', `art. 1${spaces}x`],
    ['after a número', `n.º 2${spaces}x`],
    ['before an act', `art. 1,${spaces}do CIVA`],
    ['between two citations', `artigo 5.º${spaces}e o artigo 6.º do RITI`],
    ['after an act', `Decreto-Lei n.º 102/2008${spaces}x`],
    ['between two French divisions', `au a du${spaces}1° du I de l'article 5`],
    ['before a French article', `au 2°${spaces}de l'article 5`],
  ] as const) {
    it(`100 000 spaces ${name} take well under half a second`, () => {
      const t0 = performance.now();
      readCitations(text, optionsOf({ text, found: [] }));
      expect(performance.now() - t0).toBeLessThan(500);
    });
  }
});

describe('where a citation is', () => {
  it('start and end are the place in the text that it prints', () => {
    const text = 'Isento (art. 53.º, n.º 2, do CIVA), e ver o art. 9.º do RITI.';
    const found = readCitations(text, { acts: vectors.data.acts });
    expect(found.map((f) => text.slice(f.start, f.end))).toEqual(['art. 53.º, n.º 2, do CIVA', 'art. 9.º do RITI']);
  });

  it('with no data, the gazette\'s number is no point: «BGBl. 2024 I Nr. 387» gives no citation at all', () => {
    expect(readCitations('zuletzt geändert (BGBl. 2024 I Nr. 387)')).toEqual([]);
  });

  it('with no data, a place is found and no act is guessed', () => {
    expect(readCitations('art. 53.º do CIVA')).toEqual([{ start: 0, end: 9, printed: 'art. 53.º', ok: false, reason: 'act_unknown' }]);
  });
});
