/**
 * THE CONFORMANCE VECTORS OF LEXPIN v0 (`../../vectors/legal-reference-vectors.json`), held against this
 * implementation of step 1.
 *
 * A specification that others implement needs more than words: a file of inputs with the one right answer for each,
 * in no programming language. This test holds the implementation to every vector of step 1, and holds the file
 * complete: each error of the closed list has a string that gives it, and the file's lists are the module's lists.
 *
 * One list of the file needs more than step 1: `unknown_act_kinds` (a kind of act that its jurisdiction does not
 * have). Each string of it is well formed, so step 1 accepts it; a resolver that holds the registers refuses it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';
import {
  COUNTED_LEGAL_REF_KINDS, LEGAL_REF_ERRORS, LEGAL_REF_KINDS, LEGAL_REF_READINGS, formatLegalRef, legalRefLabel, normaliseQuoteText,
  parseLegalActKey, parseLegalPath, parseLegalRef, type LegalActKey, type LegalRef,
} from '../index.js';
import { quoteDigest, quotePartOf } from '../quoteDigest.js';

interface Vectors {
  format: string;
  kinds: string[]; counted_kinds: string[]; readings: string[]; errors: string[];
  valid: Array<{ ref: string; note: string; parts: LegalRef }>;
  invalid: Array<{ ref: string; note: string; error: string }>;
  encoded_words: Array<{ ref: string; reads_as: string; note: string }>;
  labels: Array<{ printed: string; label: string | null }>;
  quotes: Array<{ text: string; note: string; normalised: string; algorithm: string; digest?: string; quote: string | null }>;
  act_keys: Array<{ act: string; parts: LegalActKey | null }>;
  unknown_act_kinds: Array<{ ref: string; note: string; error: string; kind: string }>;
}
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vectors/legal-reference-vectors.json');
const text = fs.readFileSync(FILE, 'utf8');
const vectors = JSON.parse(text) as Vectors;

describe('LexPin v0, step 1: the conformance vectors', () => {
  it.each(vectors.valid.map((v) => [v.ref, v] as const))('reads and writes back: %s', (_ref, v) => {
    expect(parseLegalRef(v.ref)).toEqual({ ok: true, ref: v.parts });
    expect(formatLegalRef(v.parts)).toBe(v.ref);
  });

  it('a path read alone (`parseLegalPath`) is the path of the reference, and refused by the same error', () => {
    const pathOf = (ref: string): string | null => {
      const head = ref.split('#')[0]!.split('!')[0]!;
      const slash = head.indexOf('/');
      return slash < 0 ? null : head.slice(slash + 1);
    };
    for (const v of vectors.valid) {
      const p = pathOf(v.ref);
      if (p !== null) expect(parseLegalPath(p), v.ref).toEqual({ ok: true, path: v.parts.path });
    }
    const pathErrors = new Set(['path', 'kind', 'label', 'range']);
    for (const v of vectors.invalid.filter((i) => pathErrors.has(i.error))) {
      const p = pathOf(v.ref);
      const whole = parseLegalRef(v.ref);
      if (p !== null && !whole.ok) expect(parseLegalPath(p), v.ref).toEqual(whole);
    }
  });

  it.each(vectors.invalid.map((v) => [v.ref === '' ? '(the empty string)' : v.ref, v] as const))('refuses: %s', (_ref, v) => {
    const parsed = parseLegalRef(v.ref);
    expect(parsed.ok ? 'it parses' : parsed.error).toBe(v.error);
  });

  it('a printed label, a quoted text and an act key each have their one answer', () => {
    for (const v of vectors.labels) expect(legalRefLabel(v.printed), JSON.stringify(v.printed)).toBe(v.label);
    for (const v of vectors.quotes) {
      expect(normaliseQuoteText(v.text), JSON.stringify(v.text)).toBe(v.normalised);
      expect(v.algorithm).toBe('lexpin-q1');
      expect(quotePartOf(v.text), JSON.stringify(v.text)).toBe(v.quote);
      if (v.quote === null) expect(v.digest).toBeUndefined();
      else {
        expect(quoteDigest(v.text), JSON.stringify(v.text)).toBe(v.digest);
        expect(v.quote.endsWith(`:${v.digest}`)).toBe(true);
      }
    }
    for (const v of vectors.act_keys) expect(parseLegalActKey(v.act), v.act).toEqual(v.parts);
  });

  it('a quote\'s words percent-encoded, as in an address, read as the one spelling: the words in UTF-8', () => {
    expect(vectors.encoded_words.length).toBeGreaterThan(0);
    for (const v of vectors.encoded_words) {
      const read = parseLegalRef(v.ref);
      expect(read, v.ref).toEqual(parseLegalRef(v.reads_as));
      expect(read.ok && formatLegalRef(read.ref)).toBe(v.reads_as);
      expect(v.ref).not.toBe(v.reads_as);
    }
  });

  it('the quotes show each step: pairs of texts with one normalised form, and texts that the rule keeps apart', () => {
    const by = new Map(vectors.quotes.map((v) => [v.text, v]));
    const sameAs = (a: string, b: string): boolean => by.get(a)!.quote === by.get(b)!.quote && by.get(a)!.quote !== null;
    expect(sameAs('The place of supply of services to a taxable person', 'THE PLACE OF SUPPLY OF SERVICES TO A TAXABLE PERSON')).toBe(true);
    expect(sameAs('The place of supply of services to a taxable person', '«(The place of supply of services to a taxable person.)»')).toBe(true);
    expect(sameAs('le régime «particulier» des petites entreprises', 'le régime “particulier” des petites entreprises')).toBe(true);
    expect(sameAs('non—taxable – supply − here', 'non-taxable - supply - here')).toBe(true);
    expect(sameAs('Article 5\u202f; voir\u00a0: ceci\u202f! cela\u202f?', 'Article 5; voir: ceci! cela?')).toBe(true);
    expect(sameAs('\uff36\uff21\uff34', 'VAT')).toBe(true);
    expect(sameAs('l’État', "l'État")).toBe(true);
    expect(sameAs('\ufb01scal', 'fiscal')).toBe(true);
    expect(sameAs('Informação', 'Informac\u0327a\u0303o')).toBe(true);
    expect(sameAs('§ 107³', '§ 1073')).toBe(false);
    expect(sameAs('Informação', 'Informacao')).toBe(false);
    expect(by.get('« — »')!.quote).toBeNull();
  });

  it('a kind of act that its jurisdiction does not have is well formed: step 1 accepts it', () => {
    expect(vectors.unknown_act_kinds.length).toBeGreaterThan(0);
    for (const v of vectors.unknown_act_kinds) {
      const parsed = parseLegalRef(v.ref);
      expect(parsed.ok, v.ref).toBe(true);
      if (!parsed.ok) continue;
      expect(parseLegalActKey(parsed.ref.act), v.ref).toMatchObject({ form: 'numbered', kind: v.kind });
      // The error is one of step 2, so it is none of step 1's closed list.
      expect(LEGAL_REF_ERRORS as readonly string[], v.ref).not.toContain(v.error);
    }
  });

  it('the file is complete: its lists are the module\'s, every error has a string that gives it, every kind it uses is of the list', () => {
    expect(vectors.format).toBe('legal-reference-vectors/v0');
    expect(vectors.kinds).toEqual([...LEGAL_REF_KINDS]);
    expect(vectors.counted_kinds).toEqual([...COUNTED_LEGAL_REF_KINDS]);
    expect(vectors.readings).toEqual([...LEGAL_REF_READINGS]);
    expect(vectors.errors).toEqual([...LEGAL_REF_ERRORS]);
    expect(new Set(vectors.invalid.map((v) => v.error))).toEqual(new Set(LEGAL_REF_ERRORS));
    const used = new Set(vectors.valid.flatMap((v) => v.parts.path.map((s) => s.kind)));
    for (const kind of used) expect(LEGAL_REF_KINDS).toContain(kind);
    expect(new Set(vectors.valid.map((v) => v.ref)).size).toBe(vectors.valid.length);
  });

  it('the file is data for every implementer: it names no source file and no path', () => {
    expect(text).not.toMatch(/\.ts\b|\.js\b|node_modules|src\//);
  });
});
