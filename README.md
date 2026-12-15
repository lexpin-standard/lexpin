# LexPin: the reference string for a place in a legal text

LexPin is one string that names a place in a legal text: the jurisdiction, the act, the edition, the language, the
article and what is inside it, and, where exact words matter, the first and the last word of a quote with its digest
(`#q=the..person:a6a42e7a798b2e7e`). Every LexPin names its edition:
the day its text states for itself, or `orig` for the text as first published. Laws change, so a place with no
edition names no words (since 0.2.0).

```
pt:civa@2026-05-20/anx_lista-i/pnt_2.27          Portugal's VAT code, Lista I, item 2.27, the edition of 20 May 2026
eu:dir.2006.112@2025-04-14/art_54/par_1/sub_2    Directive 2006/112/EC, Article 54(1), second subparagraph
ie:act.2010.31@2026-01-01/anx_2/par_9            Ireland's Act number 31 of 2010, Schedule 2, paragraph 9, revised to 1 January 2026
```

The spec, its registers of acts and the list of the evidence they cite are in this repository (`spec/`) and on
https://lexpin.org/spec/ ; https://lexpin.org checks one string. The text is under CC BY 4.0
(`LICENSE-CC-BY-4.0`), the code and the vectors under the Apache License 2.0 (`LICENSE`).

Install it from npm: `npm install @lexpin-standard/lexpin`. Version 0.5.0, the first on npm, was published by hand from
its tag. Each later version is published from its tag of this repository by the workflow
`.github/workflows/publish.yml`, with npm's trusted publishing: npm shows the run that built it (its provenance). A tag
of this repository installs the same code: `npm install github:lexpin-standard/lexpin#v0.7.0` (npm builds it on
install). It needs Node 20.19 or later.

This package is the reference implementation of **step 1 of LexPin v0**: the string itself. It reads a string into
its parts, writes the parts back to the one string, and refuses a string that is not well formed, with the name of
the error. It does not know which acts exist. That is step 2, the registers.

It has no runtime dependency.

## What is in it

