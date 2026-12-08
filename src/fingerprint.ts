/**
 * THE FINGERPRINT OF A QUOTE, IN A BROWSER OR IN NODE: the exact words in; the 16 characters after `#q=` out, with the
 * algorithm that made them (LexPin v0, clause 4.7); and the compare of the words with a fingerprint a LexPin carries.
 *
 * `quoteDigest` (`./quoteDigest.ts`) makes the same 16 characters through Node's own crypto module, synchronously. This
 * entry loads no platform module: it asks the Web Crypto API (`globalThis.crypto.subtle`), which every browser gives a
 * secure page (https, or a page of the reader's own machine) and Node gives from version 19. So a page and a program
 * make a fingerprint with one function. `__tests__/fingerprint.test.ts` holds that the two give the same characters.
 *
 * Kept out of the grammar file (`./legalRef.ts`) on purpose: the OBT receipt rules bundle the grammar and pin the
 * package's tag, so this entry adds to the package without moving either.
 */
import { normaliseQuoteText, parseLegalRef, type LegalRefError } from './legalRef.js';

/**
 * THE ALGORITHM `#q=` NAMES (LEXPIN-4-16, LEXPIN-4-17), with its id. The id never moves: a later algorithm takes the
 * next number (`lexpin-q2`, written `#q2=`; `#q1=` is never written), so a `#q=` written today means this algorithm in
 * every version of LexPin. A tool that shows a fingerprint names it by this id. White space is the 25 code points the
 * steps list: what ECMAScript's `\s` matches since its edition of 2016 (the normalisation's `\s`); the test holds the two
 * equal on the engine it runs on.
 */
export const QUOTE_DIGEST_ALGORITHM = Object.freeze({
  id: 'lexpin-q1',
  marker: '#q=',
  clauses: Object.freeze(['LEXPIN-4-16', 'LEXPIN-4-17'] as const),
  steps: Object.freeze([
    'Unicode NFC',
    'each run of white space (U+0009 to U+000D, U+0020, U+00A0, U+1680, U+2000 to U+200A, U+2028, U+2029, U+202F, U+205F, U+3000, U+FEFF) to one space U+0020',
    'no space at the start or the end',
    'SHA-256 of the UTF-8 bytes (a lone surrogate, which has no UTF-8 form, as U+FFFD)',
    'the first 16 lower-case hexadecimal characters',
  ] as const),
} as const);

/** The 16 characters a reference carries after `#q=` (LEXPIN-4-17): the grammar's own form; the test holds the grammar to it. */
const DIGEST = /^[0-9a-f]{16}$/;

/** Is this the 16 characters a reference carries after `#q=`? Lower case only, as the grammar. */
export function isQuoteDigest(s: string): boolean {
  return DIGEST.test(s);
}

/** The fingerprint of some words, and how it was made. */
export interface QuoteFingerprint {
  /** The algorithm's id (`QUOTE_DIGEST_ALGORITHM`): the one `#q=` names. */
  readonly algorithm: typeof QUOTE_DIGEST_ALGORITHM.id;
  /** The words as they were hashed (LEXPIN-4-16). Two texts with the same normalised words have one fingerprint. */
  readonly normalised: string;
  /** The 16 lower-case hexadecimal characters (LEXPIN-4-17). */
  readonly digest: string;
  /** What a LexPin carries at its end: `#q=` and the digest. */
  readonly fragment: string;
}

/** Thrown where the platform gives no SHA-256 to this code: a browser page that is not secure (plain http), or Node before 19. */
export class NoWebCryptoError extends Error {
  constructor() {
    super('no Web Crypto here (globalThis.crypto.subtle): a browser gives it only to a secure page (https, or a page of your own machine), and Node from version 19; in an older Node, quoteDigest of @lexpin-standard/lexpin/quote-digest makes the same digest');
    this.name = 'NoWebCryptoError';
  }
}

const HEX = (bytes: Uint8Array): string => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

