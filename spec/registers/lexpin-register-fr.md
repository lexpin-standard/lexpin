# LexPin register: France (`fr`)

**Version:** v0 working draft, 12 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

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
each has its own row (LEXPIN-5-07). The Livre des procédures fiscales and the Code des douanes are on disk whole
([`fr/tax-code/lpf/`](../evidence.md#e-fr-tax-code-lpf), [`fr/tax-code/douanes/`](../evidence.md#e-fr-tax-code-douanes)). Of 25 other codes, the articles
that the VAT articles cite are on disk, each with the code's title, one archive for each code
([`fr/cited-codes/`](../evidence.md#e-fr-cited-codes)): that is the code's text on disk, and the code has its row by it. A code with no
text on disk gets its row when its text is.

The key of a code is made from its title in the State's list, with the words in brackets left out: the first letter of
each word, in small letters and with no accent, with the small words left out (de, du, des, la, le, les, l', d', et,
entre, sur, à, au, aux, en, pour). A word ends at a space or an apostrophe, so two words joined by a hyphen are one
word («chirurgiens-dentistes» gives `c`). So the Code des relations entre le public et l'administration is `fr:crpa`,
and the Code de l'entrée et du séjour des étrangers et du droit d'asile is `fr:ceseda`. A title with one word after
«Code», once the small words are left out, gives `code-` and that word (`fr:code-civil`; the Code de commerce is
`fr:code-commerce`), because the first letters cannot tell those codes apart (the Code civil, the Code de commerce and
the Code de la consommation would each be `cc`). An annex of a code gives the code's key, `-annexe-` and its number
(`fr:cgi-annexe-2`). The Constitution is not a code of the list: its key is `fr:constitution`.

Over the 108 titles of the list, the rule gives ten keys that two titles or more share. Four are keys of the rows:
`fr:code-commerce` (also the Code de commerce (ancien)), `fr:code-penal` (also the Code pénal (ancien)),
`fr:code-forestier` (the row is the Code forestier (nouveau); also the Code forestier) and `fr:cpce` (also the Code
des procédures civiles d'exécution). Six have no row yet: `fr:cdm` (the Code de déontologie des médecins, the Code de
déontologie médicale and the Code des douanes de Mayotte), `fr:cjm` (the Code de justice militaire and the Code de
justice militaire (nouveau)), `fr:cmp` (the Code des marchés publics (édition 1964), (édition 2001), (édition 2004)
and (édition 2006)), `fr:code-minier` (the Code minier and the Code minier (nouveau)), `fr:code-route` (the Code de la
route and the Code de la route (ancien)) and `fr:cpc` (the Code de procédure civile and the Code de procédure civile
(1807)). Of the titles that share a key, the first to get a row has the key; each other one, when it gets a row, takes
a key that its row states.

Each row names the code's id in the State's legal database (LEGI id: the record's `cid`, as the State's list gives
it). A reader that holds a code's text by that id finds its key by the id, never by the title, because a title can
give a key that another code shares (above).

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

Short forms. The tax administration often cites a code by a short form. Its doctrine, the Bulletin officiel des
finances publiques - Impôts (BOFiP), prints the code's title and then the short form in brackets:
«article 293 B du code général des impôts (CGI)», «code monétaire et financier (CoMoFi)». So it pairs each form with
its code in the administration's own words. The count of every document of the DGFiP's own archive of the BOFiP in
force on 24 December 2025 (6 251 documents) gives the code each form names
([`fr/registers/short-forms/`](../evidence.md#e-fr-registers-short-forms): how often, in how many documents, the first pairing). The table lists
the forms printed so 10 times or more that name, in four of five of their pairings or more, a code with a row above.
The count matches a title whole: «C. for.» is printed after «code forestier», which is the title of the old code in
the State's list, but the old code was replaced on 1 July 2012, and each of the 15 documents that print the form is of
2022 to 2025 and cites the code in force, the Code forestier (nouveau) («article L. 124-1 du code forestier
(C. for.)»). So «C. for.» names `fr:code-forestier`. Not listed: «CPCE», printed for the Code des procédures civiles
d'exécution in 7 documents and for the Code des postes et des communications électroniques (`fr:cpce`) in 6;
«CPC exéc.» and «CPC», printed for the Code des procédures civiles d'exécution and the Code de procédure civile, which
have no row yet; «CGl», a misprint of «CGI» (a small L for the capital I).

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
| v0 working draft | 9 December 2026 | Codes cited by a name: 27 more, each on disk under the title its text prints (the Livre des procédures fiscales and the Code des douanes whole; 25 codes by the articles that the VAT articles cite). The key rule of a code is written down: the first letters of the title's words, or `code-` and the one word; it gives the thirteen keys of 2 December as they are. Four keys that are also the key of another title of the list are named. Each row names the code's id in LEGI. |
| v0 working draft | 10 December 2026 | Short forms: for 25 codes, the short forms the BOFiP prints in brackets after the code's title («code général des impôts (CGI)»), counted over every document of the DGFiP's archive of the BOFiP in force on 24 December 2025 ([`fr/registers/short-forms/`](../evidence.md#e-fr-registers-short-forms)). |
| v0 working draft | 12 December 2026 | The key rule of a code: two words joined by a hyphen are one word, and the one word after «Code» is counted once the small words are left out. Over the State's 108 titles the rule gives ten keys that two titles or more share, not four: the four of the rows and six with no row yet (`fr:cdm`, `fr:cjm`, `fr:cmp`, `fr:code-minier`, `fr:code-route`, `fr:cpc`); of the titles that share a key, the first to get a row has it. Short forms: «C. for.» names `fr:code-forestier`, 26 codes now; the BOFiP prints it after «code forestier», the title of the old code in the State's list, but its 15 documents are of 2022 to 2025 and cite the code in force since 1 July 2012. The administration cites a code «often» by a short form, not «more often than by its title»: it prints «code civil» more often than «C. civ.». |
