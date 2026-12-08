# LexPin register: France (`fr`)

**Version:** v0 working draft, 5 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for France

LEXPIN-5-07: this file is the register of the acts of France. A numbered act's key comes from its official number by
the rule below; an act with no number has a key by the rule of LEXPIN-4-08; a code cited by a name has a row. The
jurisdiction is `fr`. The default language is French (`fr`): a reference writes the labels the French text prints
(LEXPIN-4-12), and names no `lang`.

France's own list of its acts is its law on what the Journal officiel publishes: «Sont publiés au Journal officiel de
la République française les lois, les ordonnances accompagnées d'un rapport de présentation, les décrets et,
lorsqu'une loi ou un décret le prévoit, les autres actes administratifs.» (Code des relations entre le public et
l'administration, article L221-9). The State's legal database, LEGI, records each act with its sort (the field
`NATURE`), its official number (`NUM`), its day (`DATE_TEXTE`) and, for nearly every act since 1990, its NOR, the
identifier that the State gives each text it publishes. A kind is the sort that this record gives, in small letters
with `_` as `-`, and never a word of the act's title.

| Kind | The record's sort | The key from the State's record |
| --- | --- | --- |
| `loi` | `LOI` | «LOI n° 2020-1721 du 29 décembre 2020» → `fr:loi.2020.1721`; «Loi n° 99-1174» → `fr:loi.1999.1174`; with no number, until 1949: «Loi du 24 mai 1872» → `fr:loi.1872.05-24` |
| `loi-organique` | `LOI_ORGANIQUE` | «LOI organique n° 2024-448» → `fr:loi-organique.2024.448` |
| `loi-constit` | `LOI_CONSTIT` | «LOI constitutionnelle n° 2008-724» → `fr:loi-constit.2008.724` |
| `ordonnance` | `ORDONNANCE` | «Ordonnance n° 2009-79» → `fr:ordonnance.2009.79`; with no number, until 1944: «Ordonnance du 25 août 1539» → `fr:ordonnance.1539.08-25` |
| `decret` | `DECRET` | «Décret n° 2008-310» → `fr:decret.2008.310`; with no number: «Décret du 3 novembre 2026», NOR INTD2428521D → `fr:decret.2026.11-03.intd2428521d` |
| `decret-loi` | `DECRET_LOI` | a decree with the force of a law, 1924 to 1940, none numbered: «Décret-loi du 6 avril 1940» → `fr:decret-loi.1940.04-06` |
| `arrete` | `ARRETE` | none numbered: «Arrêté du 8 septembre 2025», NOR ECOR2524069A → `fr:arrete.2025.09-08.ecor2524069a` |
| `anc-reglement` | none: a number of the Autorité des normes comptables | «Règlement N° 2025-03 du 4 avril 2025» → `fr:anc-reglement.2025.3` |
| `anc-avis` | none: a number of the Autorité des normes comptables | «Avis n° 2026-02 du 6 mars 2026» → `fr:anc-avis.2026.2` |