/** The fingerprint of the exact words (LEXPIN-4-16, LEXPIN-4-17). Throws `NoWebCryptoError` where there is no SHA-256. */
export async function quoteFingerprint(text: string): Promise<QuoteFingerprint> {
  const subtle = (globalThis as { crypto?: { subtle?: SubtleCrypto } }).crypto?.subtle;
  if (subtle === undefined) throw new NoWebCryptoError();
  const normalised = normaliseQuoteText(text);
  const hash = new Uint8Array(await subtle.digest('SHA-256', new TextEncoder().encode(normalised)));
  const digest = HEX(hash.subarray(0, 8));
  return { algorithm: QUOTE_DIGEST_ALGORITHM.id, normalised, digest, fragment: `${QUOTE_DIGEST_ALGORITHM.marker}${digest}` };
}

/**
 * Why there is no fingerprint to compare with, the fault named where it lies (one for each string):
 * - `no_fingerprint`: a well-formed LexPin that carries no `#q=`;
 * - `not_a_lexpin`: a string with a `:` (so meant as a LexPin) that is not well formed for another reason than its
 *   fingerprint; the reader's error and where it is go with it (LEXPIN-4-18);
 * - `not_a_fingerprint`: any other string: neither a fingerprint (16 characters 0-9 and a-f, lower case, with or
 *   without `#q=` before them) nor a LexPin, or a LexPin whose only fault is its fingerprint.
 */
export const QUOTE_COMPARE_ERRORS = Object.freeze(['no_fingerprint', 'not_a_lexpin', 'not_a_fingerprint'] as const);
export type QuoteCompareError = (typeof QUOTE_COMPARE_ERRORS)[number];

/** What a string names to compare with: its fingerprint, or why it names none. */
export type FingerprintNamed =
  | { readonly ok: true; readonly digest: string }
  | { readonly ok: false; readonly error: 'no_fingerprint' | 'not_a_fingerprint' }
  | { readonly ok: false; readonly error: 'not_a_lexpin'; readonly lexpinError: LegalRefError; readonly at: string };

/** The fingerprint a string names: a bare digest, `#q=` and a digest, or a LexPin that ends in one. */
export function fingerprintNamedBy(against: string): FingerprintNamed {
  const s = against.trim();
  if (isQuoteDigest(s)) return { ok: true, digest: s };
  if (s.startsWith(QUOTE_DIGEST_ALGORITHM.marker)) {
    const d = s.slice(QUOTE_DIGEST_ALGORITHM.marker.length);
    return isQuoteDigest(d) ? { ok: true, digest: d } : { ok: false, error: 'not_a_fingerprint' };
  }
  if (!s.includes(':')) return { ok: false, error: 'not_a_fingerprint' };
  const parsed = parseLegalRef(s);
  if (!parsed.ok) {
    return parsed.error === 'digest' ? { ok: false, error: 'not_a_fingerprint' } : { ok: false, error: 'not_a_lexpin', lexpinError: parsed.error, at: parsed.at };
  }
  return parsed.ref.quoteDigest === undefined ? { ok: false, error: 'no_fingerprint' } : { ok: true, digest: parsed.ref.quoteDigest };
}

export type QuoteComparison =
  | { readonly ok: true; readonly match: boolean; readonly expected: string; readonly fingerprint: QuoteFingerprint }
  | ({ readonly fingerprint: QuoteFingerprint } & Extract<FingerprintNamed, { ok: false }>);

/**
 * Are these the words a fingerprint was made from? `against` is a fingerprint (`49f8bcb1cb1a761c` or
 * `#q=49f8bcb1cb1a761c`) or a LexPin that ends in one. A match says the normalised words are the same; it does not
 * say the words are at the place the LexPin names (that is the check of clause 6.3).
 */
export async function compareQuote(text: string, against: string): Promise<QuoteComparison> {
  const fingerprint = await quoteFingerprint(text);
  const named = fingerprintNamedBy(against);
  if (!named.ok) return { ...named, fingerprint };
  return { ok: true, match: named.digest === fingerprint.digest, expected: named.digest, fingerprint };
}
