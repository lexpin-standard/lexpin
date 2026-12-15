/**
 * THE QUOTE A REFERENCE CARRIES AFTER `#q=` (LexPin v0, LEXPIN-4-16, LEXPIN-4-17): the first and the last word of the
 * exact words, normalised (`normaliseQuoteText`), then `:` and their digest, the first 16 hexadecimal characters of
 * the SHA-256 of the normalised words (`the..person:a6a42e7a798b2e7e`). Derived from the words, never stored in their
 * place. And the search for those words in a place's text by the reference alone (LEXPIN-6-04 b, `findQuote`).
 *
 * In its own file because it needs a hash function of the platform (`node:crypto`). The grammar of the reference
 * string (`legalRef.ts`) needs no platform module, so a checker that runs in a browser can read and write references;
 * `__tests__/noPlatformModule.test.ts` holds that.
 */
import { createHash } from 'node:crypto';
import { findQuoteIn, formatQuotePart, normaliseQuoteText, quoteWordsOf, type LegalRef, type QuoteFound } from './legalRef.js';

/** The 16 characters of the digest of the exact words, normalised (LEXPIN-4-17). */
export function quoteDigest(exact: string): string {
  return digestOfNormalised(normaliseQuoteText(exact));
}

/** The 16 characters of the digest of words already normalised (a part of a normalised text, as `findQuote` reads one). */
export function digestOfNormalised(normalised: string): string {
  return createHash('sha256').update(normalised, 'utf8').digest('hex').slice(0, 16);
}

/**
 * What a reference carries after `#q=` for these words (`the..person:a6a42e7a798b2e7e`; `fatura:...` for a quote of
 * one word), or null for words with no word in them (`« — »`): such a quote has no fingerprint (LEXPIN-4-16, step 5).
 */
export function quotePartOf(exact: string): string | null {
  const words = quoteWordsOf(exact);
  return words === null ? null : formatQuotePart({ words, digest: quoteDigest(exact) });
}

/**
 * The words a reference's `#q=` names, found in the text of its place by the reference alone (LEXPIN-6-04 b): once
 * (with the words, normalised), none, or more than once. Throws a `TypeError` for a reference with no `#q=`.
 */
export function findQuote(placeText: string, ref: Pick<LegalRef, 'quoteWords' | 'quoteDigest'>): QuoteFound {
  if (ref.quoteWords === undefined || ref.quoteDigest === undefined) throw new TypeError('the reference carries no #q=: there is no quote to find by it');
  return findQuoteIn(placeText, { words: ref.quoteWords, digest: ref.quoteDigest }, digestOfNormalised);
}
