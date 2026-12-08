/**
 * THE CHECK WITH A DAY, held to its conformance vectors (`../../vectors/in-force-vectors.json`, LexPin v0 Annex B):
 * for each case, the in-force period of an edition and a day in, the answer of LEXPIN-6-05 out, or the day refused.
 * The file is the standard's; this test holds the implementation (`inForceOn`) to every case, and the file to every
 * answer the check can give.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';
import { inForceOn, type InForcePeriod } from '../check.js';

interface Case { period: InForcePeriod | 'none' | null; day: string; answer?: string; refused?: true; note: string }
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vectors/in-force-vectors.json');
const VECTORS = JSON.parse(fs.readFileSync(FILE, 'utf8')) as { format: string; note: string; cases: Case[] };
const periodOf = (c: Case): InForcePeriod | 'none' | undefined => (c.period === null ? undefined : c.period);

describe('LexPin v0, LEXPIN-6-05: the in-force vectors', () => {
  it('the file names its format, and each case has a day and either an answer or a refusal, with a note', () => {
    expect(VECTORS.format).toBe('lexpin-in-force-vectors/v0');
    for (const c of VECTORS.cases) {
      expect(typeof c.day, c.note).toBe('string');
      expect([c.answer !== undefined, c.refused === true].filter(Boolean), c.note).toHaveLength(1);
      expect(c.note.length, c.day).toBeGreaterThan(10);
    }
  });

  it('every answer the check gives has a case, and so do a refused day and each kind of period', () => {
    expect([...new Set(VECTORS.cases.flatMap((c) => (c.answer === undefined ? [] : [c.answer])))].sort())
      .toEqual(['edition_not_in_force', 'in_force', 'in_force_not_known']);
    expect(VECTORS.cases.some((c) => c.refused === true)).toBe(true);
    const kinds = new Set(VECTORS.cases.map((c) => (c.period === null ? 'null' : c.period === 'none' ? 'none'
      : c.period.needsNoCheck === true ? 'needs-no-check'
        : c.period.to !== undefined ? (c.period.checkedOn !== undefined ? 'closed-checked' : 'closed-unchecked')
          : c.period.checkedOn !== undefined ? 'checked' : 'unchecked')));
    expect([...kinds].sort()).toEqual(['checked', 'closed-checked', 'closed-unchecked', 'needs-no-check', 'none', 'null', 'unchecked']);
  });

  for (const c of VECTORS.cases) {
    it(`${c.day}: ${c.note}`, () => {
      if (c.refused === true) expect(() => inForceOn(periodOf(c), c.day)).toThrow(/not a day/);
      else expect(inForceOn(periodOf(c), c.day)).toBe(c.answer);
    });
  }
});
