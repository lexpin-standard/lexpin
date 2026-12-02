/**
 * LexPin v0, step 1: the reference string for a place in a legal text. The grammar, the two functions that read and
 * write the string, the label rule and the act key (`./legalRef.ts`). No platform module is loaded, so this entry
 * runs in a browser.
 *
 * Two more entries, each apart for a reason:
 *   `@lexpin-standard/lexpin/eu-official-ids`  the ELI and the CELEX number of an act of the EU legislator, from its key;
 *   `@lexpin-standard/lexpin/quote-digest`     the digest after `#q=` (it needs the platform's SHA-256).
 * The conformance vectors are data: `@lexpin-standard/lexpin/vectors` (`vectors/legal-reference-vectors.json`).
 */
export * from './legalRef.js';
