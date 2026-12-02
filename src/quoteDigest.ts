/**
 * THE DIGEST A REFERENCE CARRIES AFTER `#q=`: the first 16 hexadecimal characters of the SHA-256 of the exact words,
 * normalised (`normaliseQuoteText`). Derived from the words, never stored in their place.
 *
 * In its own file because it needs a hash function of the platform (`node:crypto`). The grammar of the reference
 * string (`legalRef.ts`) needs no platform module, so a checker that runs in a browser can read and write references;
 * `__tests__/noPlatformModule.test.ts` holds that.
 */
import { createHash } from 'node:crypto';
import { normaliseQuoteText } from './legalRef.js';

export function quoteDigest(exact: string): string {
  return createHash('sha256').update(normaliseQuoteText(exact), 'utf8').digest('hex').slice(0, 16);
}
