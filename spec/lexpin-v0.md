# LexPin v0: the standard for pinning a place in the law

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## Intellectual Property Rights

The text is licensed under CC BY 4.0, and the code and schemas under Apache 2.0. Part 9 of the Open Business Trust
(OBT, https://openbusinesstrust.eu/) sets both licences. The editors' company does not seek a patent on anything this
document describes. OBT Part 9 also gives the royalty-free promise of every contributor. See Regulation (EU)
No 1025/2012, Annex II.

## Foreword

LexPin is a standard of its own. It came out of Part 10 of the Open Business Trust (OBT) family on 30 November 2026
and keeps the clause numbers that text had. It follows the structure of ETSI technical specifications, so that it can
be adopted without changes.

## Modal verbs terminology

In the present document "shall", "shall not", "should", "should not", "may", "need not", "will", "will not", "can"
and "cannot" are to be interpreted as described in clause 3.2 of the ETSI Drafting Rules (Verbal forms for the
expression of provisions). "must" and "must not" are not used except in direct citation.

## Executive summary

- One string, a LexPin, names a place in a legal text: a law, a regulation, a circular, a piece of guidance or
  a treaty, of the EU or of any State. Example: `pt:civa@2026-05-20/anx_lista-i/pnt_2.27` is item 2.27 of the CIVA's
  List I, in the text dated 20 May 2026.
- The string has one spelling for a place in a text, apart from two choices that this document names. They are a
  container written or left out (LEXPIN-4-14), and an act with both a name and a number (LEXPIN-5-07). The digest of
  a quote shows that two editions hold the same words at a place (clause 4.7).
- The string always names its edition, the dated text it means. A law changes over time: a place can get new words,
  move or be repealed. So a reference without an edition is refused.
- An act is named by a short key from a register. The register gives the act's official id (ELI, CELEX, or the
  State's own). A resolver's register (clause 5.1) also says where each dated text of the act is, and on which days
  each was the act's text in force. So a check can say whether the edition named was in force on a day.
- A reference can carry a digest of the exact words it means. A checker then finds those words at that place, once.
- Another standard states in a profile of its own how it uses a reference (clause 7). The first is OBT Part 10: an
  OBT Compliance Receipt may give a reference beside each `law` entry.
- Each State has its register (clause 5.4). It holds the rules that make a key from an act's official number, the few
  codes cited by name, and worked examples.

## Introduction

A receipt and a test case cite law today as an act and an article in words ("Art. 44", `18.º n.º 1 c)`). A reader can
follow such a citation. A machine cannot check that it names a place that exists, in the text that was in force,
holding the words that were meant. This document gives the citation a form a machine can check, for every EU State
and the EU itself. It does not replace the ELI or a State's own identifier.

## 1 Scope

This document specifies:

- the legal reference string, its parts and its one spelling (clause 4);
- the register of acts that a reference resolves through, with the days on which each edition of an act was its text
  in force (clause 5);
- how a reference is checked against the text it names (clause 6).

It does not specify how a text is stored or parsed. How another standard uses a reference is stated in that
standard's own text (clause 7).

Court decisions are outside version 0. A reference to a court decision uses the European Case Law Identifier (ECLI).
A register may hold a kind for decisions that a court numbers itself and publishes with that number (`eu:cjeu`).
A reference that uses such a kind is valid.

The acts of towns and other local authorities are outside version 0. A register gives such an act no kind and no
key.

Some bodies are not courts but decide a matter by law, in a function of a judicial nature. Their decisions are outside
version 0, as court decisions are. A register gives such a decision no kind and no key. Ireland's Constitution,
Article 37, speaks of «limited functions and powers of a judicial nature». The Tax Appeals Commission is one such
body.

A document that the body which makes it does not publish is outside version 0: no text can cite it by a number. A
register gives it no kind and no key. An example is the European Central Bank's instructions to the national central
banks. The Bank's Rules of Procedure, Article 17.6, say: «ECB Instructions shall be adopted by the Executive Board,
and thereafter notified». The same article says: «Any ECB Instruction that is to be officially published shall be
translated into the official languages of the Union».

## 2 References

### 2.1 Normative references

- ISO 3166-1, Codes for the representation of names of countries and their subdivisions, Part 1: Country codes.
- ISO 3166-2, Part 2: Country subdivision code.
- IETF RFC 5646 (BCP 47), Tags for Identifying Languages.
- IETF RFC 3339, Date and Time on the Internet: Timestamps (`full-date`).
- NIST FIPS 180-4, Secure Hash Standard (SHA-256).
- Unicode Standard Annex #15, Unicode Normalization Forms (NFC, NFKD).
- Council conclusions inviting the introduction of the European Legislation Identifier (ELI), OJ C 325, 26.10.2012,
  p. 3, and OJ C 441, 22.12.2017, p. 8.

### 2.2 Informative references

- OASIS LegalDocML (Akoma Ntoso) Version 1.0: the version date after `@`, the language after it, and counting an
  unnumbered part.
- URN:LEX, A Uniform Resource Name (URN) Namespace for Sources of Law.
- W3C Web Annotation Data Model, `TextQuoteSelector`: the exact words as the anchor, never a character position.
- EUR-Lex, the CELEX number.
- Council conclusions inviting the introduction of the European Case Law Identifier (ECLI) and a minimum set of
  uniform metadata for case law (2011/C 127/01, OJ C 127, 29.4.2011, p. 1): the identifier of a court decision
  (clause 1).

## 3 Definition of terms

| Term | Meaning |
| --- | --- |
| reference | A string of the form of clause 4 |
| act | A legal text with its own identity: a law, a code, a regulation, a directive, a circular, a guidance document, a judgment, a treaty |
| act key | The `jur:act` part of a reference |
| register | A list of acts by act key, with each act's official id. A resolver's register also holds each act's editions (clause 5) |
| edition | One dated text of an act: the text as it states itself on a day, or as first published. Every reference names one |
| in-force period | The days on which an edition's words were the act's text in force. It runs from its first day to its last day. The last day is the earliest of these days. (1) The day before a change that the edition does not hold enters into force, whether or not the register holds that change's text. (2) The day before the next stage of a change that a publisher cut in stages. (3) The act's own last day (a repeal, an expiry). Each is stated with the words that state it (LEXPIN-5-03). The period is certain up to its check day (LEXPIN-5-03), and no further. A judgment's period needs no check, and all of it is certain. A last day not after its check day is final, with one exception: a correction that replaces the edition from its own first day. A later change can still move a last day that is after its check day, or end an open period. An edition that a correction replaced from its own first day has no period. Nor does an edition whose first day would come after its last day, where that last day is not after its check day (LEXPIN-5-03). An edition holds a change when its text is the act's text after that change. This is so also where a later change that the edition holds replaced that change's words. A text a publisher cut at one stage of a change holds that change. The period applies to the text as a whole, not to each provision. Where an edition holds words that apply from a later or an earlier day, that day is in those words |
| writer | A person or a program that writes a reference |
| place | A part of an act's text named by the path of a reference |
| label | What the law prints to number a place, written by the label rule (Annex A) |
| counted kind | A kind of place the law does not number, which a reader counts (`sub`, `ind`, `snt`) |
| quote | The exact words a reference means at its place |
| resolver | Software that finds the text of a place in an edition |
| on disk | Held by the editor: a copy of an official text that a register's facts are read from. The copies are not part of this document. `evidence.md` lists each copy with the official addresses it came from |
## 4 The string

### 4.1 Grammar

```
ref      = jur ":" act "@" edition [ ":" lang ] [ "/" path ] [ "!" reading ] [ "#q=" digest ]
jur      = 2ALPHA [ "-" 1*3( ALPHA / DIGIT ) ] / "int"
act      = slug / ( slug "." year "." slug [ "." slug ] )
slug     = 1*( ALPHA / DIGIT ) *( "-" 1*( ALPHA / DIGIT ) )
year     = ( "1" / "2" ) 3DIGIT
edition  = full-date / "orig"
lang     = 2*3ALPHA *( "-" 2*8( ALPHA / DIGIT ) )
path     = segment *( "/" segment )
segment  = kind "_" label [ ".." label ]
label    = 1*( ALPHA / DIGIT ) *( ( "." / "-" ) 1*( ALPHA / DIGIT ) )
reading  = "a-contrario"
digest   = 16( DIGIT / "a" / "b" / "c" / "d" / "e" / "f" )
```

ALPHA is a lower-case letter `a` to `z` only. `full-date` is defined in RFC 3339. The ABNF gives the shape. The rules
below add what ABNF cannot say.

| Id | Requirement |
| --- | --- |
| LEXPIN-4-01 | A reference shall match the grammar of clause 4.1. Only `jur:act` and the edition are required. A string with no edition is refused (error `edition_needed`). An act's text changes over time, so a string that names no edition names no single text. The act key alone (`jur:act`) names an act, as a register row does, but it is not a reference. A string with no `@` and no other fault is refused with `edition_needed`. Where the part before its path is not an act key, the string is refused with that part's error. `pt:civa:en/art_1` is refused with `act`, because a language is written only after an edition. Note: each optional part has its own separator, so a part left out cannot be mistaken for another. |
| LEXPIN-4-02 | A reference has one spelling for a place in a text: lower case, the parts in the order of the grammar, and no part written twice. There are two exceptions to the one spelling, each a choice: (a) a container written or left out (LEXPIN-4-14); (b) an act with both a name and a number (LEXPIN-5-07). A reader that writes back the parts it read shall give the same string (Annex B, `valid`). |
| LEXPIN-4-03 | A string that does not conform shall be refused, never repaired. A reader does not change case, add a missing part or guess a near value. It reports an error from the closed list of clause 4.9. |

### 4.2 The jurisdiction

| Id | Requirement |
| --- | --- |
| LEXPIN-4-04 | `jur` shall be one of these codes. (1) The ISO 3166-1 alpha-2 code of a State, in lower case (`pt`, `de`). (2) The ISO 3166-2 code of a region, in lower case, where the region makes the act (`pt-20`, the Azores; `es-ct`). (3) `eu`, for an act of the European Union or one of its bodies. (4) `int`, for an agreement whose parties are States, the Union, or territories that make agreements in their own name under their own ISO 3166-1 code. `int` is also the code for an agreement of their competent authorities under such an agreement (LEXPIN-4-08, LEXPIN-5-03). The ISO code is used where the EU's VAT prefix differs from it: Greece is `gr`, not `el`. A body that makes acts and has no ISO 3166-2 code has no `jur` of its own. It is named by a kind under its State's code, as an authority is (LEXPIN-4-06). Examples are a Belgian Community, and a Dutch water board, whose journal numbers the acts of all the water boards in one series: `nl:wsb.2024.26534`. |

### 4.3 The act

| Id | Requirement |
| --- | --- |
| LEXPIN-4-05 | `act` shall be a NAME or a NUMBERED act. A NAME is one slug, for an act people cite by name (`civa`, `ustg`, `cgi`). A NUMBERED act is `kind.year.id`, in one order for every jurisdiction, with `.extra` only where the law needs it to tell two acts apart. Examples are `portaria.2023.87.s2` (2.ª Série) and `uchwala.2004.535.mp` (the Monitor Polski, the second of Poland's official journals). The law also needs `.extra` for an act with no number that may share its day with another of its kind (LEXPIN-4-08). It needs it too for an agreement of a kind its parties may make twice in one year (LEXPIN-4-08). The dots tell the two forms apart: a NAME has none. |
| LEXPIN-4-06 | `kind` shall be from the register's closed list for that jurisdiction (clause 5.3). For an act of an EU body or of an authority, the kind names who issued it: `reg-impl`, `ec-notes`, `cjeu`, `at-oc`. |
| LEXPIN-4-07 | `year` shall be the year of the act, in four digits. It is the year of the act's official number. Where the State identifies an act by its place in the official journal, it is the year of that journal (LEXPIN-4-08). For an agreement (`int`), it is the year of the day on which the agreement states, in its closing words, that it was done. An example of such words: «Feito em dois originais em Lisboa, aos 25 dias do mês de junho de 2012». An agreement made by an exchange of notes or letters takes the day of its last note or letter. For example, the letters of Spain's and Brazil's competent authorities «de 17 y 26 de febrero de 2003» are of 26 February 2003. For any other agreement, each authentic text gives the last day that its closing words state. Where these days differ, or only some texts state one, the day is the one stated by the text in the agreement's default language (LEXPIN-5-07). Where that text states no day, the day is the one the other texts agree on. An agreement for which this gives no day has no key in version 0. The year of its entry into force never decides the key. The convention of Switzerland and Portugal, done at Bern on 26 September 1974, is `int:dta.1974.ch-pt`. Note: the year comes second in the key because a year is the one thing that every act of every State has. |
| LEXPIN-4-08 | `id` shall be the act's own number in that year, written by the label rule (`87`, `10-a`). Where the law gives the act no number, `id` is its month and day (`be:loi.1969.07-03`, the Belgian law of 3 July 1969). Where a State still makes acts of a kind with no number, two of them can share a day. Every key of that kind then carries `extra`: the identifier that the State's own record gives the act, written by the label rule. The key of an act then stays the same when a second act of its day is made. An example is France's NOR, the identifier the State's legal database holds for each text it publishes. `fr:arrete.2025.09-08.ecor2524069a` is the arrêté of 8 September 2025, NOR ECOR2524069A, one of 73 arrêtés of that day that the database names. An act of such a kind that the record gives no identifier of its own takes the identifier of its record in the State's legal database. An example is an arrêté of 29 June 1982 from before the NOR, one of five of that day: `fr:arrete.1982.06-29.jorftext000000323460`. Old acts with no number whose kind is numbered today form a closed list (France's laws before 1950). The key of such an act carries `extra` only where the State's record holds two of them on one day. The register says, kind by kind, which of these holds. Where a State identifies an act by its place in its official journal, `id` is the act's position at its first publication. `year` is then that journal's year, also when the act's own day is in the year before. For example, `pl:ustawa.2004.535` is position 535 of the Dziennik Ustaw of 2004, and `pl:rozporzadzenie.2012.1` is a regulation of 12 December 2011. A cite by the position of a consolidated text names an edition of the act, never a key. The journal's own record says which act it is, and the edition is the day of that announcement (`pl:ustawa.2004.535@2025-05-21`). Where the journal also prints an issue number, the key has none: positions run through the whole year. Where the State's own identifier or record states the sort of act for every act, the kind is that sort of act (the EU, Portugal, Spain, Ireland, Poland, Malta). Where it does not, the kind is the series that numbers the act, under the name that the State's own identifier gives the series. `id` is then the part of that identifier after the year, written as the State writes it. Germany's series are the Parts of the official gazette (`bgbl-1`, `bgbl-2`) and the gazette of before 1951, which had no Parts (`bgbl`). They are also the two series of the Bundesanzeiger (`banz`, `banz-at`), and `hist`, the acts that the State identifies by no place of a federal journal. In a Part, `id` is one of these. (1) From 2023, the act's number (`de:bgbl-1.2024.205`). (2) From 2023, for an act printed inside the number of another act: that number, `-` and the page on which the act starts (`de:bgbl-1.2026.352-2`). (3) Before 2023, `s` and a page (`de:bgbl-1.1979.s1953`). The other series write their `id` as the State does (`de:banz-at.2012.0508v2`, `de:hist.1897.0510-4101-1`). A cite that prints more than one page does not say which page the key has; the State's own record says it. Where a State numbers a series of acts without a year, its register may name those acts by a rule made from the State's own identifier, in place of a row for each. Examples: `mt:cap-406` for `eli/cap/406`, and `mt:sl-406-1` for `eli/sl/406.1`. The register then holds the State's list of those identifiers. A name that the list does not have is not in the register. A guidance document with no number takes a short name of its subject (`eu:ec-notes.2024.sme-scheme`). For an agreement between two parties (`int`), `id` is the codes of its two parties in alphabetical order, joined by `-` (`ch-pt`). A party's code is its ISO 3166-1 alpha-2 code on the day that gives the agreement its year (LEXPIN-4-07), in lower case. This holds also where ISO later withdrew that code. It is never an ISO 3166-2 code where the party has both (Hong Kong is `hk`, not `cn-hk`). The Union is `eu`. A party with no ISO 3166-1 code gives its agreement no key in version 0. The parties of an agreement of competent authorities are those of the agreement it is made under. The kind tells three acts apart: a treaty; a protocol that amends it, done later by the same parties; and an agreement of their competent authorities. Who made the act decides between a protocol and an agreement of the competent authorities. An agreement the competent authorities make is of their kind, also where it changes the treaty's words (LEXPIN-5-03). One the parties make is a protocol, whatever it is called. Every key of a kind that the same parties can make twice in one year carries `extra`: the month and day of the day that gives its year (LEXPIN-4-07). Then a second one made later changes no key. Example: `int:prot.2012.ch-pt.06-25`, the protocol done at Lisbon on 25 June 2012 that amends the convention of 1974. The `int` register says which kinds these are. Two acts of one such kind done by the same parties on one day have no key in version 0. An agreement with more than two parties is cited by a name from the `int` register. An example is `int:mli`, the Multilateral Convention to Implement Tax Treaty Related Measures to Prevent Base Erosion and Profit Shifting, done at Paris on 24 November 2016. The Treaties of the Union are the exception: the Union's register names them (`eu:tfeu`). The day of an act is a column of the register. It is never in the string, except in two cases: (a) an `id` or an `extra` that is a month and day; (b) an `id` that begins with one because the State's own identifier does (`de:banz-at.2012.0508v2`, `de:hist.1897.0510-4101-1`). |

### 4.4 The edition and the language

| Id | Requirement |
| --- | --- |
| LEXPIN-4-09 | `edition` shall be the day that the edition's text states for itself, as a real calendar day (the EU's "02006L0112 — EN — 14.04.2025"), or `orig` for the text as first published. A consolidation that states its version by the last act it holds, and by no day, takes the date of that act, as that act's title prints it. «Lei n.º 73-A/2025, de 30 de dezembro» is 2025-12-30. Examples of such a consolidation are a page with no «Versão à data de», and a Swedish text «t.o.m. SFS 2024:342» (up to and including the act SFS 2024:342). Where a publisher shows two or more texts that hold the same last act, because its parts take effect in stages, each later text takes the day from which its newer parts apply. The day is the one that act states. Some pages let the reader pick the day they print. Such a page shows the newest version whose day on the publisher's list is on or before the day picked. An example is the «Versão à data de» field of the Diário da República, and its PDF export too. The edition of such a page is that version's day, whatever day the page prints (LEXPIN-5-09). The Diário da República makes a version on the day each change is published. Its page of the Código do IRS picked at 1 June 2026 shows the version of 2026-05-20, the day Decreto-Lei n.º 97/2026 was published. So the edition of that page is 2026-05-20. A text that states no day and no act for itself has no edition, and no reference names it. The text as first published is `orig`, never a day, because a dated edition holds at least one change of the act or a correction of its text (a rectification). In this way the words of one text have one edition. Within one act and one language, one day names one edition: one state of the act's law, whichever official text prints it (LEXPIN-5-02). The edition's day is a name of its text, never a day on which it was in force: those days are its in-force period (LEXPIN-5-03). The edition is never the day a writer read the text: it names the text that is meant. Which edition a document shall name is that document's own rule (clause 7). An OBT receipt, for example, names the text its issuer read. A writer who means the text in force on a day takes the edition for which a check with that day answers in force (LEXPIN-5-03, LEXPIN-6-05). |
| LEXPIN-4-10 | `lang` shall be a BCP 47 tag in lower case, written only when the text named is not in the act's default language (the register gives it). Example: `be:loi.1969.07-03@orig:nl`. With a language, `orig` is the text in that language as first published. For an act of the EU in a language added later, that is the text as it was first printed in that language. An edition entry holds the text of each language it has. These texts share the edition's day and in-force period, with one exception. A text first published in its language after the edition's first day is in force from the day it was published. An example is an act of the EU in the language of a later Member State. The entry states that day for that language (LEXPIN-5-03). A check with a day uses the first day of the language that the reference names (LEXPIN-6-05). `@` with no edition, with or without a language, is refused (error `edition_needed`). |

