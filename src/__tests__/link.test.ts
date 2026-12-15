/**
 * THE ADDRESS OF THE CHECK OF ONE STRING (`../link.ts`): every string reads back to itself, a LexPin stays readable,
 * and an address that names no string gives none.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';
import { LEXPIN_CHECK_ORIGIN, REF_PARAM, linkOf, refParamOf } from '../link.js';

const VECTORS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vectors/legal-reference-vectors.json'), 'utf8')) as { valid: Array<{ ref: string }> };

describe('the address of the check of one string', () => {
  it('every valid vector, and strings with `#q=`, `+`, `&`, `%` and spaces, read back to the string', () => {
    for (const v of [...VECTORS.valid.map((x) => x.ref), 'pt:civa@2026-05-20/art_6#q=sha256:abc+def', '  eu:dir.2006.112@2025-04-14/art_2  ', 'a&b%c d', 'Art. 53.º, n.º 2, CIVA']) {
      const link = linkOf(LEXPIN_CHECK_ORIGIN, v);
      expect(link.startsWith(`${LEXPIN_CHECK_ORIGIN}?${REF_PARAM}=`), v).toBe(true);
      expect(refParamOf(new URL(link).search), v).toBe(v.trim());
    }
  });

  it('a LexPin stays readable; only `%`, `&`, `#`, `+`, white space and what is outside ASCII are escaped', () => {
    expect(linkOf(LEXPIN_CHECK_ORIGIN, 'eu:dir.2006.112@2025-04-14/art_2/par_1')).toBe('https://lexpin.org/?ref=eu:dir.2006.112@2025-04-14/art_2/par_1');
    expect(linkOf('', 'pt:civa@2026-05-20/art_6!a-contrario')).toBe('?ref=pt:civa@2026-05-20/art_6!a-contrario');
    expect(linkOf('', 'pt:civa@2026-05-20/art_6#q=sha256:abc+def')).toBe('?ref=pt:civa@2026-05-20/art_6%23q=sha256:abc%2Bdef');
    expect(linkOf('', 'a&b%c d')).toBe('?ref=a%26b%25c%20d');
  });

  it('a word outside ASCII is percent-encoded, so the address is a URI (LEXPIN-4-17), and reads back to the string', () => {
    const v = 'pt:civa@2026-05-20/art_6/par_6#q=não..imposto:3d2f294cd76009ca';
    const link = linkOf(LEXPIN_CHECK_ORIGIN, v);
    expect(link).toBe('https://lexpin.org/?ref=pt:civa@2026-05-20/art_6/par_6%23q=n%C3%A3o..imposto:3d2f294cd76009ca');
    expect(/^[\x21-\x7e]+$/.test(link)).toBe(true);
    expect(refParamOf(new URL(link).search)).toBe(v);
    expect(refParamOf(new URL(linkOf(LEXPIN_CHECK_ORIGIN, 'Art. 53.º, n.º 2, CIVA')).search)).toBe('Art. 53.º, n.º 2, CIVA');
  });

  it('an address that names no string gives none', () => {
    expect([refParamOf(''), refParamOf('?ref='), refParamOf('?ref=%20'), refParamOf('?other=eu:dir.2006.112')]).toEqual([null, null, null, null]);
    expect(refParamOf('?ref=eu:dir.2006.112@2025-04-14&x=1')).toBe('eu:dir.2006.112@2025-04-14');
  });
});
