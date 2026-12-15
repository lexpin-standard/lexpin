/**
 * THE QUOTE RULE OF LEXPIN v0 (clause 4.7, from 13 December 2026): the loose normalisation of LEXPIN-4-16, step by
 * step; the first and the last word a reference carries with its digest after `#q=` (LEXPIN-4-17), written in UTF-8
 * and read back from a percent-encoded form; the count of a quote at whole words; and the search for a quote by the
 * reference alone (LEXPIN-6-04 b). The vectors file holds the same answers as data (`vectors.test.ts`).
 */
import { describe, it, expect } from 'vitest';
import {
  DASHES, LIGATURES_AND_FULL_WIDTH, QUOTATION_MARKS, SINGLE_MARKS, UNICODE_17_ADDED, WHITE_SPACE, countQuote, findQuoteIn, formatLegalRef,
  formatQuotePart, isQuotePunctuation, isQuoteWordCharacter, normaliseQuoteText as n, parseLegalRef, parseQuotePart, quoteWordsOf, readQuoteWord,
} from '../legalRef.js';
import { digestOfNormalised, findQuote, quoteDigest, quotePartOf } from '../quoteDigest.js';

/** A test that sweeps every code point takes seconds: GitHub's runner took 6.6 s for one (the release of 0.7.0, 15 December
 * 2026), past vitest's default of 5 s. Its limit is this one. */
const SWEEP_MS = 60_000;

const codePoints = (ranges: ReadonlyArray<readonly [number, number]>): number[] => ranges.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
const same = (a: string, b: string): void => {
  expect(n(a), `${JSON.stringify(a)} and ${JSON.stringify(b)}`).toBe(n(b));
  expect(quoteDigest(a)).toBe(quoteDigest(b));
};
const other = (a: string, b: string): void => {
  expect(n(a), `${JSON.stringify(a)} and ${JSON.stringify(b)}`).not.toBe(n(b));
  expect(quoteDigest(a)).not.toBe(quoteDigest(b));
};

describe('step 1: the ligatures and the full-width forms folded, then NFC; no other compatibility character moves', () => {
  it('a Latin ligature is its letters, a full-width form its ASCII character', () => {
    same('ﬁscal', 'fiscal');
    for (const [lig, letters] of [['ﬀ', 'ff'], ['ﬁ', 'fi'], ['ﬂ', 'fl'], ['ﬃ', 'ffi'], ['ﬄ', 'ffl'], ['ﬅ', 'st'], ['ﬆ', 'st']]) expect(n(`a${lig}a`)).toBe(`a${letters}a`);
    same('ＶＡＴ １８', 'VAT 18');
    expect(Object.keys(LIGATURES_AND_FULL_WIDTH)).toHaveLength(7 + 0x5e);
    for (let cp = 0xff01; cp <= 0xff5e; cp++) expect(LIGATURES_AND_FULL_WIDTH[String.fromCharCode(cp)]).toBe(String.fromCharCode(cp - 0xfee0));
  });

  it('a superscript, a subscript and an ordinal mark stay: «§ 107³» is not «§ 1073» (another paragraph), «9.º» is not «9.o»', () => {
    other('§ 107³', '§ 1073');
    other('art. 42¹', 'art. 421');
    other('artigo 9.º', 'artigo 9.o');
    other('H₂O', 'H2O');
    expect(n('§ 132²')).toBe('132²');
    expect(n('n.º 1.ª')).toBe('n.º 1.ª');
  });

  it('an accent stays, written either way (NFC)', () => {
    same('Informação', 'Informação');
    other('Informação', 'Informacao');
  });
});

describe('step 2: lower case, with no language rule, then NFC again', () => {
  it('capitals are small letters; one T made a t no longer changes the words', () => {
    same('The Place Of Supply', 'the place of supply');
    same('ΟΔΟΣ', 'οδος');
    expect(n('İstanbul')).toBe('i̇stanbul');
  });

  it('a lower-case letter that joins a mark its capital does not is joined', () => {
    expect(n('Ϊ́')).toBe('ΐ');
    expect(n(n('Ϊ́'))).toBe(n('Ϊ́'));
  });
});

