# LexPin register: Germany (`de`)

**Version:** v0 working draft, 19 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Germany

LEXPIN-5-07: this file is the register of the acts of Germany. The jurisdiction is `de`. A numbered act's key comes
from the State's own identifier of the act, by the rule below. A code cited by a name has a row.
The default language is German (`de`): a reference writes the labels that the German text prints (LEXPIN-4-12) and
names no `lang`.

A German federal act has no number of its own. Germany identifies most acts by where its official gazette, the
Bundesgesetzblatt, prints them. § 1 Abs. 1 of the law on publication, the Verkündungs- und Bekanntmachungsgesetz,
says what the gazette is: «Das Bundesgesetzblatt ist das Verkündungsorgan des Bundes für Gesetze und
Rechtsverordnungen.»

The State's two services give each act an identifier made of a series, a year and an id. For an act of the gazette,
the series is the gazette's Part, the year is the gazette's, and the id is a number or a page. The gazette's own page
of an act of 2024 is `eli/bund/bgbl-1/2024/205`. The federal legal information service's record of the
Umsatzsteuergesetz is `eli/bund/bgbl-1/1979/s1953`. Three series of the service are not the gazette's, and their ids
are made otherwise (the key rule, below).

The sort of act is not in that identifier, and no record of the State states it for every act. The gazette's page
prints a type («Gesetz», «Verordnung», «Sonstiges») only since 2023. A record of the legal information service has
no field for it.

So the kind of a German key is not the sort of act. It is the series that numbers the act, as the State's identifier
names it (LEXPIN-4-08): the gazette's Part, or the gazette before 1951, which had no Parts. The service's whole list
of acts has six series, and each is a kind: three of the gazette, two of the Bundesanzeiger, and `hist`, which names
no journal.

| Kind | Journal | The key from the State's identifier |
| --- | --- | --- |
| `bgbl-1` | BGBl. I | `eli/bund/bgbl-1/2024/205` → `de:bgbl-1.2024.205`; `eli/bund/bgbl-1/2026/210a` → `de:bgbl-1.2026.210a`; `eli/bund/bgbl-1/2026/352-2` → `de:bgbl-1.2026.352-2`; `eli/bund/bgbl-1/1979/s1953` → `de:bgbl-1.1979.s1953` |
| `bgbl-2` | BGBl. II | `eli/bund/bgbl-2/2024/1` → `de:bgbl-2.2024.1`; `eli/bund/bgbl-2/1990/s885` → `de:bgbl-2.1990.s885` |
| `bgbl` | BGBl | `eli/bund/bgbl/1950/s821` → `de:bgbl.1950.s821` |
| `banz` | BAnz. | `eli/bund/banz/1972/78` → `de:banz.1972.78`; `eli/bund/banz/2010/165-3646` → `de:banz.2010.165-3646` |
| `banz-at` | BAnz AT | `eli/bund/banz-at/2012/0508v2` → `de:banz-at.2012.0508v2` |
| `hist` | none: an act the State does not identify by a place of a federal journal | `eli/bund/hist/1897/0510-4101-1` → `de:hist.1897.0510-4101-1`; `eli/bund/hist/1990/0629-vi-1` → `de:hist.1990.0629-vi-1` |

