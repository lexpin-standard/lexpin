/**
 * THE OFFICIAL IDS OF AN ACT OF THE EU LEGISLATOR, DERIVED FROM ITS KEY (LexPin v0, LEXPIN-5-04).
 *
 * `eu:dir.2006.112` gives the ELI `http://data.europa.eu/eli/dir/2006/112/oj` and the CELEX number `32006L0112`; with
 * an edition day, the consolidated text `02006L0112-20250414`. Never typed a second time. The kinds: `dir`, `reg`,
 * `reg-impl`, `dec`, `dec-impl`.
 *
 * Pure: the key in, the id out. No register row and no file is read, so a checker that holds no register can still
 * compare a reference with an act's official id and with the id of a consolidated text.
 */
import { parseLegalActKey } from './legalRef.js';

/**
 * The five kinds of act the rule knows, with the letter CELEX gives the kind and the word ELI gives it. A Decision and
 * an Implementing Decision share the letter `D` (a measure under Directive 2006/112/EC Art. 395 is a Council
 * Implementing Decision; its kind is `dec-impl`).
 */
const EU_CELEX_TYPE: Readonly<Record<string, string>> = Object.freeze({ dir: 'L', reg: 'R', 'reg-impl': 'R', dec: 'D', 'dec-impl': 'D' });
const EU_ELI_TYPE: Readonly<Record<string, string>> = Object.freeze({
  dir: 'dir', reg: 'reg', 'reg-impl': 'reg_impl', dec: 'dec', 'dec-impl': 'dec_impl',
});

function euLegislationKey(work: string): { kind: string; year: number; number: number } | null {
  const [jur, act, ...more] = work.split(':');
  if (jur !== 'eu' || act === undefined || more.length > 0) return null;
  const key = parseLegalActKey(act);
  if (key === null || key.form !== 'numbered' || key.extra !== undefined || !/^[0-9]{1,4}$/.test(key.id)) return null;
  if (!(key.kind in EU_CELEX_TYPE)) return null;
  return { kind: key.kind, year: key.year, number: Number(key.id) };
}

/**
 * The CELEX number of a Directive, a Regulation or a Decision of the European Union, from its key. With no edition or `orig`: the
 * act as published, sector 3 (`32006L0112`). With a day: the consolidated text of that day, sector 0
 * (`02006L0112-20250414`). Null for anything else: an act of a State, a guidance document.
 *
 * THE ONE PLACE that turns an edition into the CELEX number of a consolidated text.
 */
export function celexOf(work: string, edition?: string): string | null {
  const key = euLegislationKey(work);
  if (key === null) return null;
  const body = `${key.year}${EU_CELEX_TYPE[key.kind]}${String(key.number).padStart(4, '0')}`;
  if (edition === undefined || edition === 'orig') return `3${body}`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(edition)) return null;
  return `0${body}-${edition.replace(/-/g, '')}`;
}

/** The ELI of a Directive, a Regulation or a Decision of the European Union as published, from its key. Null for anything else. */
export function eliOf(work: string): string | null {
  const key = euLegislationKey(work);
  if (key === null) return null;
  return `http://data.europa.eu/eli/${EU_ELI_TYPE[key.kind]}/${key.year}/${key.number}/oj`;
}
