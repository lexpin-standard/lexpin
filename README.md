# LexPin: the reference string for a place in a legal text

LexPin is one string that names a place in a legal text: the jurisdiction, the act, the edition, the language, the
article and what is inside it, and, where exact words matter, a digest of a quote. Every LexPin names its edition:
the day its text states for itself, or `orig` for the text as first published. Laws change, so a place with no
edition names no words (since 0.2.0).

```
pt:civa@2026-05-20/anx_lista-i/pnt_2.27          Portugal's VAT code, Lista I, item 2.27, the edition of 20 May 2026
eu:dir.2006.112@2025-04-14/art_54/par_1/sub_2    Directive 2006/112/EC, Article 54(1), second subparagraph
ie:act.2010.31@2026-01-01/anx_2/par_9            Ireland's Act number 31 of 2010, Schedule 2, paragraph 9, revised to 1 January 2026
```

This package is the reference implementation of **step 1 of LexPin v0**: the string itself. It reads a string into
its parts, writes the parts back to the one string, and refuses a string that is not well formed, with the name of
the error. It does not know which acts exist. That is step 2, the registers.

It has no runtime dependency.

## What is in it

| Entry | What it gives |
|---|---|
| `@lexpin-standard/lexpin` | `parseLegalRef`, `formatLegalRef`, `parseLegalWork` (an act key alone, `pt:civa`: it names an act, and is no reference), `parseLegalActKey`, `formatLegalActKey`, `legalRefLabel` (a printed label to its one written form), `legalRefWork`, `normaliseQuoteText`, `countQuote`, and the closed lists (`LEGAL_REF_KINDS`, `LEGAL_REF_ERRORS`, `LEGAL_REF_READINGS`). It loads no platform module, so it runs in a browser. |
| `@lexpin-standard/lexpin/eu-official-ids` | `eliOf` and `celexOf`: the ELI and the CELEX number of a Directive, a Regulation or a Decision of the European Union, from its key. |
| `@lexpin-standard/lexpin/quote-digest` | `quoteDigest`: the 16 characters after `#q=`. It needs the platform's SHA-256, so it is an entry of its own. |
| `@lexpin-standard/lexpin/cite` | `readCitations`: a text in, each citation it prints out, with its LexPin references or the reason it gives none (`CITATION_REASONS`). It reads the Portuguese and the English forms of a citation, in either order, and the Spanish, Irish, Polish, German, Maltese, Dutch, Italian and French ones («art. 53.º, n.º 2, do CIVA», «a alínea a) do n.º 2 do artigo 53.º», «point (a) of Article 2(1) of Directive 2006/112/EC», «au a du 1° du II de l'article 1517 du code général des impôts»), whatever the case, the full stops, the ordinal marks and the spaces. The caller passes the names and the kinds of act as data: the reader does not know which acts exist, and it never guesses (a year of two digits is refused unless the kind's data says how to read it). The words of a citation never say which text they mean, so the caller names the edition (`editionOf`, the edition in force on its document's day); with none, a citation gives the places it read (`edition_needed`, `places`) and no reference. Not read yet: the other languages' forms, an article inside an annex, a número and an alínea after commas with no word. It loads no platform module. |
| `@lexpin-standard/lexpin/check` | `placeTextOf` and `quoteAtPlace`: the check of LexPin v0, clause 6. A reference in, the words of the place it names out (or the reason there are none, `PLACE_TEXT_ERRORS`, in the order the check refuses), and how often a quote is there. Given a day (`{ on: '2026-06-01' }`), it also says whether the edition was the act's text in force that day, by the edition's in-force period (`inForceOn`; `edition_not_in_force`, `in_force_not_known`), and names the period it used. The caller passes a library (`PlaceLibrary`): the kinds of act of each jurisdiction, the editions of each act and their texts, in one of three forms (`eu_articles`, `pt_civa_entries`, `whole`). The form `pt_civa_entries` is informative: it is the first resolver's own parse of Portugal's VAT Code (keys such as `art53.n2.a`, `art9.27`, `lista_I.2.27`), which no specification defines; another resolver binds `whole` or `eu_articles`. It reads no file and loads no platform module. |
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
language: strings that are valid with their parts, strings that are not with the error each gives, printed labels
with their written form, quotes with their digest, act keys with their parts. An implementation in any language
conforms to step 1 when it gives each answer of the file.

One list of the file, `unknown_act_kinds`, needs the registers of step 2: each of its strings is well formed, and a
resolver that holds the registers refuses it.

`vectors/in-force-vectors.json` holds the check with a day: an edition's in-force period and a day in, one of
`in_force`, `edition_not_in_force` and `in_force_not_known` out, or the day refused when it is no calendar day.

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
