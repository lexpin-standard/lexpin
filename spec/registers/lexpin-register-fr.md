# LexPin register: France (`fr`)

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for France

LEXPIN-5-07: this file is the register of the acts of France. The jurisdiction is `fr`. A numbered act's key comes
from its official number, by the rule below. An act with no number has a key by the rule of LEXPIN-4-08. A code cited
by a name has a row. The default language is French (`fr`): a reference writes the labels that the French text prints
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

In a row whose kind is a sort, each example is an act whose record is held. The records are in
[`fr/registers/act-kinds/legi-kind-records-2026-11-08.json`](../evidence.md#e-fr-registers-act-kinds-legi-kind-records-2026-11-08-json), made from the DILA's open-data dump of
LEGI of 8 November 2026. Each example of a body's number is a copy on the body's own site. The folder
[`fr/registers/numbered-by-a-body/`](../evidence.md#e-fr-registers-numbered-by-a-body) keeps the page that prints its heading.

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
