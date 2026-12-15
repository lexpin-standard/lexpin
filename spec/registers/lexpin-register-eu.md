# LexPin register: the European Union (`eu`)

**Version:** v0 working draft, 15 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for the European Union

LEXPIN-5-07: this file is the register of the acts of the European Union. A numbered act's key comes from its official
number by the rule below. A document with no number and a code cited by a name each have a row. The jurisdiction is
`eu`. The default language is English (`en`): a reference writes the labels the English text prints (LEXPIN-4-12) and
names no `lang`.

| Kind | Act | The key from its official number |
| --- | --- | --- |
| `dir` | Directive | Council Directive 2006/112/EC → `eu:dir.2006.112`; Council Directive (EU) 2018/1910 → `eu:dir.2018.1910` |
| `reg` | Regulation | Regulation (EU) 2024/1624 → `eu:reg.2024.1624` |
| `reg-impl` | Implementing Regulation | Council Implementing Regulation (EU) No 282/2011 → `eu:reg-impl.2011.282` (the year is second in the key, wherever the title prints it) |
| `dec` | Decision | Council Decision (EU) 2020/1109 → `eu:dec.2020.1109` |
| `dec-impl` | Implementing Decision (a measure under Directive 2006/112/EC Art. 395 is one) | Commission Implementing Decision (EU) 2017/1870 → `eu:dec-impl.2017.1870` |
| `reg-del` | Delegated Regulation | Commission Delegated Regulation (EU) 2018/389 → `eu:reg-del.2018.389` |
| `reco` | Recommendation | Commission Recommendation 2003/361/EC → `eu:reco.2003.361` |
| `opin` | Opinion | the number the Official Journal prints in brackets under the act's title: Commission Opinion of 19 June 2024, C/2024/3849 → `eu:opin.2024.3849`; the older form: Commission Opinion of 16 June 2023, 2023/C 218/01 → `eu:opin.2023.c-218-01` |
| `dec-framw` | Framework Decision | Council Framework Decision 2004/68/JHA → `eu:dec-framw.2004.68` |
| `joint-action` | Joint Action | Council Joint Action 98/733/JHA → `eu:joint-action.1998.733` (a two-digit year is written in full) |
| `compos` | Common Position | Common Position 2007/140/CFSP → `eu:compos.2007.140` |
| `dir-impl` | Implementing Directive | Commission Implementing Directive (EU) 2015/2392 → `eu:dir-impl.2015.2392` |
| `dir-del` | Delegated Directive | Commission Delegated Directive (EU) 2026/2055 → `eu:dir-del.2026.2055` |
| `dec-del` | Delegated Decision | Commission Delegated Decision (EU) 2026/1948 → `eu:dec-del.2026.1948` |
| `guideline` | Guideline of the European Central Bank | Guideline (EU) 2026/2613 of the European Central Bank → `eu:guideline.2026.2613` |
| `ownini-opin` | Own-initiative opinion | the number the Official Journal prints in brackets under the title, as for `opin`: Opinion of the European Economic and Social Committee, The impact of demography on Social Europe (own-initiative opinion), C/2024/6867 → `eu:ownini-opin.2024.6867` |
| `opin-draft-nation-legis` | Opinion on draft national legislation (of the European Central Bank) | the Bank's own number, in brackets under the title (the Official Journal does not print the opinion): Opinion of the European Central Bank of 26 February 2024, CON/2024/6 → `eu:opin-draft-nation-legis.2024.6` |
| `ccss-dec` | Decision of the Administrative Commission for the Coordination of Social Security Systems | the year of the decision and the Commission's own number for it, in small letters with no space (`H 15` → `h15`): Decision no. S1 of the Administrative Commission for the Coordination of Social Security Systems of 12 June 2009 → `eu:ccss-dec.2009.s1` |
| `esma` | Document of the European Securities and Markets Authority (ESMA), by its own number | the year of the document's own date (the date its pages print beside the number) and ESMA's number without `ESMA`, in small letters: Guidelines on certain aspects of the MiFID II suitability requirements, 23 September 2022, ESMA35-43-3172 → `eu:esma.2022.35-43-3172`; the older number names the year and a language, and the key leaves the language out: ESMA Guidelines on Alternative Performance Measures, 05/10/2015, ESMA/2015/1415en → `eu:esma.2015.1415` |
| `ec-notes` | Explanatory Notes of the European Commission (not legally binding) | no number: the year and a short name of its subject (the table of documents below) → `eu:ec-notes.2014.tbe` |
| `ec-guide` | Guide or guidance of the European Commission (not legally binding) | no number: the year and a short name of its subject → `eu:ec-guide.2024.sme-scheme` |
| `vatcom` | Guidelines of the VAT Committee (the views of a consultative committee) | no number: the year and a short name of its subject → `eu:vatcom.2024.sme-scheme` |
| `cjeu` | Judgment of the Court of Justice of the European Union | the number and the year of the case, as the Court gives them: Case C-7/08 → `eu:cjeu.2008.7` |

