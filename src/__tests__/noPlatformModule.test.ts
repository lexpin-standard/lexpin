/**
 * THE MAIN ENTRY LOADS NO PLATFORM MODULE, so a checker that runs in a browser can read and write references.
 *
 * The grammar (`legalRef.ts`), the entry (`index.ts`) and the official ids of an EU act (`euOfficialIds.ts`) import
 * nothing but each other. The quote digest needs the platform's SHA-256, so it is an entry of its own.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';

const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
/** Every module a file names in an `import` or an `export ... from`. */
const importsOf = (file: string): string[] =>
  [...fs.readFileSync(path.join(SRC, file), 'utf8').matchAll(/^\s*(?:import|export)\s[^;]*?from\s+'([^']+)'/gm)].map((m) => m[1]!);

describe('what each source file loads', () => {
  it('the grammar loads nothing', () => {
    expect(importsOf('legalRef.ts')).toEqual([]);
  });

  it('the entry loads the grammar only', () => {
    expect(importsOf('index.ts')).toEqual(['./legalRef.js']);
  });

  it('the official ids load the grammar only', () => {
    expect(importsOf('euOfficialIds.ts')).toEqual(['./legalRef.js']);
  });

  it('the citation reader loads the grammar only: an entry of its own, so a checker that only reads references never loads it', () => {
    expect(importsOf('cite.ts')).toEqual(['./legalRef.js']);
  });

  it('the check of a place loads the grammar only: the caller\'s library gives the texts, so it reads no file', () => {
    expect(importsOf('check.ts')).toEqual(['./legalRef.js']);
  });

  it('the quote digest loads the platform\'s hash and the grammar: an entry of its own', () => {
    expect(importsOf('quoteDigest.ts')).toEqual(['node:crypto', './legalRef.js']);
  });

  it('the address of a check loads nothing: an entry of its own', () => {
    expect(importsOf('link.ts')).toEqual([]);
  });

  it('the package has these seven source files and no other', () => {
    expect(fs.readdirSync(SRC).filter((name) => name.endsWith('.ts')).sort()).toEqual(['check.ts', 'cite.ts', 'euOfficialIds.ts', 'index.ts', 'legalRef.ts', 'link.ts', 'quoteDigest.ts']);
  });

  it('the package states no runtime dependency', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(SRC, '../package.json'), 'utf8')) as { dependencies?: Record<string, string> };
    expect(pkg.dependencies ?? {}).toEqual({});
  });
});