### 4.5 The path

| Id | Requirement |
| --- | --- |
| LEXPIN-4-11 | `path` names a place from the widest part to the smallest. Each segment is a kind from Table 1 and a label. A range is two different labels joined by `..` (`pnt_27..31`). |
| LEXPIN-4-12 | A label shall be what the law prints for that place, written by the label rule of Annex A (`58.º-A` is `58-a`, `Lista I` is `lista-i`). The word that names the kind of unit is not part of the label (`Article 5` is `5`, `Annex III` is `iii`, `Schedule 2` is `2`). When one act has two series of units that take the same kind, each label of BOTH series keeps its word (the CIVA's `Lista I` is `lista-i` and its `Anexo A` is `anexo-a`). A label is never a position: "the second item the parser saw" is not a label. Where the language versions of an act print different labels for one place, the label is the one of the act's default language (LEXPIN-5-01), whichever version `lang` names. For example, Malta's VAT Act prints `(c)` in English and `(ċ)` in Maltese, and an act of the EU prints `(c)`, Greek `γ)` and Bulgarian `в)`. `lang` says which text was read, and it never changes a label. A resolver that reads another language version maps the letter. |
| LEXPIN-4-13 | A counted kind (`sub`, `ind`, `snt`, `int`, `wrp`, `cit`) takes its number as the law's own readers count it, from 1. The law prints no label for it, so its label is that whole number (`sub_2`, `int_1`). Any other label is refused (error `label`). A count holds only in the edition that the reference names: it moves when a block is put in before it. `prot` is a counted kind only where its treaty numbers none of its protocols. The convention of Switzerland and Portugal prints one «Protocolo adicional» and no number: `prot_1`. Where the treaty numbers them, the label is the number printed (LEXPIN-4-12). `anx` is a counted kind in the same way, only where its act numbers none of its annexes and gives none a label of its own. Directive 2003/49/EC prints one «ANNEX» and no number: `anx_1`. The heading under it, «List of companies covered by Article 3(a) of the Directive», says what the annex holds; it is not a label. Where the act numbers its annexes or gives each a label (a number, a letter, or a word such as «Lista»), the label is the one printed (LEXPIN-4-12). A check refuses no label of `prot` or `anx` by this rule: a label it does not find is not in the text (clause 6.2). |
| LEXPIN-4-14 | A container (`part`, `tit`, `cpt`, `sct`, `ssct`) is written only where the numbering of the places inside it restarts. For example, a Swedish chapter, where each chapter numbers its sections from 1, is written with `cpt` before `art`. An article numbered across the whole act is written without its title or chapter. With them, the reference is still valid. |

Table 1: the kinds of a path segment (closed). There is one kind per level across legal systems: a Portuguese número,
a German Absatz and an Italian comma are all `par`.

| Kind | Place |
| --- | --- |
| `art` | The basic numbered unit: Article, artigo, artículo, §, section |
| `par` | A numbered division of it: paragraph, número, apartado, Absatz, comma |
| `sub` | An unnumbered block, counted: the EU's subparagraph, a Spanish párrafo, a French alinéa |
| `pnt` | A labelled item at any depth: point, alínea, subalínea, verba, letra, Nummer, Buchstabe |
| `ind` | A dash item, counted: indent, guion, tiret |
| `snt` | A sentence, counted: Satz, periodo |
| `int` | The words before a list, counted: introductory wording, corpo, caput |
| `anx` | An annex, a list, a schedule: Annex III, Lista I, Anlage 3 (counted where its act numbers none of its annexes, LEXPIN-4-13) |
| `rct` | A recital |
| `prot` | A protocol done on the same day as an agreement and stated to be part of that agreement, or of the agreement it amends: a place of the agreement done that day (counted where that agreement numbers none of its protocols, LEXPIN-4-13); a protocol that amends a treaty later is an act of its own (LEXPIN-4-08) |
| `part`, `tit`, `cpt`, `sct` | A part, a title, a chapter, a section (LEXPIN-4-14) |
| `pg`, `fn` | A page or a footnote, for a document that has no numbered parts |
| `wrp` | The words after a list, in the sentence the list is part of, counted: the EU's closing part, część wspólna |
| `cit` | A citation of a preamble, counted: "Having regard to ..." |
| `ssct` | A subsection under a section (LEXPIN-4-14) |

NOTE 1: A printed style is not a place. Germany prints "Abs. 1" and "Absatz 1", and the Netherlands "1°." and "1.".
Each is one reference (`par_1`). A renderer takes the State's printed style from elsewhere.

NOTE 2: A part the law counts in words, with no number printed, is a counted kind. Italy's older acts do not number
their commi ("sesto comma"): that is `sub_6`, never `par_6`.

### 4.6 The reading

| Id | Requirement |
| --- | --- |
| LEXPIN-4-15 | `reading` = `a-contrario` says that the place applies by its contrary (a rule that taxes a supply at home, read to place it abroad). No other reading exists in version 0. |

### 4.7 The digest of a quote

| Id | Requirement |
| --- | --- |
| LEXPIN-4-16 | A quote is normalised by: (a) Unicode NFC; (b) each run of white space to one space U+0020; (c) no space at the start or the end. White space is these 25 code points and no other: U+0009 to U+000D, U+0020, U+00A0, U+1680, U+2000 to U+200A, U+2028, U+2029, U+202F, U+205F, U+3000 and U+FEFF. This is what ECMAScript's `\s` matches since its edition of 2016. |
| LEXPIN-4-17 | `digest` shall be the first 16 lower-case hexadecimal characters of the SHA-256 of the normalised quote in UTF-8. A lone surrogate (U+D800 to U+DFFF), which has no UTF-8 form, is first replaced by U+FFFD. The reference carries the digest, never the words. The words stay beside the reference, where a checker can read them (clause 6.3). |

### 4.8 Examples

| Reference | Place |
| --- | --- |
| `eu:dir.2006.112@2025-04-14/art_44` | Directive 2006/112/EC Art. 44, consolidated text of 14 April 2025 |
| `eu:dir.2006.112@2025-04-14/anx_iii/pnt_10c` | Its Annex III, point (10c) |
| `eu:reg-impl.2011.282@2025-04-14/art_24b` | Implementing Regulation (EU) No 282/2011 Art. 24b |
| `pt:civa@2026-05-20/art_18/par_1/pnt_c` | CIVA Art. 18.º n.º 1 c) |
| `pt:civa@2026-05-20/art_6/par_6/pnt_a!a-contrario` | CIVA Art. 6.º n.º 6 a), read by its contrary |
| `pt:lei.2022.10-a@2024-12-31/art_4/par_1/pnt_c` | Lei n.º 10-A/2022 Art. 4.º n.º 1 c) |
| `pt-20:dlr.2021.15-a@2021-06-28/art_2` | Decreto Legislativo Regional n.º 15-A/2021/A (Azores) Art. 2.º |
| `de:ustg@2026-06-29/art_13b/par_2/pnt_5/pnt_a/snt_1` | UStG § 13b Abs. 2 Nr. 5 Buchst. a Satz 1 |
| `gr:n.2006.3469@orig/art_7/par_1/pnt_alpha` | Greek law 3469/2006 Art. 7 par. 1 point α), as first published |
| `int:dta.1974.ch-pt@orig/art_10/par_2/pnt_a` | The 1974 tax treaty of Switzerland and Portugal, Art. 10(2)(a), as first published |
| `int:dta.1974.ch-pt@orig/prot_1` | The protocol done with that treaty and part of its text (it prints no number) |
| `int:prot.2012.ch-pt.06-25@orig/art_i` | The protocol of 25 June 2012 that amends that treaty, Art. I (it replaces Art. 2(1) and (3)(a) of the treaty), as first published |
| `int:mli@orig/art_7/par_1` | The Multilateral Convention of 2016 (the MLI), Art. 7(1), the principal purpose test, as first published |
| `eu:ec-notes.2014.tbe@orig/pnt_5.5.2#q=aa276478c65c8e52` | A point of a Commission guidance document, with the digest of the words meant |

