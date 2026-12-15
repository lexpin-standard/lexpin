/**
 * THE FINGERPRINT OF A QUOTE (`../fingerprint.ts`): the vectors' digests and words, the same 16 characters as Node's
 * `quoteDigest` for every kind of text, the algorithm it names, and the compare with a fingerprint or a LexPin.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { quoteFingerprint, compareQuote, fingerprintNamedBy, isQuoteDigest, NoWebCryptoError, QuoteHasNoWordError, QUOTE_COMPARE_ERRORS, QUOTE_DIGEST_ALGORITHM } from '../fingerprint.js';
import { quoteDigest, quotePartOf } from '../quoteDigest.js';
import { normaliseQuoteText, parseLegalRef } from '../legalRef.js';

/** A test that sweeps every code point takes seconds: GitHub's runner took 6.6 s for one (the release of 0.7.0, 15 December
 * 2026), past vitest's default of 5 s. Its limit is this one. */
const SWEEP_MS = 60_000;

const VECTORS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vectors/legal-reference-vectors.json');
const vectors = JSON.parse(fs.readFileSync(VECTORS, 'utf8')) as { quotes: Array<{ text: string; normalised: string; digest?: string; quote: string | null }> };

/** A text of each kind a quote can hold: white space of every kind, combining marks, letters beyond the first plane, a lone surrogate. */
const PIECES = ['a', 'Z', '7', ' ', '\t', '\n', '\r\n', ' ', ' ', ' ', '﻿', '　', '\u000b', '\u000c', 'é', 'é', 'ç', 'º', 'ß', 'Ω', 'γ)', '«', '»', '—', '😀', '𝔄', '\ud800', '\udc00', '§', '%', '#q=', '.º-A'];
/** Texts drawn from PIECES by a 32-bit xorshift (exact integer steps, so every piece is drawn). */
function textsOf(n: number): string[] {
  let x = 20261207;
  const next = (): number => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return x >>> 0; };
  return Array.from({ length: n }, () => Array.from({ length: next() % 40 }, () => PIECES[next() % PIECES.length]!).join(''));
}
/** The 25 code points of white space (LEXPIN-4-16). */
const WHITE_SPACE = [0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x20, 0xa0, 0x1680, ...Array.from({ length: 11 }, (_, i) => 0x2000 + i), 0x2028, 0x2029, 0x202f, 0x205f, 0x3000, 0xfeff];

afterEach(() => { vi.unstubAllGlobals(); });

describe('the fingerprint of a quote, in a browser or in Node', () => {
  it('gives each quote vector its normalised words, its words and its digest, and names the algorithm; a text with no word has none', async () => {
    expect(vectors.quotes.length).toBeGreaterThan(0);
    for (const v of vectors.quotes) {
      if (v.quote === null) {
        await expect(quoteFingerprint(v.text), v.text).rejects.toBeInstanceOf(QuoteHasNoWordError);
        continue;
      }
      const f = await quoteFingerprint(v.text);
      expect(f).toMatchObject({ algorithm: 'lexpin-q1', normalised: v.normalised, digest: v.digest, quote: v.quote, fragment: `#q=${v.quote}` });
    }
  });

  it('makes the same 16 characters as Node\'s quoteDigest, for 600 texts drawn from every piece, and each odd character alone', async () => {
    const texts = textsOf(600);
    for (const piece of PIECES) expect(texts.some((t) => t.includes(piece)), JSON.stringify(piece)).toBe(true);
    const fixed = ['', ' ', ...WHITE_SPACE.map((cp) => `a${String.fromCodePoint(cp)}b`), '\ud800', 'a\udc00b', 'a\ud800b', '\udc00\ud800', '\ufeffword', 'e\u0301', 'é', '\u180e', 'x'.repeat(100_000)];
    for (const text of [...fixed, ...texts]) {
      if (quotePartOf(text) === null) {
        await expect(quoteFingerprint(text)).rejects.toBeInstanceOf(QuoteHasNoWordError);
        continue;
      }
      const f = await quoteFingerprint(text);
      expect(f.digest, JSON.stringify(text.slice(0, 40))).toBe(quoteDigest(text));
      expect(f.quote).toBe(quotePartOf(text));
      expect(isQuoteDigest(f.digest)).toBe(true);
    }
  });

  it('white space is the 25 code points of LEXPIN-4-16 and no other, on every engine: today\'s \\s is the same set', () => {
    const faults: string[] = [];
    const listed = new Set(WHITE_SPACE);
    for (let cp = 0; cp <= 0x10ffff; cp++) {
      if (cp >= 0xd800 && cp <= 0xdfff) continue;
      const c = String.fromCodePoint(cp);
      if ((normaliseQuoteText(`a${c}b`) === 'a b') !== listed.has(cp)) faults.push(`U+${cp.toString(16)}: the normalisation`);
      if (/\s/.test(c) !== listed.has(cp)) faults.push(`U+${cp.toString(16)}: \\s`);
    }
    expect(faults).toEqual([]);
    expect(WHITE_SPACE).toHaveLength(25);
    expect(normaliseQuoteText('a\u180eb')).toBe('a\u180eb');
  }, SWEEP_MS);

  it('isQuoteDigest takes exactly what the grammar takes after the words and `:`', () => {
    for (const s of ['49f8bcb1cb1a761c', '0000000000000000', 'ffffffffffffffff', '49F8BCB1CB1A761C', '49f8bcb1cb1a761', '49f8bcb1cb1a761c0', 'g9f8bcb1cb1a761c', ' 49f8bcb1cb1a761c', '', ...textsOf(50)])
      expect(isQuoteDigest(s), JSON.stringify(s)).toBe(parseLegalRef(`pt:civa@2026-05-20/art_6#q=the..place:${s}`).ok);
  });

  it('a lone surrogate, which has no UTF-8 form, is hashed as U+FFFD', async () => {
    expect((await quoteFingerprint('a\ud800b')).digest).toBe((await quoteFingerprint('a\ufffdb')).digest);
  });

  it('names the algorithm `#q=` names, with the clauses that define it, and the id never moves', () => {
    expect(QUOTE_DIGEST_ALGORITHM.id).toBe('lexpin-q1');
    expect(QUOTE_DIGEST_ALGORITHM.marker).toBe('#q=');
    expect(QUOTE_DIGEST_ALGORITHM.clauses).toEqual(['LEXPIN-4-16', 'LEXPIN-4-17']);
    expect(QUOTE_DIGEST_ALGORITHM.steps).toHaveLength(7);
    expect(Object.isFrozen(QUOTE_DIGEST_ALGORITHM)).toBe(true);
  });

  it('gives the words with the digest, written after `#q=` as a LexPin carries them', async () => {
    const f = await quoteFingerprint('«Não há lugar a imposto.»');
    expect(f.words).toEqual({ first: 'não', last: 'imposto' });
    expect(f.quote).toBe(`não..imposto:${f.digest}`);
    expect(f.fragment).toBe(`#q=não..imposto:${f.digest}`);
    expect((await quoteFingerprint('Fatura')).fragment).toBe(`#q=fatura:${quoteDigest('fatura')}`);
  });

  it('throws QuoteHasNoWordError for words with no word in them: there is nothing to pin', async () => {
    await expect(quoteFingerprint('« — »')).rejects.toBeInstanceOf(QuoteHasNoWordError);
  });

  it('throws NoWebCryptoError where the platform gives no SHA-256 (a page that is not secure)', async () => {
    vi.stubGlobal('crypto', undefined);
    await expect(quoteFingerprint('words')).rejects.toBeInstanceOf(NoWebCryptoError);
  });
});