describe('step 3: one form for each quotation mark, apostrophe and dash', () => {
  it('a single mark between two letters, marks or digits is an apostrophe; elsewhere a quotation mark', () => {
    same('l’État', "l'État");
    same('l‘État', "l'État");
    same('lʼÉtat', "l'État");
    expect(n("l'État")).toBe("l'état");
    same('‘cité’ ici', '"cité" ici');
    same("the taxpayers' rights", 'the taxpayers’ rights');
    expect(n('1’000')).toBe("1'000");
    expect(codePoints(SINGLE_MARKS)).toEqual([0x27, 0x2bc, 0x2018, 0x2019, 0x201b]);
  });

  it('every other quotation mark is U+0022: guillemets, curly marks, CJK brackets', () => {
    same('le «régime» x', 'le "régime" x');
    same('le “régime” x', 'le "régime" x');
    same('le „régime“ x', 'le "régime" x');
    same('le ‹régime› x', 'le "régime" x');
    same('le 「régime」 x', 'le "régime" x');
    // With the single marks (less U+02BC), the property Quotation_Mark of Unicode, less the two that step 1 folds.
    const listed = new Set([...codePoints(QUOTATION_MARKS), ...codePoints(SINGLE_MARKS).filter((c) => c !== 0x2bc)]);
    const property = new Set<number>();
    for (let cp = 0; cp <= 0xffff; cp++) if (/\p{Quotation_Mark}/u.test(String.fromCharCode(cp)) && cp !== 0xff02 && cp !== 0xff07) property.add(cp);
    expect([...listed].sort((a, b) => a - b)).toEqual([...property].sort((a, b) => a - b));
  });

  it('every dash and the minus are U+002D', () => {
    for (const cp of [...codePoints(DASHES), 0xff0d]) same(`non${String.fromCodePoint(cp)}taxable`, 'non-taxable');
    same('VAT — the tax', 'VAT-the tax');
    expect(codePoints(DASHES)).toEqual([0x2010, 0x2011, 0x2012, 0x2013, 0x2014, 0x2015, 0x2212, 0xfe58, 0xfe63]);
  });
});

describe('step 4: no white space next to punctuation; one space for each other run', () => {
  it('French spaces before ; : ! ? and the spaces after punctuation do not count', () => {
    same('Article 5 ; voir : ceci ! cela ?', 'Article 5; voir: ceci! cela?');
    expect(n('Article 5; voir: ceci! cela?')).toBe('article 5;voir:ceci!cela');
    same('a , b', 'a,b');
  });

  it('white space between words is one space; it is the 25 code points of WHITE_SPACE and no other', () => {
    expect(n('  a\n\t b  ')).toBe('a b');
    const listed = new Set(codePoints(WHITE_SPACE));
    expect(listed.size).toBe(25);
    for (let cp = 0; cp <= 0x3000; cp++) if ((n(`a${String.fromCodePoint(cp)}b`) === 'a b') !== listed.has(cp)) throw new Error(`U+${cp.toString(16)}`);
    // A symbol is no punctuation: the space next to it stays.
    other('a + b', 'a+b');
  });
});

describe('step 5: nothing before the first word or after the last', () => {
  it('punctuation, quotation marks and symbols at the ends are removed', () => {
    same('«(The place of supply.)»', 'the place of supply');
    expect(n('€ 15 000 €')).toBe('15 000');
    expect(n('— 3.º —')).toBe('3.º');
  });

  it('a text with no word normalises to nothing, and has no words and no fingerprint', () => {
    for (const t of ['', '« — »', '...', '€', ' \n ']) {
      expect(n(t)).toBe('');
      expect(quoteWordsOf(t)).toBeNull();
      expect(quotePartOf(t)).toBeNull();
    }
  });

  it('the rule is the same on its own answer (idempotent), for every code point in three contexts', () => {
    for (let cp = 0; cp <= 0x10ffff; cp++) {
      if (cp >= 0xd800 && cp <= 0xdfff) continue;
      const c = String.fromCodePoint(cp);
      for (const t of [`a${c}b`, `${c}́`, `x ${c}`]) {
        const once = n(t);
        if (n(once) !== once) throw new Error(`U+${cp.toString(16)} in ${JSON.stringify(t)}`);
      }
    }
  }, SWEEP_MS);

  it('the rule is the same on its own answer for two marks side by side: U+02BC is a letter, but no word character for step 3 (a)', () => {
    const marks = [...codePoints(SINGLE_MARKS), ...codePoints(QUOTATION_MARKS)].map((cp) => String.fromCodePoint(cp));
    for (const a of marks) {
      for (const b of marks) {
        for (const t of [`x${a}${b}y`, `x ${a}${b}y`, `x${a}${b} y`, `x${a}y${b}z`]) {
          const once = n(t);
          if (n(once) !== once) throw new Error(`${JSON.stringify(t)} gives ${JSON.stringify(once)}, then ${JSON.stringify(n(once))}`);
        }
      }
    }
    expect(n('a\u02BC\u02BCb')).toBe('a""b');
    expect(n("a\u02BC'b")).toBe('a""b');
    expect(n('don\u02BCt')).toBe("don't");
  });
});