### 4.9 Errors

| Id | Requirement |
| --- | --- |
| LEXPIN-4-18 | A reader shall refuse a string that does not conform, with one of these errors: `empty`, `work` (no `jur:act`), `jurisdiction`, `act`, `edition`, `language`, `path`, `kind`, `label`, `range`, `reading`, `digest`, `edition_needed` (no edition). For a string with one fault, the error is the one Annex B gives. For a string with several faults, a reader may report any one of them. |
## 5 The register of acts

### 5.1 What a row holds

| Id | Requirement |
| --- | --- |
| LEXPIN-5-01 | An act key resolves only through a row of a resolver's register. That register is a publisher's own data; clause 5.4 says what LexPin publishes. A row holds the act key, the act's title, its official id (clause 5.2) and its default language. For an agreement that has no official id, the row holds, in place of that id, the words that it has none (LEXPIN-5-05). A row also holds one entry for each edition. |
| LEXPIN-5-02 | An edition entry holds its day (or `orig`), where its text is, and whose official text it is (its publisher). It also holds the words its text prints about itself that state the act and the day. For a page whose reader picks the day it prints (LEXPIN-4-09), those words are the note of the change that was published last among those the page holds. They are not the day the page prints. Its text is an official one. The text of the body that made the act is official. So is the text of a service of the State or the Union that publishes or consolidates its acts. Examples are an official journal, and a tax authority's text of the codes it applies. A text of any other publisher is not an edition. For an agreement, its depositary's certified text is official too. A translation that is not one of its authentic texts is not an edition of it. A text that sets a treaty's words beside those of an agreement that is not a change of it is not an edition of either, whoever publishes it. An example is a synthesised text of a treaty and the Multilateral Convention (LEXPIN-5-03). Two official texts of one edition hold the same law, and their words can still differ (a print error, a part printed differently). A check reads the text of the publisher its entry names. A quote's digest (clause 4.7) shows the words a reference meant. A register shall be checkable. For each edition whose text it holds, a check finds in that text the words of its entry that state the act and the day. A row therefore cannot name a text that holds another act or another edition. An edition whose text the register does not hold is checked by the record of its version list (LEXPIN-5-09). A code that an act approves in its annex (LEXPIN-5-07) is checked by the words of the approving act. Where the text an entry holds is of one place or of some places of the act only, the entry holds the paths of those places. Each of those places is held whole (LEXPIN-6-02). |
| LEXPIN-5-03 | An edition entry of a resolver's register (clause 5.1) holds its in-force period (clause 3). It holds its first day and its words, and its last day and its words, where that day is known. It also holds its check day, where its check gives one, and the record of its register's last check of the act's changes. For a language first published later, the entry holds that language's first day and its words (LEXPIN-4-10). It also keeps each earlier statement of the period, with the day it was made. Its first day is the latest of the days on which the changes the edition holds entered into force. For `orig`, it is the day the act entered into force. Entry into force is the day from which the words are part of the law in force. It is not the day from which they govern facts. Where a change says that words apply from another day, later (a part deferred) or earlier (retroactive effect), those words are in the edition from its first day. Their own day is in those words (clause 6.4). Where a publisher cut the text of one change at two or more of the change's days, there is a text for each stage of its deferred parts. Each of those texts takes the day at which it was cut. A court's decision that annuls words of the act, or declares them void with general binding force, is a change like any other. It is in force from the day it was published, or else the day it was delivered. The day back to which it has effect is in its words. Each day comes with the words that state it and where they are. They are the act's own provision on its entry into force or its effect, or that of the act that made the change. Where the act has none, they are the State's general rule, with the day of publication. Or they are the official publisher's statement of the day in its consolidated text or its data. Portugal's general rule is the fifth day after publication (Lei n.º 74/98, artigo 2.º, n.º 2). The Union's is the twentieth day after publication. For a directive not addressed to all Member States, and for a decision that names those to whom it is addressed, it is the day it was notified to them. Both rules are in Article 297 TFEU. Where they were notified on different days, version 0 states nothing of its period. Examples of a publisher's statement are the Diário da República's «em vigor a partir de» and the Boletín Oficial del Estado's date of force. Its last day is the earliest of these days, where they exist. (1) The day before a change the edition does not hold entered into force, whether or not the register holds that change's text. (2) For a text a publisher cut at one stage of a change (as above), the day before that change's next stage. (3) The act's own last day (a repeal, an expiry). Each is stated with the words that state it. A resolver never takes it from the next edition it holds. An edition was never the act's text in force, and has no period, where its first day would come after its last day and that last day is not after its check day. Such an edition holds a change that entered into force later than a change it does not hold. A last day that is not known is left open. Every checked entry, last day known or not, states its check day where its check gives one (below), and the record of its register's last check of the act's changes. That record is made on the day of the check. It is a record of the current text of the publisher that the entry names, with the publisher's own statement of how current that text is, where the publisher prints one. That statement is the day up to which it states it is current, or the last act it holds. Or the record is of a search of the official journal that found no change other than those its period states. For a document that is not law, the record is a search of its body's own later documents. Those are the body's list of what it withdrew or replaced, or what it issued after. The record is a search that found none withdrawing or replacing the document, other than one its period states. Its check day is the day up to which it searched. A listing of a document on its body's index is not such a record: an index still lists what was replaced. A change enters into force on or after the day it is published. A check that searched the official journal up to a day therefore finds every change that enters into force on or before that day. That day is its check day. A change that takes effect with no publication there by then is found by a search, up to that day, of where it is notified, delivered or printed. Examples are a Union act on its notification, a court's decision on the day it was delivered, and a treaty on a day a party's notice prints later. A period is certain up to its check day, and no further. A judgment's period needs no check, and all of it is certain. A last day not after its check day is final, with one exception: a correction that replaces the edition from its own first day (below). A later change can still move a last day that is after its check day, or end an open period. Where an entry has more than one check (its own, and its version list's, LEXPIN-5-09), its check day is the latest any of them gives. Where the check read a consolidation, a list of versions or a publisher's page, its check day is the day up to which the publisher states its text is current. That day is never a day a page prints because its reader picked it (LEXPIN-4-09), and never after the day of the check. Where the publisher states only the last act its text holds, the check day is the day before that act was published. Where the publisher also states that its text holds every change published that day, the check day is the day that act was published. A text that states neither gives no check day. An entry that has not been checked states no check day. An edition that a correction replaced from its own first day (a rectification) has no period. The corrected edition takes that first day. Apart from such an edition, two editions of one act in one language have no day in common. A document that is not law (a piece of guidance, a circular) takes as its first day the day from which it states it applies. Failing that, it takes the day it was issued. Its last day is the day before its body withdrew or replaced it. A text its body revises under the same number is a new edition of it. One issued under a new number is another act. So is a document with no number under a new key (its year and its subject, LEXPIN-4-08). A judgment is in force from the day it was delivered and has no last day. No later act changes its words, so its period needs no check. A treaty's `orig` takes as its first day the day it entered into force between its parties, as a party's published notice states it. A treaty with more than two parties enters into force for each party on its own day. Version 0 therefore states nothing of its period, and a check with a day answers `in_force_not_known`. The days on which it has effect, for each tax and each State, are in its words. A later edition of a treaty takes its first day as an act's change does. A protocol that amends a treaty (LEXPIN-4-08) is a change of it. It ends the period of each edition of the treaty that does not hold it, whether or not an official text of the treaty as amended exists. Where no such text exists, no edition of the treaty is in force from the protocol's first day. A check with a later day answers as LEXPIN-6-05 does for a day after a last day. It does so for every place in the treaty, an unchanged one too (clause 6.4). A writer then names the place in the edition the protocol changed and the place in the protocol. An agreement of the competent authorities under a treaty (a mutual agreement) is an act of its own, also where the treaty lets it alter what the treaty's words provide. For example, the convention of Chile and Portugal leaves «qualquer rectificação ou alteração ao modo de aplicação acima acordado» to one. A mutual agreement ends no period of the treaty, unless the treaty lets it change the treaty's words and an official text of the treaty as changed is published. It is then a change, as a protocol is. Its first day in force is the day its words state, or else the day it was concluded (LEXPIN-4-07). An agreement with more than two parties is not a change of a treaty between two parties that it modifies, and it ends no period of that treaty. The Multilateral Convention «will not function in the same way as an amending protocol to a single existing treaty, which would directly amend the text of the Covered Tax Agreement; instead, it will be applied alongside existing tax treaties» (its Explanatory Statement, paragraph 13). A reference to a rule it adds names its own place, never a place in the covered treaty or a synthesised text (LEXPIN-5-02). An example is `int:mli@orig/art_7/par_1`, the rule on the principal purposes of an arrangement. A period is stated as known on the day its register checked it. A change published after its check day can move it. A later change with retroactive effect does not move it: the earlier text was still the law in force until that change entered into force. The register keeps what it stated before, with the day it stated it. A register shall be checkable for the words that state each day of a period too. To find the text in force on a day, a writer takes the edition for which a check with that day answers in force (LEXPIN-6-05). A day for which no edition answers in force has no known text in the register. For example, an act changed with no consolidation after the change has none from that change's first day. A writer never takes the nearest edition in its place. |
| LEXPIN-5-09 | A row may hold the act's version list. That is the list of the act's versions that its publisher keeps (the official journal, or the service that consolidates the act). It is in one language, as read on a day, with where it was read and a record of the list as read. Each version on the list is an edition of the act, except where the list gives two or more versions the same day (below). A version's day is the day the list gives it. In the Diário da República, it is the day on which the change it holds that was published last was published. That day names the edition (LEXPIN-4-09). Its first day comes from LEXPIN-5-03 and may differ. Its entry holds its in-force period by LEXPIN-5-03, whether or not the register holds its text. A version can have no period: this is the case where its first day comes after its last day, and that last day is not after its check day (LEXPIN-5-03). An entry whose text the register does not hold names the list's row for it in place of the words of LEXPIN-5-02. It is checkable by the record of the list. Such an edition resolves its act and its edition, and no segment of a path in it is checked (LEXPIN-6-02, LEXPIN-6-03). The list read, with its record, is a check of every version on it. Its check day is that of a check that read a list of versions (LEXPIN-5-03). A list shows only the versions its publisher has made, so a change published and not yet in a version is not on it. A version list is not a listing on a body's index (LEXPIN-5-03). A row states the first version from which its list holds a version for every change of the act, with the words that show it. A version's last day comes from LEXPIN-5-03 (a change it does not hold, the next stage of a change it holds, the act's own last day). It never comes from the next version on the list. Where the list gives two or more versions the same day, none of them is an edition, unless LEXPIN-4-09's rule for a change shown in stages gives the later one its own day. |

### 5.2 Official ids

| Id | Requirement |
| --- | --- |
| LEXPIN-5-04 | The official ids of an act of the EU legislator are derived from the key, never typed a second time. For `eu:dir.Y.N`, `eu:reg.Y.N`, `eu:reg-impl.Y.N`, `eu:dec.Y.N` and `eu:dec-impl.Y.N`, the ELI is `http://data.europa.eu/eli/{dir, reg, reg_impl, dec, dec_impl}/Y/N/oj`. For these five kinds, the CELEX number is `3` + Y + `L` (a Directive), `R` (a Regulation) or `D` (a Decision) + N padded to four digits (`32006L0112`). A measure under Directive Art. 395 is a Council Implementing Decision. So an OBT receipt cites it as `dec-impl` (OBT Part 3, OBT-RCP-5.5-32). For them, with an edition day D, the consolidated text is `0` + the same body + `-` + D without its dashes (`02006L0112-20250414`). That is the value of an OBT receipt's `law[].consolidation` (OBT Part 3, OBT-RCP-5.5-32). |
| LEXPIN-5-05 | A national act's row names the State's own identifier, where the State gives one. That is its ELI where it publishes ELI, otherwise the identifier of its official journal. An agreement's row names as its official ids the identifiers given to the agreement itself. These are its depositary's number, a party's own number for the agreement where it keeps one, and its registration number in the United Nations Treaty Series. An example of a party's own number is Switzerland's number in its classified compilation of law. An agreement with none of these has no official id, and its row says so. Where a State's act or journal issue prints the agreement, the identifier of that act or issue is an official id only of that State's key, not of the agreement's. |

### 5.3 Kinds

| Id | Requirement |
| --- | --- |
| LEXPIN-5-06 | The kinds of a numbered act key are a closed list for each jurisdiction, published with the register, each with what it means. A new kind is a change of the register, never a spelling a writer makes up. Each register lists its kinds; Annex C lists the registers. A resolver that holds a jurisdiction's list refuses a numbered act key whose kind is not in it, by the error `act_kind_not_in_register` (clause 6.2). So a reader can tell a kind that does not exist from an act that the resolver does not hold. |

### 5.4 Who keeps a register

| Id | Requirement |
| --- | --- |
| LEXPIN-5-07 | LexPin keeps, for each State, the register of that State's acts (a file of `registers/`). The register holds the kinds of act, with the rule that makes a key from an act's official number. For example, Decreto-Lei n.º 87/2023 is `pt:dl.2023.87`. The register also lists the codes cited by a name and no number (`pt:civa`, `de:ustg`, `fr:cgi`); how many each State has is in `lexpin-register-state.md`. It states the default language of the State's acts, the one whose labels a reference writes (LEXPIN-4-12). It also gives worked examples. A numbered act needs no row. Its key comes from its official number by the rule. An act of a series that the register names by a rule needs none either. The register holds the State's list of that series (LEXPIN-4-08). A text other than an agreement (below) that an act approves and prints in its annex, with articles numbered on their own, is a code cited by a name, apart from the act that approves it. The approving act keeps its key for its own articles. A reference never names an article of the code through that act's annex. For example, Portugal's Decreto-Lei n.º 21/2007 approves in its annex the regime of the option to tax a property. The regime's artigo 6.º is not the decree-law's: `pt:renuncia@2013-12-31/art_6/par_2` and `pt:dl.2007.21@2013-12-31/art_6`. Where a State has more than one official language (Malta, Ireland, Belgium, Luxembourg), the default language is the language of the text that prevails by the State's own law. For Malta, that is Maltese, by its Constitution, article 74. Where the State's law lets a text prevail only for an act made in more than one language, the default is the language in which the act was made, as the State's record of the act states it. In Ireland, the Constitution and an Act made in Irish and English have the default `ga`, and an Act made in English has `en`. Where no record says it, the default is the language of the text held, and the register says so. Where no text prevails, it is the language of the texts held. Once a register states an act's default language, it does not change. A later record that names another prevailing text is noted on the act's row. A reference to that text names its language. The editions and the places of the texts are a resolver's own data (clause 5.1). Two keys for one act are both valid only when each resolves to the same official id. A consumer that compares two acts compares their official ids. The European Union has its register as a State has (`registers/lexpin-register-eu.md`). Its default language is English (`en`). LexPin keeps the register of agreements as it keeps a State's (`registers/lexpin-register-int.md`). It holds the kinds of `int`, which of them carry `extra` (LEXPIN-4-08), and the names of the agreements with more than two parties. An agreement's default language is that of the text that prevails by its own words. An example is the English text, where the agreement says that text prevails in a case of divergence. Where the Union is a party, it is `en`, as for the Union's acts. Where no text prevails and the Union is not a party, the default is taken from the authentic texts for which Annex A writes every label. It is the language of the one whose BCP 47 tag comes first in alphabetical order. For example, the convention of Switzerland and Portugal is equally authentic in Portuguese and French: its default is `fr`. In an agreement made by an exchange of notes or letters, each note or letter is authentic in its own language. The default language is that of the last one. A State's publication of a treaty keeps its key for that publication only. Examples are the Tractatenblad's `nl:trb.1951.114`, and a treaty that a Portuguese act prints in its annex. A place in the treaty is named only by its `int` key. An edition entry names that publication as where its text is, and its journal as its publisher (LEXPIN-5-02). |
| LEXPIN-5-08 | The list of kinds of a State's register is complete when two conditions hold. First, each category of the State's own list of numbered acts has its kind, where a law of the State gives such a list. Second, every name of a numbered act or document that a text held for the State cites has a kind, or the register names it as having none yet, with the reason. A category outside version 0 (clause 1) does not count as a category with no kind. |

NOTE: `lexpin-register-state.md` shows how far the register of each jurisdiction is, for the European Union and each
of its 27 Member States. It names the steps a jurisdiction goes through, and shows which are done. The steps are
these. (1) A law of the jurisdiction on disk, with every printed number and letter given its own label. (2) Its own
citations written as references, and back. (3) The kinds of act its bodies give out. (4) Those kinds held against the
jurisdiction's own list of them. (5) Its codes cited by a name. (6) Its default language. (7) Its register. (8) The
census of the bodies that give out its law, each body done (`lexpin-bodies.md`). A jurisdiction is complete when every
step is done. In the census of bodies, a court counts as covered: court decisions are outside version 0 (clause 1).
Towns and other local authorities count as covered too: their acts are outside version 0 (clause 1). So does a body
that is not a court and gives out only decisions of a judicial nature (clause 1). The file is generated from what
exists and never edited by hand.

## 6 Checking a reference

A check has three steps, and each step needs more data than the one before it. A check may also be given a day
(LEXPIN-6-05).

### 6.1 Well formed

| Id | Requirement |
| --- | --- |
| LEXPIN-6-01 | A reference is well formed when it conforms to clause 4. This step needs no register and no text, so every checker can run it. |

### 6.2 Resolved

| Id | Requirement |
| --- | --- |
| LEXPIN-6-02 | A reference is resolved when all of these hold: (a) it is well formed; (b) the register holds its act key and its edition; (c) the place its path names exists in that edition's text, as far as the resolver reads it (LEXPIN-6-03). In an edition whose text the register does not hold (LEXPIN-5-09), the resolver reads no segment and the quote is not checked. The check says so. The errors of this step are: (1) `act_kind_not_in_register`, where the jurisdiction has a closed list of kinds (LEXPIN-5-06), and the kind of the numbered act key is not in it. This error is looked at first. A jurisdiction with no list yet is never refused by it. (2) `act_not_in_register`. (3) `edition_not_in_register`. (4) `place_not_on_disk`, where the text held is of one place only, or of some places only, each held whole, and the path names neither one of those places nor a place inside one. Examples of such a path are the act as a whole, a place that holds one of the held places, and a range. The place may be in the act and not in the text held. A container the held places do not write (LEXPIN-4-14) is first left out of the path, and is then not checked. (5) `place_not_in_text`. When the check is given a day, it asks LEXPIN-6-05 once the reference is resolved, and before the quote of clause 6.3. A day error (`edition_not_in_force`, `in_force_not_known`, in that order of the list) is then the check's answer, and the quote is not checked (clause 6.3). The reference is still resolved: its place is in its edition's text as far as it was read (LEXPIN-6-03). The day error says only that the edition was not, or is not known to have been, the act's text in force on that day. Where the row holds a version list, the first of those two errors also names which edition was, or says that none is known, or that none was (LEXPIN-6-05). |
| LEXPIN-6-03 | A resolver shall state how far it narrowed the text: the number of path segments it found. A segment deeper than the resolver can read is not checked, and the check shall say so. Such a segment is never reported as found. |
| LEXPIN-6-05 | A check may be given a day: a calendar day (`YYYY-MM-DD`) of the act's jurisdiction. A resolved reference is then also checked against its edition's in-force period (LEXPIN-5-03). Where its entry states a first day for the language the reference names, that is the first day used (LEXPIN-4-10). The answer is the first of these that holds. (1) The register states that the edition has no period (a correction replaced it from its first day, or its first day comes after its last day and that last day is not after its check day, LEXPIN-5-03): `edition_not_in_force`. (2) The register states a last day not after its check day, and the day is after that last day: `edition_not_in_force`. (3) The register states nothing of the edition's period, or no first day: `in_force_not_known`. (4) The day is before the first day: `edition_not_in_force`. (5) The day is not after its check day, or the period is one that needs no check (a judgment, LEXPIN-5-03): in force. (6) Else (after the check day, or no check day): `in_force_not_known`. A day that is not a calendar day is a fault of the caller, not an answer. The check is not made, and an implementation refuses the call. A check with a day states the period it used: its first day, its last day where stated, and its check day where stated. A later answer that differs can then be told apart. Where the row holds the act's version list (LEXPIN-5-09), an `edition_not_in_force` answer also gives the first of these that holds. (a) The edition for which this check would answer in force on that day, where the register holds one: its act key and its edition, with its period, never the reference's path. (b) That none is known, where any of these holds: a version on the list answers `in_force_not_known` on that day; two or more versions that the list gives one day (LEXPIN-5-09) have a list day not after that day, and no version with a later list day has a first day not after that day; the day is after the list's check day, or before the first day of the first version from which the list holds a version for every change (LEXPIN-5-09). (c) That none was: every version answers `edition_not_in_force` on that day (a day after one version's last day and before the next one's first day, LEXPIN-5-03). The edition is checked, not each provision (clause 6.4). |

### 6.3 Quoted

| Id | Requirement |
| --- | --- |
| LEXPIN-6-04 | A reference with its quote is quoted when it is resolved and the quote is inside the text of the place exactly once (both normalised by LEXPIN-4-16). Where the reference carries a digest, there is one more condition: the digest is that of the quote. Words found more than once do not name one place, so the quote shall be made longer until it is found exactly once. In an edition whose text the register does not hold (LEXPIN-5-09), the quote is not checked and the check says so. It is never reported as quoted. |

### 6.4 Limits of version 0

The reference implementation narrows each text this far:

- the EU's Directive and Implementing Regulation: to the article and the annex. The Directive also to the recital,
  and Annex III of the VAT Directive to its point. The consolidated text of the Implementing Regulation holds no
  recitals, so a `rct` of it is `place_not_in_text`.
- the CIVA: to the article, the número, the alínea, the subalínea and an item of its lists.
- a text kept as parts keyed by their paths (France's Code des impositions sur les biens et services, from the
  State's consolidated database): to the deepest part keyed. Each part's sort is read by France's rule for an
  article's parts (its register, `registers/lexpin-register-fr.md`, Annex C). The text of a part is its own words and
  its parts' texts, in the act's order. It includes the words the act prints after its parts, or between two of them,
  that are its own and not one of its parts' (the closing alinéa of a list, a part the parse could not key).
- an act kept as one text: not at all.

So a reference to a paragraph of an EU article is valid, and its article is checked. Its paragraph is not checked yet
(LEXPIN-6-03).

An in-force period is that of an edition's text as a whole. A text can hold a part with days of its own:

- a part that applies from a later day than the rest: an amendment whose words say it applies, «produz efeitos»,
  from a day after it entered into force, or an amendment that applies years after it entered into force;
- a part that applies from an earlier day: a change with retroactive effect, whose words say to which facts or from
  which day it applies;
- a part that ends earlier: an item of a list with its own last day.

Version 0 does not state such a part's own days. Its words are in the edition, and a writer finds those days in the
text. So a check with a day (LEXPIN-6-05) says that the edition was the act's text in force on that day. It does not
say that each of its provisions applied. Nor does it say which words govern a fact of that day where a later change
has retroactive effect.

A consolidation can lag behind the official journal. Its check day therefore comes from what its publisher states
(LEXPIN-5-03), never from the day it was read. A change published after its check day can move the period. The
register then corrects the period and keeps what it stated before.

Where a publisher cut one change at two stages, the later text's period starts on its stage day. That is the day its
words begin to apply, not the day they entered into force. One act's periods follow how its publisher cut its texts,
so that no two of its editions share a day.

The registers of version 0 hold no text first published in its language after its edition's first day, and no
earlier statement of a period.

LexPin's register of agreements holds their kinds and names (LEXPIN-5-07). The reference implementation holds no
edition of an agreement yet. So it checks a reference to one for its form and its kind, and resolves no edition. A
check does not say whether another agreement applies in place of a treaty's words (the Multilateral Convention,
LEXPIN-5-03).

A register is written for people to read. Version 0 does not give a register's data in a form for programs: the
names of its codes, its kinds, the order of the parts of an official number. That is planned for after the first
release, written from each register by a program and never by hand.

Version 0 holds no act of a town or of another local authority (clause 1). A State can have thousands of them. The
State's own law says which level is local; the name of the body does not. Where a State's own list of its acts has a
category for such acts, the register names the category as outside version 0. That category does not count as a
category with no kind (LEXPIN-5-08).

## 7 Use by another standard (informative)

A standard that uses a reference states how in a profile of its own. The profile says which of its documents carries
the reference, and what the reference agrees with there.

The first profile is OBT Part 10, "Legal references (LexPin profile)" (`https://github.com/openbusinesstrust/obt/blob/main/spec/obt-part10-legal-references.md`). It
covers a reference beside a `law` entry of an OBT Compliance Receipt, and one in an OBT conformance pack. Its rules
keep the ids OBT-REF-7-01 to OBT-REF-8-02.

A profile that ties a reference to a day (a receipt's tax point) checks it with that day (LEXPIN-6-05). The edition's
day names the text. It is never compared with that day as if the text had been in force from it (LEXPIN-4-09).

## 8 (not used in version 0)

This clause number is not used. So the clause numbers of this document, and the numbers in its rule ids, stay those
the text had as OBT Part 10.

## 9 Security and privacy considerations

A reference names a place in a public text and holds no personal data. A digest is not a secret: anyone who holds the
text can find the words. A reference in a document is disclosed with that document. For example, an OBT receipt's
`ref` is disclosed with its `law` entry (OBT Part 10).

## 10 Versions

| Id | Requirement |
| --- | --- |
| LEXPIN-10-01 | The string carries no version: a reference is one spelling, and it stays valid. A digest's marker (LEXPIN-10-05) names its algorithm, never a version of this document. This document and its test vectors carry the version (`v0`, `legal-reference-vectors/v0`). |
| LEXPIN-10-02 | A document that holds a reference states, by its own version, the version of LexPin it follows. An OBT receipt of version 0 follows LexPin version 0. |
| LEXPIN-10-03 | A later version of this document may add a kind, a reading, a table row, a jurisdiction or a digest algorithm (LEXPIN-10-05). It shall not change either of these: the place that a valid reference of an earlier version names; the label the label rule gives for a printed label that an earlier version gave a label for. A change that cannot keep this is a new major version. |
| LEXPIN-10-04 | Version 0 is a working draft. Until it is final, a label may still change, as `ñ` did on 30 November 2026. So may a rule: on 4 December 2026 the edition became required in every reference. |
| LEXPIN-10-05 | The digest of LEXPIN-4-16 and LEXPIN-4-17 is the algorithm `lexpin-q1`. A reference carries a digest after a marker, the part from `#` to `=`; `#q=` names `lexpin-q1`, in every version. A later version may add an algorithm. The second is `lexpin-q2`, written `#q2=` and its digest; the third is `lexpin-q3`, written `#q3=`; and so on. `#q1=` is never written. No algorithm changes what an earlier marker names. A reference carries one digest at most. A reader of this version refuses any other marker (`digest`, LEXPIN-4-18). |
## Annex A (normative): the label rule

A label is what the law prints, in lower case and ASCII. A writer applies these steps in this order to the printed
label:

1. Remove each ordinal mark `º`, `°` and `ª`, with a full stop before it where there is one (`58.º` gives `58`). Also
   remove the French ordinal mark of "first", written in letters as `er`, `re` or `ère` (also in raised letters).
   Remove it only where it comes directly after the number `1` or the capital numeral `I`, and the two together are a
   whole word. For example, `§ 1er` gives `§ 1` and `Ier` gives `I`, while `21er` and `ier` are not changed. Belgium
   prints `§ 1.` and `§ 1er.` in one code.
2. Normalise to NFC and write in lower case.
3. When the text holds a Greek character (U+0370 to U+03FF), remove the marks `'`, `’`, `′`, `ʹ`, `΄` and `´`.
4. Write each Cyrillic letter by Table A.2. Two mapped letters in a row are joined by `-`.
5. Normalise to NFKD. When the text is a list letter with a mark, keep the mark: write each combining mark after its
   letter, by its name in Table A.3, and each letter of Table A.4 by its name. A letter written by a name is joined to
   its neighbours by `-`; two plain letters stay together (`ñ` gives `n-tilde`, `đ` gives `d-stroke`, `dž` gives
   `d-z-caron`). The text is such a list letter when both of these hold. First, leaving aside the brackets and the
   punctuation it is printed with, it is one or two Latin letters (a prime may follow). Second, at least one of those
   letters has a combining mark or is a letter of Table A.4. When the text is not such a list letter, remove the
   combining marks U+0300 to U+036F. A mark in a word is part of the spelling (`Único` gives `unico`). A mark on a
   list letter makes another letter: Spain letters its points a), b), ... n), ñ), o). In a word, write each letter of
   Table A.5 as the base letter that the table gives it (`Uchwała` gives `uchwala`, `Maßgabe` gives `massgabe`). The
   letter `ŀ` is also read where it is written as `l` and a middle dot (U+00B7). A letter is never removed just
   because it has no mark: a letter of no table stays, and step 10 then gives no label. A text of one or two letters
   that holds `þ`, `ð`, `ı` or `ŀ` is a list letter with no name, so it has no label.
