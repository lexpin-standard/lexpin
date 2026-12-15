/**
 * THE FINGERPRINT OF A QUOTE, IN A BROWSER OR IN NODE: the exact words in; what a LexPin carries after `#q=` out (their
 * first and last word, `:` and the 16 characters of their digest), with the algorithm that made them (LexPin v0,
 * clause 4.7); and the compare of the words with a fingerprint a LexPin carries.
 *
 * `quoteDigest` (`./quoteDigest.ts`) makes the same 16 characters through Node's own crypto module, synchronously. This
 * entry loads no platform module: it asks the Web Crypto API (`globalThis.crypto.subtle`), which every browser gives a
 * secure page (https, or a page of the reader's own machine) and Node gives from version 19. So a page and a program
 * make a fingerprint with one function. `__tests__/fingerprint.test.ts` holds that the two give the same characters.
 *
 * Kept out of the grammar file (`./legalRef.ts`) on purpose: the OBT receipt rules bundle the grammar and pin the
 * package's tag, so this entry adds to the package without moving either.
 */
import { formatQuotePart, normaliseQuoteText, parseLegalRef, parseQuotePart, quoteWordsOf, type LegalRefError, type QuotePart, type QuoteWords } from './legalRef.js';

/**
 * THE ALGORITHM `#q=` NAMES (LEXPIN-4-16, LEXPIN-4-17), with its id. A later algorithm takes the next number
 * (`lexpin-q2`, written `#q2=`; `#q1=` is never written). A tool that shows a fingerprint names it by this id. Its
 * normalisation changed while LexPin v0 is a working draft, first published in the spec's text of 15 December 2026
 * (LEXPIN-10-05): a `#q=` written before carries a digest alone, and is not one of `lexpin-q1` now. White space is the 25 code points step 4 lists: what ECMAScript's `\s` matches
 * since its edition of 2016; the test holds the two equal on the engine it runs on.
 */
export const QUOTE_DIGEST_ALGORITHM = Object.freeze({
  id: 'lexpin-q1',
  marker: '#q=',
  clauses: Object.freeze(['LEXPIN-4-16', 'LEXPIN-4-17'] as const),
  steps: Object.freeze([
    'the Latin ligatures U+FB00 to U+FB06 to their letters, and the full-width forms U+FF01 to U+FF5E to ASCII; then Unicode NFC (Unicode 17.0.0)',
    'lower case, by the default lower-case mapping with no language rule; then NFC again',
    'U+0027, U+02BC, U+2018, U+2019 and U+201B between two letters, marks or digits other than U+02BC to U+0027, elsewhere to U+0022; every other quotation mark (U+0022, U+00AB, U+00BB, U+201A, U+201C to U+201F, U+2039, U+203A, U+2E42, U+300C to U+300F, U+301D to U+301F, U+FE41 to U+FE44, U+FF62, U+FF63) to U+0022; every dash and minus (U+2010 to U+2015, U+2212, U+FE58, U+FE63) to U+002D',
    'white space (U+0009 to U+000D, U+0020, U+00A0, U+1680, U+2000 to U+200A, U+2028, U+2029, U+202F, U+205F, U+3000, U+FEFF) next to punctuation (general category P) removed; each other run of it to one space U+0020',
    'all before the first word and after the last word removed (a word: a run of letters, marks and digits, general categories L, M and N)',
    'SHA-256 of the UTF-8 bytes (a lone surrogate, which has no UTF-8 form, as U+FFFD); the first 16 lower-case hexadecimal characters',
    'written after #q= with the first word, .. and the last word before them, and : (one word: the word and :)',
  ] as const),
} as const);

/** The 16 characters of a digest (LEXPIN-4-17), after the words and `:`: the grammar's own form; the test holds the grammar to it. */
const DIGEST = /^[0-9a-f]{16}$/;

/** Is this the 16 characters of a digest, as a reference carries them after its words and `:`? Lower case only, as the grammar. */
export function isQuoteDigest(s: string): boolean {
  return DIGEST.test(s);
}

/** The fingerprint of some words, and how it was made. */
export interface QuoteFingerprint {
  /** The algorithm's id (`QUOTE_DIGEST_ALGORITHM`): the one `#q=` names. */
  readonly algorithm: typeof QUOTE_DIGEST_ALGORITHM.id;
  /** The words as they were hashed (LEXPIN-4-16). Two texts with the same normalised words have one fingerprint. */
  readonly normalised: string;
  /** The first and the last word of the normalised words (LEXPIN-4-17). */
  readonly words: QuoteWords;
  /** The 16 lower-case hexadecimal characters (LEXPIN-4-17). */
  readonly digest: string;
  /** What a LexPin carries after `#q=`: the words and the digest (`the..person:a6a42e7a798b2e7e`). */
  readonly quote: string;
  /** What a LexPin carries at its end: `#q=` and the quote. */
  readonly fragment: string;
}

/** Thrown where the platform gives no SHA-256 to this code: a browser page that is not secure (plain http), or Node before 19. */
export class NoWebCryptoError extends Error {
  constructor() {
    super('no Web Crypto here (globalThis.crypto.subtle): a browser gives it only to a secure page (https, or a page of your own machine), and Node from version 19; in an older Node, quoteDigest of @lexpin-standard/lexpin/quote-digest makes the same digest');
    this.name = 'NoWebCryptoError';
  }
}