describe('the time it takes grows with the length of the text, never faster', () => {
  const ms = (f: () => unknown): number => {
    const t0 = performance.now();
    f();
    return performance.now() - t0;
  };
  it('a long run of white space, of punctuation or of symbols takes no longer than its length', () => {
    const k = 200_000;
    for (const t of [`a${' '.repeat(k)}b`, `a${'-'.repeat(k)}b`, `a${'€'.repeat(k)}b`, `a${' -'.repeat(k / 2)}b`, `${'€'.repeat(k)}a`, `a${'€ '.repeat(k / 2)}`]) {
      expect(ms(() => n(t)), JSON.stringify(t.slice(0, 6))).toBeLessThan(1500);
    }
    expect(n(`a${' '.repeat(k)}b`)).toBe('a b');
    expect(n(`a${'-'.repeat(k)}b`)).toBe(`a${'-'.repeat(k)}b`);
    expect(n(`a${' -'.repeat(3)}b`)).toBe('a---b');
  });
});

describe('the words a reference carries (LEXPIN-4-17)', () => {
  it('the first and the last word of the normalised quote; one word once; a word is letters, marks and digits', () => {
    expect(quoteWordsOf('The place of supply of services to a taxable person.')).toEqual({ first: 'the', last: 'person' });
    expect(quoteWordsOf('«Fatura.»')).toEqual({ first: 'fatura' });
    expect(quoteWordsOf('the cat and the')).toEqual({ first: 'the', last: 'the' });
    expect(quoteWordsOf("l'État")).toEqual({ first: 'l', last: 'état' });
    expect(quoteWordsOf('§ 107³ e seguintes')).toEqual({ first: '107³', last: 'seguintes' });
    expect(quotePartOf('Não há lugar a imposto.')).toBe(`não..imposto:${quoteDigest('Não há lugar a imposto.')}`);
  });

  it('a word is written as it is, in UTF-8; a percent-encoded word is read decoded; the one spelling is the decoded one', () => {
    const digest = quoteDigest('não há imposto');
    const plain = `pt:civa@2026-05-20/art_6#q=não..imposto:${digest}`;
    const parsed = parseLegalRef(plain);
    expect(parsed).toEqual({ ok: true, ref: { jur: 'pt', act: 'civa', edition: '2026-05-20', path: [{ kind: 'art', label: '6' }], quoteWords: { first: 'não', last: 'imposto' }, quoteDigest: digest } });
    for (const encoded of [`pt:civa@2026-05-20/art_6#q=n%C3%A3o..imposto:${digest}`, `pt:civa@2026-05-20/art_6#q=n%c3%a3o..imposto:${digest}`]) {
      const r = parseLegalRef(encoded);
      expect(r).toEqual(parsed);
      if (r.ok) expect(formatLegalRef(r.ref)).toBe(plain);
    }
    expect(readQuoteWord('n%C3%A3o')).toBe('não');
  });

  it('refuses with `digest`: a digest alone, an upper-case word, three words, an empty word, punctuation, bytes that are no UTF-8', () => {
    const d = quoteDigest('outside the scope');
    for (const tail of [d, `Outside..scope:${d}`, `outside..the..scope:${d}`, `outside..:${d}`, `..scope:${d}`, `outside..sco-pe:${d}`, `n%c3..scope:${d}`,
      `outside..scope:${d.toUpperCase()}`, `outside..scope:${d.slice(1)}`, `outside..scope`, `:${d}`, `%2e%2e:${d}`, `ﬁ:${d}`, `a%3ab:${d}`]) {
      expect(parseLegalRef(`pt:civa@2026-05-20/art_6#q=${tail}`), tail).toMatchObject({ ok: false, error: 'digest' });
      expect(parseQuotePart(tail).ok, tail).toBe(false);
    }
    expect(() => formatLegalRef({ jur: 'pt', act: 'civa', edition: '2026-05-20', path: [], quoteDigest: d })).toThrow(/not a legal reference/);
    expect(() => formatQuotePart({ words: { first: 'Outside' }, digest: d })).toThrow(/not a quote/);
  });

  it('a writer writes only parts that read back as themselves: never `..` in a word, never a word percent-encoded', () => {
    const d = quoteDigest('outside the scope');
    for (const words of [{ first: 'a..b' }, { first: 'n%C3%A3o' }, { first: '%61' }, { first: 'outside', last: 'n%c3%a3o' }]) {
      expect(() => formatQuotePart({ words, digest: d }), JSON.stringify(words)).toThrow(/not a quote/);
      expect(() => formatLegalRef({ jur: 'pt', act: 'civa', edition: '2026-05-20', path: [], quoteWords: words, quoteDigest: d }), JSON.stringify(words)).toThrow(/not a legal reference/);
    }
    expect(() => formatLegalRef({ jur: 'pt', act: 'civa', edition: '2026-05-20', path: [{ kind: 'art', label: '6/pnt_b' }] })).toThrow(/not a legal reference/);
    expect(formatQuotePart({ words: { first: 'não', last: 'imposto' }, digest: d })).toBe(`não..imposto:${d}`);
  });

  it('every word the rule can give is read back as itself (word characters of every kind)', () => {
    for (let cp = 0x20; cp <= 0x10ffff; cp += 7) {
      if (cp >= 0xd800 && cp <= 0xdfff) continue;
      const w = quoteWordsOf(`x${String.fromCodePoint(cp)}y z${String.fromCodePoint(cp)}`);
      for (const word of [w!.first, w!.last!]) expect(readQuoteWord(word), `U+${cp.toString(16)}`).toBe(word);
    }
  }, SWEEP_MS);
});