Each example is an act that a text held for the Union prints by that name. For a Directive, a Regulation, an
Implementing Regulation, a Decision and an Implementing Decision, the official ids (the ELI and the CELEX number) come
from the key (LEXPIN-5-04). A case of the General Court (`T-`) has no rule yet: no text held cites one.

An older Opinion prints the year, the issue of the C series and a number in that issue. The two forms of an Opinion's
number name different documents. A number of the form `C/2024/3849` is never rewritten into the older form, nor an
older one into it.

The kinds of the European Union are held against the Union's own list. Article 288 of the Treaty on the Functioning of
the European Union: "To exercise the Union's competences, the institutions shall adopt regulations, directives,
decisions, recommendations and opinions." Articles 290(3) and 291(4) put the words "delegated" and "implementing" into
the title of an act, so those forms are kinds of their own.

The name of a kind is the code that the Publications Office's table of document types gives the type. It is written in
small letters, with `-` for `_` (`REG_DEL` → `reg-del`). `cjeu` names the Court. `dec-framw`, `joint-action`, `compos`
and `guideline` (the European Central Bank's, Article 12.1 of its Statute) are instruments that are none of the five.
`ec-notes`, `ec-guide` and `vatcom` are guidance, not legal acts.

Which code a cited act has is read from the Office's own record of that act. It is not read from the wording of a
code's definition: the record of Common Position 2007/140/CFSP gives it the type `COMPOS`.

Each of the five has a kind. No text held cites an Opinion by a number. So two Opinions are held as the Official
Journal prints them, and the Office's record of each gives the type `OPIN`. The Office has other codes with `OPIN` in
their name. Each is another type of document, and none has a kind.

No text held cited a delegated directive, a delegated decision or a guideline of the European Central Bank by its
number either. For each of these types, the newest act that the Office's data service gave is held as the Official
Journal prints it ([`eu/acts-by-category/`](../evidence.md#e-eu-acts-by-category)). The Office's record of each gives its type (`DIR_DEL`,
`DEC_DEL`, `GUIDELINE`). The record of Commission Implementing Directive (EU) 2015/2392, which texts held cite, gives
`DIR_IMPL`. So every delegated and implementing form of a directive and of a decision has its kind.

An opinion of the Court of Auditors is `opin` too. So are an opinion of a committee that an institution asked for and
an opinion of the European Central Bank on a proposed act of the Union. This is because the Office's record of each
gives `OPIN`. Each also prints the Official Journal's number under its title. The European Central Bank's opinion on a
proposed act of the Union also prints its own number beside it, `(CON/2024/13) (C/2024/3869)`, and the key takes the
Official Journal's, `eu:opin.2024.3869`. A committee's opinion on its own initiative (`OWNINI_OPIN`) and the European
Central Bank's opinion on draft national legislation (`OPIN_DRAFT_NATION_LEGIS`) are other types of the Office. Each
has its own kind.

A body that is not an institution and numbers its documents itself has a kind named after it. The name is the code of
the body in the Office's table of corporate bodies, then the code of the type.

Under Article 71 of Regulation (EC) No 883/2004, the Administrative Commission for the Coordination of Social Security
Systems is attached to the European Commission. The Administrative Commission numbers its decisions on questions of
interpretation by a letter of a series and a number («Decision No S1», «DECISION No H 15»). The Office's code of the
Administrative Commission is `CCSS`, and its record of each decision gives the type `DEC`. So the kind is `ccss-dec`.
(The record of a decision of 2009 names the Administrative Commission's forerunner, `CASSTM`, the Administrative
Commission on Social Security for Migrant Workers. The Office's table says `CCSS` replaces it.)

A body that numbers all its documents in one series has a kind that is its code alone. The European Securities and
Markets Authority (Regulation (EU) No 1095/2010) gives guidelines, recommendations, opinions, questions and answers
and individual decisions. It numbers each in one series («ESMA35-43-3172»; the older form «ESMA/2015/1415en» names the
year and a language). The Official Journal does not print them, and the Office's code of the body is `ESMA`. So the
kind is `esma`.

The cover of an ESMA document may print a second date beside the number: the day of publication in all the official
languages, from which guidelines apply. The key takes the year of the document's own date, which every page prints
beside the number.

Documents with no number:

A guidance document has no official number. Its key holds the year the document is dated and a short name of its
subject (LEXPIN-4-08), so each one needs a row. The date is as exact as the document states it.

| Key | Document | Dated |
| --- | --- | --- |
| `eu:ec-notes.2011.invoicing` | Explanatory notes on the VAT invoicing rules (Council Directive 2010/45/EU) | 2011-10 |
| `eu:ec-notes.2014.tbe` | Explanatory Notes on the EU VAT changes to the place of supply of telecommunications, broadcasting and electronic services that enter into force in 2015 | 2014-04-03 |
| `eu:ec-notes.2015.immovable-property` | Explanatory Notes on EU VAT place of supply rules on services connected with immovable property that enter into force in 2017 | 2015-10-26 |
| `eu:ec-notes.2019.quick-fixes` | Explanatory Notes on the EU VAT changes in respect of call-off stock arrangements, chain transactions and the exemption for intra-Community supplies of goods ("2020 Quick Fixes") | 2019-12 |
| `eu:ec-notes.2020.e-commerce` | Explanatory Notes on VAT e-commerce rules (the rules of 1 July 2021) | 2020-09 |
| `eu:ec-notes.2024.sme-scheme` | SME Explanatory Notes (the special scheme for small enterprises from 1 January 2025) | 2024-10-24 |
| `eu:ec-notes.2026.e-commerce` | Explanatory Notes on VAT e-commerce rules, revised to include the changes of the VAT in the Digital Age package that enter into force on 1 January 2027 | 2026-07 |
| `eu:ec-guide.2021.low-value-consignments` | Guidance for Member States and Trade concerning the importation and exportation of low value consignments | 2021 |
| `eu:ec-guide.2024.sme-scheme` | Guide to the SME scheme | 2024-10-25 |
| `eu:ec-guide.2026.oss` | Guide to the VAT One Stop Shop, revised to include the changes that enter into force on 1 January 2027 | 2026-07 |
| `eu:vatcom.2024.sme-scheme` | Guidelines issued by the VAT Committee on the SME scheme | 2024-12-10 |

Codes cited by a name:

The two Treaties and the Charter of the European Union are cited by a name, as a code is. Each title is the one the
act's own text prints. The text held is the consolidated version of Official Journal C 202 of 7 June 2016, so the
edition is `2016-06-07`. For example, `eu:tfeu@2016-06-07/art_288` is Article 288 of the Treaty on the Functioning of
the European Union.

| Key | Title |
|---|---|
| `eu:teu` | Treaty on European Union |
| `eu:tfeu` | Treaty on the Functioning of the European Union |
| `eu:charter` | Charter of Fundamental Rights of the European Union |

Short forms. An act of the Union names a Treaty or the Charter in full once. Then it gives, in brackets, the short
form it uses from there on:

- «Article 29 of the Treaty on European Union (TEU) and Article 215 of the Treaty on the Functioning of the European
  Union (TFEU)» (Regulation (EU) 2024/1624);
- «the Charter of Fundamental Rights of the European Union (‘the Charter’)» (Directive (EU) 2018/843).

An act then cites an article by the short form: «Article 5(4) TEU» and «Article 290 TFEU» (Regulation (EU) No
952/2013), and «Article 21 of the Charter» (Directive (EU) 2015/849). The texts on disk print each pairing. The count
is in [`eu/registers/short-forms/`](../evidence.md#e-eu-registers-short-forms): how often each pairing is printed, how often an article is cited
by the form, in how many files, and the first pairing. The count reads every text of the Union on disk, not only its
acts. It also reads the Treaties, an act of accession and the Commission's proposals.

A form printed in this way that stands for another text is not listed. In Council Directive (EU) 2021/1159, «(‘the
Protocol’)» follows the title of the Treaty on the Functioning of the European Union. It names Protocol (No 7) on the
privileges and immunities of the European Union, annexed to the Treaties.

| Code | Short form the texts print | Key |
| --- | --- | --- |
| Treaty on European Union | TEU | `eu:teu` |
| Treaty on the Functioning of the European Union | TFEU | `eu:tfeu` |
| Charter of Fundamental Rights of the European Union | the Charter | `eu:charter` |

Worked examples:

| Citation | LexPin |
| --- | --- |
| Directive 2006/112/EC, Article 44, consolidated text of 14 April 2025 | `eu:dir.2006.112@2025-04-14/art_44` |
| Directive 2006/112/EC, Annex III, point (10c) | `eu:dir.2006.112@2025-04-14/anx_iii/pnt_10c` |
| Implementing Regulation (EU) No 282/2011, Article 24b | `eu:reg-impl.2011.282@2025-04-14/art_24b` |
| Treaty on the Functioning of the European Union, Article 288 | `eu:tfeu@2016-06-07/art_288` |
| Explanatory Notes of 3 April 2014, point 5.5.2, with the first and last words meant and their digest | `eu:ec-notes.2014.tbe@orig/pnt_5.5.2#q=outside..vat:590eee37d18900f8` |

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 30 November 2026 | The register of the European Union is a file of its own. Until this day, its kinds, the paragraph on Article 288 of the Treaty and its three codes cited by a name were Annex C of the specification. They moved here word for word (the history of `../lexpin-v0.md` has each step). New here: for each kind, the key of an act that a text held prints by its name. Also new: the eleven guidance documents with no number, each with its key, and the worked examples. |
| v0 working draft | 30 November 2026 | The Opinion has its kind, `opin`. It was the last of the five legal acts of Article 288 without one. Two Opinions of the Commission are held as the Official Journal prints them, one of each way it has numbered an Opinion. The Publications Office's record of each gives the type `OPIN`. The key takes the number that the Official Journal prints under the title. With this, every step of the Union's register is done. |
| v0 working draft | 2 December 2026 | Four kinds: `dir-impl`, `dir-del` and `dec-del` (the Commission's other delegated and implementing forms), and `guideline` (the European Central Bank's guideline, an instrument none of the five). Each is named by the Publications Office's code for the type. Each comes from an act that a text on disk prints with its number. Three of those acts are held in [`eu/acts-by-category/`](../evidence.md#e-eu-acts-by-category). |
| v0 working draft | 2 December 2026 | The opinions of the other bodies. An opinion of the Court of Auditors, a committee's opinion at an institution's request and the European Central Bank's opinion on a proposed act of the Union are `opin` (the Office's record of each gives `OPIN`). Two kinds come from the Office's other types. `ownini-opin` is a committee's opinion on its own initiative, keyed by the Official Journal's number. `opin-draft-nation-legis` is the European Central Bank's opinion on draft national legislation. The Official Journal does not print it, and its key takes the ECB's own number. |
| v0 working draft | 2 December 2026 | A body that is not an institution and numbers its documents itself has a kind named after it: the Office's code of the body, then of the type. Such a kind is `ccss-dec`, for the decisions of the Administrative Commission for the Coordination of Social Security Systems. Its key holds the year and the Commission's own number (`eu:ccss-dec.2009.s1`). |
| v0 working draft | 2 December 2026 | `esma`: the documents of the European Securities and Markets Authority (guidelines, recommendations, opinions, questions and answers, individual decisions). ESMA numbers them itself in one series. The key holds the year of the document's own date and ESMA's number (`eu:esma.2022.35-43-3172`; the older form `eu:esma.2015.1415`). Two guidelines are held in [`eu/registers/esma-documents/`](../evidence.md#e-eu-registers-esma-documents). |
| v0 working draft | 5 December 2026 | The worked example of the Explanatory Notes of 3 April 2014 names the text the register holds, as first published (`@orig`). A document never revised has no dated edition (LEXPIN-4-09). The example names no language, as English is the Union's default (LEXPIN-4-10). |
| v0 working draft | 10 December 2026 | Short forms: «TEU», «TFEU» and «the Charter». The texts on disk print each in brackets after the code's title, then in the cite of an article ([`eu/registers/short-forms/`](../evidence.md#e-eu-registers-short-forms)). |
| v0 working draft | 12 December 2026 | Short forms: each example is now one that an act of the Union prints, and the act is named. «Article 114 TFEU» was printed on disk only by a Commission proposal. «Article 290 TFEU» is printed by Regulation (EU) No 952/2013. The pairing of the two Treaties is now the one of Regulation (EU) 2024/1624. The one quoted before was the Act of accession of Croatia's. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 15 December 2026 | The worked example of point 5.5.2 of the Explanatory Notes carries the first and the last word of the words meant, then their digest, as the quote rule of LexPin's text of 15 December 2026 writes it (LEXPIN-4-17): `eu:ec-notes.2014.tbe@orig/pnt_5.5.2#q=outside..vat:590eee37d18900f8`. It carried the digest alone. |
