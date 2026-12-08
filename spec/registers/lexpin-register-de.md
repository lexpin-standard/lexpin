# LexPin register: Germany (`de`)

**Version:** v0 working draft, 5 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Germany

LEXPIN-5-07: this file is the register of the acts of Germany. A numbered act's key comes from the State's own
identifier of the act by the rule below; a code cited by a name has a row. The jurisdiction is `de`.
The default language is German (`de`): a reference writes the labels the German text prints (LEXPIN-4-12), and names
no `lang`.

A German federal act has no number of its own. Germany identifies an act by where its official gazette, the
Bundesgesetzblatt, prints it. The law says what the gazette is: «Das Bundesgesetzblatt ist das Verkündungsorgan des
Bundes für Gesetze und Rechtsverordnungen.» (the Verkündungs- und Bekanntmachungsgesetz, § 1 Abs. 1). The State's two
services give each act an identifier made of the gazette's Part, the gazette's year, and a number or a page. The
gazette's own page of an act of 2024 is `eli/bund/bgbl-1/2024/205`. The federal legal information service's record of
the Umsatzsteuergesetz is `eli/bund/bgbl-1/1979/s1953`.

The sort of act is not in that identifier, and no record of the State states it for every act. The gazette's page
prints a type («Gesetz», «Verordnung», «Sonstiges») only since 2023, and a record of the legal information service
has no field for it. So the kind of a German key is not the sort of act. It is the series that numbers the act, as
the State's identifier names it: the gazette's Part (LEXPIN-4-08).

| Kind | Part of the gazette | The key from the State's identifier |
| --- | --- | --- |
| `bgbl-1` | BGBl. I | `eli/bund/bgbl-1/2024/205` → `de:bgbl-1.2024.205`; `eli/bund/bgbl-1/1979/s1953` → `de:bgbl-1.1979.s1953` |
| `bgbl-2` | BGBl. II | `eli/bund/bgbl-2/2024/1` → `de:bgbl-2.2024.1`; `eli/bund/bgbl-2/1990/s885` → `de:bgbl-2.1990.s885` |