6. Write each Greek letter by Table A.1, joined as in step 4.
7. Remove white space at the start and the end. Write `§` and `¶` as a space. Write `'`, `’` and `′` as `-prime`
   (Spain's `a')`).
8. Remove white space, `(` and `[` at the start, and white space, `)`, `]`, `.`, `:`, `;` and `,` at the end.
9. Write each run of white space, `/` and `:` as `-`, each run of `-` as one `-`, and `.-` as `-`. Belgium numbers
   what is put in later with a slash (`Art. 1.1.4/1`, `§ 3/1`). The Netherlands numbers an article by its chapter and a
   colon (`Artikel 3:40`). The string keeps `/` and `:` for itself.
10. The result is the label when it matches the `label` rule of clause 4.1. Otherwise the printed label has no label,
    and a writer shall not make one up. This is so, for example, for a list letter with no name (Icelandic `þ)`), a
    letter of no table, or a mark with no name.

Examples:

- `58.º-A` → `58-a`; `§ 13b` → `13b`; `283 bis` → `283-bis`; `Lista I` → `lista-i`; `(10c)` → `10c`; `a')` → `a-prime`
- `α΄` → `alpha`; `στ΄` → `sigma-tau`; `ч)` → `ch`
- `n)` → `n`; `ñ)` → `n-tilde`; `č)` → `c-caron`; `đ)` → `d-stroke`; `ş)` → `s-comma`; `ș)` → `s-comma`
- `Único` → `unico`; `Uchwała` → `uchwala`; `Maßgabe` → `massgabe`
- `§ 1er.` → `1`; `Ier` → `i`
- `1.1.4/1` → `1.1.4-1`; `§ 3/1.` → `3-1`; `3:40a` → `3-40a`

