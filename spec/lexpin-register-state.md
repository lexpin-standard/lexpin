# LexPin: the state of the register, per jurisdiction

LexPin (`lexpin-v0.md`) names a place in the law of any jurisdiction by one grammar. But each jurisdiction needs
its own register (LexPin v0, clause 5.4): the kinds of act its bodies give out, the codes cited
by a name, its default language, and worked examples. And each needs proof on its own law. This table shows how
far each jurisdiction is. A jurisdiction is **complete** when every step is done.

This file is written from what exists: the laws on disk, the checks that run on them, the lists of the register
and the register files of LexPin. The editor makes it again from them, never by hand. To propose a change, open an
issue (`CONTRIBUTING.md`).

**Today: 4 of 28 complete, 12 started, 12 not started.**

## The steps

1. **Real law**: a law of the jurisdiction is on disk, and every article number and list letter it prints gets its own label (a test).
2. **Citations**: its own printed citations go to a reference and back to print, to the character (a test).
3. **Kinds**: the closed list of the kinds of act its bodies give out is in the register (the count).
4. **Kinds checked**: that list is held against the jurisdiction's own list of its kinds of act, and no kind of act or document is known to be without a key ("3 open": held, and for three known kinds of act or document the register cannot state a key yet).
5. **Named codes**: the codes cited by a name are listed, each under the title its own text prints (the count).
6. **Language**: the default language is stated: the one whose printed labels a reference writes.
7. **Register**: LexPin holds the jurisdiction's register as a text of its own (a file of `registers/`), with worked examples.
8. **Bodies**: the census of the bodies that give out its law is closed, and every body is done: each kind of document it gives out has its kind in the register (`lexpin-bodies.md`).

## The table

| Jurisdiction | Real law | Citations | Kinds | Kinds checked | Named codes | Language | Register | Bodies | Steps done | Complete |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `eu` European Union | yes | yes | 23 | yes | 3 | `en` | yes | yes | 8 of 8 | **yes** |
| `at` Austria | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `be` Belgium | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `bg` Bulgaria | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `hr` Croatia | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `cy` Cyprus | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `cz` Czechia | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `dk` Denmark | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `ee` Estonia | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `fi` Finland | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `fr` France | yes | - | 9 | 1 open | 13 | `fr` | yes | - | 5 of 8 | no |
| `de` Germany | yes | yes | 2 | 5 open | 1 | `de` | yes | - | 6 of 8 | no |
| `gr` Greece | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `hu` Hungary | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `ie` Ireland | yes | yes | 5 | yes | 51 | `en` (`ga`: 2 acts) | yes | yes | 8 of 8 | **yes** |
| `it` Italy | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `lv` Latvia | yes | - | - | - | - | - | - | - | 1 of 8 | no |
| `lt` Lithuania | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `lu` Luxembourg | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `mt` Malta | yes | yes | 2 | yes | 10 | `mt` | yes | - | 7 of 8 | no |
| `nl` Netherlands | yes | yes | 10 | yes | 7 | `nl` | yes | yes | 8 of 8 | **yes** |
| `pl` Poland | yes | yes | 53 | 4 open | 1 | `pl` | yes | - | 6 of 8 | no |
| `pt` Portugal | yes | yes | 44 | yes | 84 | `pt` | yes | yes | 8 of 8 | **yes** |
| `ro` Romania | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `sk` Slovakia | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `si` Slovenia | - | - | - | - | - | - | - | - | 0 of 8 | no |
| `es` Spain | yes | yes | 31 | 8 open | 13 | `es` | yes | - | 6 of 8 | no |
| `se` Sweden | - | - | - | - | - | - | - | - | 0 of 8 | no |

## What is behind a "yes"