Each example is the identifier of an act whose page or record is held. The evidence is
[`de/registers/eli-act-types/`](../evidence.md#e-de-registers-eli-act-types) and the service's whole list of acts,
[`de/registers/eli-series/`](../evidence.md#e-de-registers-eli-series). The State's own file of each example of the last three rows is held
([`de/registers/eli-series/records.json`](../evidence.md#e-de-registers-eli-series-records-json)). Its metadata names the series and the id, and a day that
it calls the day of publication («verkuendungsdatum»). The gazette before 1951 is named BGBl, with no dot, as the head
of the Grundgesetz prints it: «BGBl 1949, 1».

The key rule:

- The key and the State's identifier give each other, with nothing added and nothing taken away:
  `de:bgbl-1.1979.s1953` is `eli/bund/bgbl-1/1979/s1953`.
- Since 2023 the id is the act's number in that Part of that year. § 3 Abs. 1 of the law is in force since 1 January 2023.
  It says that each act is published by a number: «Die Verkündung von Gesetzen und Rechtsverordnungen erfolgt
  jeweils durch die Ausgabe einer Nummer des Bundesgesetzblatts.» The gazette prints the place as «BGBl. 2024 I Nr.
  205». A number can end in a letter, and the id keeps it: the gazette prints «BGBl. 2026 I Nr. 210a».
- One number can hold more than one act. A law or a regulation can make a new act in one of its Artikel. A number
  can also print other acts after the first: the Geschäftsordnung des Deutschen Bundestages of 2025 and its Anlagen
  (`eli/bund/bgbl-1/2025/250-35` and four more). Such an act has its own id: the number, `-`, and the page of the
  number on which the act starts. Artikel 1 of «BGBl. 2026 I Nr. 352» is a new regulation that starts on page 2 of
  that number: `de:bgbl-1.2026.352-2`. The act of its Artikel 3 starts on page 29: `de:bgbl-1.2026.352-29`. An act
  that starts on the number's first page is the number alone: `de:bgbl-1.2026.210a`.
- Before 2023 the id is `s` and a page. The record of the Umsatzsteuergesetz prints the place as «BGBl I, 1979 1953»,
  and the head of that law's text prints «BGBl I 1979, 1953».
- A number is of 2023 or later, and a page is of 2022 or before. A key with the other form is refused
  (`de:bgbl-1.2024.s46`, `de:bgbl-1.2022.5`), so that one act has one key. Page 1 inside a number is refused
  (`de:bgbl-1.2026.352-1`): that act is the number alone.
- Before 1951 the gazette had no Parts. The service's list holds 13 acts of 1950 in the series `bgbl`, and its first
  act of Part I and of Part II is of 1951. So a key of `bgbl` is of a year before 1951, and a key of a Part is of
  1951 or later (`de:bgbl.1951.s1` and `de:bgbl-1.1950.s1` are refused).
- The Bundesanzeiger has two series. Before 2012 the id is a number, or two numbers with `-` between them:
  `de:banz.1972.78`, `de:banz.2010.165-3646`. From 2012 the series is its official part, `banz-at`. The id is the
  month and day of publication, `v` and a number: `de:banz-at.2012.0508v2` was published on 8 May 2012. The
  service's list holds the last act of `banz` in 2011 and the first act of `banz-at` in 2012. So a key of `banz` is
  of a year before 2012, and a key of `banz-at` is of 2012 or later
  (`de:banz.2012.1` and `de:banz-at.2011.0101v1` are refused).
- The key keeps the id as the State writes it. One id of `banz` has a nought in front: `de:banz.2007.051-2666` is
  `eli/bund/banz/2007/051-2666`.
- `hist` is the series of an act that the State does not identify by a place of a federal journal. Its id is a month
  and day, `-`, and more: `de:hist.1897.0510-4101-1` is the Einführungsgesetz zum Handelsgesetzbuch, of 10 May 1897.
  The month and day are the only day that the State's list gives the act. For each of its 174 acts of `hist`, the
  act's own day and its day of publication are that same day. So the list does not show which of the two days the id
  names, and no source held says it. Nor does any source held say what the part after the day is made from.
- In `banz-at` and in `hist` the month and day are a real day of that year (`de:banz-at.2012.0230v1` and
  `de:hist.1897.0230-1` are refused).
- The year is the gazette's, even when the act was signed the year before: a regulation signed on 19.12.2022 is
  «BGBl. 2023 I Nr. 1», so it is `de:bgbl-1.2023.1`.

A cite of a place from before 2023 does not give the key. It prints the Part and one page or more, and often no year.
The law on publication cites the Datennutzungsgesetz as «(BGBl. I S. 2941, 2942, 4114)», and the State's identifier
of that act is `eli/bund/bgbl-1/2021/s2942`: the second page printed. The Umsatzsteuergesetz cites the
Jugendschutzgesetz as «(BGBl. I S. 2730, 2003 I S. 476)», and that act is `eli/bund/bgbl-1/2002/s2730`: the first
page printed. So each page of a cite gives a candidate, and the State's record says which candidate is the act's key.

A cite of a place since 2023 prints the number. It gives a candidate too, because one number can hold more than one
act. The number alone gives the act that starts on the number's first page: «(BGBl. 2024 I Nr. 205)» gives
`de:bgbl-1.2024.205`, and that is the act's key. But «BGBl. 2026 I Nr. 7» holds two new acts, on its pages 2 and 28,
and the number alone names neither. A page inside a number gives the act that starts on that page. The text of
«BGBl. 2026 I Nr. 352» cites its own Artikel 1 as «(BGBl. 2026 I Nr. 352, S. 2)», which gives `de:bgbl-1.2026.352-2`.

A cite can name a new print of the whole act (a Neufassung). The cite «in der Fassung der Bekanntmachung vom 22.
Oktober 1992 (BGBl. I S. 1782)» is the place of such a print of the law on the central bank. That law is
`eli/bund/bgbl-1/1957/s745`, and the head of its text prints «Neugefasst durch Bek. v. 22.10.1992 I 1782». So a cite
by the place of a new print names an edition of the act, never a key. The edition is the day of that announcement:
`de:bgbl-1.1957.s745@1992-10-22`.

A place is printed in more than one way:

- the Part and a page, with no year: «BGBl. I S. 1782»;
- more than one page: «BGBl. I S. 2941, 2942, 4114»;
- the year, the Part and pages: «BGBl. 1992 II S. 1251, 1297»;
- a later place with a year of its own: «BGBl. I S. 2730, 2003 I S. 476»;
- since 2023, the year, the Part and the number: «BGBl. 2024 I Nr. 205»;
- a page inside a number: «BGBl. 2024 I Nr. 387, S. 46»;
- the Part, the year and pages, as the head of a text prints them: «BGBl I 1979, 1953», «BGBl. II 1990, 889, 1046»;
- the year and a page with no Part, before 1951, as the head of the Grundgesetz prints them: «BGBl 1949, 1».

A place with no year: in each such cite whose record is held, the gazette's year is the year of the act's day. The
cite prints that day before the place. No source held states when a cite leaves the year out, so the register states
no rule for it: the State's record says the year.

Three things have no key yet. Two are of Germany's own lists.

- A notice of the Bundesanzeiger. The law on publication names a second official journal: «Der Bundesanzeiger ist
  ein Bekanntmachungsorgan des Bundes.» A text held prints a notice of it as «BAnz AT 05.09.2022 B1». The State's
  identifier names 161 acts of that journal, in the kinds `banz` and `banz-at`. The name of each of the 47 acts of
  `banz-at` is a regulation's (a Verordnung), and none is a notice's. So no identifier that the State's list holds
  gives a notice its key. The list does not hold every act (below), so no source held says whether the State gives a
  notice an identifier.
- An act of a Land. It is no act of the Federation and is not in the Bundesgesetzblatt: «Die Länder haben das Recht
  der Gesetzgebung, soweit dieses Grundgesetz nicht dem Bunde Gesetzgebungsbefugnisse verleiht.»

One is outside those lists: a letter of the Bundesministerium der Finanzen, which the Umsatzsteuergesetz names
(«durch ein im Bundessteuerblatt zu veröffentlichendes Schreiben»). Each of the three comes in with the State's own
print of one.

The second check is a count of every place of the Bundesgesetzblatt that a German text held prints. It read nine
texts: the Umsatzsteuergesetz, the Grundgesetz and seven laws of the census of bodies. It found 74 prints of a place,
and 73 are read. One is not read: a range of pages («BGBl. I 2006, 2897 - 2901»).

Some things are not reached:

- A number with a letter is not read from a cite: no law held cites one, and only the gazette's own page prints one.
- A place of the Bundesanzeiger is not read from a cite («BAnz. Nr. 63 vom 31. März 1977»). The key of its act is the
  State's identifier's, and no source held says that the identifier's numbers are the journal's issue and page.
- A place of another journal gives no key of `hist`. The head of the Handelsgesetzbuch prints «RGBl 1897, 219», and
  the Handelsgesetzbuch is not in the service's list.
- A decision of a court is outside version 0 of LexPin. It is named by its ECLI (European Case Law Identifier).
- Part III of the gazette names a cleaned-up print of an act by a classification number, not an act.

The legal information service is in a test phase and does not hold every act. Its whole list holds 5,497 acts, and
not the Grundgesetz, whose candidate key is `de:bgbl.1949.s1`. For an act that it does not hold, the candidates of a
cite stay candidates. A new German text can show a journal or a form with no key rule.

Codes cited by a name:

An act that people cite by its name has a row. The Umsatzsteuergesetz is `de:ustg`: the head of its text prints the
short name «UStG». Its record is `eli/bund/bgbl-1/1979/s1953`, so `de:bgbl-1.1979.s1953` names the same act. Two
keys for one act are both valid only when each resolves to the same official id (LEXPIN-5-07).

| Key | Code |
| --- | --- |
| `de:ustg` | Umsatzsteuergesetz |

An act cites its own places as «§ 13b Absatz 2 Nummer 7» and «§ 3g Absatz 1 Satz 1». Such a cite names the
Paragraph, the Absatz, the Nummer and the Satz, and under a Nummer there can be a Buchstabe. A reference writes
`art_13b/par_2/pnt_7` and `art_3g/par_1/snt_1`. The text prints no number on a Satz: a reader counts it, and a count
holds only in the edition the reference names (LEXPIN-4-13).

The resolver holds the text of the Umsatzsteuergesetz in two editions. Each is one build of the federal portal's XML,
read as the VAT engine parses it. Both heads print the same last act, the law of 29 June 2026 (BGBl. 2026 I Nr. 197).
That act's Artikel 5 entered into force on 1 September 2026, and only the later build shows it:

| Edition | The build | In force |
| --- | --- | --- |
| `de:ustg@2026-06-29` | 7 August 2026 | 10 February 2026 to 31 August 2026 |
| `de:ustg@2026-09-01` | 23 November 2026 | 1 September 2026 to 31 December 2027 |

Artikel 27 of the Jahressteuergesetz 2024 (BGBl. 2024 I Nr. 387) changes § 14 Absatz 4, § 15 Absatz 1 and § 27
Absatz 41 from 1 January 2028, and no text of that day is held yet.

The norm text of the two builds is not the same. Artikel 5 changed § 22a Absatz 2 and § 22e Absatz 1, and the portal
corrected three prints (§ 4 Nummer 5, § 4 Nummer 7 Buchstabe e, § 27 Absatz 33). A § is `art`, an Absatz `par`, a
Nummer, a Buchstabe and a Doppelbuchstabe `pnt`, an Anlage `anx`. A Nummer under a Satz is not keyed yet, so it resolves
to its Absatz: `art_3a/par_5/snt_2/pnt_3` gives the words of § 3a Absatz 5. Where one place prints two lists, two parts
with one label are not keyed, and a reference to either resolves to the place. The rows of an Anlage are not keyed yet.

Worked examples:

| Citation | LexPin |
| --- | --- |
| Umsatzsteuergesetz, § 13b Absatz 2 Nummer 5 Buchstabe a | `de:ustg@2026-06-29/art_13b/par_2/pnt_5/pnt_a` |
| The same place, by the act's numbered key | `de:bgbl-1.1979.s1953@2026-06-29/art_13b/par_2/pnt_5/pnt_a` |
| § 7 Abs. 4 Satz 2 des Gesetzes über die Deutsche Bundesbank in der Fassung der Bekanntmachung vom 22. Oktober 1992 (BGBl. I S. 1782) | `de:bgbl-1.1957.s745@1992-10-22/art_7/par_4/snt_2` |
| § 7 des Datennutzungsgesetzes vom 16. Juli 2021 (BGBl. I S. 2941, 2942, 4114) | `de:bgbl-1.2021.s2942@orig/art_7` |
| Verkündungs- und Bekanntmachungsgesetz, § 3 Absatz 1 | `de:bgbl-1.2022.s2752@orig/art_3/par_1` |
| BEPS-MLI-Anwendungsgesetz vom 19. Juni 2024 (BGBl. 2024 I Nr. 205) | `de:bgbl-1.2024.205` |
| Einigungsvertragsgesetz (BGBl II, 1990 885) | `de:bgbl-2.1990.s885` |

A citation of a whole act gives the act's key. It names the act and no single text of it, so it is no reference until
a reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 1 December 2026 | First text. A German federal act has no number of its own, and no record of the State states the sort of act for every act. So the kind is the Part of the Bundesgesetzblatt, as the State's own identifier names it (`bgbl-1`, `bgbl-2`). The id is the act's number there (since 2023) or `s` and a page (before). The key and the State's identifier give each other. A cite of before 2023 gives candidates, and the State's record says which is the key. A cite by the place of a new print of the act names an edition. The Umsatzsteuergesetz as a code cited by a name, `de:ustg`. Five things with no key yet. |
| v0 working draft | 5 December 2026 | Every worked example of a place names its edition (LexPin v0, LEXPIN-4-01, 4 December 2026). The examples name the UStG's place in the text last changed by the Gesetz of 29 June 2026 (`@2026-06-29`), and the two acts of the publication law as first published (`@orig`). A count of a Satz holds in the edition named, as every place does. The two rows that cite a whole act give its key, which is no reference. |
| v0 working draft | 11 December 2026 | The kinds are held against the federal legal information service's whole list of 5,497 acts ([`de/registers/eli-series/`](../evidence.md#e-de-registers-eli-series)): it has six series. The gazette of before 1951, which had no Parts, is a third kind, `bgbl` (`de:bgbl.1950.s821`). The Grundgesetz's head prints «BGBl 1949, 1», and its candidate key is `de:bgbl.1949.s1`. Since 2023 a number can end in a letter (`de:bgbl-1.2026.210a`), and an act that starts on a later page of a number has the number, `-` and that page (`de:bgbl-1.2026.352-2`), as the gazette's own print of three numbers shows. So a cite since 2023 gives a candidate, not the key: the sentence that it gives the key is corrected. Every act of the three series in the list gives a key that gives it back. Four things have no key (five before). |
| v0 working draft | 11 December 2026 | The other three series of the State's identifier are kinds too, as LEXPIN-4-08 says the series that numbers the act is the kind. They are `banz` (the Bundesanzeiger before 2012, `de:banz.2010.165-3646`), `banz-at` (its official part from 2012, `de:banz-at.2012.0508v2`) and `hist` (an act the State does not identify by a place of a federal journal, `de:hist.1897.0510-4101-1`). The State's own file of two acts of each is held ([`de/registers/eli-series/records.json`](../evidence.md#e-de-registers-eli-series-records-json)). Every act of the State's whole list now gives a key that gives it back. Three things have no key (four before): a notice of the Bundesanzeiger, an act of a Land, and a letter of the Bundesministerium der Finanzen. |
| v0 working draft | 12 December 2026 | The lines on what an identifier is made of name every series: a series, a year and an id. A Part, and a number or a page, are only for an act of the gazette. The month and day of an id of `hist` are the one day that the State's list gives the act, as its own day and as its day of publication (174 of 174). The Einführungsgesetz zum Handelsgesetzbuch is of 10 May 1897, and which of the two days the id names is not held. That each act of `banz-at` is a regulation rests on its name. No identifier that the list holds gives a notice its key, and the list does not hold every act. The gazette before 1951 is named BGBl, with no dot, as the head of the Grundgesetz prints it. A number can print other acts after the first. No law held cites a number with a letter; the gazette's own page prints one. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 19 December 2026 | The resolver holds the Umsatzsteuergesetz (`de:ustg`) in two editions, two builds of the federal portal's XML: `@2026-06-29`, in force from 10 February 2026 to 31 August 2026, and `@2026-09-01`, in force from 1 September 2026, when Artikel 5 of the law of 29 June 2026 entered into force, to 31 December 2027: Artikel 27 of the Jahressteuergesetz 2024 (BGBl. 2024 I Nr. 387) changes § 14 Absatz 4, § 15 Absatz 1 and § 27 Absatz 41 from 1 January 2028, and no text of that day is held yet. Their norm text differs in § 22a Absatz 2, § 22e Absatz 1 and three prints. How a place of it is keyed: a Nummer under a Satz is not keyed yet, so it resolves to its Absatz; two parts with one label in two lists are not keyed; the rows of an Anlage are not keyed yet. |