describe('the compare of words with a fingerprint', () => {
  const words = 'The place of supply of services to a taxable person';
  const digest = quoteDigest(words);
  const quote = `the..person:${digest}`;

  it('takes a bare fingerprint, `#q=` and one, or a LexPin that ends in one, with white space around it', async () => {
    for (const against of [quote, `#q=${quote}`, `eu:dir.2006.112@2025-04-14/art_44#q=${quote}`, `  ${quote}\n`]) {
      const c = await compareQuote(`  ${words.replace(/ /g, '\n ').toUpperCase()}. `, against);
      expect(c, against).toMatchObject({ ok: true, match: true, expected: quote });
    }
  });

  it('says no match where the words differ by one letter, and gives both fingerprints', async () => {
    const c = await compareQuote(`${words}s`, quote);
    expect(c.ok && c.match).toBe(false);
    expect(c.ok && c.expected).toBe(quote);
    expect(c.fingerprint.digest).not.toBe(digest);
    // The right digest with other words is no match either.
    const wrongWords = await compareQuote(words, `the..persons:${digest}`);
    expect(wrongWords.ok && wrongWords.match).toBe(false);
  });

  it('names each fault where it lies: a LexPin with no fingerprint, a LexPin not well formed, a string that is no fingerprint', () => {
    expect(fingerprintNamedBy('eu:dir.2006.112@2025-04-14/art_44')).toEqual({ ok: false, error: 'no_fingerprint' });
    expect(fingerprintNamedBy(`eu:dir.2006.112@2025-04-14/art_44!x#q=${quote}`)).toEqual({ ok: false, error: 'not_a_lexpin', lexpinError: 'reading', at: 'x' });
    expect(fingerprintNamedBy(`eu:dir.2006.112/art_44#q=${quote}`)).toMatchObject({ ok: false, error: 'not_a_lexpin', lexpinError: 'edition_needed' });
    expect(fingerprintNamedBy('pt:civa')).toMatchObject({ ok: false, error: 'not_a_lexpin', lexpinError: 'edition_needed' });
    const notOne = ['', digest, `#q=${digest}`, quote.toUpperCase(), quote.slice(0, -1), `#q=${quote}0`, `#Q=${quote}`, `q=${quote}`, `#q2=${quote}`, `#q1=${quote}`,
      'eu:dir.2006.112@2025-04-14/art_44#q=XYZ', `eu:dir.2006.112@2025-04-14/art_44#q=${digest}`, `eu:dir.2006.112@2025-04-14/art_44#q2=${quote}`, 'hello', '#', '#q= ', 'the..person:abc'];
    for (const s of notOne) expect(fingerprintNamedBy(s), JSON.stringify(s)).toEqual({ ok: false, error: 'not_a_fingerprint' });
    expect(QUOTE_COMPARE_ERRORS).toEqual(['no_fingerprint', 'not_a_lexpin', 'not_a_fingerprint']);
  });

  it('reads a percent-encoded word as its word', () => {
    const d = quoteDigest('Não há imposto');
    expect(fingerprintNamedBy(`#q=n%C3%A3o..imposto:${d}`)).toEqual({ ok: true, words: { first: 'não', last: 'imposto' }, digest: d, quote: `não..imposto:${d}` });
  });

  it('gives the reader\'s error with `not_a_lexpin`, and the fingerprint of the words all the same', async () => {
    const c = await compareQuote(words, `eu:dir.2006.112@2025-04-14/art_44!x#q=${quote}`);
    expect(c).toMatchObject({ ok: false, error: 'not_a_lexpin', lexpinError: 'reading', at: 'x', fingerprint: { digest } });
  });

  it('still gives the fingerprint of the words when there is nothing to compare with', async () => {
    const c = await compareQuote(words, 'pt:civa@2026-05-20/art_18');
    expect(c).toMatchObject({ ok: false, error: 'no_fingerprint', fingerprint: { digest } });
  });
});
