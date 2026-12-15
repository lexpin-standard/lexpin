/**
 * THE ADDRESS OF THE CHECK OF ONE STRING on the LexPin site: `https://lexpin.org/?ref=eu:dir.2006.112@2025-04-14/art_2`. It is
 * not part of the string's grammar. Another site that links a LexPin to its check writes the address by this rule,
 * and the site reads the string back by it.
 *
 * Only what a query cannot hold as it is gets escaped: `%`, `&`, `#`, `+`, white space and each character outside
 * ASCII. So a LexPin stays readable in the address (`?ref=pt:civa/art_6!a-contrario`), a digest's `#q=` is `%23q=`, and
 * a word of a quote outside ASCII is percent-encoded, as LEXPIN-4-17 asks of a reference in a URI (`não` is
 * `n%C3%A3o`). No platform module is loaded: `URLSearchParams` is the browser's and Node's own.
 */

/** Where the LexPin site is served. */
export const LEXPIN_CHECK_ORIGIN = 'https://lexpin.org/';

/** The query parameter that names the string to check. */
export const REF_PARAM = 'ref';

/** The string an address's query asks the site to check (its `?ref=`), or null when it names none. */
export function refParamOf(search: string): string | null {
  const v = new URLSearchParams(search).get(REF_PARAM);
  return v === null || v.trim() === '' ? null : v;
}

/**
 * The address of the check of one string, from an origin (`LEXPIN_CHECK_ORIGIN`, or `''` for a link within the site):
 * the string with white space at its ends taken away, and only `%`, `&`, `#`, `+`, white space and each character
 * outside ASCII escaped (a lone surrogate, which has no UTF-8 form, as U+FFFD). `refParamOf` reads it back to the same
 * string.
 */
export function linkOf(origin: string, value: string): string {
  return `${origin}?${REF_PARAM}=${value.trim().replace(/[%&#+\s]|[^\x00-\x7f]/gu, escapeOne)}`;
}

function escapeOne(c: string): string {
  try {
    return encodeURIComponent(c);
  } catch {
    return '%EF%BF%BD';
  }
}
