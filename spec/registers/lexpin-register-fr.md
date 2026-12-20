# LexPin register: France (`fr`)

**Version:** v0 working draft, 19 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for France

LEXPIN-5-07: this file is the register of the acts of France. The jurisdiction is `fr`. A numbered act's key comes
from its official number, by the rule below. An act with no number has a key by the rule of LEXPIN-4-08. A code cited
by a name has a row. A document of the BOFiP has a name made by a rule from the number the DGFiP gives it (the section
on the BOFiP). The default language is French (`fr`): a reference writes the labels that the French text prints
(LEXPIN-4-12) and names no `lang`.

France's own list of its acts is its law on what the Journal officiel publishes, article L221-9 of the Code des
relations entre le public et l'administration:

> «Sont publiés au Journal officiel de la République française les lois, les ordonnances accompagnées d'un rapport de présentation, les décrets et, lorsqu'une loi ou un décret le prévoit, les autres actes administratifs.»

LEGI, the State's legal database, records each act with its sort (the field `NATURE`), its official number (`NUM`)
and its day (`DATE_TEXTE`). For nearly every act since 1990 it also records the NOR, the identifier that the State
gives each text it publishes. A kind is the sort that this record gives, in small letters and with `-` in place of
`_`. A kind is never a word of the act's title.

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
| `dgddi-bod` | none: a number of the Direction générale des douanes et droits indirects | «24-055 - Circulaire du 19 août 2024» → `fr:dgddi-bod.2024.55` |
| `cnaf-instruction` | none: a number of the Caisse nationale des allocations familiales | «Numéro de l’instruction : C-2025-158» → `fr:cnaf-instruction.2025.158` |
| `cnsa-decision` | none: a number of the Caisse nationale de solidarité pour l'autonomie | «Décision n° 2026-46 du 10 novembre 2026 du directeur de la Caisse nationale de solidarité pour l'autonomie» → `fr:cnsa-decision.2026.46` |
| `amf-doc` | none: a number of the Autorité des marchés financiers | «Instruction DOC-2011-20» → `fr:amf-doc.2011.20` |
| `amf-decision` | none: a number of the Autorité des marchés financiers | «Décision n° 1081 du 21 septembre 2026» → `fr:amf-decision.2026.1081` |
| `acpr-instruction` | none: a number of the Autorité de contrôle prudentiel et de résolution | «Instruction n° 2024-I-14» → `fr:acpr-instruction.2024.14` |
| `acpr-decision` | none: a number of the Autorité de contrôle prudentiel et de résolution | «Décision n° 2024-C-10 du 4 mars 2024» → `fr:acpr-decision.2024.c-10` |
| `acpr-recommandation` | none: a number of the Autorité de contrôle prudentiel et de résolution | «Recommandation 2024-R-03» → `fr:acpr-recommandation.2024.3` |
| `acpr-position` | none: a number of the Autorité de contrôle prudentiel et de résolution | «Position 2024-P-01» → `fr:acpr-position.2024.1` |
| `bdf-arrete` | none: a number of the Banque de France | «ARRÊTÉ N° A – 2026 – 03 DU CONSEIL GÉNÉRAL» → `fr:bdf-arrete.2026.3` |
| `bdf-decision-reglementaire` | none: a number of the Banque de France | «D.R. n° 2019-30» → `fr:bdf-decision-reglementaire.2019.30` |
| `bdf-circulaire` | none: a number of the Banque de France | «CIRCULAIRE 2026-11» → `fr:bdf-circulaire.2026.11` |
| `bdf-decision` | none: a number of the Banque de France | «Décision n° 2026-10 du 20 novembre 2026» → `fr:bdf-decision.2026.10` |
| `acoss-lettre-circulaire` | none: a number of the Agence centrale des organismes de sécurité sociale | «LETTRE CIRCULAIRE N° 2002-037» → `fr:acoss-lettre-circulaire.2002.37` |
| `cnav-circulaire` | none: a number of the Caisse nationale d'assurance vieillesse | «Référence : 2026 – 38» → `fr:cnav-circulaire.2026.38` |