describe('a quote at its place: counted at whole words; found by the reference alone', () => {
  const place = 'If the customer is established outside the EU, the supply falls outside the scope of EU VAT. If the customer is established in the EU, the supply is taxed there.';
  const words = 'outside the EU, the supply falls outside the scope of EU VAT.';

  it('counts a quote where it starts and ends at whole words', () => {
    expect(countQuote(place, { exact: words })).toBe(1);
    expect(countQuote(place, { exact: 'If the customer is established' })).toBe(2);
    expect(countQuote(place, { exact: 'if the customer is established', suffix: 'in the EU' })).toBe(1);
    expect(countQuote('appoint ab', { exact: 'point a' })).toBe(0);
    expect(countQuote('a point a.', { exact: 'point a' })).toBe(1);
    expect(countQuote(place, { exact: '...' })).toBe(0);
  });

  it('finds the words by the reference alone: once, none, several', () => {
    const p = parseLegalRef(`eu:ec-notes.2014.tbe@orig/pnt_5.5.2#q=${quotePartOf(words)!}`);
    if (!p.ok) throw new Error(p.error);
    expect(findQuote(place, p.ref)).toEqual({ found: 'once', words: n(words) });
    expect(findQuote('nothing like it', p.ref)).toEqual({ found: 'none' });
    expect(findQuote(`${place} ${place}`, p.ref)).toEqual({ found: 'several' });
    // One word: each place it stands is a find.
    expect(findQuoteIn(place, { words: { first: 'customer' }, digest: quoteDigest('customer') }, digestOfNormalised)).toEqual({ found: 'several' });
    expect(findQuoteIn(place, { words: { first: 'falls' }, digest: quoteDigest('falls') }, digestOfNormalised)).toEqual({ found: 'once', words: 'falls' });
    // The same first and last words, other words between them: not found.
    expect(findQuoteIn(place, { words: { first: 'outside', last: 'vat' }, digest: quoteDigest('outside the EU VAT') }, digestOfNormalised)).toEqual({ found: 'none' });
    expect(() => findQuote(place, {})).toThrow(TypeError);
  });
});

describe('the Unicode data is 17.0.0: what it adds over 16.0.0 is in the code', () => {
  it('on this engine, the word characters and the punctuation are the engine\'s, with the code points 17.0.0 adds', () => {
    const added17Word = new Set(codePoints(UNICODE_17_ADDED.word));
    const added17Punct = new Set(codePoints(UNICODE_17_ADDED.punctuation));
    for (let cp = 0; cp <= 0x10ffff; cp++) {
      if (cp >= 0xd800 && cp <= 0xdfff) continue;
      const c = String.fromCodePoint(cp);
      const word = /[\p{L}\p{M}\p{N}]/u.test(c) || added17Word.has(cp);
      const punct = /\p{P}/u.test(c) || added17Punct.has(cp);
      if (isQuoteWordCharacter(c) !== word || isQuotePunctuation(c) !== punct) throw new Error(`U+${cp.toString(16)}`);
    }
  }, SWEEP_MS);

  it('the lower-case letters 17.0.0 adds are read as 17.0.0 reads them, on an engine of 16.0.0 too', () => {
    expect(n('꟎')).toBe('꟏');
    expect(n('\u{16ea0}\u{16eb8}')).toBe('\u{16ebb}\u{16ed3}');
    for (const [from, to] of Object.entries(UNICODE_17_ADDED.mappings)) {
      // On an engine of 17.0.0, the engine itself agrees.
      if (/\p{L}/u.test('\u{16ea0}')) expect(from.toLowerCase()).toBe(to);
    }
    expect(UNICODE_17_ADDED.version).toBe('17.0.0');
  });
});