| Entry | What it gives |
|---|---|
| `@lexpin-standard/lexpin` | `parseLegalRef`, `formatLegalRef`, `parseLegalPath` (a path alone, `art_256/par_ii`: clause 4's segments), `parseLegalWork` (an act key alone, `pt:civa`: it names an act, and is no reference), `parseLegalActKey`, `formatLegalActKey`, `legalRefLabel` (a printed label to its one written form), `legalRefWork`, and the closed lists (`LEGAL_REF_KINDS`, `LEGAL_REF_ERRORS`, `LEGAL_REF_READINGS`). The quote (LexPin v0, clause 4.7, as of 13 December 2026): `normaliseQuoteText` (the loose rule of LEXPIN-4-16: the Latin ligatures and the full-width forms folded, then NFC; lower case; one form for each quotation mark, apostrophe and dash; no white space next to punctuation; nothing before the first word or after the last. Superscripts, ordinal marks and accents stay: `§ 107³` is not `§ 1073`), its lists (`WHITE_SPACE`, `SINGLE_MARKS`, `QUOTATION_MARKS`, `DASHES`, `LIGATURES_AND_FULL_WIDTH`, and `UNICODE_17_ADDED`: the letters, marks, digits, punctuation and lower-case letters Unicode 17.0.0 adds over 16.0.0; NFC and Final_Sigma stay the engine's, so on an engine of 16.0.0 a text with a code point new in 17.0.0 can still normalise otherwise), `quoteWordsOf` (the first and the last word of a quote; null for one with no word), `parseQuotePart` and `formatQuotePart` (what follows `#q=`: `first..last:digest`, or `word:digest`; a parsed reference holds them as `quoteWords` and `quoteDigest`), `readQuoteWord` (a word as a reference carries it, in UTF-8; a percent-encoded word is decoded first), `countQuote` (how often a quote is in a text, at whole words) and `findQuoteIn` (a quote found in a text by its words and digest alone, with the platform's hash passed in). It loads no platform module, so it runs in a browser. |
| `@lexpin-standard/lexpin/eu-official-ids` | `eliOf` and `celexOf`: the ELI and the CELEX number of a Directive, a Regulation or a Decision of the European Union, from its key. |
| `@lexpin-standard/lexpin/quote-digest` | `quoteDigest`: the 16 characters of the digest of a quote. `quotePartOf`: what a reference carries after `#q=` for some words (`the..person:a6a42e7a798b2e7e`), or null for words with no word. `findQuote`: the words a reference's `#q=` names, found in the text of its place by the reference alone (LEXPIN-6-04 b): `once` with the words, `none` or `several`. `digestOfNormalised`: the digest of words already normalised. It needs Node's SHA-256 (`node:crypto`), so it is an entry of its own. |
| `@lexpin-standard/lexpin/fingerprint` | `quoteFingerprint`: the same digest in a browser or in Node, with the words as hashed, their first and last word, what a LexPin carries after `#q=` (`quote`, `fragment`), and the id of the algorithm that made them (`QUOTE_DIGEST_ALGORITHM`, `lexpin-q1`, with its steps; its rule changed with the spec's text of 15 December 2026, the first to publish it, so a `#q=` written before, a digest alone, is not one now). Words with no word in them throw `QuoteHasNoWordError`. `isQuoteDigest`: is a string the 16 characters of a digest? `compareQuote`: are these the words a fingerprint (`the..person:a6a42e7a798b2e7e`, `#q=the..person:a6a42e7a798b2e7e`) or a LexPin that ends in one was made from? Where there is none to compare with, `QUOTE_COMPARE_ERRORS` names the fault where it lies: `no_fingerprint` (a LexPin with no `#q=`), `not_a_lexpin` (with the reader's error and where it is), `not_a_fingerprint` (a digest alone among them). A match says the words are the same; whether they are at the place is the check's (clause 6.3). A later algorithm takes the next number, `lexpin-q2`, written `#q2=`; this version reads `#q=` only. It uses the Web Crypto API (`crypto.subtle`), which a browser gives a secure page only (https, or a page of your own machine) and Node from version 19; with none it throws `NoWebCryptoError` (in an older Node, `quoteDigest` makes the same digest). It loads no platform module. |
| `@lexpin-standard/lexpin/cite` | `readCitations`: a text in, each citation it prints out, with its LexPin references or the reason it gives none (`CITATION_REASONS`). It reads the Portuguese and the English forms of a citation, in either order, and the Spanish, Irish, Polish, German, Maltese, Dutch, Italian and French ones («art. 53.º, n.º 2, do CIVA», «a alínea a) do n.º 2 do artigo 53.º», «point (a) of Article 2(1) of Directive 2006/112/EC», «au a du 1° du II de l'article 1517 du code général des impôts»), whatever the case, the full stops, the ordinal marks and the spaces. The caller passes the names and the kinds of act as data: the reader does not know which acts exist, and it never guesses (a year of two digits is refused unless the kind's data says how to read it). The words of a citation never say which text they mean, so the caller names the edition (`editionOf`, the edition in force on its document's day); with none, a citation gives the places it read (`edition_needed`, `places`) and no reference. Not read yet: the other languages' forms, an article inside an annex, a número and an alínea after commas with no word. It loads no platform module. |
| `@lexpin-standard/lexpin/check` | `placeTextOf`, `quoteAtPlace` and `quoteFoundAtPlace`: the check of LexPin v0, clause 6. A reference in, the words of the place it names out (or the reason there are none, `PLACE_TEXT_ERRORS`, in the order the check refuses), how often a quote is there (at whole words; for a reference with `#q=`, with `sameWords`: whether the quote's first and last words are the reference's), and the quote found from the reference alone (`quoteFoundAtPlace`, with the platform's hash passed in: `once` with the words, `none` or `several`). Given a day (`{ on: '2026-06-01' }`), it also says whether the edition was the act's text in force that day, by the edition's in-force period (`inForceOn`; `edition_not_in_force`, `in_force_not_known`), and names the period it used. The caller passes a library (`PlaceLibrary`): the kinds of act of each jurisdiction, the editions of each act and their texts, in one of four forms (`eu_articles`, `pt_civa_entries`, `path_entries`, `whole`). A text of the form `eu_articles` whose act prints one annex and no number for it keeps that annex as `annex`: its place is `anx_1`, a counted label (LEXPIN-4-13). `path_entries` is the entries form of no one act: each entry is keyed by its place written as a LexPin path (`art_256/par_ii/pnt_3`), so its keys need no grammar of their own. Its entries are read in the order their keys are written (the act's order: a JSON reader that loses the order of an object's keys cannot bind it); where some parts of a kind are entries under a place, every part of that kind there must be one, or that place is listed in `partsNotAllKeyed` (a label not found under it then stops the narrowing, never refused); two parts under one place that print the same label are neither keyed, as the label does not tell them apart. An entry may also hold the words that follow its parts and belong to it, not to its last part (`after`, absent when there are none: in France, the alinéas after the last term of a list that the State's drafting guide ties to the place above); and words of a place printed between two of its parts (a part not keyed) are the `before` of the part that follows them, in the place's text and never in that part's. A part not keyed that comes before every keyed part has its words with the place's own words; one that comes after them, in the place's `after`, ahead of the words that follow its parts. A `before` is held by the entry of the part that follows: a part that has no entry of its own (a place passed through) is given one, with empty words, to hold it. A place's text is its own words, then each of its parts' texts (the part's `before`, then the part's own text), the parts in the order of their first keys, then its `after`. The form `pt_civa_entries` is informative: it is the first resolver's own parse of Portugal's VAT Code (keys such as `art53.n2.a`, `art9.27`, `lista_I.2.27`), which no specification defines; another resolver binds `whole`, `eu_articles` or `path_entries`. An edition that holds only some places of an act states them, each held whole (`holdsOnlyPlaces`: at least one, each a path with no range and a place its text has, not with `holdsOnly`; else the check throws a `TypeError`), and a path that is not one of them nor inside one (the act as a whole, a place that holds one, a range) is `place_not_on_disk`, never `place_not_in_text`. A container the held places do not write is left out of the path first (an article numbered across the act may be written with its chapter, LEXPIN-4-14), and the container is not checked (`narrowedBy` 0). It reads no file and loads no platform module. |
| `@lexpin-standard/lexpin/link` | `linkOf`, `refParamOf` and `LEXPIN_CHECK_ORIGIN`: the address of the LexPin site's check of one string (`https://lexpin.org/?ref=eu:dir.2006.112@2025-04-14/art_2`), and the string an address names. Only `%`, `&`, `#`, `+` and white space are escaped. Not part of the string's grammar. |
| `@lexpin-standard/lexpin/vectors` | The conformance vectors, as data: `vectors/legal-reference-vectors.json`. |
| `@lexpin-standard/lexpin/citation-vectors` | The vectors of the citation reader, as data: `vectors/citation-vectors.json` (format `lexpin-citation-vectors/v0`). |
| `@lexpin-standard/lexpin/in-force-vectors` | The vectors of the check with a day (LEXPIN-6-05), as data: `vectors/in-force-vectors.json` (format `lexpin-in-force-vectors/v0`): an in-force period and a day in, the answer out. |

```ts
import { parseLegalRef, formatLegalRef } from '@lexpin-standard/lexpin';

const parsed = parseLegalRef('eu:dir.2006.112@2025-04-14/art_54/par_1/sub_2');
if (parsed.ok) {
  parsed.ref.jur;                 // 'eu'
  parsed.ref.act;                 // 'dir.2006.112'
  parsed.ref.path[0];             // { kind: 'art', label: '54' }
  formatLegalRef(parsed.ref);     // the same string back
} else {
  parsed.error;                   // one name of LEGAL_REF_ERRORS
}
```

## The conformance vectors

`vectors/legal-reference-vectors.json` is a file of inputs with the one right answer for each, in no programming
language: strings that are valid with their parts, strings that are not with the error each gives, strings whose quote words come
percent-encoded with the one spelling each reads as, printed labels with their written form, quotes with their
normalised form, their digest and what a reference carries after `#q=`, act keys with their parts. An implementation in any language
conforms to step 1 when it gives each answer of the file.

One list of the file, `unknown_act_kinds`, needs the registers of step 2: each of its strings is well formed, and a
resolver that holds the registers refuses it.

`vectors/in-force-vectors.json` holds the check with a day: an edition's in-force period and a day in, one of
`in_force`, `edition_not_in_force` and `in_force_not_known` out, or the day refused when it is no calendar day. A
period is certain up to its check day (`checkedOn`, LEXPIN-5-03) and no further: a last day not after it is final, a
last day after it, or no check day, leaves a later day `in_force_not_known`; a judgment's period needs no check
(`needsNoCheck`).

## Build and test

```bash
npm ci
npm run build     # TypeScript to dist/
npm test          # the vectors, and what each source file loads
```

The package compiles with `module: NodeNext`, and that is deliberate. A program that compiles with NodeNext runs
the emitted JavaScript on plain Node ESM, where a relative import must carry its file extension. Under "bundler"
resolution TypeScript accepts `import './x'` and emits it unchanged: it compiles, it passes every test, and then it
fails when the program starts. Compiled this way, a relative import with no file extension is a build error here.

A program that imports the package reads `dist/`. After a change to `src/`, build again.