- `eu` European Union: real law: Council Directive 2006/112/EC (VAT Directive); Treaty on European Union; Treaty on the Functioning of the European Union; Charter of Fundamental Rights of the European Union. Kinds held against: Treaty on the Functioning of the European Union, Article 288 (the consolidated version of 2016). Register: `registers/lexpin-register-eu.md`. Nothing open.
- `be` Belgium: real law: Code flamand de l'aménagement du territoire (French text). Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `hr` Croatia: real law: Zakon o porezu na dodanu vrijednost. Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `cz` Czechia: real law: Zákon č. 235/2004 Sb., o dani z přidané hodnoty. Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `dk` Denmark: real law: Momsloven. Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `fr` France: real law: Code général des impôts. Kinds held against: what the Journal officiel publishes by France's own law (Code des relations entre le public et l'administration, article L221-9), each act of it by the sort the State's legal database records (LEGI, the field NATURE) (for 1 known kind of act or document the register cannot state a key yet). Register: `registers/lexpin-register-fr.md`. Open: Citations, Kinds checked, Bodies.
- `de` Germany: real law: Umsatzsteuergesetz. Kinds held against: the official journals of Germany's law on publication (Verkündungs- und Bekanntmachungsgesetz, § 1) and the series of Germany's own identifier of a federal act (the gazette's pages and the legal information service's records, read on 2 December 2026) (for 5 known kinds of act or document the register cannot state a key yet). Register: `registers/lexpin-register-de.md`. Open: Kinds checked, Bodies.
- `gr` Greece: real law: Κώδικας ΦΠΑ (ν. 5144/2024). Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `ie` Ireland: real law: Value-Added Tax Consolidation Act 2010. Kinds held against: the types of act of Ireland's ELI (the standard of the electronic Irish Statute Book, dated 19/July/2019). Register: `registers/lexpin-register-ie.md`. Nothing open.
- `it` Italy: real law: D.P.R. 26 ottobre 1972, n. 633. Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `lv` Latvia: real law: Pievienotās vērtības nodokļa likums. Open: Citations, Kinds, Kinds checked, Named codes, Language, Register, Bodies.
- `mt` Malta: real law: Value Added Tax Act (Cap. 406), English; Att dwar it-Taxxa fuq il-Valur Miżjud (Kap. 406), Maltese. Kinds held against: the list of the identifiers of Malta's acts on the State's own site of legislation, with the type that each act's page gives it (read on 2026-12-02). Register: `registers/lexpin-register-mt.md`. Open: Bodies.
- `nl` Netherlands: real law: Wet op de omzetbelasting 1968; Algemene wet bestuursrecht. Kinds held against: the official journals of the Netherlands' law on publication (Bekendmakingswet, articles 4 and 5) and the journal of the treaties, each named by the State's own identifier of a publication (the journals' pages). Register: `registers/lexpin-register-nl.md`. Nothing open.
- `pl` Poland: real law: Ustawa o podatku od towarów i usług. Kinds held against: the types of act of the Sejm's service of Polish acts (read on 2 December 2026) and the official journals of Poland's law on the publication of normative acts (art. 8) (for 4 known kinds of act or document the register cannot state a key yet). Register: `registers/lexpin-register-pl.md`. Open: Kinds checked, Bodies.
- `pt` Portugal: real law: Código do IVA. Kinds held against: Lei n.º 74/98, artigo 8.º n.º 1 (as republished by Lei n.º 43/2014). Register: `registers/lexpin-register-pt.md`. Nothing open.
- `es` Spain: real law: Ley 37/1992 del Impuesto sobre el Valor Añadido. Kinds held against: the table of the types of act of Spain's ELI (its technical specification, approved on 24/02/2022) (for 8 known kinds of act or document the register cannot state a key yet). Register: `registers/lexpin-register-es.md`. Open: Kinds checked, Bodies.

## Bodies whose texts are still to get

A document that a text on disk cites or names, and whose key the register cannot state yet: it has no kind, or
its official journal has no code. For each: the body that gives it out, how it is cited, the text to get so that
its key can be stated, and where that text is. A row leaves this list in the change that gives the document its key.

Texts on disk counted so far: `eu` European Union, `fr` France, `de` Germany, `ie` Ireland, `mt` Malta, `nl` Netherlands, `pl` Poland, `pt` Portugal, `es` Spain. A jurisdiction that is not named here has no row because its texts were not
counted yet, not because it is done. A body that no text on disk cites is not here.

| Jurisdiction | Body | Document | Cited as | Text to get | Where |
| --- | --- | --- | --- | --- | --- |
| `fr` France | the bodies that a law or a decree lets publish an act in the Journal officiel, each named by that law or decree | les autres actes administratifs (other than the arrêtés): the record's décisions, délibérations, avis, accords and their avenants, circulaires, instructions, conventions, rapports, recommandations and règlements | "lorsqu'une loi ou un décret le prévoit, les autres actes administratifs" ([`fr/registers/body-census/code-relations-public-administration-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-relations-public-administration-legi-2026-11-08-txt)) | for each sort, the State's record of acts of it, body by body, and the rule each body follows to number or to date them | the DILA's open data of the Journal officiel (JORF) and of LEGI: https://echanges.dila.gouv.fr/OPENDATA/ |
| `de` Germany | the authorities of the Federation, whose official notices the official part of the Bundesanzeiger holds (the Bundesministerium der Justiz gives the journal out) | a notice of the Bundesanzeiger | "Bek. v. 19.8.2022 BAnz AT 05.09.2022 B1" ([`de/registers/body-census/sgb-4-bjnr138450976.txt`](evidence.md#e-de-registers-body-census-sgb-4-bjnr138450976-txt)) | one notice of the official part of the Bundesanzeiger as the journal prints it, with the State's identifier of it, if it has one | https://www.bundesanzeiger.de |
| `de` Germany | the legislator of before 1949, whose acts the head of a text prints with «RGBl» | an act of before the Bundesgesetzblatt (the series `hist` of the State's identifier) | "HGB 1897-05-10 RGBl 1897, 219" ([`de/registers/body-census/hgb-bjnr002190897.txt`](evidence.md#e-de-registers-body-census-hgb-bjnr002190897-txt)) | the legal information service's rule for the identifier of an act of before the Bundesgesetzblatt, and its record of the Handelsgesetzbuch | https://testphase.rechtsinformationen.bund.de |
| `de` Germany | the Parlamentarischer Rat, which the opening words of the Grundgesetz name | an act that the Bundesgesetzblatt printed with no Part (the Grundgesetz of 1949) | "GG 1949-05-23 BGBl 1949, 1" ([`de/registers/body-census/gg-bjnr000010949.txt`](evidence.md#e-de-registers-body-census-gg-bjnr000010949-txt)) | the State's identifier of the Grundgesetz | https://testphase.rechtsinformationen.bund.de |
| `de` Germany | the parliament and the government of each of the 16 Länder | an act of a Land | "Die Länder haben das Recht der Gesetzgebung, soweit dieses Grundgesetz nicht dem Bunde Gesetzgebungsbefugnisse verleiht." ([`de/registers/body-census/gg-bjnr000010949.txt`](evidence.md#e-de-registers-body-census-gg-bjnr000010949-txt)) | one law of one Land as that Land's own official journal prints it, with how that Land identifies it | not looked up yet |
| `de` Germany | Bundesministerium der Finanzen | a letter of the Bundesministerium der Finanzen in the Bundessteuerblatt (Schreiben) | "durch ein im Bundessteuerblatt zu veröffentlichendes Schreiben" ([`de/tax-code/ustg/ustg-1980-bjnr119530979-raw.txt`](evidence.md#e-de-tax-code-ustg-ustg-1980-bjnr119530979-raw-txt)) | one letter of the Bundesministerium der Finanzen as the Bundessteuerblatt prints it, with its date, its file number and its place there | not looked up yet |
| `pl` Poland | the ministers, each heading a branch of the government administration (ministrowie kierujący działami administracji rządowej) | an act of a minister's official journal (dziennik urzędowy ministra) | "Dziennikami urzędowymi w rozumieniu ustawy są: Dziennik Ustaw Rzeczypospolitej Polskiej, Dziennik Urzędowy Rzeczypospolitej Polskiej „Monitor Polski”, dzienniki urzędowe ministrów kierujących działami administracji rządowej, dzienniki urzędowe urzędów centralnych, Dziennik Urzędowy Komisji Nadzoru Finansowego oraz wojewódzkie dzienniki urzędowe." ([`pl/registers/body-census/ustawa-o-oglaszaniu-aktow-normatywnych.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-oglaszaniu-aktow-normatywnych-txt)) | the list of the ministers' official journals, and one act of one of them as that journal prints it, with its position | not looked up yet |
| `pl` Poland | the central offices of the government administration (urzędy centralne) | an act of a central office's official journal (dziennik urzędowy urzędu centralnego) | "w drodze obwieszczenia, w Dzienniku Urzędowym Urzędu Lotnictwa Cywilnego" ([`pl/tax-code/ustawa-vat/ustawa-vat-dz-u-2026-1263-raw.txt`](evidence.md#e-pl-tax-code-ustawa-vat-ustawa-vat-dz-u-2026-1263-raw-txt)) | the list of the central offices' official journals, and one act of one of them as that journal prints it, with its position | not looked up yet |
| `pl` Poland | the voivodes of kujawsko-pomorskie (`pl-04`), lubelskie (`pl-06`) and wielkopolskie (`pl-30`), who give the journals out; the acts are of the voivode, of the voivodeship's assembly and board, of the districts and of the municipalities | an act of a voivodeship official journal (wojewódzki dziennik urzędowy) | "W wojewódzkim dzienniku urzędowym ogłasza się: 1) akty prawa miejscowego stanowione przez wojewodę i organy administracji niezespolonej;" ([`pl/registers/body-census/ustawa-o-oglaszaniu-aktow-normatywnych.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-oglaszaniu-aktow-normatywnych-txt)) | one act of the voivode and one of the voivodeship's assembly of each, as the journal's own record prints it, with its position and who made it | the sites the government legislation centre lists: http://edzienniki.bydgoszcz.uw.gov.pl, http://edziennik.lublin.uw.gov.pl, http://edziennik.poznan.uw.gov.pl ([`pl/registers/official-journals/journals.json`](evidence.md#e-pl-registers-official-journals-journals-json)) |
| `pl` Poland | Narodowy Bank Polski (its President gives the journal out) | an act of the Dziennik Urzędowy Narodowego Banku Polskiego | "Prezes NBP wydaje Dziennik Urzędowy Narodowego Banku Polskiego, w którym ogłasza się:" ([`pl/registers/body-census/ustawa-o-narodowym-banku-polskim.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-narodowym-banku-polskim-txt)) | one act of an organ of the Narodowy Bank Polski as its official journal prints it, with its position | not looked up yet |
| `es` Spain | the Government of La Rioja | Decreto-legislativo | "Decreto Legislativo 1/2002, de 19 de noviembre" ([`es/aeat-informa-faq/00116_irpf.json`](evidence.md#e-es-aeat-informa-faq-00116-irpf-json)) | a Decreto Legislativo of La Rioja as the Boletín Oficial de La Rioja prints it (the State's collection holds none) | not looked up yet |
| `es` Spain | Comunidad Foral de Navarra | Decreto foral | "Decreto foral" ([`es/registers/eli-act-types/act-types.json`](evidence.md#e-es-registers-eli-act-types-act-types-json)) | a Decreto Foral as the Boletín Oficial de Navarra prints it | not looked up yet |
| `es` Spain | Comunidad Foral de Navarra | Orden foral | "Orden Foral 8/2015, de 4 de febrero, del Consejero de Educación" ([`es/registers/eli-act-types/especificacion-tecnica.txt`](evidence.md#e-es-registers-eli-act-types-especificacion-tecnica-txt)) | an Orden Foral as the Boletín Oficial de Navarra prints it | not looked up yet |
| `es` Spain | the Government of Catalonia (the specification puts the cite under «CATALUÑA»); the government of another Autonomous Community | Acuerdo | "ACUERDO GOV/16/2017, de 21 de febrero" ([`es/registers/eli-act-types/especificacion-tecnica.txt`](evidence.md#e-es-registers-eli-act-types-especificacion-tecnica-txt)) | which value an Acuerdo of Catalonia takes, the table's `a` or the specification's `ac`: Catalonia's own journal gives its Acuerdos no identifier | not looked up yet |
| `es` Spain | Junta de Comunidades de Castilla-La Mancha (the cite on disk: «Diario Oficial de Castilla-La Mancha»); any Autonomous Community | Decreto (of an Autonomous Community) | "Decreto 108/2021, de 19 de octubre, se determinan las zonas rurales de Castilla-La Mancha" ([`es/aeat-informa-faq/00116_irpf.json`](evidence.md#e-es-aeat-informa-faq-00116-irpf-json)) | a Decreto of an Autonomous Community as its official journal prints it | not looked up yet |
| `es` Spain | an Autonomous Community's department of health (the ruling does not name the Community) | Orden of a department of an Autonomous Community | "Orden SAN 7/2021, de 26 de febrero" ([`es/registers/cited-names/cites.json`](evidence.md#e-es-registers-cited-names-cites-json)) | the Orden as its Community's official journal prints it, to know the Community and how it numbers them | not looked up yet |
| `es` Spain | Junta Consultiva de Contratación Administrativa de la Comunidad Autónoma de Aragón | Informe of a Community's advisory board on public contracts | "la Junta Consultiva de Contratación Administrativa de la Comunidad Autónoma de Aragón, en su Informe 13/2018, de 30 de mayo" ([`es/registers/cited-names/cites.json`](evidence.md#e-es-registers-cited-names-cites-json)) | an Informe as the board publishes it, and how it numbers them | not looked up yet |
| `es` Spain | Dirección General del Tesoro y Política Financiera, with the Comisión Nacional del Mercado de Valores | Carta Circular of the Dirección General del Tesoro y Política Financiera | "Carta Circular 13/1998, de 28 de diciembre, de la Dirección General del Tesoro y Política Financiera y la Comisión Nacional del Mercado de Valores" ([`es/registers/cited-names/cites.json`](evidence.md#e-es-registers-cited-names-cites-json)) | a Carta Circular as its body publishes it, and how it numbers them (if its body publishes none, it is outside version 0) | not looked up yet |

## How a jurisdiction moves forward

These are the editor's steps. A contributor helps by sending, in an issue, the official text with its address and the row it supports.

1. Put a law of the jurisdiction on disk, with where it came from, and add it to the laws the check runs on.
2. Write the jurisdiction's own citations as references and back, and check each.
3. List the kinds of act its bodies give out, each from a text on disk, under the words that text prints.
4. Hold that list against the jurisdiction's own list of its kinds of act (the law that says how its acts are numbered), and count the kinds that its texts on disk cite, until no known kind is left without one.
5. List the codes cited by a name, each under the title its own text prints.
6. State the default language.
7. Write the jurisdiction's register as a file of `registers/`, with worked examples.
8. List every body that gives out its law, from closed lists on disk, in its census (`lexpin-bodies.md`), and give a kind to each kind of document a body gives out.

A kind or a named code goes into a register only from a text on disk. A body whose texts are not on disk has no
kind yet, and the jurisdiction's register says which are left out and why.