In a row whose kind is a sort, each example is an act whose record is held. The records are in
[`fr/registers/act-kinds/legi-kind-records-2026-11-08.json`](../evidence.md#e-fr-registers-act-kinds-legi-kind-records-2026-11-08-json), made from the DILA's open-data dump of
LEGI of 8 November 2026. Each example of a body's number is a copy on the body's own site. The folders
[`fr/registers/numbered-by-a-body/`](../evidence.md#e-fr-registers-numbered-by-a-body) (the ANC), [`fr/registers/cnaf-instructions/`](../evidence.md#e-fr-registers-cnaf-instructions)
(the CNAF), [`fr/registers/cnsa-decisions/`](../evidence.md#e-fr-registers-cnsa-decisions) (the CNSA) and
[`fr/registers/amf-doctrine/`](../evidence.md#e-fr-registers-amf-doctrine) (the AMF) keep the page that prints its heading.

The key rule:

- **A numbered act.** The id is its official number. France prints the number as a year and a count: «n° 2008-310»,
  and before 2000 «n° 78-17». The key writes the year with four digits and the count with no leading zero, so
  «Loi n° 78-17» is `fr:loi.1978.17`. A year of two digits is in the 1900s, as it is for each of the 21 500 such
  numbers that the record holds. The record holds one law of 1945 twice, on one day, as «45-015» and as «45-15». Both
  are `fr:loi.1945.15`.
- **The year is the number's.** The number's year is the act's own year for every law, organic law, constitutional
  law and ordinance. It is also the act's year for all but 3 of 55 736 decrees. In each of the 3, the record's day is
  a fault («Décret n° 79-1092 du 12 décembre 1978»).
- **One year and number is one act.** No law, ordinance or decree shares its year and number with another act of
  the three. Each of the 154 numbers that two records share is one act that the record holds twice, under two record
  ids. The two records give one day, except for one decree held with two days, a fault of the record.
- **An act with no number** (LEXPIN-4-08). The id is its month and day. France still makes arrêtés and decrees with
  no number. The record holds 92 841 arrêtés, of which 90 035 share a day with another; the last is of 4 November 2026.
  It holds decrees with no number next to the numbered ones, the last of 3 November 2026. So every key of an
  arrêté, and of a decree with no number, carries `extra`. The `extra` is the act's NOR, in small letters. Where the
  record gives no NOR, it is the id of the act's record in the State's legal database, also in small letters
  (`fr:arrete.1982.06-29.jorftext000000323460`, an arrêté of before the NOR).
- **The old acts with no number are closed lists.** The record's last law with no number is of 1 December 1949. Its
  last ordinance with no number is of 30 December 1944, and its last décret-loi of 15 May 1940. A key of one of these
  acts carries `extra` only on a day that two acts of its kind with no number share. There are 20 such days of laws,
  1 of ordinances and 4 of décrets-lois. For example, `fr:loi.1942.07-15.jorftext000000704890` and
  `fr:loi.1942.07-15.legitext000006072065` are two laws of 15 July 1942. A record of one of these kinds with no number,
  dated after the last day of its kind's list, gives no key.
- **A record's fault gives no key.** A number of another form («2024-») gives no key, and neither does an act with no
  number and no day, until the record is corrected.
- **A correction of the Journal officiel gives no key.** A «rectificatif» corrects the published text of an act. It
  is no act, for every kind. The Journal officiel publishes it as a text of its own, with a record of its own, the
  act's sort, number and day, and most often the act's NOR with another last letter. A reader cites the act, by the
  act's own key.
  LEGI's consolidated text of the act carries the correction from the act's first day. The rectificatif of the «LOI
  n° 2025-1403 du 30 décembre 2025 de financement de la sécurité sociale pour 2026» reads «au II de l'article 18, au
  lieu de : « loi n° 2025-1403 du 30 décembre 2025 de finances pour 2026. », lire : « loi n° 2026-103 du 19 février
  2026 de finances pour 2026. »», and LEGI's article 18, in force from 31 December 2025, reads the second. So the
  act's edition holds the corrected words. The sign of a correction is the DILA's mark in the title,
  «(rectificatif)» or «(rectificatifs)». In the JORF dump of 8 November 2026, 4 526 records carry the mark (4 501
  «(rectificatif)», 25 «(rectificatifs)»). The NOR's last letter is no sign: 111 of them have a NOR whose last letter
  is not «Z», and 2 have no NOR. The DILA's link from a correction to the text it corrects is no sign either: only
  633 of the 4 526 carry it. The record alone does not show a correction: it would give the correction of a numbered
  act the act's own key (965 such corrections), and the correction of an act with no number a second key, with its
  own NOR (2 213 arrêtés and 436 decrees). So the key rule reads the mark. The records and the example are in
  [`fr/registers/rectificatifs/`](../evidence.md#e-fr-registers-rectificatifs). The rule is the Journal officiel's: a body's own text that
  corrects another and prints its own number is a document of that body, with its key (the Bulletin officiel des
  douanes' «00-231 - Taxe générale sur les activités polluantes. décollages d’aéronefs (rectificatif)» is
  `fr:dgddi-bod.2000.231`).

The other administrative acts of article L221-9 that are not arrêtés have no kind yet. The record gives them as
décisions, délibérations, avis, accords of the civil service and their avenants, circulaires, instructions,
conventions, rapports, recommandations and règlements. Each body numbers or dates its own acts, as in «Délibération n°
2026/CA/19 du 7 juillet 2026» of the Centre national du cinéma et de l'image animée. So the rule is read body by body,
from the record of one act of each.

A decision or an opinion of a court is outside version 0 (clause 1): it uses the ECLI. An act of the European Union
that the record holds has the Union's key. An international agreement is not an act of a French body. An act of an
overseas collectivité or of New Caledonia is a regional act, and no regional jurisdiction of France has a register
yet.

A body that numbers its own documents and publishes them itself has a kind named after it: `anc-reglement` and
`anc-avis` in the table of kinds. The id is the number that the body prints, a year and a count, written as for a
numbered act. The site of the Autorité des normes comptables lists 41 of its regulations, from n° 2014-03 to n°
2026-05, and 12 of its opinions, from n° 2023-01 to n° 2026-02.

The ministers approve each regulation by an arrêté that the Journal officiel publishes («Homologué par arrêté du 28
juillet 2025 publié au Journal officiel du 31 juillet 2025»). That arrêté is an act of its own, with its own key.
«Avis n° 2026-02» alone does not say whose opinion it is, so the body is read from the text that cites it.

The customs administration, the Direction générale des douanes et droits indirects (DGDDI), numbers each text of its
Bulletin officiel des douanes: `dgddi-bod` in the table of kinds. Its rule is in «The texts of the Bulletin officiel
des douanes» below.

The Caisse nationale des allocations familiales (CNAF) gives instructions to its network of local funds and publishes
them on caf.fr: `cnaf-instruction` in the table of kinds. Article L224-11 of the Code de la sécurité sociale lets a
national fund do so: «Les organismes nationaux peuvent prescrire aux organismes de base mentionnés au titre Ier du
livre II toutes mesures tendant à améliorer leur gestion». Each instruction prints its type and its number on its
first page: «Numéro de l’instruction : C-2025-158». The type is a circular (C), a letter to the network (LR) or a
technical note (IT).

- The three types share one series a year. The four instructions of 31 July 2025 print «IT 2025-157», «C-2025-158»,
  «LR 2025-160» and «IT 2025-161»: the numbers run across the three types. So the id is the year and the count, and
  the type stays out of it: «C-2025-158» is `fr:cnaf-instruction.2025.158`.
- A change takes a new number: «Cette circulaire annule et remplace la circulaire 2025-115» (C 2025-206). So the
  edition is `orig`.
- The CNAF's list of its instructions is not held: caf.fr answers a program that asks for it with a check for robots.
  So the type of a number cannot be checked against a list yet.

The director of the Caisse nationale de solidarité pour l'autonomie (CNSA) takes decisions and numbers each by year:
`cnsa-decision` in the table of kinds. Article L223-7 of the Code de la sécurité sociale gives the power: «A ces
titres, il prend toutes décisions nécessaires». The Journal officiel publishes some decisions. The CNSA's own site
publishes others in the same series: «N° 2026-22 du directeur de la Caisse nationale de solidarité pour l’autonomie»,
and «DECISION MODIFICATIVE N° 2026-28», which corrects it. The Journal officiel holds neither.

- A numbered decision is keyed by its number, as a numbered act is: «Décision n° 2026-46 du 10 novembre 2026» is
  `fr:cnsa-decision.2026.46`. The State's record holds the same number.
- A decision with no number takes the form of a decree with no number: its day, and its NOR in small letters.
  «Décision du 16 mars 2026 portant délégation de signature (Caisse nationale de solidarité pour l'autonomie)», NOR
  SFHA2607696S, is `fr:cnsa-decision.2026.03-16.sfha2607696s`.
- The DILA's dump of the Journal officiel of 8 November 2026, and its day files to 19 December 2026, hold 88 decisions
  of the CNSA. 72 are numbered, from 2012 to 2026. 16 have no number: 14 delegations of signature, one delegation
  of the director's functions, and one that gives those functions to the deputy (22 June 2011). The last with no
  number is of 7 August 2026. No number is on two decisions, and no decision's day is in another year than its
  number.
- Within a year the numbers do not follow the days («Décision n° 2026-19 du 15 juin 2026», «Décision n° 2026-09 du
  19 juin 2026»), and the Journal officiel does not publish every number.
- A change is a new decision with its own number: «Décision n° 2026-48 du 17 novembre 2026 du directeur de la CNSA
  modifiant la décision n° 2026-46 du 10 novembre 2026». The DILA's dump of the consolidated texts (LEGI) of
  8 November 2026 holds no decision of the CNSA. So the edition is `orig`.

The Autorité des marchés financiers (AMF) publishes its doctrine and numbers each document by year in one series:
`amf-doc` in the table of kinds. Article L621-6 of the Code monétaire et financier gives the power: «Elle peut
également publier des instructions et des recommandations aux fins de préciser l'interprétation du règlement général».
The page of each document prints a type and a number: «Instruction DOC-2011-20».

- The types share one series a year. The pages print seven types: «Instruction», «Position», «Recommandation»,
  «Position - Recommandation», «Instruction - Position - Recommandation», «Pratique de marché admise» and «Rescrit».
  Eight numbers change type from one version to the next: DOC-2020-07 is a «Position», then a «Recommandation». So
  the id is the year and the count, and the type stays out of it: «Instruction DOC-2011-20» is `fr:amf-doc.2011.20`.
- A number keeps its versions. The page prints the version in force as «Applicable au 23 juillet 2026», and each
  earlier version under «Archives»: «Du 18 décembre 2025 au 22 juillet 2026 | Instruction DOC-2011-20». The edition
  is the version's first day: `fr:amf-doc.2011.20@2026-07-23`.
- Why the first day: in 538 of the 542 changes of version that the pages print, the version before ends on the day
  before the next one starts. So «Applicable au 23 juillet 2026» names the day the version starts. In the other four
  (DOC-2006-15 twice, DOC-2007-10 and DOC-2008-02, from 2006 to 2013), the version before ends on the next one's first
  day. Each version still has its own first day, so the edition still names one version.
- A document no longer in force prints its last version as «Applicable du 24 juin 2011 au 21 octobre 2016»
  (DOC-2005-11).
- The year is the number's (LEXPIN-4-07). In 14 documents the first version starts in a later year than the number:
  DOC-2014-05's first version starts on 1 January 2015.
- The list is held. The AMF's sitemap lists 348 documents, from DOC-1986-01 to DOC-2026-07, with 890 versions: 210
  documents are in force and 138 are not. [`fr/registers/amf-doctrine/documents.json`](../evidence.md#e-fr-registers-amf-doctrine-documents-json) holds each
  with its versions, read from its page on 19 December 2026.

The AMF also takes decisions, its collège's and its president's, and numbers them in one series: `amf-decision` in
the table of kinds. Article L621-3 of the Code monétaire et financier: «Les décisions de chaque formation de
l'Autorité des marchés financiers sont prises à la majorité des voix». The Journal officiel publishes some: the
collège's delegations to its president, the composition of the commissions spécialisées, the règlement intérieur, the
nominations. The title prints the number and the day: «Décision n° 1081 du 21 septembre 2026 portant délégation du
collège de l'Autorité des marchés financiers».

- The number runs across the years and never starts again: from n° 7 of 26 November 2003 to n° 1081 of
  21 September 2026. No number repeats, and no year's numbers overlap another year's. Inside a year the order can
  break, as in four pairs: n° 1035 is of 26 November 2025 and n° 1034 of 18 December 2025.
- So the number has no year of its own. The year is the decision's own day, as its title prints it, and the count is
  the number: «Décision n° 1081 du 21 septembre 2026» is `fr:amf-decision.2026.1081`. The year adds no meaning, as
  the number never repeats, but the grammar needs it (LEXPIN-4-05). In each of the 76 numbered decisions, the title's
  number is the record's NUM and the title's year is the year of the record's day.
- A decision with no number takes the decree's form with no number: its day and its NOR. The record holds 8, from
  2003 to 2012, such as «Décision du 31 décembre 2003 portant nomination du secrétaire général de l'Autorité des
  marchés financiers», `fr:amf-decision.2003.12-31.amfx0400001s`. An act takes the number its body gives it, on the
  act or in the body's own later act (the ACPR's two decisions of 12 April 2010, below). No later act of the AMF
  numbers any of the 8: four are cited later, always by their day only («La décision du 31 décembre 2003 portant
  nomination du secrétaire général de l'Autorité des marchés financiers est abrogée»), and four never.
- A correction gets no key. The record holds one: «Décision n° 752 du 13 avril 2022 portant délégation du collège de
  l'Autorité des marchés financiers (rectificatif)». It reads «A l'article 2, au lieu de : « cas d'absence », lire : «
  cas d'absence ou d'empêchement ».». The decision n° 752 keeps `fr:amf-decision.2022.752`.
- The edition. LEGI consolidates two of them: n° 745, annulled, and n° 752, in force, whose article 3 «annule et
  remplace la décision n° 745 du 15 mars 2022». LEGI's article 2 of n° 752, in force from 18 April 2022, reads the
  corrected words («En cas d'absence ou d'empêchement du président de l'Autorité des marchés financiers») and links
  back to the correction. So the edition of n° 752 is LEGI's day, `fr:amf-decision.2022.752@2022-04-18`, and it
  holds the corrected words. A decision that LEGI does not hold has the edition `orig`.
- The list is held. The DILA's JORF dump of 8 November 2026 and its day files to 19 December 2026 hold 85 decisions
  of the AMF (records of the sort DECISION whose NOR starts «AMF»): 77 with a number (76 decisions and the
  correction) and 8 with none. [`fr/registers/amf-decisions/`](../evidence.md#e-fr-registers-amf-decisions) holds the records, the decision
  n° 1081 and the correction.

The Autorité de contrôle prudentiel et de résolution (ACPR), which supervises the banks and the insurers, publishes its
texts in its «Registre officiel». Article L612-35-1 of the Code monétaire et financier: «Les mesures de police
prononcées par l'Autorité de contrôle prudentiel et de résolution sont publiées au registre officiel de l'autorité».
The Registre officiel prints nine collections: «Avis Décision Instruction Ligne directrice Liste Notice Position
Principe d'application sectoriel Recommandation». The Journal officiel publishes some of its decisions too. The ACPR
numbers each text by year, with a letter for the series, and the count starts again each year. There are four kinds
in the table of kinds:

- `acpr-instruction`: «Instruction n° 2024-I-14» is `fr:acpr-instruction.2024.14`.
- `acpr-recommandation`: «Recommandation 2024-R-03» is `fr:acpr-recommandation.2024.3`.
- `acpr-position`: «Position 2024-P-01» is `fr:acpr-position.2024.1`.
- `acpr-decision`: «Décision n° 2024-C-10 du 4 mars 2024» is `fr:acpr-decision.2024.c-10`. The letter tells who
  decides: C the collège de supervision, P the president, SG the secrétaire général, CR the collège de résolution.
- The letter of an instruction, a recommandation or a position never changes, so it stays out of the key. A decision
  keeps its letter, because two decisions of a year can share a count: n° 2016-SG-26 of 11 May 2016 and n° 2016-C-26
  of 20 May 2016; n° 2018-SG-01 and n° 2018-CR-01. A position is no decision, because «Décision n° 2016-P-01 du 12
  janvier 2016» and «Position 2016-P-01» are two texts. The first decisions, of 2010, print no letter: «Décision
  n° 2010-04 du 9 mars 2010» is `fr:acpr-decision.2010.4`. The year is the number's (LEXPIN-4-07).
- A police measure is a decision of the collège or of the president, in the same series: «Décision n° 2021-C-03
  portant sur la mesure conservatoire …» is `fr:acpr-decision.2021.c-3`. One of them prints «Pt»: «Décision
  n° 2013-Pt-55 du 15 octobre 2013» is `fr:acpr-decision.2013.pt-55`.
- An act takes the number its body gives it, on the act or in the body's own later act. The two decisions of 12 April
  2010 that delegate the collège's powers print no number. The ACPR's own later decisions number them, in their visas
  and articles: «Vu la décision n° 2010-10 du 12 avril 2010 portant délégation de compétences du collège de l'Autorité
  de contrôle prudentiel à son président» (n° 2011-C-22), and «Vu la décision n° 2010-11 du 12 avril 2010 portant
  délégation de compétences du collège de l'Autorité de contrôle prudentiel au secrétaire général» (n° 2011-C-23).
  Eight of its decisions number the first n° 2010-10, and fifteen number the second n° 2010-11. So they are
  `fr:acpr-decision.2010.10` and `fr:acpr-decision.2010.11`. The Registre officiel does not hold the two decisions
  themselves. It has a history page for each delegation, whose last line links to the decision in the Journal
  officiel. The page of the delegation to the secrétaire général prints «Décision n° 2010-11 du 12 avril 2010». The
  page of the delegation to the president prints «Décision n° 2010-11 du 12 avril 2010» too, and links to the
  president's decision. The register follows the acts, because an act is the body's own legal text and a history list
  is not.
- The Journal officiel: the DILA's JORF dump of 8 November 2026 and its day files to 19 December 2026 hold 87
  decisions of the ACPR (records of the sort DECISION whose NOR starts «ACPP» or «ACPX»): 52 of the collège de
  supervision, 29 of the secrétaire général, 2 of the collège de résolution, 2 of 2010 with no letter, and the two of
  12 April 2010. None is a correction. Each gets a key, and no two get the same.
- The edition. LEGI holds no decision of the ACPR, so every edition is `orig`. The ACPR's site also holds
  consolidated decisions: «Décision consolidée no 2010-04 - Composition de la formation restreinte du Collège de
  l'Autorité de contrôle prudentiel», and «Décision consolidée : Délégations de signature du Secrétaire général».
  The register holds this form, but it is not an edition yet. The same holds for the 86 pages whose title prints
  «(version consolidée)»: the key names the act, and no edition is made from them yet.
- Its commission des sanctions decides in one case, after a hearing, and its decisions are outside version 0, as the
  AMF's: «Décision de la Commission des sanctions n° 2023-02 du 9 octobre 2024 à l'égard de la Tunisian Foreign Bank».
  Article L612-9: «La commission des sanctions est composée de six membres : 1° Deux membres du Conseil d'Etat,
  désignés par le vice-président du Conseil d'Etat, et un membre de la Cour de cassation». Article L612-16: «Les
  décisions prononcées par la commission des sanctions peuvent faire l'objet d'un recours de pleine juridiction devant
  le Conseil d'Etat». Its numbers are a series of their own, by the year the case opened.
- The texts that print no number have no kind yet (LEXPIN-5-08): the notices («Notice d'extension aux sociétés de
  financement des orientations de l'Autorité bancaire européenne EBA/GL/2026/05 …»), the lignes directrices, the
  principes d'application sectoriels, the avis, the lists («L'Autorité de contrôle prudentiel et de résolution établit
  et publie la liste des personnes suivantes», article L612-21).
- The Autorité de contrôle des assurances et des mutuelles, the body before it, left 11 decisions in the Journal
  officiel, from 2006 to 2008, with no number (their NOR starts «ACAX»). They have no kind yet: they are a former
  body's acts, and the census lists today's bodies.
- The ACPR's own list. Its sitemap of 19 December 2026 holds 9,287 addresses, and 1,834 of them are publication
  pages. Of these, 722 have an address that starts with «instruction», «decision», «recommandation» or «position».
  The title each prints gives 557 of them a key: 346 instructions, 170 decisions, 17 recommandations and 24
  positions. That is 553 keys, because four acts have two pages each: the original and the amended version of
  position n° 2013-P-01, and the same title twice for n° 2015-P-40, n° 2014-P-08 and n° 2012-P-02. Six of the
  decisions are in the Journal officiel too, and each gets the same key there. One page title prints the number in
  another order: «Décision CR-05-2019 modifiant la décision n° 2017-CR-04 …». The decision itself prints «Décision
  n° 2019-CR-05 du 13 juin 2019», so its key is `fr:acpr-decision.2019.cr-5`.
- The other 165 pages get no key: 111 decisions of the commission des sanctions; two decisions that print a day and
  no number («Décision du 26 juillet 2018, Blâme et sanction pécuniaire de 8 000 000 euros»); the two history pages;
  the two consolidated decisions; and 48 instructions of the Commission bancaire, the body before the ACPR, from
  n° 93-01 of 29 January 1993 to n° 2010-08 of 8 March 2010. Their numbers have no letter, and «Instruction
  n° 2008-05» prints «La Commission bancaire,». They have no kind yet, as the ACAM's decisions.
- `acpr-pages.json` holds each title up to the words that name whom an act is against («à l'égard de», «à
  l'encontre de»), because a sanction or a police measure can name a person.

The Banque de France publishes its acts in its own list, the Registre officiel: «Registre électronique officiel des
arrêtés, décisions et autres textes pris par les autorités de la Banque de France». It prints seven sub-collections:
«Adjudications Arrêtés du Conseil général Circulaires Décisions Décisions du Gouverneur prises dans le cadre du SEBC
Décisions réglementaires Délégations de pouvoirs et de signature». Four of them number their acts by year, and the count
starts again each year. The four share their numbers: 2023-01 is an arrêté, a décision réglementaire, a circulaire and
an SEBC decision, and 99 numbers of the Registre are in two series or more. So each series has its kind, read from the
heading's words and never from the number. There are four kinds in the table of kinds:

- `bdf-arrete`: the arrêtés of the conseil général, which «délibère des statuts du personnel» (article L142-2 of the
  Code monétaire et financier). «ARRÊTÉ N° A – 2026 – 03 DU CONSEIL GÉNÉRAL DU 16 JUIN 2026» is `fr:bdf-arrete.2026.3`.
- `bdf-decision-reglementaire`: the décisions réglementaires of the governor or of the secrétaire général. «DÉCISION DU
  GOUVERNEUR D.R. n° 2019-30 du 31 décembre 2019» is `fr:bdf-decision-reglementaire.2019.30`. Before 2008 the D.R. had
  one count with no year: «DR n° 2267 … du 23 novembre 2007» cites «décision réglementaire n° 2240 du 16 juillet
  2007». Such a number takes the year of its day, as the AMF's decisions do: `fr:bdf-decision-reglementaire.2007.2267`.
- `bdf-circulaire`: «CIRCULAIRE 2026-11», «Circulaire C-2026-11» on the Registre's page, is `fr:bdf-circulaire.2026.11`.
- `bdf-decision`: the governor's decisions in the frame of the SEBC. The governor «adopte les mesures nécessaires pour
  transposer et mettre en œuvre les orientations, décisions et tout autre acte juridique de la Banque centrale
  européenne» (article L142-8). «Décision n° 2026-10 du 20 novembre 2026» is `fr:bdf-decision.2026.10`.
- The year is the number's (LEXPIN-4-07). The Registre's titles print the number in many forms («A-2013-04»,
  «Arrêté 2025-08», «ARRÊTÉ N° 2018 - 01», «Publication de la D-2023-01», «DR N° 2011- 22», «n° 2016-06»); each
  pattern reads the forms its collection's titles print.
- An act takes the number it prints. Two titles print the number of the page beside them: the page «Arrêté du Conseil
  général A-2026-02 relatif à la prime de mission …» holds an act that prints «ARRÊTÉ N° A – 2026 – 03», and the page
  «Publication de la D-2019-28 relative à l'organisation de la DDSA» an act that prints «D.R. n° 2019-30». Seven titles
  print the number of the decision changed («Modification de la décision n° 2020-01 du 1er janvier 2020 …»), and their
  acts print their own («Décision n° 2023-04 du 28 août 2023»). Two titles print no number, and their acts print D.R.
  n° 2021-09 and n° 2021-10. One title prints «Décision n° 2013-01», and its act prints «DR n° 2013-01». For each of
  these the list holds the act's own heading, read from its file.
- Where a body prints one number on two acts, each takes its month and day as `extra`, and the key with no day names
  neither. Two SEBC decisions print 2026-04: «Décision n° 2026-04 du 25 mars 2026 modifiant la décision n°2025-02 …»
  and «Décision 2026-04 du 16 avril 2026 modifiant la décision 2021-01 …». They are `fr:bdf-decision.2026.4.03-25`
  and `fr:bdf-decision.2026.4.04-16` (LEXPIN-4-05: a month and day may be the extra). The day alone would not do:
  2026-01 to 2026-04 are all of 25 March. No later act of the Banque on the Registre (2026-05 to 2026-10, C-2026-11)
  cites a decision n° 2026-04, so none numbers either of them another way.
- The Registre on 19 December 2026: 3,704 pages. The four collections hold 385 pages with an act (128 arrêtés, 150
  décisions réglementaires, 27 circulaires, 80 SEBC decisions). 382 get a key, and they give 378 keys: 125 arrêtés,
  147 décisions réglementaires, 26 circulaires, 80 SEBC decisions. Three acts have more than one page, each page with
  the act's day and subject: A-2010-01 and its «version consolidée», A-2012-03 (three pages, two of them «version
  consolidée»), and C-2023-01, whose second file prints «Version consolidée au 1er novembre 2023». The key names the act, and no edition is made from them yet.
- Three pages among the décisions réglementaires print a title «DR n° 2016-303», «DR n° 2015-336» and «DR n° 2015-337».
  Their acts print «Décision n° 2016-303 du 26 juillet 2016 relative à la désignation des membres de la Commission de
  réforme de la Banque de France», with no D.R., in a count that no D.R. reaches. They are of a series of their own,
  whose other acts are not on the Registre: no kind yet.
- The Journal officiel published nine decisions of the Banque (records of the sort DECISION whose NOR starts «BDF»).
  Six are numbered, with a year of two digits, which is of the 1900s, as in any record of the State: «BANQUE DE FRANCE
  Décision no 94-1 du 24 mars 1994 définissant le régime des réserves obligatoires en France métropolitaine» is
  `fr:bdf-decision.1994.1`; the others are 94-2 to 94-5 and 97-2. They join `bdf-decision`; the key names no organ
  that the text does not name. Three print no number, each naming the Banque's representative at the Institut
  d'émission d'outre-mer (2012, 2022, 2023). They take the decree's form with no number: «Décision du 10 avril 2012
  portant nomination du représentant de la Banque de France au conseil de surveillance de l'Institut d'émission
  d'outre-mer» is `fr:bdf-decision.2012.04-10.bdfx1220798s`. None is a correction.
- No kind yet (LEXPIN-5-08): the délégations de pouvoirs et de signature (3,181 pages, and 4 among the décisions
  réglementaires; their titles name the Banque's staff, so the register counts them and holds none), the collection
  «Décisions» (44 pages: lists, nominations, désignations, règlements intérieurs, norms; no title prints a number),
  the two instructions of 10 January 1967 in the Journal officiel («DE LA BANQUE DE FRANCE PRISE EN APPLICATION DE LA
  DECISION 6701»), with no number and no NOR, and an act of the Registre that prints no number. The Registre is the
  body's own list, not the State's legal database, so the form with no number, made from a record's id (LEXPIN-4-08),
  does not apply to it. The 90 adjudications are tables of the results of the State's bond auctions, not acts. The
  Banque's recommandations (article L141-4) have no kind yet: the Registre holds none.
- `registre-pages.json` holds no title of the délégations, and cuts a title that names a person at the name.

The Agence centrale des organismes de sécurité sociale (the ACOSS) heads the network of the Urssaf, the bodies that
collect the contributions. The code gives it the task «D'assurer l'application homogène des lois et des règlements
relatifs aux cotisations et aux contributions de sécurité sociale recouvrées par les organismes de recouvrement»
(article L225-1-1, 3° bis, of the Code de la sécurité sociale). It does so by its lettres circulaires to the network,
numbered by year in one series; the count starts again each year. Its letters' page foot names it «Urssaf Caisse
nationale - Acoss Etablissement public à caractère administratif»; the kind keeps the name the code gives it. There is
one kind in the table of kinds:

- `acoss-lettre-circulaire`: the number at the head of the letter's first page, the count with no leading zero.
  «LETTRE CIRCULAIRE N° 2002-037» is `fr:acoss-lettre-circulaire.2002.37`, «LETTRE CIRCULAIRE N° 2004150»
  `fr:acoss-lettre-circulaire.2004.150`, and «LETTRE CIRCULAIRE n° 1986-0000017» `fr:acoss-lettre-circulaire.1986.17`.
  The heads print the number in other forms too: «LETTRE CIRCULAIRE VM LCIRC-2024-0000001», «LETTRE CIRCULAIRE -
  1989-0000005», «LETTRE CIRCULAIRE OBJET : N° 2009-055», and once the number first, «n° 2017-0000019 LETTRE
  CIRCULAIRE».
- A later text of one number prints a stroke and its count: «ANNULE ET REMPLACE LA LETTRE CIRCULAIRE N°2001-124 DU
  30/11/2001. LETTRE CIRCULAIRE N° 2001-124/1». The stroke is written as a hyphen (Annex A, step 9):
  `fr:acoss-lettre-circulaire.2001.124-1`, and the first text keeps `fr:acoss-lettre-circulaire.2001.124`. A «LETTRE
  CIRCULAIRE RECTIFICATIVE» keeps its own number.
- One letter prints «LETTRE COLLECTIVE N° 2002-157». It is of the same series: no other text of 2002 prints 157, and
  «ANNULE ET REMPLACE LA LETTRE COLLECTIVE N°2002-157. LETTRE CIRCULAIRE N° 2002-157/1» replaces it. It is
  `fr:acoss-lettre-circulaire.2002.157`.
- The editor saved 2,027 letters on 19 December 2026, as many as the Urssaf's own list counts («2 027 lettres
  circulaires»), with the ten letters of the list's first page among them. They give 2,011 numbers; 16 numbers have two
  texts, and 16 more letters are a later text whose first is not among them. Every letter prints its number at its
  head, and each is the number its file name gives: the 2,027 keys are all different. 15 letters of 2012 and 2013 have
  no text that pdftotext can read (a scan, or a font with no map to its letters): the number of those 15 was read by
  OCR of the first page, and that text is held beside the PDFs, the tools and their versions named.
- The held texts leave out the case handler that a letter names after «Affaire suivie par».

The Caisse nationale d'assurance vieillesse (the CNAV) heads the pension funds of the régime général. The code gives it
the task «De définir les orientations de la gestion de l'assurance retraite des travailleurs salariés et non-salariés,
et d'en assurer la coordination» (article L222-1, 2°, of the Code de la sécurité sociale). It does so by its circulaires
to the funds, numbered by year; the count starts again each year. It publishes them on its site «Législation de
l'Assurance retraite». There is one kind in the table of kinds:

- `cnav-circulaire`: the number, the year first. The PDF's first page prints «Référence : 2026 – 38» and «Date : 4
  décembre 2026», the site's page «Circulaire n° 2007/15 du 1er février 2007», and the site's title «Circulaire Cnav
  2026/38 du 04/12/2026». So the circulaire is `fr:cnav-circulaire.2026.38`, and 2007/15 is `fr:cnav-circulaire.2007.15`.
- Until 1997 the site's titles put the count first and the year in two digits, «Circulaire Cnav 12/85 du 28/01/1985»;
  in 2000 they print both orders, «Circulaire Cnav 23/2000 du 10/03/2000» and «Circulaire Cnav 2000/42 du
  16/06/2000». The part that is the year of the day the title prints is the year, two digits as 19YY:
  `fr:cnav-circulaire.1985.12`, `fr:cnav-circulaire.2000.23`. A title where neither part is that year gives no key and
  is flagged.
- The site's own id of a page («CR_CN_2007015_01022007») is not the key. The site's two lettres ministérielles are
  letters of the ministry, not of this kind: they have no kind yet.
- The editor saved 30 circulaires on 19 December 2026; the site's feed lists 38 and its interface's list of the latest
  14. Together they are 53 circulaires, of 2025 and 2026; the 23 that the editor did not save were fetched once from the
  feed's own address and are held beside the others. Every PDF prints a «Référence» that is the number its file name
  gives, and every title the same number: the 53 keys are all different. One file name of the site prints 2025 in its
  day (`circulaire_cnav_2026_05_06022025.pdf`), where the PDF and the title print 6 February 2026.
- The site's search has no list of all its circulaires and no date filter, and answers at most 250 results. So a sweep
  asked it for the texts in force holding one year as a word, 1970 to 2026, one year a request, on 19 December 2026,
  and kept the titles «Circulaire Cnav …». It found 1,721 pages of circulaires, from «Circulaire Cnav 50/68 du
  22/10/1968» on; the answers of 46 of the 57 years reached the cap, so the list is not whole. Every title of the feed
  is among them. By the rule for the year, two titles give no key and are flagged:
  «Circulaire Cnav 2006/7 du 21/01/2016» and «Circulaire Cnav 2001/72 du 18/01/2002». Four numbers have two pages of
  one circulaire (a PDF and a page, or an annex). Five numbers have two titles with two days: 26/82, 48/82, 102/83,
  95/88 and 45/99.
- Each of these seven was settled from its own text, read from the site and held. The PDF of «2006/7» prints
  «Référence: 2016-7» and «Date : 21 janvier 2016»: the title's year is a slip, and it is `fr:cnav-circulaire.2016.7`.
  Each other one is a first text and a later text under the same number, which names the first: «Circulaire
  rectificative n° 26/82 du 14 avril 1982», «Circulaire n° 48/82 (complémentaire) du 23 septembre 1982», «Circulaire
  n° 102/83 (rectificative) du 26 octobre 1983», «Circulaire n° 95/88 du 3 août 1988» («complémentaire à la circulaire
  n° 95/88 du 2 août 1988»), «Circulaire rectificative n° 45/99 du 12 novembre 1999» and «Circulaire n° 2001/72
  rectificative du 18 janvier 2002» («Annule et remplace la circulaire 2001/72 du 5 décembre 2001»).
- A later text under the same number is a new edition of the circulaire, not another act. LexPin v0 says so of a
  document that is not law: «A text its body revises under the same number is a new edition of it. One issued under a
  new number is another act.» (LEXPIN-5-03). So each number has one key; its first text is `@orig`, and the later text
  is the edition of the day it prints for itself (LEXPIN-4-09): `fr:cnav-circulaire.1982.26@1982-04-14`,
  `fr:cnav-circulaire.1982.48@1982-09-23`, `fr:cnav-circulaire.1983.102@1983-10-26`,
  `fr:cnav-circulaire.1988.95@1988-08-03`, `fr:cnav-circulaire.1999.45@1999-11-12` and
  `fr:cnav-circulaire.2001.72@2002-01-18`. The number's year is the year of the act's day, the day of its first text:
  2001/72 is `fr:cnav-circulaire.2001.72`, and its title is no longer flagged. Its first text, of 5 December 2001, is
  not held. This differs from the Banque de France's acts, which take their day as `extra` when two acts that do not
  name each other print one number, and from the ACOSS's «/1», a new number and so another act.
- A later text that states only a change or an addition holds some places of the circulaire only, so its entry names
  the paths of those places (LEXPIN-5-02), where they can be named. 102/83 of 26 October 1983 says «la présente
  circulaire annule et remplace le point 6 de la circulaire précitée», whose part «6 - Pensions de réversion
  attribuées à compter du 1er avril 1983 -» it replaces: it holds `fr:cnav-circulaire.1983.102@1983-10-26/pnt_6`. A
  numbered part of a body's guidance is a `pnt`, as in LexPin's own example of a point of a Commission guidance
  document, `eu:ec-notes.2014.tbe@orig/pnt_5.5.2`. Its part on the limit of cumul is an addition with no place in the
  first text. The two complémentaires are additions with no place in the first text, and 45/99 of 12 November 1999
  changes one sentence of a paragraph that no number or heading names: none of the three holds a path.
- Each text's first day is its issue day, as none states a day for its own force (LEXPIN-5-03), with one exception.
  The rectificative of 26/82 says «Il convient donc de considérer la circulaire susvisée comme nulle et non avenue»: it
  replaces the first text from that text's own first day. So `fr:cnav-circulaire.1982.26@orig` has no period, and
  `fr:cnav-circulaire.1982.26@1982-04-14` takes its first day, 3 March 1982.

The Caisse nationale de l'assurance maladie (the CNAM) gives out circulaires too. They have no kind yet: no circulaire
of the CNAM is held. As of 20 octobre 2026, the day its page «Les circulaires de l’Assurance Maladie» prints, the
page says: «Une opération de maintenance sur l’application des circulaires de l'Assurance Maladie nécessite l’arrêt
temporaire de cette application.» A copy of a circulaire is sent on request by e-mail. That is a closed service, not a
rule of the body: the kind waits for a text held. Evidence: [`fr/registers/cnam-circulaires/`](../evidence.md#e-fr-registers-cnam-circulaires).

Codes cited by a name:

A code has a row when its text is on disk, under the title that its text prints. The State's legal database lists
108 codes. The Code général des impôts is five of them: the code and its four annexes, each with its own articles. So
each of the five has its own row (LEXPIN-5-07).

The Livre des procédures fiscales and the Code des douanes are on disk whole ([`fr/tax-code/lpf/`](../evidence.md#e-fr-tax-code-lpf),
[`fr/tax-code/douanes/`](../evidence.md#e-fr-tax-code-douanes)). For 25 other codes, the articles that the VAT articles cite are on disk,
each with the code's title, in one archive for each code ([`fr/cited-codes/`](../evidence.md#e-fr-cited-codes)). That archive is the
code's text on disk, so the code has its row. A code with no text on disk gets its row when its text is on disk.

The key of a code is made from its title in the State's list. The words in brackets are left out, and so are the
small words: de, du, des, la, le, les, l', d', et, entre, sur, à, au, aux, en, pour. The key is the first letter of
each word that is left, in small letters and with no accent. A word ends at a space or an apostrophe, so two words
joined by a hyphen are one word («chirurgiens-dentistes» gives `c`). So the Code des relations entre le public et
l'administration is `fr:crpa`, and the Code de l'entrée et du séjour des étrangers et du droit d'asile is `fr:ceseda`.

A title with one word after «Code», once the small words are left out, gives `code-` and that word: `fr:code-civil`,
and `fr:code-commerce` for the Code de commerce. This is because the first letters cannot tell those codes apart: the
Code civil, the Code de commerce and the Code de la consommation would each be `cc`. An annex of a code gives the
code's key, then `-annexe-` and the annex's number (`fr:cgi-annexe-2`). The Constitution is not a code of the list.
Its key is `fr:constitution`.

Over the 108 titles of the list, the rule gives ten keys that two titles or more share. Four are keys of the rows:

- `fr:code-commerce`: also the Code de commerce (ancien);
- `fr:code-penal`: also the Code pénal (ancien);
- `fr:code-forestier`: also the Code forestier (the row is the Code forestier (nouveau));
- `fr:cpce`: also the Code des procédures civiles d'exécution.

Six have no row yet:

- `fr:cdm`: the Code de déontologie des médecins, the Code de déontologie médicale and the Code des douanes de Mayotte;
- `fr:cjm`: the Code de justice militaire and the Code de justice militaire (nouveau);
- `fr:cmp`: the Code des marchés publics (édition 1964), (édition 2001), (édition 2004) and (édition 2006);
- `fr:code-minier`: the Code minier and the Code minier (nouveau);
- `fr:code-route`: the Code de la route and the Code de la route (ancien);
- `fr:cpc`: the Code de procédure civile and the Code de procédure civile (1807).

Of the titles that share a key, the first to get a row has the key. Each other one, when it gets a row, takes a key
that its row states.

Each row names the code's id in the State's legal database: the LEGI id, which is the record's `cid` as the State's
list gives it. A reader that holds a code's text by that id finds its key by the id, never by the title, because a
title can give a key that another code shares (above).

| Key | Code | LEGI id |
| --- | --- | --- |
| `fr:constitution` | Constitution du 4 octobre 1958 | `JORFTEXT000000571356` |
| `fr:cgi` | Code général des impôts | `LEGITEXT000006069577` |
| `fr:cgi-annexe-1` | Code général des impôts, annexe I | `LEGITEXT000006069568` |
| `fr:cgi-annexe-2` | Code général des impôts, annexe II | `LEGITEXT000006069569` |
| `fr:cgi-annexe-3` | Code général des impôts, annexe III | `LEGITEXT000006069574` |
| `fr:cgi-annexe-4` | Code général des impôts, annexe IV | `LEGITEXT000006069576` |
| `fr:cibs` | Code des impositions sur les biens et services | `LEGITEXT000044595989` |
| `fr:crpa` | Code des relations entre le public et l'administration | `LEGITEXT000031366350` |
| `fr:cja` | Code de justice administrative | `LEGITEXT000006070933` |
| `fr:coj` | Code de l'organisation judiciaire | `LEGITEXT000006071164` |
| `fr:cjf` | Code des juridictions financières | `LEGITEXT000006070249` |
| `fr:cmf` | Code monétaire et financier | `LEGITEXT000006072026` |
| `fr:css` | Code de la sécurité sociale | `LEGITEXT000006073189` |
| `fr:lpf` | Livre des procédures fiscales | `LEGITEXT000006069583` |
| `fr:code-douanes` | Code des douanes | `LEGITEXT000006071570` |
| `fr:casf` | Code de l'action sociale et des familles | `LEGITEXT000006074069` |
| `fr:code-assurances` | Code des assurances | `LEGITEXT000006073984` |
| `fr:code-civil` | Code civil | `LEGITEXT000006070721` |
| `fr:code-commerce` | Code de commerce | `LEGITEXT000005634379` |
| `fr:ccp` | Code de la commande publique | `LEGITEXT000037701019` |
| `fr:cch` | Code de la construction et de l'habitation | `LEGITEXT000006074096` |
| `fr:code-consommation` | Code de la consommation | `LEGITEXT000006069565` |
| `fr:ccia` | Code du cinéma et de l'image animée | `LEGITEXT000020908868` |
| `fr:code-education` | Code de l'éducation | `LEGITEXT000006071191` |
| `fr:code-energie` | Code de l'énergie | `LEGITEXT000023983208` |
| `fr:ceseda` | Code de l'entrée et du séjour des étrangers et du droit d'asile | `LEGITEXT000006070158` |
| `fr:code-environnement` | Code de l'environnement | `LEGITEXT000006074220` |
| `fr:code-forestier` | Code forestier (nouveau) | `LEGITEXT000025244092` |
| `fr:cgct` | Code général des collectivités territoriales | `LEGITEXT000006070633` |
| `fr:code-mutualite` | Code de la mutualité | `LEGITEXT000006074067` |
| `fr:code-penal` | Code pénal | `LEGITEXT000006070719` |
| `fr:cpce` | Code des postes et des communications électroniques | `LEGITEXT000006070987` |
| `fr:cpi` | Code de la propriété intellectuelle | `LEGITEXT000006069414` |
| `fr:crpm` | Code rural et de la pêche maritime | `LEGITEXT000006071367` |
| `fr:csp` | Code de la santé publique | `LEGITEXT000006072665` |
| `fr:csi` | Code de la sécurité intérieure | `LEGITEXT000025503132` |
| `fr:code-tourisme` | Code du tourisme | `LEGITEXT000006074073` |
| `fr:code-transports` | Code des transports | `LEGITEXT000023086525` |
| `fr:code-travail` | Code du travail | `LEGITEXT000006072050` |
| `fr:code-urbanisme` | Code de l'urbanisme | `LEGITEXT000006074075` |

Short forms. The tax administration often cites a code by a short form. Its doctrine is the Bulletin officiel des
finances publiques - Impôts (BOFiP). The BOFiP prints the code's title and then the short form in brackets:
«article 293 B du code général des impôts (CGI)», «code monétaire et financier (CoMoFi)». So the administration pairs
each form with its code in its own words.

The count reads every document of the DGFiP's own archive of the BOFiP in force on 24 December 2025: 6 251 documents.
For each form, it gives the code that the form names, how often, in how many documents, and the first pairing
([`fr/registers/short-forms/`](../evidence.md#e-fr-registers-short-forms)). The table lists a form on two conditions. It is printed this way 10
times or more, and in four of five of its pairings or more it names a code with a row above.

The count matches a title only as a whole. «C. for.» is printed after «code forestier», the title of the old code in
the State's list. The old code was replaced on 1 July 2012, and each of the 15 documents that print the form is of
2022 to 2025. Each cites the code in force, the Code forestier (nouveau) («article L. 124-1 du code forestier
(C. for.)»). So «C. for.» names `fr:code-forestier`.

Not listed:

- «CPCE», printed for the Code des procédures civiles d'exécution in 7 documents, and for the Code des postes et des
  communications électroniques (`fr:cpce`) in 6;
- «CPC exéc.» and «CPC», printed for the Code des procédures civiles d'exécution and the Code de procédure civile,
  which have no row yet;
- «CGl», a misprint of «CGI» (a small L for the capital I).

| Code | Short forms the BOFiP prints | Key |
| --- | --- | --- |
| Code général des impôts | CGI | `fr:cgi` |
| Livre des procédures fiscales | LPF | `fr:lpf` |
| Code monétaire et financier | CoMoFi | `fr:cmf` |
| Code de commerce | C. com., C. com | `fr:code-commerce` |
| Code de la construction et de l'habitation | CCH | `fr:cch` |
| Code de la sécurité sociale | CSS | `fr:css` |
| Code du travail | C. trav. | `fr:code-travail` |
| Code civil | C. civ. | `fr:code-civil` |
| Code général des collectivités territoriales | CGCT | `fr:cgct` |
| Code de l'action sociale et des familles | CASF | `fr:casf` |
| Code rural et de la pêche maritime | C. rur. | `fr:crpm` |
| Code de justice administrative | CJA | `fr:cja` |
| Code de la santé publique | CSP | `fr:csp` |
| Code des assurances | C. assur. | `fr:code-assurances` |
| Code des impositions sur les biens et services | CIBS | `fr:cibs` |
| Code de l'urbanisme | C. urb. | `fr:code-urbanisme` |
| Code de la propriété intellectuelle | CPI | `fr:cpi` |
| Code de l'environnement | C. envir. | `fr:code-environnement` |
| Code des douanes | C. douanes | `fr:code-douanes` |
| Code de la consommation | C. consom. | `fr:code-consommation` |
| Code des transports | C. transp. | `fr:code-transports` |
| Code forestier (nouveau) | C. for. | `fr:code-forestier` |
| Code de l'éducation | C. éduc. | `fr:code-education` |
| Code pénal | C. pén. | `fr:code-penal` |
| Code de la sécurité intérieure | CSI | `fr:csi` |
| Code de l'énergie | C. énergie | `fr:code-energie` |

An article's parts. This is LexPin's convention for France, read from the State's drafting guides. The copies and the
words are listed in [`fr/registers/article-parts/SOURCES.md`](../evidence.md#e-fr-registers-article-parts-sources-md).

The mark of a part gives its sort. The National Assembly's guide sets apart two sorts of part. In that guide, a
structure is a part outside an enumeration announced by a «chapeau» (marked I. –, A. –, 1., a.). A term of such an
enumeration is marked 1°, a), then dashes. So a mark with a full stop is a structure, and a mark with `°` or a
bracket is a term. The sort is read from the mark alone. A list that a «chapeau» announces is still written by its
marks when the code prints them «a.», «b.», as the Code général des impôts does in article 279.

The place of a part gives its kind (Table 1: `par` is the article's own division, `pnt` a labelled item at any depth).
A structure right under the article is `par`. A term, and any part under another part, is `pnt`. The Senate's ladder
also has two levels under the article («Article / Paragraphe (I, II...) / A, 1°, a / Alinéa / Phrase»). So a
reference needs the printed mark of a part right under the article, as its label does (Annex A), and nothing more.

A part put in later keeps the code's Latin word and letters, and the label rule (Annex A) writes them. So «II bis.»
is `par_ii-bis`, «1° bis» is `pnt_1-bis` and «1 bis A bis.» is `par_1-bis-a-bis`. The law cites a part from the
inside out («le 2° du II de l'article 14»). A reference writes it from the outside in (`art_14/par_ii/pnt_2`).

The Guide de légistique's fiche on the division of a text says what an «alinéa» is. It is every line, whether a mark,
a dash or nothing starts it. It is «rattaché au niveau de subdivision le plus précis dont on est certain qu'il fait
partie». So the alinéa that follows the last term «2o» of a I is «le dernier alinéa du I», not «le second alinéa du
2o». A reference counts alinéas this way, as `sub`, and counts a sentence (a «phrase») as `snt` (LEXPIN-4-13).

Until 2000, the regulatory texts counted a new alinéa only at a new line after a full stop. Both counts still stand in
texts of either time. The fiche names the Code général des impôts among the texts too large to revise. In such a
text, a count by alinéa holds only in the text it was counted in.

A range or a list of marks («1° à 3°») gives no label, and neither do two marks printed as one («4.1°»). A reference
names each part by its own mark.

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
| «le 1° du II de l'article 150 U du code général des impôts» (Conseil d'État, 15 December 2025, n° 496235) | `fr:cgi@2026-07-29/art_150-u/par_ii/pnt_1` |
| «au A du I bis de l'article 293 B» (the Code général des impôts, article 293 D) | `fr:cgi@2026-07-29/art_293-b/par_i-bis/pnt_a` |
| «du a de l'article 279 du code général des impôts» (annexe IV, article 30; article 279 announces its list with a «chapeau» and prints «a.») | `fr:cgi@2026-07-29/art_279/par_a` |

In the Conseil d'État example, the reference names the edition that the register holds.

## The documents of the BOFiP, named by a rule

The doctrine of the DGFiP, the tax administration, is the Bulletin officiel des finances publiques - Impôts (BOFiP).
The decree on the DGFiP gives it «les instructions générales interprétatives nécessaires à leur application» (Décret
n° 2008-310, article 2, 1°). The BOFiP holds two types of document: a «Contenu» (a comment, an annex, a model letter, a
form, a scale, a map) and an «Actualité». A document has no year, so it is no kind (LEXPIN-4-07).

LEXPIN-4-08: the register names each document by a rule made from the number the DGFiP gives it, in place of a row for
each, as it names Ireland's Tax and Duty Manuals.

| The DGFiP's number | The name | What it is |
| --- | --- | --- |
| `849-PGP` | `fr:bofip-849` | A document of the BOFiP: `849-PGP` is BOI-TVA-DECLA-40-10-10, a Contenu; `14233-PGP` is ACTU-2024-00100, an Actualité (`fr:bofip-14233`) |

The number is the DGFiP's own. The permanent link of each document prints it
(«https://bofip.impots.gouv.fr/bofip/849-PGP.html/identifiant=BOI-TVA-DECLA-40-10-10-20260701»). The DGFiP's archive
gives it in the field `dc:identifier` («849-PGP»).

A citation prints the identifier, and the list gives the key. The doctrine cites a document by its identifier with no
day («BOI-TVA-DECLA-40-10-10»): 27 266 times in the texts of the archive, and 70 times with the day. The key is not
made from the identifier, because the identifier does not always name one document:

- 23 identifiers each name two documents with two titles. In 9 of them the two documents also have one day:
  BOI-IS-GPE-20-20-40 is 5028-PGP and 5031-PGP, both of 15 April 2020.
- The DGFiP's own record gives two identifiers for 7 documents: one in the permanent link and another in the field
  `identifiant_juridique`, with one day. One more prints a space in its link. The table below lists the eight.
- 40 Actualités print a part number in their link: «ACTU-2020-00195-8» for ACTU-2020-00195.

The list gives each of these documents both forms, so a citation of either form finds its key.

| Number | The identifier in the link | The identifier in the field | Day |
| --- | --- | --- | --- |
| 467-PGP | BOI-ANNX-000216 | BOI-ANNX-000499 | 2 January 2019 |
| 2165-PGP | BOI-LETTRE-000264 | BOI-LETTRE-000064 | 6 July 2022 |
| 4480-PGP | BOI-ANNX-000162 | BOI-ANNX-000496 | 3 June 2015 |
| 4482-PGP | BOI-FORM-000071 | BOI-FORM-000096 | 3 June 2015 |
| 7305-PGP | BOI-FORM-000093 | BOI-FORM-000018 | 22 June 2022 |
| 8333-PGP | BOI-ANNX-000460 | BOI-ANNX-000498 | 18 October 2013 |
| 9089-PGP | BOI-ANNX-000459 | BOI-ANNX-000497 | 27 May 2020 |
| 13659-PGP | BOI-IS-RICI-20-40-20-20%20 (a space, written «%20») | BOI-IS-RICI-20-40-20-20 | 28 June 2023 |

The number names one document. No two documents of the list have one number, and a document keeps its number from one
version to the next: 849-PGP is BOI-TVA-DECLA-40-10-10 of 24 May 2023 in the archive and of 1 July 2026 in the list.

The edition is the day of the version, the field `debut_de_validite` (LEXPIN-4-09): `fr:bofip-849@2026-07-01`. The
permanent link of a Contenu ends with that day («-20260701»), in each of the 6 373. The PDF that the BOFiP's site
makes of a Contenu prints it as the «Date de publication» ([`fr/tax-code/bofip/`](../evidence.md#e-fr-tax-code-bofip), the two PDFs held).

The rule:

- A name is in the register only when the list has its number. The list is
  [`fr/registers/bofip-documents/documents.json`](../evidence.md#e-fr-registers-bofip-documents-documents-json): the 9 188 documents in force (6 373 Contenu and
  2 815 Actualités), each with its number, its type, its identifier, its day and its title. It is made from one answer
  of the State's open-data set «bofip-vigueur», asked on 19 December 2026 (UTC) and kept as served
  ([`fr/tax-code/bofip/source/bofip-vigueur-ids-2026-12-19.json`](../evidence.md#e-fr-tax-code-bofip-source-bofip-vigueur-ids-2026-12-19-json)). So the list is of 19 December
  2026, and a document published after that day needs the list made again. A name that the list does not have is not
  in the register: `fr:bofip-99999` is refused.
- The name writes the number with no «-PGP».
- A second witness is the DGFiP's archive of the BOFiP in force on 24 December 2025
  ([`fr/registers/bofip-documents/archive-witness.json`](../evidence.md#e-fr-registers-bofip-documents-archive-witness-json)). Each of its 6 251 documents is in the list
  under its number. For 5 826 of them the list has the same day, and the link gives the same identifier. The other 425
  have a newer version in the list, under the same identifier.
- The list is made again each quarter, because the DGFiP publishes new documents each week. The check says which
  numbers are new, gone or changed.

## The texts of the Bulletin officiel des douanes

The DGDDI makes «des instructions nécessaires à leur application» (Décret n° 2007-1664, article 1). It publishes them,
its decisions and its circulars, in its Bulletin officiel des douanes (BOD), on its own site. It numbers each text by
year, in one series for decisions and circulars, and prints the number before the title on the bulletin's page:
«24-055 - Circulaire du 19 août 2024 - Vente à des voyageurs résidant dans un pays tiers à l'Union Européenne […]»
(BOD N° 7527). The kind `dgddi-bod` names the issuer and the bulletin.

- The key is the year and the count of the number, with no leading zero: «24-055» → `fr:dgddi-bod.2024.55`.
- The number prints a year of two digits. A year from 70 to 99 is of the 1900s, and a year from 00 to 69 is of the
  2000s. The index of the bulletin's pages holds 4 366 numbers, of the years 1970 to 2026, and no number has a year
  from 27 to 69. The year is the year of the number (LEXPIN-4-07): 43 texts have a day of another year.
- 12 numbers carry «S-», a second series: «25-S-011», a circular of 7 November 2025, is another text than «25-011», a
  circular of 27 January 2025. Its key writes `s-` before the count: `fr:dgddi-bod.2025.s-11`.
- 9 numbers carry a letter after the count: «98-141a» and «98-141b» are two texts of July 1998. The key writes the
  letter after a `-`: `fr:dgddi-bod.1998.141-a` and `fr:dgddi-bod.1998.141-b`.
- Two numbers are listed twice, 24-070 and 25-047: each is in its own bulletin and again in BOD n° 7705, with one day
  and one subject. Each is one text.
- The edition is `orig`. No number has two days, and a text that changes, replaces or repeals another has a number of
  its own.
- Evidence: the index of the bulletin's pages ([`fr/customs-guidance/bod-index.tsv`](../evidence.md#e-fr-customs-guidance-bod-index-tsv), 4 368 rows), and
  the page of BOD n° 7527 as served ([`fr/registers/dgddi-bod/bod-7527.html`](../evidence.md#e-fr-registers-dgddi-bod-bod-7527-html)). The page prints the
  number in its HTML, with no script.

**The texts that are themselves a law, a decree or an arrêté.** A text the BOD prints that the State's record holds
as a law, a decree or an arrêté keeps the key of that record, and its BOD number gives it no second name. A text the
record does not hold is named by its BOD number. A key, once given, never changes, so each such text is settled now
(19 December 2026), not later when a reference names it.

38 texts of the index are themselves a law, a decree or an arrêté, of the years 1970 to 2020. 19 subjects start with
the act's title, and 19 name a topic and then the act ([`fr/registers/dgddi-bod/bod-acts-wanted.json`](../evidence.md#e-fr-registers-dgddi-bod-bod-acts-wanted-json)).
Each was checked against the DILA's open data, the dumps of the State's legal databases of 8 November 2026:

- LEGI: `https://echanges.dila.gouv.fr/OPENDATA/LEGI/Freemium_legi_global_20261108-140000.tar.gz`, 1 260 809 118 bytes,
  sha256 `90c9dc4a0a362943eef055881f00a727ac5d5f08fb9b4ec472e9da6da572bda2`.
- JORF: `https://echanges.dila.gouv.fr/OPENDATA/JORF/Freemium_jorf_global_20261108-140000.tar.gz`, 1 754 209 938 bytes,
  sha256 `6e09df4105f15b62ff363c74c39637e1c9007a801aa8cca2f4bbeddb27edeb1a`.

The dumps are not kept. A script reads each one whole, as a stream, and keeps the records of the acts' 29 days
(`legi-records.json`, `jorf-records.json`), and the words of 21 records (`jorf-texts.json`).

- A record matches an act when its nature and its day are the act's, and its number where the act prints one, and
  when its title holds at least half of the words of the text's subject. A day alone matches nothing.
- Where a second record of that day holds half of the words too, the match stands only when one word of the subject
  decides it. The act's own text holds the word (its articles, visas and signatures, not its title), the rival's own
  text does not, and no other record of that day holds it. The third test reads the titles of the day's other records,
  because their texts are not held, and a title holds fewer words than a text.
- Where no title matches, a record found by reading every record of that day stands only when its own text holds
  the BOD's words. An old record of the JORF gives index words for a title («Décret n°70-536 du 12 juin
  1970 AGRICULTURE, FOM»), and its text is a summary.
- A text that prints several acts is no one record, so the rule does not reach it. It keeps its BOD number, and each
  act keeps its own key.

Of the 38, 18 keep the key of the State's record, and 20 are named by their BOD number
([`fr/registers/dgddi-bod/bod-acts.json`](../evidence.md#e-fr-registers-dgddi-bod-bod-acts-json), made by `scripts/match.py`).

| BOD number | The act, as the subject prints it | The State's record | Key |
| --- | --- | --- | --- |
| 70-406 | «Décret n° 70.536 du 12 juin 1970» | `JORFTEXT000000857207` (JORF): number and day; its own text holds «nomenclatures» | `fr:decret.1970.536` |
| 70-447 | «Loi n°70.616 du 10 juillet 1970» | `JORFTEXT000000693670` (JORF): number, day and title | `fr:loi.1970.616` |
| 73-566 | «Décret n°73-1036 du 9 novembre 1973» | `JORFTEXT000000514722` (JORF): number and day; its own text holds «nomenclatures» | `fr:decret.1973.1036` |
| 75-251 | «Arrêté du 1°mars 1975» | none: the one arrêté of 1 March 1975 that changes «l'arrêté du 1 mars 1957» is about the model of an electoral card, so it is another act | `fr:dgddi-bod.1975.251` |
| 77-S-133 | «Décret n° 77.588 du 9.6.77» | `JORFTEXT000000338099` (JORF): number, day and title | `fr:decret.1977.588` |
| 78-373 | «Arrêté du 15 novembre 1978» | none: none of the 14 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.1978.373` |
| 83-188 | «décret n°83-589 du 4 juillet 1983» | `JORFTEXT000000507431` (JORF): number and day; its own text holds «annexe II du decret 60516» | `fr:decret.1983.589` |
| 84-042 | «arrêté du 23 janvier 1982» | none: the record holds no arrêté of that day | `fr:dgddi-bod.1984.42` |
| 84-061 | «arrêté du 13 février 1984» | none: none of the 21 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.1984.61` |
| 90-089 | «Arrêté du 12 juin 1990» | `JORFTEXT000000716047` (LEGI): day and title | `fr:arrete.1990.06-12.budd9070007v` |
| 93-019 | «arrêté du 3 décembre 1992» | none: two records of that day hold half of the subject's words, `JORFTEXT000000360798` and `JORFTEXT000000177762`, and no one word decides. «délimités», «qualité» and «supérieure» are also in the title of the arrêté of that day on the VDQS «volumes maximum labellisables» (`JORFTEXT000000178242`), and that arrêté's own text also holds all 7 words of the subject that the text of `JORFTEXT000000360798` holds. So no text tells them apart; only the title does | `fr:dgddi-bod.1993.19` |
| 93-018 | «arrêté du 3 décembre 1992» | `JORFTEXT000000543847` (JORF): day and title, and «coefficient» decides it over `JORFTEXT000000543846` («liquoreux» is only in its title) | `fr:arrete.1992.12-03.ecoc9200169a` |
| 93-017 | «arrêté du 3 décembre 1992» | `JORFTEXT000000178242` (JORF): day and title, and «labellisables», «volumes» decide it over `JORFTEXT000000360798` | `fr:arrete.1992.12-03.ecoc9200167a` |
| 93-016 | «arrêté du 3 décembre 1992» | none: two records of that day hold half of the subject's words, `JORFTEXT000000177762` and `JORFTEXT000000360915`, and no one word decides. «conditions» is in the title of `JORFTEXT000000360798` (the record of 93-019's subject), and the text of `JORFTEXT000000360915` holds «production». The pair would decide: no other record holds all 8 words that the text of `JORFTEXT000000177762` holds | `fr:dgddi-bod.1993.16` |
| 93-015 | «arrêté du 3 décembre 1992» | `JORFTEXT000000543846` (JORF): day and title, and «classement» decides it over `JORFTEXT000000543847` | `fr:arrete.1992.12-03.ecoc9200168a` |
| 93-039 | «décret n°93.79 du 15 janvier 1993» | `JORFTEXT000000726827` (LEGI): number, day and title | `fr:decret.1993.79` |
| 93-038 | «décret n°93.83 du 15 janvier 1993» | `JORFTEXT000000176812` (LEGI): number, day and title | `fr:decret.1993.83` |
| 93-037 | «arrêté du 5 janvier 1993» | `JORFTEXT000000361323` (JORF): day and title | `fr:arrete.1993.01-05.agrp9202619a` |
| 94-026 | «arrêté du 31.12.93» | none: none of the 195 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.1994.26` |
| 94-053 | «arrêté du 20 décembre 1993» | `JORFTEXT000000301197` (LEGI): day and title | `fr:arrete.1993.12-20.budd9370029a` |
| 94-060 | «arrêtés du 24.01.94» | several: the text prints five arrêtés of the State's record (below) | `fr:dgddi-bod.1994.60` |
| 94-118 | «arrêté du 11.6.94» | none: the record holds no arrêté of that day | `fr:dgddi-bod.1994.118` |
| 94-157 | «arrêté du 10/8/94» | `JORFTEXT000000732410` (JORF): day and title | `fr:arrete.1994.08-10.ecoc9400115a` |
| 94-156 | «arrêté du 10/8/94» | `JORFTEXT000000184640` (JORF): day and title, and «primeurs» decides it over `JORFTEXT000000713952` | `fr:arrete.1994.08-10.ecoc9400114a` |
| 94-154 | «décret du 10/8/94» | `JORFTEXT000000184031` (JORF): day and title, and «cotes», «jura» decide it over `JORFTEXT000000184030` | `fr:decret.1994.08-10.ecoc9400056d` |
| 94-151 | «décret du 10.8.94» | `JORFTEXT000000549433` (JORF): day and title, and «hermitage» decides it over `JORFTEXT000000184030` | `fr:decret.1994.08-10.ecoc9400053d` |
| 09-044 | «arrêté interministériel du 4 juin 2009» | none: none of the 58 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2009.44` |
| 12-037 | «Arrêté du 25 septembre 2012» | none: none of the 24 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2012.37` |
| 13-024 | «Arrêté du 14 juin 2013» | none: none of the 49 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.24` |
| 13-031 | «Arrêté du 6 septembre 2013» | none: none of the 54 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.31` |
| 13-030 | «Arrêté du 6 septembre 2013» | none: none of the 54 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.30` |
| 13-032 | «Arrêté du 16 septembre 2013» | none: none of the 38 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.32` |
| 13-036 | «Arrêté du 2 octobre 2013» | none: none of the 74 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.36` |
| 13-040 | «Arrêté du 20 novembre 2013» | none: none of the 46 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.40` |
| 13-044 | «Arrêté du 3 décembre 2013» | none: none of the 76 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.44` |
| 13-043 | «Arrêté du 3 décembre» | none: none of the 76 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2013.43` |
| 20-030 | «Arrêté du 19 juin 2020» | `JORFTEXT000042025763` (JORF): day; its own text holds «Tain» | `fr:arrete.2020.06-19.cpad2007406a` |
| 20-034 | «Arrêté du 29 juin 2020» | none: none of the 77 arrêtés of that day holds half of the subject's words | `fr:dgddi-bod.2020.34` |

BOD 94-060 prints «arrêtés du 24.01.94 et du 11.03.94», several acts, so `fr:dgddi-bod.1994.60` names the BOD text,
and each arrêté keeps its own key. The State's record holds five arrêtés of those two days on the characteristics of
oil products:

- «Arrêté du 24 janvier 1994 relatif aux caractéristiques du gazole grand froid» → `fr:arrete.1994.01-24.indh9400121a`
- «Arrêté du 24 janvier 1994 relatif aux caractéristiques du supercarburant sans plomb» → `fr:arrete.1994.01-24.indh9400123a`
- «Arrêté du 24 janvier 1994 relatif aux caractéristiques du gazole» → `fr:arrete.1994.01-24.indh9400122a`
- «Arrêté du 24 janvier 1994 relatif aux caractéristiques du gaz de pétrole liquéfié carburant (G.P.L.-c.)» → `fr:arrete.1994.01-24.indh9400120a`
- «Arrêté du 11 mars 1994 modifiant les arrêtés du 24 janvier 1994 relatifs aux caractéristiques du gazole et du gazole grand froid» → `fr:arrete.1994.03-11.indh9400354a`

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 2 December 2026 | Written. It holds seven kinds, each a sort of the State's legal database, held against article L221-9 of the Code des relations entre le public et l'administration. It gives the key rule for a numbered act and for an act with no number (LEXPIN-4-08). The other administrative acts are left open. It names thirteen codes cited by a name, the Code général des impôts and its four annexes among them. French is the default language. The facts: [`fr/registers/act-kinds/`](../evidence.md#e-fr-registers-act-kinds). |
| v0 working draft | 4 December 2026 | Two kinds of a body that numbers its own documents and publishes them itself: `anc-reglement` and `anc-avis`. They are the regulations and the opinions of the Autorité des normes comptables. Each is keyed by the number that the body prints («Règlement N° 2025-03 du 4 avril 2025» is `fr:anc-reglement.2025.3`), read from the copies on the body's own site. |
| v0 working draft | 5 December 2026 | Every worked example names its edition (LexPin v0, LEXPIN-4-01). The edition is the day of the last change that Légifrance prints for each text, or `@orig` for the arrêté of 8 September 2025. |
| v0 working draft | 8 December 2026 | An article's parts: LexPin's convention, read from the State's drafting guides. The mark gives the sort, read from the mark alone. The National Assembly's guide sets apart a structure (I. –, A. –, 1., a.) and a term of an enumeration announced by a «chapeau» (1°, a)). The place gives the kind (Table 1). A structure right under the article is `par`; a term, and any part under another part, is `pnt`. The Senate's ladder also has two levels. The label rule writes the Latin words and letters of parts put in later. An «alinéa» is every line, tied to the most precise part it is certain to be part of (the fiche's words and example). The older count of the Code général des impôts is named. A range, a list or two marks in one give no label. Three worked examples: «le 1° du II de l'article 150 U», «au A du I bis de l'article 293 B» and «du a de l'article 279». The facts: [`fr/registers/article-parts/`](../evidence.md#e-fr-registers-article-parts). |
| v0 working draft | 9 December 2026 | Codes cited by a name: 27 more, each on disk under the title that its text prints. The Livre des procédures fiscales and the Code des douanes are on disk whole, and 25 codes by the articles that the VAT articles cite. The key rule of a code is written down: the first letters of the title's words, or `code-` and the only word after «Code». It gives the thirteen keys of 2 December as they are. Four keys that are also the key of another title of the list are named. Each row names the code's id in LEGI. |
| v0 working draft | 10 December 2026 | Short forms for 25 codes: the short forms that the BOFiP prints in brackets after the code's title («code général des impôts (CGI)»). They are counted over every document of the DGFiP's archive of the BOFiP in force on 24 December 2025 ([`fr/registers/short-forms/`](../evidence.md#e-fr-registers-short-forms)). |
| v0 working draft | 12 December 2026 | The key rule of a code: two words joined by a hyphen are one word. Whether a title has one word after «Code» is decided once the small words are left out. Over the State's 108 titles, the rule gives ten keys that two titles or more share, not four. They are the four of the rows and six with no row yet (`fr:cdm`, `fr:cjm`, `fr:cmp`, `fr:code-minier`, `fr:code-route`, `fr:cpc`). Of the titles that share a key, the first to get a row has it. Short forms: «C. for.» names `fr:code-forestier`, so the table has 26 codes now. The BOFiP prints it after «code forestier», the title of the old code in the State's list. But its 15 documents are of 2022 to 2025 and cite the code in force since 1 July 2012. The administration cites a code «often» by a short form, not «more often than by its title»: it prints «code civil» more often than «C. civ.». |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 18 December 2026 | The documents of the BOFiP, the DGFiP's doctrine, are named by a rule from the number the DGFiP gives each (`849-PGP` → `fr:bofip-849`), not from the identifier a citation prints: 23 identifiers each name two documents, and the DGFiP's own record gives two identifiers for 7 documents. The edition is the version's day (`fr:bofip-849@2026-07-01`). The register holds the list of the 9 188 documents in force on 19 December 2026 (6 373 Contenu and 2 815 Actualités), each with both its identifiers where they differ. The DGFiP's archive of 24 December 2025 is a second witness. |
| v0 working draft | 19 December 2026 | A kind of a body for the customs administration: `dgddi-bod`, the texts of the DGDDI's Bulletin officiel des douanes, keyed by the bulletin's text number («24-055» → `fr:dgddi-bod.2024.55`). A year of two digits is of the 1900s from 70 to 99 and of the 2000s from 00 to 69; the second series «S-» and a letter after the count are part of the id (`fr:dgddi-bod.2025.s-11`, `fr:dgddi-bod.1998.141-b`); the edition is `orig`. The 4 366 numbers of the bulletin's index each give one key. 38 texts of the BOD are themselves a law, a decree or an arrêté: each was matched against the DILA's dumps of LEGI and JORF of 8 November 2026, by its day, its number and its title, and by the act's own text where a title cannot decide. 18 keep the key of the State's record and 20 their BOD number, each listed with what matched. The census row of the DGDDI is done. |
| v0 working draft | 19 December 2026 | A kind of a body for the family allowance fund: `cnaf-instruction`, the instructions of the Caisse nationale des allocations familiales to its network, keyed by the number each prints («Numéro de l’instruction : C-2025-158» → `fr:cnaf-instruction.2025.158`). Circulars, letters to the network and technical notes share one series a year, so the type stays out of the key; a change takes a new number, so the edition is `orig`. The CNAF's list is not held (a check for robots), so the type of a number cannot be checked against a list yet. |
| v0 working draft | 19 December 2026 | A kind of a body for the autonomy fund: `cnsa-decision`, the decisions of the director of the Caisse nationale de solidarité pour l'autonomie, keyed by their number («Décision n° 2026-46 du 10 novembre 2026» → `fr:cnsa-decision.2026.46`) or, with none, as a decree with no number, by the same rule (`fr:cnsa-decision.2026.03-16.sfha2607696s`). Held against the State's record of all 88 the Journal officiel published (the DILA's dump of 8 November 2026 and its day files to 19 December 2026) and two that only cnsa.fr serves (2026-22, 2026-28). No decision's day is in another year than its number; a change takes a new number and LEGI holds none, so the edition is `orig`. |
| v0 working draft | 19 December 2026 | A kind of a body for the financial markets authority: `amf-doc`, the doctrine of the Autorité des marchés financiers, keyed by its number («Instruction DOC-2011-20» → `fr:amf-doc.2011.20`). Its seven types share one series a year, so the type stays out of the key. The edition is the version's first day (`fr:amf-doc.2011.20@2026-07-23`): in 538 of the 542 changes of version its pages print, the version before ends on the day before. Held against all 348 documents of the AMF's sitemap, with their 890 versions. |
| v0 working draft | 19 December 2026 | A correction of the Journal officiel («rectificatif») gives no key, for every kind: it corrects the published text of an act and is no act, so a reader cites the act by the act's own key, whose edition holds the corrected words. The sign is the DILA's mark «(rectificatif)» or «(rectificatifs)» in the title, not the NOR's last letter. Until now the record alone gave the correction of an act with no number a second key, with its own NOR. |
| v0 working draft | 19 December 2026 | A kind of a body for the financial markets authority's decisions: `amf-decision`. The AMF numbers its decisions, its collège's and its president's, in one series that runs across the years, so the year is the decision's own day and the count its number («Décision n° 1081 du 21 septembre 2026» → `fr:amf-decision.2026.1081`); a decision with no number takes the decree's form with no number. Held against the 85 decisions the Journal officiel published. |
| v0 working draft | 19 December 2026 | Four kinds of a body for the prudential supervision and resolution authority: `acpr-instruction`, `acpr-decision`, `acpr-recommandation`, `acpr-position`. The ACPR numbers each text by year with a letter for the series; a decision keeps its letter, as two decisions of a year can share a count («Décision n° 2024-C-10» → `fr:acpr-decision.2024.c-10`). An act takes the number its body gives it, on the act or in the body's own later act: the two decisions of 12 April 2010 are n° 2010-10 and n° 2010-11 by the ACPR's later decisions; no later act of the AMF numbers its 8. A police measure is a decision in the same series. Its commission des sanctions is outside version 0; the Commission bancaire's 48 instructions, as the ACAM's 11 decisions, have no kind yet. Held against the 87 decisions the Journal officiel published and the 722 numbered pages of the ACPR's own list (557 with a key). |
| v0 working draft | 19 December 2026 | Four kinds of a body for the central bank: `bdf-arrete`, `bdf-decision-reglementaire`, `bdf-circulaire`, `bdf-decision`. Four series of the Banque de France's Registre officiel number their acts by year and share their numbers, so each has its kind, read from the heading's words. A D.R. of the count before 2008, with no year, takes the year of its day (`fr:bdf-decision-reglementaire.2007.2267`). Where a body prints one number on two acts, each takes its month and day as `extra`, and the key with no day names neither (`fr:bdf-decision.2026.4.03-25`, `fr:bdf-decision.2026.4.04-16`). An act takes the number it prints, where its page title gives another. The Journal officiel's decisions of 1994 to 1997 join `bdf-decision`; its three with no number take the decree's form with no number. The délégations, the «Décisions» collection, the instructions of 1967 and an act of the Registre with no number have no kind yet: the Registre is the body's own list, not the State's legal database. Held against the Registre's 3,704 pages (385 with an act, 378 keys) and the Journal officiel's nine decisions. |
| v0 working draft | 19 December 2026 | A kind of a body for the national body of the Urssaf: `acoss-lettre-circulaire`. The ACOSS numbers its lettres circulaires by year in one series; the key is the number at the letter's head, the count with no leading zero (`fr:acoss-lettre-circulaire.2002.37`), and a later text of one number writes its stroke as a hyphen (`fr:acoss-lettre-circulaire.2001.124-1`). A «LETTRE CIRCULAIRE RECTIFICATIVE» keeps its number, and the one «LETTRE COLLECTIVE» is of the same series. Held against the 2,027 letters that the Urssaf's own list counts: every one prints its number, the one its file name gives; 15 were read by OCR. |
| v0 working draft | 19 December 2026 | A kind of a body for the national old-age insurance fund: `cnav-circulaire`. The CNAV numbers its circulaires by year; the key is the number, the year first (`fr:cnav-circulaire.2026.38`). A title of the site that puts the count first takes as its year the part that is the year of its day, two digits as 19YY (`fr:cnav-circulaire.1985.12`, `fr:cnav-circulaire.2000.23`). Held against the 53 circulaires of the editor, the site's feed and its list of the latest, each PDF's «Référence», and the titles of the site's search. |
| v0 working draft | 19 December 2026 | The national health insurance fund's circulaires have no kind yet: as of 20 octobre 2026, the day its page prints, the application that serves them is stopped for maintenance, and no circulaire of the CNAM is held. |
| v0 working draft | 19 December 2026 | The seven numbers of the CNAV that the titles left open are settled from their own texts. A later text under the same number, rectificative or complémentaire, is a new edition of the circulaire (LEXPIN-5-03): one key, the first text `@orig`, the later text the edition of its day (`fr:cnav-circulaire.1982.26@1982-04-14`); the number's year is that of its first text's day (`fr:cnav-circulaire.2001.72`). A later text that replaces one numbered part holds its path (`fr:cnav-circulaire.1983.102@1983-10-26/pnt_6`). «2006/7 du 21/01/2016» is `fr:cnav-circulaire.2016.7`, by its PDF's «Référence». |