Each example is the identifier of an act whose page or record is held
([`de/registers/eli-act-types/`](../evidence.md#e-de-registers-eli-act-types)).

The key rule:

- The key and the State's identifier give each other, with nothing added and nothing taken away:
  `de:bgbl-1.1979.s1953` is `eli/bund/bgbl-1/1979/s1953`.
- Since 2023 the id is the act's number in that Part of that year. The law says that one act is one number: «Die
  Verkündung von Gesetzen und Rechtsverordnungen erfolgt jeweils durch die Ausgabe einer Nummer des
  Bundesgesetzblatts.» (§ 3 Abs. 1, in force since 1 January 2023). The gazette prints the place as «BGBl. 2024 I Nr.
  205».
- Before 2023 the id is `s` and a page. The record of the Umsatzsteuergesetz prints the place as «BGBl I, 1979 1953»,
  and the head of that law's text prints «BGBl I 1979, 1953».
- A number is of 2023 or later, and a page is of 2022 or before. A key with the other form is refused
  (`de:bgbl-1.2024.s46`, `de:bgbl-1.2022.5`), so that one act has one key.
- The year is the gazette's, also when the act was signed the year before: a regulation signed on 19.12.2022 is
  «BGBl. 2023 I Nr. 1», so it is `de:bgbl-1.2023.1`.

A cite of before 2023 does not give the key. It prints the Part and one page or more, and often no year. The law on
publication cites the Datennutzungsgesetz as «(BGBl. I S. 2941, 2942, 4114)», and the State's identifier of that act
is `eli/bund/bgbl-1/2021/s2942`: the second page printed. The Umsatzsteuergesetz cites the Jugendschutzgesetz as
«(BGBl. I S. 2730, 2003 I S. 476)», and that act is `eli/bund/bgbl-1/2002/s2730`: the first page printed. So each
page of a cite gives a candidate, and the State's record says which candidate is the act's key. A cite since 2023
prints the number, and gives the key: «(BGBl. 2024 I Nr. 205)» is `de:bgbl-1.2024.205`.

A cite can name a new print of the whole act (a Neufassung). «in der Fassung der Bekanntmachung vom 22. Oktober 1992
(BGBl. I S. 1782)» is the place of such a print of the law on the central bank. That law is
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
- the Part, the year and pages, as the head of a text prints them: «BGBl I 1979, 1953», «BGBl. II 1990, 889, 1046».

A place with no year: in each such cite whose record is held, the gazette's year is the year of the act's day, which
the cite prints before the place. The rule that says when a cite leaves the year out is not held, so the register
states none: the State's record says the year.

Five things have no key yet. Four are of Germany's own lists. The law on publication names a second official
journal, «Der Bundesanzeiger ist ein Bekanntmachungsorgan des Bundes.», and a text held prints a notice of it as
«BAnz AT 05.09.2022 B1»: how the State identifies such a notice is not held. An act of before the Bundesgesetzblatt
has an identifier of another form, with no Part and no page (`eli/bund/hist/1897/0510-4101-1`); the head of the
Handelsgesetzbuch prints «RGBl 1897, 219». The head of the Grundgesetz prints the gazette with no Part,
«BGBl 1949, 1», and the State's identifier of it is not held. An act of a Land is no act of the Federation and is not
in the Bundesgesetzblatt: «Die Länder haben das Recht der Gesetzgebung, soweit dieses Grundgesetz nicht dem Bunde
Gesetzgebungsbefugnisse verleiht.» One is outside those lists: a letter of the Bundesministerium der Finanzen, which
the Umsatzsteuergesetz names («durch ein im Bundessteuerblatt zu veröffentlichendes Schreiben»). Each comes in with
the State's own print of one.

The second check is a count of every place of the Bundesgesetzblatt that a German text held prints. It read nine
texts: the Umsatzsteuergesetz, the Grundgesetz and seven laws of the census of bodies. It found 74 prints of a place,
and 72 are read. Two are not read: a range of pages («BGBl. I 2006, 2897 - 2901») and the place with no Part. Some
things are not reached. A decision of a court is outside version 0 of LexPin and is named by its ECLI. Part III of
the gazette names a cleaned-up print of an act by a classification number, not an act. The legal information
service is in a test phase and does not hold every act: for an act that it does not hold, the candidates of a cite of
before 2023 stay candidates. A new German text can show a journal or a form with no key rule.

Codes cited by a name:

An act that people cite by its name has a row. The Umsatzsteuergesetz is `de:ustg`: the head of its text prints the
short name «UStG». Its record is `eli/bund/bgbl-1/1979/s1953`, so `de:bgbl-1.1979.s1953` names the same act: two keys
for one act are both valid only when each resolves to the same official id (LEXPIN-5-07).

| Key | Code |
| --- | --- |
| `de:ustg` | Umsatzsteuergesetz |

An act cites its own places as «§ 13b Absatz 2 Nummer 7» and «§ 3g Absatz 1 Satz 1»: the Paragraph, the Absatz, the
Nummer, the Satz; under a Nummer there can be a Buchstabe. A reference writes `art_13b/par_2/pnt_7` and
`art_3g/par_1/snt_1`. The text prints no number on a Satz: a reader counts it, and a count holds only in the edition the reference names
(LEXPIN-4-13).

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

A citation of a whole act gives the act's key: it names the act and no one text of it, so it is no reference until a
reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 1 December 2026 | First text. A German federal act has no number of its own, and no record of the State states the sort of act for every act: the kind is the Part of the Bundesgesetzblatt, as the State's own identifier names it (`bgbl-1`, `bgbl-2`), and the id is the act's number there (since 2023) or `s` and a page (before). The key and the State's identifier give each other. A cite of before 2023 gives candidates, and the State's record says which is the key. A cite by the place of a new print of the act names an edition. The Umsatzsteuergesetz as a code cited by a name, `de:ustg`. Five things with no key yet. |
| v0 working draft | 5 December 2026 | Every worked example of a place names its edition (LexPin v0, LEXPIN-4-01, 4 December 2026): the UStG's place in the text last changed by the Gesetz of 29 June 2026 (`@2026-06-29`), the two acts of the publication law as first published (`@orig`). A count of a Satz holds in the edition named, as every place does. The two rows that cite a whole act give its key, which is no reference. |