Each example of a sort is an act whose record is held ([`fr/registers/act-kinds/legi-kind-records-2026-11-08.json`](../evidence.md#e-fr-registers-act-kinds-legi-kind-records-2026-11-08-json),
made from the DILA's open-data dump of LEGI of 8 November 2026). Each example of a
body's number is a copy on the body's own site ([`fr/registers/numbered-by-a-body/`](../evidence.md#e-fr-registers-numbered-by-a-body): the page that
prints its heading).

The key rule:

- **A numbered act.** The id is its official number. France prints the number as a year and a count: «n° 2008-310»,
  and before 2000 «n° 78-17». The key writes the year with four digits and the count with no leading zero:
  «Loi n° 78-17» is `fr:loi.1978.17`. A year of two digits is of the 1900s: each of the 21 500 numbers of two digits
  that the record holds is. The record holds one law of 1945 twice, as «45-015» and as «45-15», on one day: both are
  `fr:loi.1945.15`.
- **The year is the number's.** It is the act's own year for every law, organic law, constitutional law and
  ordinance, and for all but 3 of 55 736 decrees; each of the 3 is a fault of the record's day («Décret n° 79-1092
  du 12 décembre 1978»).
- **One year and number is one act.** No law, ordinance or decree shares its year and number with another act of
  the three. Each of the 154 numbers that two records share is one act that the record holds twice, under two record
  ids, on one day; one decree is held with two days, a fault of the record.
- **An act with no number** (LEXPIN-4-08). The id is its month and day. France still makes arrêtés and decrees with
  no number: 92 841 arrêtés, of which 90 035 share a day with another, the last of 4 November 2026; decrees with no
  number next to the numbered ones, the last of 3 November 2026. So every key of an arrêté, and of a decree with no
  number, carries `extra`: the act's NOR, in small letters, or, where the record gives none, the id of its record in
  the State's legal database (`fr:arrete.1982.06-29.jorftext000000323460`, an arrêté of before the NOR).
- **The old acts with no number are closed lists.** The record's last law with no number is of 1 December 1949, its
  last ordinance with no number of 30 December 1944, its last décret-loi of 15 May 1940. A key of one carries
  `extra` only on a day that two of its kind share: 20 days of laws, 1 of ordinances and 4 of décrets-lois
  (`fr:loi.1942.07-15.jorftext000000704890` and `fr:loi.1942.07-15.legitext000006072065`, two laws of 15 July 1942).
  A record with no number of a later day gives no key.
- **A record's fault gives no key.** A number of another form («2024-»), or an act with no number and no day,
  gives none until the record is right.

The other administrative acts of article L221-9 that are not arrêtés have no kind yet. The record gives them as
décisions, délibérations, avis, accords of the civil service and their avenants, circulaires, instructions,
conventions, rapports, recommandations and règlements. Each body numbers or dates its own («Délibération n°
2026/CA/19 du 7 juillet 2026» of the Centre national du cinéma et de l'image animée), so the rule is read body by
body, from the record of one act of each. A decision or an opinion of a court is outside version 0 (clause 1): it
uses the ECLI. An act of the European Union that the record holds has the Union's key. An international agreement
is no act of a French body. An act of an overseas collectivité or of New Caledonia is a regional act: no regional
jurisdiction of France has a register yet.

A body that numbers its own documents and publishes them itself has a kind named after it: `anc-reglement` and
`anc-avis` in the table of kinds. The id is the number that the body prints, a year and a count, written as for a
numbered act. The site of the Autorité des normes comptables lists 41 of its regulations, from n° 2014-03 to n° 2026-05, and 12
of its opinions, from n° 2023-01 to n° 2026-02. The ministers approve each regulation by an arrêté that the Journal
officiel publishes («Homologué par arrêté du 28 juillet 2025 publié au Journal officiel du 31 juillet 2025»); that
arrêté is an act of its own, with its own key. «Avis n° 2026-02» alone does not say whose opinion it is: the body is
read from the text that cites it.

Codes cited by a name:

A code has a row when its text is on disk, under the title that its text prints. The State's legal database lists
108 codes; the Code général des impôts is five of them, the code and its four annexes, each with its own articles, so
each has its own row (LEXPIN-5-07). The Livre des procédures fiscales and the other codes get a row when their text
is on disk.

| Key | Code |
| --- | --- |
| `fr:constitution` | Constitution du 4 octobre 1958 |
| `fr:cgi` | Code général des impôts |
| `fr:cgi-annexe-1` | Code général des impôts, annexe I |
| `fr:cgi-annexe-2` | Code général des impôts, annexe II |
| `fr:cgi-annexe-3` | Code général des impôts, annexe III |
| `fr:cgi-annexe-4` | Code général des impôts, annexe IV |
| `fr:cibs` | Code des impositions sur les biens et services |
| `fr:crpa` | Code des relations entre le public et l'administration |
| `fr:cja` | Code de justice administrative |
| `fr:coj` | Code de l'organisation judiciaire |
| `fr:cjf` | Code des juridictions financières |
| `fr:cmf` | Code monétaire et financier |
| `fr:css` | Code de la sécurité sociale |

An article's parts. LexPin's convention for France, read from the State's drafting guides (the copies and the words:
[`fr/registers/article-parts/SOURCES.md`](../evidence.md#e-fr-registers-article-parts-sources-md)). The mark of a part gives its sort. The National
Assembly's guide sets apart the structures that are not part of an enumeration announced by a «chapeau», marked I. –,
A. –, 1., a., and the terms of such an enumeration, marked 1°, a), then dashes. So a mark with a full stop is a
structure, and a mark with `°` or a bracket is a term. The sort is read from the mark alone: a list that a «chapeau»
announces but that the code prints «a.», «b.» (the Code général des impôts, article 279) is written by its marks. The
place of a part gives its kind (Table 1: `par` is the article's own division, `pnt` a labelled item at any depth): a
structure right under the article is `par`; a term, and any part under another part, is `pnt`. The Senate's ladder
also has two levels under the article («Article / Paragraphe (I, II...) / A, 1°, a / Alinéa / Phrase»). So a
reference needs the printed mark of a part right under the article (as its label does, Annex A), and nothing more. A
part put in later keeps the code's Latin word and letters, and the label rule (Annex A) writes them: «II bis.» is
`par_ii-bis`, «1° bis» is `pnt_1-bis`, «1 bis A bis.» is `par_1-bis-a-bis`. The law cites a part from the inside out
(«le 2° du II de l'article 14»); a reference writes it from the outside in (`art_14/par_ii/pnt_2`). An «alinéa» is,
in the words of the Guide de légistique's fiche on the division of a text, every line, whether a mark, a dash or
nothing starts it, and it is «rattaché au niveau de subdivision le plus précis dont on est certain qu'il fait partie»:
the alinéa that follows the last term «2o» of a I is «le dernier alinéa du I», not «le second alinéa du 2o». A
reference counts it so, as `sub`, and a sentence (a «phrase») as `snt` (LEXPIN-4-13). Until 2000 the regulatory texts
counted a new alinéa only at a new line after a full stop, both counts still stand in texts of either time, and the
fiche names the Code général des impôts among the texts too large to revise: in such a text a count by alinéa holds
only in the text it was counted in. A range or a list of marks («1° à 3°») and two marks printed as one («4.1°») give
no label: a reference names each part by its own mark.

Worked examples:

| The French text | LexPin |
| --- | --- |
| «l'article 1er de l'ordonnance n° 2009-79 du 22 janvier 2009» | `fr:ordonnance.2009.79@2024-01-01/art_1` |
| «l'article 1er du décret n° 2008-310 du 3 avril 2008» | `fr:decret.2008.310@2021-04-18/art_1` |
| «l'article 1er de la loi du 24 mai 1872» | `fr:loi.1872.05-24@2025-12-01/art_1` |
| «l'arrêté du 8 septembre 2025 fixant les critères applicables à la livraison», its article 1er | `fr:arrete.2025.09-08.ecor2524069a@orig/art_1` |
| «l'article 293 B du code général des impôts» | `fr:cgi@2026-07-29/art_293-b` |
| «l'article 57 de l'annexe II au code général des impôts» (cited in annexe IV) | `fr:cgi-annexe-2@2026-07-29/art_57` |
| «l'article L221-9 du code des relations entre le public et l'administration» | `fr:crpa@2026-05-28/art_l221-9` |
| «le 1° du II de l'article 150 U du code général des impôts» (Conseil d'État, 15 December 2025, n° 496235; the reference names the edition the register holds) | `fr:cgi@2026-07-29/art_150-u/par_ii/pnt_1` |
| «au A du I bis de l'article 293 B» (the Code général des impôts, article 293 D) | `fr:cgi@2026-07-29/art_293-b/par_i-bis/pnt_a` |
| «du a de l'article 279 du code général des impôts» (annexe IV, article 30; article 279 announces its list with a «chapeau» and prints «a.») | `fr:cgi@2026-07-29/art_279/par_a` |

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 2 December 2026 | Written: seven kinds, each a sort of the State's legal database, held against article L221-9 of the Code des relations entre le public et l'administration; the key rule for a numbered act and for an act with no number (LEXPIN-4-08); the other administrative acts open; thirteen codes cited by a name, the Code général des impôts and its four annexes among them; French as the default language. The facts: [`fr/registers/act-kinds/`](../evidence.md#e-fr-registers-act-kinds). |
| v0 working draft | 4 December 2026 | Two kinds of a body that numbers its own documents and publishes them itself: `anc-reglement` and `anc-avis`, the regulations and the opinions of the Autorité des normes comptables, each keyed by the number the body prints («Règlement N° 2025-03 du 4 avril 2025» is `fr:anc-reglement.2025.3`), read from the copies on the body's own site. |
| v0 working draft | 5 December 2026 | Every worked example names its edition (LexPin v0, LEXPIN-4-01): the day of the last change that Légifrance prints for each text, or `@orig` for the arrêté of 8 September 2025. |
| v0 working draft | 8 December 2026 | An article's parts, LexPin's convention read from the State's drafting guides: the mark gives the sort (the National Assembly's guide: a structure I. –, A. –, 1., a.; a term of an enumeration announced by a «chapeau» 1°, a)), read from the mark alone, and the place gives the kind (Table 1): a structure right under the article is `par`, a term and any part under another part is `pnt`; the Senate's ladder also has two levels. Latin words and letters of parts put in later by the label rule; an «alinéa» is every line, tied to the most precise part it is certain to be part of (the fiche's words and example), and the Code général des impôts's older count named; a range, a list or two marks in one give no label. Three worked examples: «le 1° du II de l'article 150 U», «au A du I bis de l'article 293 B» and «du a de l'article 279». The facts: [`fr/registers/article-parts/`](../evidence.md#e-fr-registers-article-parts). |