Table A.1: Greek letters (Greece and Cyprus number points with them). `ς` is the end form of `σ`; `ϛ`, `ϟ` and `ϡ`
are the old numeral letters.

| α | β | γ | δ | ε | ζ | η | θ | ι | κ | λ | μ | ν | ξ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| alpha | beta | gamma | delta | epsilon | zeta | eta | theta | iota | kappa | lambda | mu | nu | xi |

| ο | π | ρ | σ | ς | τ | υ | φ | χ | ψ | ω | ϛ | ϟ | ϡ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| omicron | pi | rho | sigma | sigma | tau | upsilon | phi | chi | psi | omega | stigma | koppa | sampi |

Table A.2: Bulgarian Cyrillic letters, each with a spelling no other letter has.

| а | б | в | г | д | е | ж | з | и | й | к | л | м | н | о | п |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a | b | v | g | d | e | zh | z | i | j | k | l | m | n | o | p |

| р | с | т | у | ф | х | ц | ч | ш | щ | ъ | ь | ю | я |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| r | s | t | u | f | h | c | ch | sh | sht | ae | ye | yu | ya |

Table A.3: the combining marks of the alphabets of the EU's official languages, each by a name. A mark with no name
gives no label.

| Mark | Name | Letters (examples) |
| --- | --- | --- |
| U+0300 | `grave` | à è ì ò ù |
| U+0301 | `acute` | á é í ó ú ý ć ń ś ź |
| U+0302 | `circumflex` | â ê î ô û |
| U+0303 | `tilde` | ñ ã õ |
| U+0304 | `macron` | ā ē ī ū |
| U+0306 | `breve` | ă |
| U+0307 | `dot` | ė ċ ġ ż |
| U+0308 | `diaeresis` | ä ë ï ö ü |
| U+030A | `ring` | å ů |
| U+030B | `double-acute` | ő ű |
| U+030C | `caron` | č ď ě ľ ň ř š ť ž |
| U+0326 | `comma` | ș ț |
| U+0327 | `cedilla` | ç ģ ķ ļ ņ |
| U+0328 | `ogonek` | ą ę į ų |

On `s` and `t` a cedilla (U+0327) is read as the comma (U+0326). Romanian's `ș` and `ț` are also printed `ş` and `ţ`,
the form of older texts. One letter shall have one label: `ş)` and `ș)` both give `s-comma`.

Table A.4: letters of those alphabets that Unicode does not write as a letter and a mark, each by a name.

| đ | ł | ø | ħ | æ | œ | ß |
| --- | --- | --- | --- | --- | --- | --- |
| d-stroke | l-stroke | o-stroke | h-stroke | ae-letter | oe-letter | sharp-s |

Table A.5: in a word, the base letter of a letter that Unicode does not write as a letter and a mark. The table is
closed. As a list letter, a letter of Table A.4 keeps its name; `þ`, `ð`, `ı` and `ŀ` have no name there.

| ł | ø | đ | ħ | ı | ŀ | ß | æ | œ | þ | ð |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| l | o | d | h | i | l | ss | ae | oe | th | d |

## Annex B (normative): test vectors

The test vectors are in `vectors/legal-reference-vectors.json`, format `legal-reference-vectors/v0`. The file names no
software and no file of any implementation. An implementation conforms to clause 4 when each of these holds:

- It reads each string of `valid` to the parts given, and writes the parts back to the same string. There are 56
  strings. They cover the EU, twelve States and three regions, and four of them are of agreements. Each names its
  edition.
- It refuses each string of `invalid` with the error given. There are 28 strings, and every error of LEXPIN-4-18 has
  one. The error `edition_needed` has four: a place with no edition, an act key alone, `@` with nothing after it, and
  `@` with a language and no day. A language with no `@` is `act`.
- It gives each printed label of `labels` the label given, or no label where the file gives `null`.
- It gives each text of `quotes` the normalised form and the digest given, by the algorithm each names (`algorithm`).
- It reads each act part of `act_keys` to the positions given, or refuses it where the file gives `null`.