/** Thrown for words with no word in them (only punctuation, symbols or white space): they have no fingerprint (LEXPIN-4-16, step 5). */
export class QuoteHasNoWordError extends Error {
  constructor() {
    super('these words hold no letter and no digit, so they have no fingerprint: a LexPin pins words');
    this.name = 'QuoteHasNoWordError';
  }
}

const HEX = (bytes: Uint8Array): string => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

/**
 * The fingerprint of the exact words (LEXPIN-4-16, LEXPIN-4-17). Throws `NoWebCryptoError` where there is no SHA-256,
 * and `QuoteHasNoWordError` for words with no word in them.
 */
export async function quoteFingerprint(text: string): Promise<QuoteFingerprint> {
  const subtle = (globalThis as { crypto?: { subtle?: SubtleCrypto } }).crypto?.subtle;
  if (subtle === undefined) throw new NoWebCryptoError();
  const normalised = normaliseQuoteText(text);
  const words = quoteWordsOf(normalised);
  if (words === null) throw new QuoteHasNoWordError();
  const hash = new Uint8Array(await subtle.digest('SHA-256', new TextEncoder().encode(normalised)));
  const digest = HEX(hash.subarray(0, 8));
  const quote = formatQuotePart({ words, digest });
  return { algorithm: QUOTE_DIGEST_ALGORITHM.id, normalised, words, digest, quote, fragment: `${QUOTE_DIGEST_ALGORITHM.marker}${quote}` };
}

/**
 * Why there is no fingerprint to compare with, the fault named where it lies (one for each string):
 * - `no_fingerprint`: a well-formed LexPin that carries no `#q=`;
 * - `not_a_lexpin`: a string that starts as a LexPin does (a jurisdiction and `:`, or with an `@`, a `/` or a `#` in it)
 *   and is not well formed for another reason than its fingerprint; the reader's error and where it is go with it
 *   (LEXPIN-4-18);
 * - `not_a_fingerprint`: any other string: neither a fingerprint (the words, `:` and 16 characters 0-9 and a-f, with or
 *   without `#q=` before them) nor a LexPin, or a LexPin whose only fault is its fingerprint.
 */
export const QUOTE_COMPARE_ERRORS = Object.freeze(['no_fingerprint', 'not_a_lexpin', 'not_a_fingerprint'] as const);
export type QuoteCompareError = (typeof QUOTE_COMPARE_ERRORS)[number];

/** What a string names to compare with: its fingerprint (the words and the digest, and how a LexPin writes them after `#q=`), or why it names none. */
export type FingerprintNamed =
  | { readonly ok: true; readonly words: QuoteWords; readonly digest: string; readonly quote: string }
  | { readonly ok: false; readonly error: 'no_fingerprint' | 'not_a_fingerprint' }
  | { readonly ok: false; readonly error: 'not_a_lexpin'; readonly lexpinError: LegalRefError; readonly at: string };

const named = (q: QuotePart): FingerprintNamed => ({ ok: true, words: q.words, digest: q.digest, quote: formatQuotePart(q) });

/** The start of a LexPin: a jurisdiction and `:` (LEXPIN-4-04's shape), or any of the separators that follow it. */
const LEXPIN_LIKE = /^(?:[a-z]{2}(?:-[a-z0-9]{1,3})?|int):|[@/#]/;

/** The fingerprint a string names: the words and a digest (`the..person:...`), `#q=` and those, or a LexPin that ends in one. */
export function fingerprintNamedBy(against: string): FingerprintNamed {
  const s = against.trim();
  const marked = s.startsWith(QUOTE_DIGEST_ALGORITHM.marker);
  const bare = parseQuotePart(marked ? s.slice(QUOTE_DIGEST_ALGORITHM.marker.length) : s);
  if (bare.ok) return named(bare.quote);
  if (marked || !s.includes(':') || !LEXPIN_LIKE.test(s)) return { ok: false, error: 'not_a_fingerprint' };
  const parsed = parseLegalRef(s);
  if (!parsed.ok) {
    return parsed.error === 'digest' ? { ok: false, error: 'not_a_fingerprint' } : { ok: false, error: 'not_a_lexpin', lexpinError: parsed.error, at: parsed.at };
  }
  const { quoteWords, quoteDigest } = parsed.ref;
  return quoteWords === undefined || quoteDigest === undefined ? { ok: false, error: 'no_fingerprint' } : named({ words: quoteWords, digest: quoteDigest });
}

export type QuoteComparison =
  | { readonly ok: true; readonly match: boolean; readonly expected: string; readonly fingerprint: QuoteFingerprint }
  | ({ readonly fingerprint: QuoteFingerprint } & Extract<FingerprintNamed, { ok: false }>);

/**
 * Are these the words a fingerprint was made from? `against` is a fingerprint (`the..person:a6a42e7a798b2e7e` or
 * `#q=the..person:a6a42e7a798b2e7e`) or a LexPin that ends in one. A match says the normalised words are the same (the
 * first and last words and the digest); `expected` is what `against` carries after `#q=`. It does not say the words are
 * at the place the LexPin names (that is the check of clause 6.3). Throws as `quoteFingerprint` does.
 */
export async function compareQuote(text: string, against: string): Promise<QuoteComparison> {
  const fingerprint = await quoteFingerprint(text);
  const n = fingerprintNamedBy(against);
  if (!n.ok) return { ...n, fingerprint };
  const match = n.digest === fingerprint.digest && n.words.first === fingerprint.words.first && n.words.last === fingerprint.words.last;
  return { ok: true, match, expected: n.quote, fingerprint };
}
