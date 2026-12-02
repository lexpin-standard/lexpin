/**
 * THE OFFICIAL IDS OF AN ACT OF THE EU LEGISLATOR, FROM ITS KEY (`../euOfficialIds.ts`; LexPin v0, LEXPIN-5-04).
 */
import { describe, it, expect } from 'vitest';
import { celexOf, eliOf } from '../euOfficialIds.js';

describe('the ELI and the CELEX number of an act, from its key', () => {
  it.each([
    ['eu:dir.2006.112', 'http://data.europa.eu/eli/dir/2006/112/oj', '32006L0112'],
    ['eu:reg-impl.2011.282', 'http://data.europa.eu/eli/reg_impl/2011/282/oj', '32011R0282'],
    ['eu:reg.2018.302', 'http://data.europa.eu/eli/reg/2018/302/oj', '32018R0302'],
  ])('%s', (work, eli, celex) => {
    expect(eliOf(work)).toBe(eli);
    expect(celexOf(work)).toBe(celex);
    expect(celexOf(work, 'orig')).toBe(celex);
  });

  it('with an edition day: the consolidated text of that day', () => {
    expect(celexOf('eu:dir.2006.112', '2025-04-14')).toBe('02006L0112-20250414');
    expect(celexOf('eu:dir.2006.112', '14-04-2025')).toBeNull();
  });

  it('null for anything else: an act of a State, a code cited by a name, a guidance document', () => {
    for (const work of ['pt:lei.2023.87', 'pt:civa', 'eu:ec-notes.2015.1', 'eu:cjeu.2014.97', 'eu']) {
      expect(eliOf(work), work).toBeNull();
      expect(celexOf(work), work).toBeNull();
    }
  });
});