One list is of clause 6.2 and needs the registers. A resolver that holds the registers' lists of kinds refuses each
string of `unknown_act_kinds` with the error given, at the kind given (10 strings). Each of them is well formed.

`vectors/in-force-vectors.json` (format `lexpin-in-force-vectors/v0`) is of clause 6 too. A checker given a day gives,
for each case, the answer given from the in-force period and the day (LEXPIN-6-05), or the day refused. There are 24
cases. A period gives its check day as `checkedOn` (LEXPIN-5-03). A period that needs no check (a judgment's) says so
as `needsNoCheck`. Each kind of period has a case:

- a last day with a check day not before it;
- a last day with a check day before it;
- a last day with none;
- an open period with and without a check day;
- one that needs no check;
- a first day after a final last day;
- a period stated as none (the edition has no period);
- no period stated.

`vectors/legal-reference-vectors.json` also holds the closed lists: `kinds` (Table 1), `counted_kinds`, `readings` and
`errors`.

NOTE: The reference implementation also holds a reader of printed citations and its vectors,
`vectors/citation-vectors.json`. They are informative: a tool beside the standard, and no part of the conformance of
a reference string.

NOTE: The reference implementation also holds the check of clause 6, as an entry of its own (`check`). It takes a
reference and a library, and gives the words of the place, or the reason there are none. The caller's library gives
the kinds of act, the editions and their texts, so the check reads no file. It is informative. Its check with a day
follows LEXPIN-6-05, and a period it reads gives its check day as `checkedOn`.

## Annex C (informative): the registers

Each jurisdiction has its register in a file of `registers/` (clause 5.4). A register holds the kinds of act of the
jurisdiction, each with the rule that makes a key from an act's official number. It also holds the codes cited by a
name, the default language and worked examples. The registers of version 0:

| Jurisdiction | Register |
| --- | --- |
| `eu` European Union | `registers/lexpin-register-eu.md` |
| `int` agreements of States, the Union or territories with their own code (three kinds and one name) | `registers/lexpin-register-int.md` |
| `pt` Portugal, with its regions `pt-20` (Azores) and `pt-30` (Madeira) | `registers/lexpin-register-pt.md` |
| `es` Spain (the State's acts) | `registers/lexpin-register-es.md` |
| `es-nc` Navarra, and the 16 other Autonomous Communities of Spain: `es-an`, `es-ar`, `es-as`, `es-cb`, `es-cl`, `es-cm`, `es-cn`, `es-ct`, `es-ex`, `es-ga`, `es-ib`, `es-mc`, `es-md`, `es-pv`, `es-ri`, `es-vc`; and the three Historical Territories of the Basque Country: `es-vi`, `es-bi`, `es-ss` | `registers/lexpin-register-es-regions.md` |
| `ie` Ireland | `registers/lexpin-register-ie.md` |
| `pl` Poland (the acts of the Dziennik Ustaw, the Monitor Polski and the journal of the Komisja Nadzoru Finansowego, and of eight journals of ministers and central offices whose sites give each act an identifier with the journal's code) | `registers/lexpin-register-pl.md` |
| `de` Germany (the federal acts that the State's own identifier names: of the Bundesgesetzblatt, in its Part I, its Part II and, before 1951, with no Part; of the Bundesanzeiger; and the acts it identifies by no place of a federal journal) | `registers/lexpin-register-de.md` |
| `mt` Malta (the acts that the State's own legislation site lists, and the Rules of the Malta Financial Services Authority, codes cited by a name) | `registers/lexpin-register-mt.md` |
| `fr` France (the acts of the State: laws, ordinances, decrees and arrêtés) | `registers/lexpin-register-fr.md` |
| `nl` the Netherlands (the acts of the Staatsblad, the Staatscourant and the Tractatenblad, and of the water boards' Waterschapsblad) | `registers/lexpin-register-nl.md` |
| `pl-02` dolnośląskie, and 12 other voivodeships of Poland: `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32` (the acts of the voivode and of the voivodeship's organs in each one's voivodeship journal) | `registers/lexpin-register-pl-regions.md` |
| `nl-dr` Drenthe, and the 11 other provinces of the Netherlands: `nl-fl`, `nl-fr`, `nl-ge`, `nl-gr`, `nl-li`, `nl-nb`, `nl-nh`, `nl-ov`, `nl-ut`, `nl-ze`, `nl-zh` (the acts of each one's Provinciaal blad) | `registers/lexpin-register-nl-regions.md` |

The state of each register, and which jurisdictions have none yet: `lexpin-register-state.md`.

## Annex D (informative): what the string is built on

- The path style (`art_1/par_2`) and the kinds follow the ELI subdivision table of the EU Publications Office.
- `@` for the version date and `:lang` after it follow Akoma Ntoso and URN:LEX.
- Counting an unnumbered part follows Akoma Ntoso.
- The quote as the anchor, never a character position, follows the W3C Web Annotation `TextQuoteSelector`. A
  character range shifts each time a text is extracted again, and it fails silently.
## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 30 November 2026 | First text: the string (clause 4), the register (5), the check in three steps (6), the optional `ref` on a receipt's `law` entry (7) and on a conformance pack's source (8), the label rule (Annex A), the test vectors (Annex B). The string is its own OBT part, optional at first: an engine may give the string beside each law entry, and if it gives one, it shall pass the check. Clause 5.4 is a draft. Part 3's schema and check take `ref` in a later step, with the check of clause 7. The same day: LEXPIN-5-04 derives the ids of a Decision and an Implementing Decision too (`dec`, `dec-impl`), so a `ref` can stand beside an Art. 395 measure; clause 6.4 says the Implementing Regulation's text holds no recitals. OBT-REF-7-02: the edition is the text the issuer read, never dated after the tax point (a consolidation does not prove which words of a rate list were in force on an earlier day). OBT-REF-7-07: the issuer may resolve its references before release, by a test over every reference its software can write. Each country annex is its State's register (LEXPIN-5-07: the key rules, the named codes, the examples; no list of every act), and the standard is called LexPin. Clause 10, Versions. LEXPIN-5-07: the country annex also names the default language of its State's acts, whose labels a reference writes (LEXPIN-4-12). Clause 4.5: two notes from real law (German and Italian citations): a printed style is not a place; a part counted in words is a counted kind. LEXPIN-4-04: a body with no ISO 3166-2 code is named by the kind (for example, Belgium's Communities). |
| v0 working draft | 30 November 2026 | Annex A step 5: a list letter with a mark keeps the mark, by name (Tables A.3 and A.4). Found on real law: Spain's Ley 37/1992 has a point `ñ)`, and it got the label of `n)`; `đ`, `ł`, `ø`, `ħ`, `æ` and `ß` got no label at all. A mark in a word is still dropped (`Único` is `unico`), so no label of an existing reference changes. The rule now runs over the VAT laws of ten Member States held on disk (CZ, DE, DK, ES, FR, GR, HR, IE, IT, LV): every article number and every list letter they print gets a label, and no two get the same. |
| v0 working draft | 30 November 2026 | Annex A, Table A.3: on `s` and `t` a cedilla is read as the comma, so Romanian's two printed forms of one letter give one label. The kinds of Table 1 are now held against the Publications Office's subdivision table (68 concepts, version 20260923-0): each concept is one of the kinds or is stated as none, and ten parts of an act have no kind yet (a citation of the preamble, the words after a list, a subsection, and seven formal parts). No kind is added by this change. The same day, from the VAT laws of Malta and Poland put on disk to check the rules on real law: LEXPIN-4-12 says that a label is the one of the act's default language where the language versions print different labels for one place (Malta's Maltese version prints `(ċ)` where its English version prints `(c)`). The same day, after the kinds were held against the Publications Office's table: three kinds are added to Table 1 for the parts of an act a lawyer cites and no kind named (`wrp`, the words after a list; `cit`, a citation of a preamble; `ssct`, a subsection), and `int` is a counted kind (the law prints no label for the words before a list, and a segment has a label). LEXPIN-4-13 says that the label of a counted kind is a whole number from 1 and any other label is refused. Seven formal parts of an act stay with no kind (the enacting formula, the final part and five more). Annex C names `pt-30` `dlr` (Madeira). The vectors hold 37 valid and 25 refused strings. The same day, from two more laws put on disk (a Flemish code from Justel, and the Netherlands' Algemene wet bestuursrecht): Annex A step 9 writes `/` and `:` inside a label as `-` (Belgium's `Art. 1.1.4/1` and the Netherlands' `Artikel 3:40` had no label at all), and step 1 removes the French ordinal mark of "first" (`§ 1er` is `1`, `Ier` is `i`). Each country has its own bodies that make law and rules: Annex C gains five kinds for Portugal, each a kind of an act on disk (`lei-organica`, `dreg`, `despacho`, `despacho-normativo`, `decl-ret`); every Portuguese act on disk has a key of the list, of the kind and number its own text prints. OBT Part 7, Annex D, then lists 20 codes cited by a name, each a code held on disk under the title its own text prints (LEXPIN-5-07 said "about 5 to 15"; it says "a short list" now), and says that a Portaria and a Declaração de Retificação are numbered by series. Two proposals were left out because no text on disk supports them: a row for the Constitution, and a kind for a Circular (of three citations on disk, two are Circulars of the former customs directorate, with a series). Then two more kinds for Portugal, from the accounting and the anti-money-laundering texts on disk: `aviso` (the accounting standards of the SNC are Avisos of the Diário da República, 2.ª Série) and `bdp-aviso` (the Banco de Portugal numbers its own Avisos, so the kind names the issuer). The table of the state of the registers, `lexpin-register-state.md` (new, written from what exists), shows seven steps for the European Union and each Member State, and a NOTE under LEXPIN-5-07 points to it. On its first day: none complete, Portugal 6 of 7 steps, the European Union 4. Then the first jurisdiction whose kinds are held against its own list: Portugal's, against Lei n.º 74/98, artigo 8.º n.º 1 (the categories of act numbered apart, as republished by Lei n.º 43/2014). Eight kinds come from that list (`lei-constitucional`, `pr-decreto`, `ar-resolucao`, `cm-resolucao`, `decreto`, `tc-acordao`, and in the Regions `drr` and `alr-resolucao`), each with an act that a text held cites by its number; four categories stay open (other courts, the Representantes da República, Pareceres, Declarações that are no correction), and the state table shows that count. Then every category of that list has its kind: one act of each of the four open categories is held from the official journal, which gives seven kinds (`stj-acordao`, `sta-acordao`, `tdc-acordao`, `rr-acores-decreto`, `rr-madeira-decreto`, `ce-parecer`, `declaracao`). A count of every name of a numbered act or document that the Portuguese texts held cite gives four kinds more, all outside that list (`despacho-conjunto`, `regulamento`, `bdp-instrucao`, and in the Regions `decreto-regional`), and nine names with no kind yet, each with its reason; the state table now shows that count ("9 open") in place of the four. Then the first of the nine is closed, the Circular: the tax administration's own three lists of its Circulares are held, and they give two kinds, `at-circ` (the Autoridade Tributária e Aduaneira and the DGCI before it) and `dgaiec-circ` (the customs directorate, with `.s2` for its Série II); eight names stay open. The state table also lists, for each open name, the body and the text still to get. In the same change, LEXPIN-5-07 states the default language of the European Union's register, English (`en`), and the new LEXPIN-5-08 states when a country annex's list of kinds is complete (each category of the State's own list has its kind, and each cited name has a kind or is named as having none yet, with the reason). Then the Union's primary law: the two Treaties and the Charter are held as text (the consolidated version of Official Journal C 202, from the Publications Office) and are cited by a name, `eu:teu`, `eu:tfeu` and `eu:charter`; Annex C lists them. Then the Union's kinds are held against the Union's own list, Article 288 of the Treaty on the Functioning of the European Union: four kinds more, each named by the Publications Office's code for the type and each with an act that a text held cites (`reg-del`, `reco`, `dec-framw`, `joint-action`); an Opinion and a Common Position have no kind yet, and the state table says so ("2 open"). Then the Common Position has its kind, `compos`: the Publications Office's own record of the act cited gives it that type, so the wording of the code's definition was no ground to leave it out; one name stays open, the Opinion. |
| v0 working draft | 30 November 2026 | LexPin is a standard of its own. This text came out of OBT Part 10 with its clause numbers. Every rule id of clauses 4, 5, 6, 9 and 10 takes the prefix `LEXPIN-` in place of `OBT-REF-`. The numbers stay: LEXPIN-4-12 is LEXPIN-4-12. Clauses 7 and 8 (the use in an OBT receipt and an OBT conformance pack) stay in OBT Part 10, which is now a profile of LexPin. Clause 7 here points to it, and 8 is not used. Portugal's register, until now Annex D of OBT Part 7, is `registers/lexpin-register-pt.md`. The test vectors are `vectors/legal-reference-vectors.json`, and the state of the registers is `lexpin-register-state.md`. The rows above are the history of this text while it was OBT Part 10. They keep their words, with the rule ids in their new form. |
| v0 working draft | 30 November 2026 | The register of the European Union is a file of its own, `registers/lexpin-register-eu.md`, as Portugal's is. Annex C no longer holds a table of kinds: it lists the registers. The Union's kinds, the paragraph on Article 288 and its codes cited by a name moved to that file word for word. Portugal's kinds were already in its register, so no fact is written twice. LEXPIN-5-06 and LEXPIN-5-07 name the files in place of Annex C. |
| v0 working draft | 30 November 2026 | LEXPIN-5-07: Portugal's codes cited by a name are 20 codes of law and 34 accounting standards. It read "a short list, Portugal: 20". The state table counts all 54. A single reader finds every row of a register whose first cell is an act key, for the table and for the LexPin page. |
| v0 working draft | 30 November 2026 | Spain has its register, `registers/lexpin-register-es.md`. It holds six kinds of the State's acts, each named by the value of Spain's own table of the types of act. The number of an Orden is written as Spain's specification writes it (`es:o.2021.hfp1335`). It also holds three codes cited by a name. Annex C lists it. |
| v0 working draft | 1 December 2026 | LEXPIN-5-07 no longer states a count of Portugal's named codes: the state table holds the count of each State. Portugal's and Spain's registers have a row for the Constitution (`pt:crp`, `es:ce`). |
| v0 working draft | 1 December 2026 | A kind of act that its jurisdiction does not have is refused in step 2 by a name of its own, `act_kind_not_in_register` (LEXPIN-5-06, LEXPIN-6-02). Until now it gave `act_not_in_register`, the same as an act that the resolver does not hold. The vectors have a list for it, `unknown_act_kinds` (Annex B). Step 1 does not change: it needs no register. |
| v0 working draft | 1 December 2026 | Ireland has its register, `registers/lexpin-register-ie.md` (Annex C). It holds five kinds, each the value of the State's own list of its types of act, and the Constitution as a code cited by a name. The vectors have an Irish string (`valid`, 38) and an Irish kind that does not exist (`unknown_act_kinds`, 4). They also have the label of a subsection that the Irish Constitution prints with a degree sign (`labels`). |
| v0 working draft | 1 December 2026 | LEXPIN-4-12 says what was done and not written. The word that names the kind of unit is not part of a label (`Annex III` is `iii`, `Schedule 2` is `2`). Where one act has two series of units of one kind, each label of both series keeps its word (the CIVA's `lista-i` and `anexo-a`). Every annex label in use fits it. A vector for an Irish Schedule: `ie:act.2010.31/anx_2/par_9` (`valid`, 39). |
| v0 working draft | 1 December 2026 | Poland has its register, `registers/lexpin-register-pl.md` (Annex C). A Polish act has no number of its own. So LEXPIN-4-08 says what the key takes where a State identifies an act by its place in its official journal. The key takes the position of the act's first publication and the journal's year. A cite by the position of a consolidated text names an edition. An issue number is not part of a key. LEXPIN-4-07 names the journal's year. LEXPIN-4-05 has a second example of `.extra`: the code of an official journal (`.mp`, the Monitor Polski). The vectors have a Polish string with that code (`valid`, 40) and a Polish kind that does not exist (`unknown_act_kinds`, 5). The note of clause 5.4 names the eighth step of the state table, the census of the bodies. |
| v0 working draft | 1 December 2026 | Annex A, step 5 and the new Table A.5 cover a letter that Unicode does not write as a letter and a mark. In a word, such a letter is written as its base letter. It uses a closed table of eleven letters (`Uchwała` gives `uchwala`, `Maßgabe` gives `massgabe`). Until now such a word had no label. A list letter does not change: `ł)` is `l-stroke`, and `þ)` has no label. No label in use has one of these letters. Found when Poland's kinds were named. The vectors have fourteen labels more. |
| v0 working draft | 1 December 2026 | Germany has its register, `registers/lexpin-register-de.md` (Annex C). A German federal act has no number of its own, and no record of the State states the sort of act for every act. So LEXPIN-4-08 says what the kind is there. It is the series that numbers the act, as the State's own identifier names it: the Part of the official gazette, `bgbl-1`, `bgbl-2`. The id is the act's number in that Part, or `s` and a page for an act of before 2023. The vectors have two German strings more (`valid`, 42), a German string with a kind Germany does not have (`unknown_act_kinds`, 6) and a German act key (`act_keys`). Clause 1 says that court decisions are outside version 0 and use the ECLI. The Council's conclusions are in clause 2.2. The note of clause 5.4 says that a court counts as covered in the census. Annex B names the reader of printed citations and its vectors as informative. Clause 6.4 says that a register's data in a form for programs comes after the first release. |
| v0 working draft | 1 December 2026 | Navarra has two kinds under its own jurisdiction, `es-nc`, in Spain's register (Annex C). They are a Ley foral and a Decreto-ley foral, each from the State journal's own record of one. The vectors have two strings more (`valid`, 44). One is a place of a Ley Foral of Navarra. The other is a German act that was signed in 2022 and is number 1 of the gazette of 2023 (the year of a key is the gazette's). |
| v0 working draft | 2 December 2026 | The regions of Spain that make laws of their own have a register of their own, `registers/lexpin-register-es-regions.md` (Annex C). It holds Navarra, which was in Spain's register, and the 16 other Autonomous Communities. Each is a jurisdiction under its ISO 3166-2 code (LEXPIN-4-04, which does not change). A Community has a kind only from the State journal's own data of one act of that Community and rank. The key comes from the State's identifier of the act. The vectors have one string more (`valid`, 45): a Decreto-ley of Cataluña, `es-ct:dl.2009.1`. Annex B's note names the second entry of the reference implementation, the check of clause 6. |
| v0 working draft | 2 December 2026 | Malta has its register, `registers/lexpin-register-mt.md` (Annex C). The State's own site of legislation gives each act an identifier and a type. An Act and a Legal Notice are numbered by year: they are its two kinds. A Chapter of the Laws of Malta and a piece of subsidiary legislation have a number and no year. So LEXPIN-4-08 lets a register that holds the State's list of those identifiers name the acts of such a series by a rule made from the State's own identifier (`mt:cap-406`). A name that the list does not have is not in the register. LEXPIN-5-07 says which language is the default where a State has more than one: the language of the text that prevails by the State's own law (Malta: Maltese). It also covers the case of a law that lets a text prevail only for an act made in more than one language (Ireland). And it says that a default language, once stated, does not change. The vectors have six strings more (`valid`, 51). They are two numbered acts of Malta, three names, and one point whose letter the English and the Maltese text print differently, read from each text. The vectors also have one printed label, one act part, and one unknown kind (7). |
| v0 working draft | 2 December 2026 | Ireland's register states the default language of each act that it names. It takes it from the State's own records of the language in which the act was made (LEXPIN-5-07, whose example of Ireland now says so). The Constitution of Ireland and the Twenty-seventh Amendment of the Constitution Act 2004 have the default `ga`. An Act made in English keeps `en`. The vectors have one string more (`valid`, 52). The Constitution's place with no language is its Irish text, and `ie:cons@2019-11-13:en/art_15/par_2/pnt_1` is the English text of the same place, with the same labels. |
| v0 working draft | 2 December 2026 | The acts of towns and other local authorities are outside version 0, as court decisions are (clause 1; clause 6.4). A register gives such an act no kind and no key. A category of a State's own list that holds only such acts does not count as a category with no kind (LEXPIN-5-08). Which level is local is what the State's own law says. Malta's bye-laws of local councils are outside version 0, not open: Malta's register has two things with no key yet. |
| v0 working draft | 2 December 2026 | An act with no number that may share its day with another of its kind has a key by rule (LEXPIN-4-05, LEXPIN-4-08). Its `id` is its month and day, as before. Its `extra` is the identifier that the State's own record gives it, so that no key changes when a second act of its day is made. Found on France ([`fr/registers/act-kinds/`](evidence.md#e-fr-registers-act-kinds)). The State's legal database (the DILA's LEGI dump of 8 November 2026) holds 92 841 arrêtés, none with a number of its own. Of these, 90 035 share a day with another, and every one since 1990 but 12 has a NOR. (Six NORs of 141 003 are on two records.) France still makes decrees with no number too (the last of 3 November 2026), next to its numbered ones. An act that the record gives no such identifier takes the identifier of its record in that database. Old acts with no number of a kind that is numbered today are a closed list: France's laws until 1949, its ordinances until 1944. They take `extra` only on a day that two of them share. The vectors have one string more (`valid`, 53) and one act part more (`act_keys`). The grammar is unchanged: the key had the field. |
| v0 working draft | 2 December 2026 | LEXPIN-5-07: a text that an act approves in its annex, with articles of its own, is a code cited by a name. The approving act keeps its key for its own articles. For example, the VAT exemption code M42 cites «artigo 6.º, n.º 2» of the regime that Decreto-Lei n.º 21/2007 approves. The decree-law has an artigo 6.º of its own. Portugal's register gains two such codes, `pt:renuncia` and `pt:oss`. |
| v0 working draft | 2 December 2026 | France has its register, `registers/lexpin-register-fr.md` (Annex C). It holds seven kinds, each a sort of act that the State's legal database records. They are held against France's law on what the Journal officiel publishes (Code des relations entre le public et l'administration, article L221-9). A numbered act's id is its official number with a year of four digits (`fr:decret.2008.310`, `fr:loi.1978.17`). An arrêté and a decree with no number carry the NOR as `extra` (LEXPIN-4-08). Thirteen codes are cited by a name, the Code général des impôts and each of its four annexes among them. The vectors have a French string in `unknown_act_kinds`. |
| v0 working draft | 2 December 2026 | The Netherlands has its register, `registers/lexpin-register-nl.md` (Annex C). A Dutch act has no number of its own. The State names the act as made by the publication that made it (`stb-1968-329`). So the kind is the journal of that identifier, as Germany's is the Part of its gazette. The kinds are `stb`, `stcrt` and `trb`, held against the law on publication (Bekendmakingswet, articles 4 and 5). The key and the identifier give each other (`nl:stb.1968.329`). A text in force on a day is an edition. The vectors have a Dutch string in `unknown_act_kinds`. |
| v0 working draft | 2 December 2026 | Clause 1: some bodies are not courts but decide a matter by law, in a function of a judicial nature (Ireland's Constitution, Article 37). Their decisions are outside version 0, as court decisions are. In the census such a body counts as covered. |
| v0 working draft | 3 December 2026 | Clause 1: a document that the body which makes it does not publish is outside version 0, as no text can cite it by a number. An example is the European Central Bank's instructions (its Rules of Procedure, Article 17.6). |
| v0 working draft | 3 December 2026 | LEXPIN-4-04 names a second body with no ISO 3166-2 code: a Dutch water board. It is keyed under `nl` by its journal, the Waterschapsblad, which numbers the acts of all the water boards in one series (`nl:wsb.2024.26534`). The rule does not change. |
| v0 working draft | 3 December 2026 | The twelve provinces of the Netherlands have a register of their own, `registers/lexpin-register-nl-regions.md` (Annex C). Each is a jurisdiction under its ISO 3166-2 code (LEXPIN-4-04, which does not change). Its kind is its journal, the Provinciaal blad (`nl-dr:prb.2024.20123`). Annex C's row of the Netherlands names the water boards' Waterschapsblad. |
| v0 working draft | 4 December 2026 | The three Historical Territories of the Basque Country are jurisdictions under their ISO 3166-2 codes, `es-vi`, `es-bi` and `es-ss`, in the register of Spain's regions (Annex C). Each makes its own tax law. Each kind is read from an act as the Territory's own journal prints it. |
| v0 working draft | 4 December 2026 | Thirteen voivodeships of Poland have a register of their own, `registers/lexpin-register-pl-regions.md` (Annex C). Each is a jurisdiction under its ISO 3166-2 code (LEXPIN-4-04, which does not change). An act of the voivode or of an organ of the voivodeship is keyed by its position in the voivodeship's journal (`pl-02:uchwala.2025.328`). |
| v0 working draft | 4 December 2026 | Every reference names its edition (LEXPIN-4-01, the grammar of clause 4.1). A string with no edition is refused with `edition_needed` at clause 6.1, so no check needs a register to find it. Before, only a reference to an act with two editions in the register needed one. The error `counted_kind_needs_edition` is gone: a counted kind is in an edition like every place. Each edition entry of a resolver's register holds its in-force period (LEXPIN-5-03): the days its words were the act's text in force. Each day comes with the words that state it: the act's own provision, the State's general rule with the day of publication, or the official publisher's note in its consolidation. An open last day comes with the day it was last checked. That day is a record that the publisher's current text was still that edition, and never a listing on an index. A check may be given a day (LEXPIN-6-05: `edition_not_in_force`, `in_force_not_known`). LEXPIN-4-09 says which day a consolidation takes when it states its version by the last act it holds. It also says that which edition a document names is that document's own rule. The act key alone names an act and is not a reference. The examples of clause 4.8 name their editions. The Greek one is now law 3469/2006. (The example of law 2859/2000 named an article of the code that law approves, which LEXPIN-5-07 keys apart.) |
| v0 working draft | 5 December 2026 | Fixes to the edition rule of 4 December. LEXPIN-5-03: an entry holds its first day, its last day or its check day, each with its words or record. It also holds a later language's first day and the earlier statements of its period. The first day is the latest of the days on which the changes the edition holds entered into force. That is the day its words are part of the law in force, not the day they govern facts from. A publisher's text cut at a later stage of one change is the exception: it takes the day it was cut at. Words that apply from a later or an earlier (retroactive) day are in the edition from its first day, a limit of clause 6.4. A later retroactive change does not shorten an earlier edition's period. A court's annulment is a change, in force from its publication. The Union's fallback day is the twentieth day after publication. For a directive not addressed to all Member States and a decision with named addressees, it is the day of notification (Article 297 TFEU). There is no period where the addressees were notified on different days. The last day is the day before the act's next change enters into force. It is stated with its words and never taken from the next edition held. A check day is a record of the official publisher's current text, with its own statement of how current it is (an earlier stated day wins), or a search of the official journal. For a document that is not law, a check day is a search of its body's later documents. The corrected edition takes a rectified one's first day. A document that is not law starts on the day it states it applies, else the day it was issued. A revision under the same number is a new edition; one under a new number or a new key is another act. A judgment is in force from the day it was delivered. A treaty of more than two parties has no period in version 0. LEXPIN-4-09: the first text is `orig`, never a day. A dated edition holds a change or a correction. One day names one text in one act and one language. The edition's day is a name, never a day in force. Each later stage of one act takes its own day. LEXPIN-4-10: a language first published later states its own first day. LEXPIN-5-02: an edition's text is an official one, and its entry names whose (its publisher), as a check reads that text. Two official texts of one edition hold the same law. Where their words differ, a quote's digest shows the words meant. LEXPIN-4-09: one day names one edition, whichever official text prints it. LEXPIN-4-01: a string with no `@` and no other fault is `edition_needed`. A string whose part before its path is not an act key gives that part's error (`pt:civa:en/art_1` is `act`). LEXPIN-4-02 and the summary name the two choices of one spelling (a container; a name and a number). LEXPIN-6-02 and 6-05: the day check comes once the reference is resolved and before its quote is checked. It never undoes resolution, and it answers by six ordered conditions. A day is a calendar day of the act's jurisdiction; any other is refused as the caller's fault, with no check made. Clause 6.4: a consolidation can lag behind the journal. Version 0 holds no later language's text, no earlier statement of a period and no register for `int`. Clause 7: a profile that ties a reference to a day checks it with LEXPIN-6-05. Annex B: 27 refused strings (a language with no `@`), and `vectors/in-force-vectors.json`, 16 cases of the check with a day. The example of clause 4.8 for a Commission document is `eu:ec-notes.2014.tbe@orig/pnt_5.5.2#q=…`. It names the edition the register holds, with no default language written. Of 4 December too, and not in its row: LEXPIN-5-02's sentence on a code approved in an annex, and the rule of `orig` with a language (LEXPIN-4-10). Also of that day and not in its row: LEXPIN-10-04, and the first paragraph of clause 6.4 on an edition's parts. A string quoted in a row before 4 December is as it was then. |
| v0 working draft | 5 December 2026 | LEXPIN-5-09: a row may hold the act's version list, the publisher's own list of the act's versions as read on a day, with a record. Each listed version is an edition named by the day the list gives it, with its in-force period, whether or not the register holds its text. An edition with no text held resolves its act and edition, reads no segment and checks no quote (LEXPIN-6-02, LEXPIN-6-04). The list read is a check of every version on it (its check day by LEXPIN-5-03). Where the list gives two versions one day, neither is an edition. A row states from which version its list holds every change. LEXPIN-4-09: a page whose reader picks the day it prints is named by the day of the publisher's version it shows. LEXPIN-5-02: such a page's words are the note of the change it holds that was published last. LEXPIN-5-03 and clause 3: an edition's last day is the earliest of three days. One is the day before a change it does not hold entered into force. Another is the day before the next stage of a change a publisher cut in stages. The third is the act's own last day. An edition holds a change also where a later change replaced its words, and a stage text holds its change. An edition whose first day would come after a last day not after its check day has no period. Every checked entry states its check day where its check gives one. A period is certain up to that day only, a known last day too (a later change can move it). A last day not after its check day is final. A check that searched the official journal, or a body's later documents, takes the day it searched up to. A check that read a publisher's text takes the day up to which the publisher states it is current, never a day a page prints because its reader picked it. Or else it takes the day before its last act was published. A judgment's period needs no check. LEXPIN-4-09 and 5-03: a writer who means the text in force on a day takes the edition for which a check with that day answers in force, never the nearest. LEXPIN-5-02: an edition whose text the register does not hold is checked by the record of its version list. LEXPIN-6-02: where the row holds a version list, an `edition_not_in_force` error names the edition in force, or says that none is known, or that none was. LEXPIN-6-05: in force only up to the check day, and a last day after the check day decides nothing. The first answer reads "the register states that the edition has no period". With a version list, the answer names the edition in force, or says that none is known, or else that none was. Clause 6.4: its example of a later day is an amendment's «produz efeitos». The in-force vectors and the package's check follow the rule of 4 December until the reference implementation's resolver does. Annex B: five of the vectors' cases are not conformance tests until then. No string, label or error code changes. The answer of a check with a day gains a part. |
| v0 working draft | 6 December 2026 | The reference implementation's check with a day and its vectors follow LEXPIN-6-05 as amended on 5 December. A period is certain up to its check day (`checkedOn`, now for a period with a last day too) and no further. A last day not after it is final, and a last day after it decides nothing. A judgment's period needs no check (`needsNoCheck`). Annex B: 24 in-force cases (were 16), with the kinds of period they cover. The five that rested on a last day with no check day now carry one, and eight cases are new. The NOTE on `check` no longer names the rule of 4 December. No string, label or error code changes. |
| v0 working draft | 7 December 2026 | Agreements (`int`): the MLI, protocols and the year of a treaty's key. LEXPIN-4-04: an agreement's parties are States, the Union, or territories that make agreements in their own name under their own ISO 3166-1 code. LEXPIN-4-05 names the new use of `extra`. LEXPIN-4-07: an agreement's year is that of the day it states it was done, or of the last of the days its closing words or notes state. Where its texts differ, its default language's text decides. The year is never that of its entry into force. A third kind, `caa`, is for an agreement of the competent authorities (LEXPIN-4-08, LEXPIN-5-03). A protocol done on an agreement's day and stated to be part of it, or of the agreement it amends, is a place of the agreement done that day (Table 1). An agreement with no official id says so (LEXPIN-5-01, LEXPIN-5-05). All of it was checked against the treaties on disk: 95 keys, each read from the agreement's own closing words, and 3 texts with none (`registers/lexpin-register-int.md`, «The agreements on disk»). LEXPIN-4-08: an agreement's `id` is its two parties' ISO 3166-1 codes on that day, in alphabetical order. The Union is `eu`, and a party with no code gives no key. A kind the same parties can make twice in a year carries the month and day it was done as `extra` (`int:prot.2012.ch-pt.06-25`). An agreement with more than two parties is a name of the `int` register (`int:mli`), the Treaties of the Union excepted. LEXPIN-4-13 and Table 1: `prot` is a protocol done with its treaty and part of it, counted where the treaty numbers none. LEXPIN-5-02: an agreement's depositary's certified text is official. A translation that is not authentic is not an edition, and a synthesised text is not an edition of either act. LEXPIN-5-03: an amending protocol is a change of the treaty. With no official text of the treaty as amended, no edition is in force after it. A mutual agreement of the competent authorities is an act of its own and not a change. The Multilateral Convention is not a change of a treaty it covers (its Explanatory Statement, paragraph 13). LEXPIN-5-05: an agreement's official ids are the identifiers given to the agreement itself (its depositary's number, a party's own number for it). A State's act that prints it keeps its id for that State's key. LEXPIN-5-07 covers the register of agreements (`registers/lexpin-register-int.md`). An agreement's default language is that of the prevailing text; `en` where the Union is a party; or else the first authentic one by BCP 47 tag. A State's publication of a treaty keeps its key for that publication only. Clause 6.4 states what the `int` register holds and that a check does not say whether another agreement applies. Four examples in 4.8. |
| v0 working draft | 7 December 2026 | The digest's algorithm, named, and how a later one is written: `#q=` is kept, and a later algorithm takes the next number. LEXPIN-10-05: the algorithm is `lexpin-q1`, and `#q=` names it in every version. A marker is the part from `#` to `=`. A later algorithm takes the next number (`lexpin-q2`, written `#q2=`), and `#q1=` is never written. A reference carries one digest at most, and a reader of this version refuses any other marker. LEXPIN-10-01: a marker names an algorithm, never a version of this document. LEXPIN-10-03: a later version may add a digest algorithm. LEXPIN-4-16 names its 25 white-space code points (no longer left to an engine's `\s`). LEXPIN-4-17 says a lone surrogate is hashed as U+FFFD. Annex B: 28 invalid strings (`#q2=` refused), and each quote names its algorithm. The reference implementation makes the digest in a browser too (`quoteFingerprint`). The LexPin page has a box that makes it and compares it. |
| v0 working draft | 8 December 2026 | LEXPIN-6-02: `place_not_on_disk` also answers for an edition whose text holds only some places of the act (the articles a parse kept, each whole). It answers when the path is not one of them nor inside one (the act as a whole, a place that holds one of them, a range). A container the held places do not write (LEXPIN-4-14) is first left out and not checked. Such a place may be in the act, so it is never `place_not_in_text`. LEXPIN-5-02: an entry whose text is of one place or some places only holds their paths. Clause 6.4: the reference implementation also narrows a text kept as parts keyed by their paths. The reference implementation: an edition may state the places it holds (`holdsOnlyPlaces`). `holdsOnlyPlaces` is checked as a fault of the library when it is empty, not a path, or set with `holdsOnly`. A parsed form of no one act, `path_entries`, keys each entry by its place written as a path, in the act's order (each key read by clause 4, `parseLegalPath`). It also names the places under which a part could not be keyed (`partsNotAllKeyed`); two parts that print one label are neither keyed. Under such a place, a label not found stops the narrowing and is never refused. |
| v0 working draft | 12 December 2026 | Clause 6.4 covers a text kept as parts keyed by their paths. Some words of such a text are in the place's text, where the act prints them, and in none of its parts' texts. One sort is the words a place prints after its parts that are its own (France's closing alinéas after a list's last term). The other is the words printed between two of its parts (a part the parse could not key). A quote of a closing alinéa is therefore at the place above the list, not at the list's last term. The reference implementation follows from its version 0.5.0 (an entry's `after` and `before` in `path_entries`). |
| v0 working draft | 12 December 2026 | LEXPIN-4-08 names Germany's series as its register holds them. Besides the gazette's Parts, they are the gazette of before 1951 (`bgbl`), the Bundesanzeiger's two series (`banz`, `banz-at`) and `hist`. It also names an act printed inside a number of the gazette (`de:bgbl-1.2026.352-2`), and an `id` that begins with a month and day because the State's own identifier does. Annex C: the scope of the registers of Poland, Germany and Malta as they now stand. |
| v0 working draft | 13 December 2026 | LEXPIN-4-13 and Table 1: `anx` is a counted kind where its act numbers none of its annexes, as `prot` is. The only «ANNEX» of Directive 2003/49/EC is `eu:dir.2003.49@2013-07-01/anx_1`. The reference implementation finds such an annex of the form `eu_articles`, kept as `annex`, from its version 0.6.0. |
| v0 working draft | 13 December 2026 | The whole text is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, rule id, rule word, example, quote, number or cross-reference changed. The first three History rows and the paragraph on modal verbs keep their words. LEXPIN-4-13: a heading that says what an annex holds is not its label. |
