# LexPin: the census of the bodies that give out law

Each jurisdiction has many bodies that give out law or rules: a parliament, a government, its courts, its tax
administration, its central bank. LexPin covers a body when every kind of document it gives out has its kind in
the jurisdiction's register. This file first lists every body, from lists that the jurisdiction itself publishes
and that are closed (its constitution, its law on its official journal, its law on its courts, the law that names
each supervisor). Then it ticks each body off.

The scope: the European Union and its 27 Member States; in each, the national bodies, the regional bodies, every
court, and the main regulators (tax, social security, the central bank, securities, accounting). The towns and
other local authorities are one shared row per jurisdiction. Court decisions are outside LexPin version 0: a
reference to one uses the ECLI (the European Case Law Identifier), so a court counts as covered. The acts of
towns and other local authorities are outside version 0 too, so their row never holds a census open.

This file is written from what exists: the lists on disk, the census of each jurisdiction and the register of
LexPin. The editor makes it again from them, never by hand. To propose a change, open an issue (`CONTRIBUTING.md`).

**Today: 23 of 28 censuses closed, 28 started. 207 of 942 bodies listed are done.**

## The areas

A census is **closed** when each of the 9 areas has a closed list on disk that names its bodies, or a text on disk that
shows the jurisdiction has none there.

1. **National**: the parliament, the head of State, the government and its members, and the other national bodies whose acts the official journal publishes.
2. **Regional**: the regions, communities or federated States with a power to make law or rules of their own: their assemblies and governments, and a body of the State that acts for a region.
3. **Courts**: every court that gives out decisions, at the grain its closed list names them: a court named alone has its own row; courts named together share one.
4. **Tax**: the tax and customs administration.
5. **Social security**: the body that runs social security and gives out its rules or guidance.
6. **Central bank**: the central bank.
7. **Securities**: the supervisor of the securities markets.
8. **Accounting**: the body that sets or proposes the accounting standards.
9. **Local**: the towns and other local authorities: one shared row for all of them. Their acts are outside LexPin version 0.

And **Other**: any further body whose documents a text on disk cites. Not needed to close a census.

## The status of a body

- **listed**: a closed list on disk names it; LexPin has no kind for any document it gives out yet.
- **text on disk**: one document it gives out is held on disk, so the key of its kind can be stated. No kind yet.
- **kind for some**: some of its documents have their kind in the register, not all.
- **left to ECLI**: a court. Court decisions are outside LexPin version 0; a reference to one uses the ECLI. A kind a register holds for decisions a court numbers itself stays valid, and a court whose documents all have one is done.
- **outside version 0**: a town or another local authority, or a body all of whose documents are outside version 0 (clause 1: decisions of a judicial nature by a body that is no court, or documents its body does not publish). Their acts are outside LexPin version 0; the row never holds a census open.
- **done**: every document it gives out has its kind. LexPin covers the body.

## The table

| Jurisdiction | Areas closed | Bodies | Listed | Text on disk | Kind for some | Left to ECLI | Outside version 0 | Done | Complete |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `eu` European Union | 9 of 9 | 14 | 0 | 0 | 0 | 3 | 0 | 11 | **yes** |
| `at` Austria | 8 of 9 | 51 | 42 | 0 | 0 | 8 | 1 | 0 | no |
| `be` Belgium | 9 of 9 | 33 | 18 | 3 | 0 | 11 | 1 | 0 | no |
| `bg` Bulgaria | 9 of 9 | 19 | 10 | 0 | 0 | 8 | 1 | 0 | no |
| `hr` Croatia | 9 of 9 | 21 | 9 | 1 | 0 | 10 | 1 | 0 | no |
| `cy` Cyprus | 8 of 9 | 17 | 10 | 2 | 0 | 4 | 1 | 0 | no |
| `cz` Czechia | 9 of 9 | 47 | 42 | 0 | 0 | 4 | 1 | 0 | no |
| `dk` Denmark | 9 of 9 | 25 | 17 | 0 | 0 | 7 | 1 | 0 | no |
| `ee` Estonia | 9 of 9 | 16 | 9 | 2 | 0 | 4 | 1 | 0 | no |
| `fi` Finland | 9 of 9 | 26 | 16 | 0 | 0 | 9 | 1 | 0 | no |
| `fr` France | 9 of 9 | 56 | 17 | 1 | 3 | 24 | 1 | 10 | no |
| `de` Germany | 9 of 9 | 76 | 61 | 0 | 2 | 12 | 1 | 0 | no |
| `gr` Greece | 9 of 9 | 26 | 10 | 2 | 0 | 13 | 1 | 0 | no |
| `hu` Hungary | 5 of 9 | 11 | 7 | 0 | 0 | 3 | 1 | 0 | no |
| `ie` Ireland | 9 of 9 | 22 | 0 | 0 | 0 | 6 | 2 | 14 | **yes** |
| `it` Italy | 9 of 9 | 72 | 54 | 3 | 0 | 14 | 1 | 0 | no |
| `lv` Latvia | 9 of 9 | 14 | 7 | 1 | 0 | 5 | 1 | 0 | no |
| `lt` Lithuania | 7 of 9 | 17 | 5 | 4 | 0 | 7 | 1 | 0 | no |
| `lu` Luxembourg | 9 of 9 | 34 | 21 | 0 | 0 | 12 | 1 | 0 | no |
| `mt` Malta | 9 of 9 | 23 | 0 | 0 | 1 | 8 | 7 | 7 | no |
| `nl` Netherlands | 9 of 9 | 44 | 0 | 0 | 0 | 6 | 2 | 36 | **yes** |
| `pl` Poland | 9 of 9 | 77 | 16 | 0 | 10 | 6 | 1 | 44 | no |
| `pt` Portugal | 9 of 9 | 33 | 0 | 0 | 0 | 5 | 2 | 26 | **yes** |
| `ro` Romania | 8 of 9 | 20 | 11 | 0 | 0 | 8 | 1 | 0 | no |
| `sk` Slovakia | 9 of 9 | 31 | 26 | 0 | 0 | 4 | 1 | 0 | no |
| `si` Slovenia | 9 of 9 | 17 | 8 | 1 | 0 | 7 | 1 | 0 | no |
| `es` Spain | 9 of 9 | 76 | 3 | 0 | 3 | 8 | 3 | 59 | no |
| `se` Sweden | 9 of 9 | 24 | 16 | 0 | 0 | 7 | 1 | 0 | no |

Complete: the census is closed and every body is done or left to ECLI.

## `eu` European Union

Areas closed: 9 of 9.

The closed lists:

- Treaty on European Union (consolidated version of 2016), Article 13 (the institutions) and Article 19 (the Court of Justice of the European Union) ([`eu/primary-law/teu.txt`](evidence.md#e-eu-primary-law-teu-txt)): National, Courts.
- Treaty on the Functioning of the European Union (consolidated version of 2016), Articles 288 to 292 (the legal acts), 132 and 282 (the European Central Bank) ([`eu/primary-law/tfeu.txt`](evidence.md#e-eu-primary-law-tfeu-txt)): National, Central bank.
- Regulation (EC) No 883/2004 (consolidated version of 31 July 2019), Articles 71 and 72: the Administrative Commission for the Coordination of Social Security Systems ([`eu/registers/body-census/reg-883-2004-consolidated-2019-07-31.txt`](evidence.md#e-eu-registers-body-census-reg-883-2004-consolidated-2019-07-31-txt)): Social security.
- Regulation (EU) No 1095/2010 (consolidated version of 10 November 2025), Article 1: the European Securities and Markets Authority ([`eu/registers/body-census/reg-1095-2010-consolidated-2025-11-10.txt`](evidence.md#e-eu-registers-body-census-reg-1095-2010-consolidated-2025-11-10-txt)): Securities.
- Regulation (EC) No 1606/2002 (consolidated version of 10 April 2008), Article 3: the Commission decides on the international accounting standards ([`eu/registers/body-census/reg-1606-2002-consolidated-2008-04-10.txt`](evidence.md#e-eu-registers-body-census-reg-1606-2002-consolidated-2008-04-10-txt)): Accounting.
- No body in the area Regional: The Union has no regions of its own: the Treaty puts the regional level within the Member States ([`eu/primary-law/teu.txt`](evidence.md#e-eu-primary-law-teu-txt)).
- No body in the area Tax: The Union has no tax administration of its own: the tax authorities that check its VAT are those of the Member States ([`pt/tax-code/eu-vat-directive-2006-112/11_title_XI_obligations.txt`](evidence.md#e-pt-tax-code-eu-vat-directive-2006-112-11-title-xi-obligations-txt)).
- No body in the area Local: The Union has no towns or other local authorities: local self-government is part of the Member States' own structures ([`eu/primary-law/teu.txt`](evidence.md#e-eu-primary-law-teu-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | European Parliament | the European Parliament. It adopts the legislative acts jointly with the Council (Article 289 TFEU) | Regulation (`reg`); Directive (`dir`); Decision (`dec`) | **done** |
| National | European Council | the European Council (the Heads of State or Government) | Decision (`dec`) | **done** |
| National | Council | the Council of the European Union. Framework Decisions, Joint Actions and Common Positions are forms it used before the Treaty of Lisbon | Regulation (`reg`); Directive (`dir`); Decision (`dec`); Implementing Regulation (`reg-impl`); Implementing Decision (`dec-impl`); Recommendation (`reco`); Framework Decision (`dec-framw`); Joint Action (`joint-action`); Common Position (`compos`) | **done** |
| National | European Commission | the European Commission. It also decides which international accounting standards apply in the Union, each by a Commission Regulation (Regulation (EC) No 1606/2002, Article 3) | Regulation (`reg`); Directive (`dir`); Decision (`dec`); Implementing Regulation (`reg-impl`); Implementing Decision (`dec-impl`); Delegated Regulation (`reg-del`); Recommendation (`reco`); Opinion (`opin`); Explanatory Notes (`ec-notes`); Guide (`ec-guide`); Implementing directive (`dir-impl`); Delegated directive (`dir-del`); Delegated decision (`dec-del`) | **done** |
| National | Court of Auditors | the European Court of Auditors. An institution, not a court: it gives out no judgments, and Article 19 TEU does not name it among the courts | Opinion (`opin`) | **done** |
| National | Economic and Social Committee | the European Economic and Social Committee (an advisory body) | Opinion (`opin`); Opinion on its own initiative (`ownini-opin`) | **done** |
| National | Committee of the Regions | the European Committee of the Regions (an advisory body of representatives of regional and local bodies) | Opinion (`opin`); Opinion on its own initiative (`ownini-opin`) | **done** |
| Courts | Court of Justice | the Court of Justice | Judgment (`cjeu`); Opinion (on whether an agreement envisaged is compatible with the Treaties) (no kind) | left to ECLI |
| Courts | General Court | the General Court. A case of the General Court (T-) has no key rule in the register yet | Decision (no kind) | left to ECLI |
| Courts | specialised courts | the specialised courts, one row as the Treaty names them. The Parliament and the Council may set them up by regulation (Article 257 TFEU); no text on disk shows whether one sits today | Decision (no kind) | left to ECLI |
| Social security | Administrative Commission for the Coordination of Social Security Systems | the Administrative Commission for the Coordination of Social Security Systems. The Member States' own institutions run social security; this commission deals with the questions of interpretation of the Union's coordination rules | Decision (on a question of interpretation) (`ccss-dec`) | **done** |
| Central bank | European Central Bank | the European Central Bank | Regulation (`reg`); Decision (`dec`); Recommendation (`reco`); Opinion (`opin`); Opinion on draft national legislation (`opin-draft-nation-legis`); Guideline (`guideline`); Instruction (not published by its body, outside version 0) | **done** |
| Securities | European Securities and Markets Authority (ESMA) | the European Securities and Markets Authority | Guidelines (`esma`); Recommendations (`esma`); Opinions (`esma`); Questions and answers (`esma`); Individual decision (`esma`) | **done** |
| Other | VAT Committee | the advisory committee on value added tax | Guidelines (`vatcom`) | **done** |

## `at` Austria

Areas closed: 8 of 9. Open: Accounting.

The closed lists:

- Bundes-Verfassungsgesetz (the version in force on 1 December 2026): Art. 2, 18, 24, 60, 69, 92, 95, 101, 108, 116, 118, 121, 129 to 137 and 148a ([`at/registers/body-census/b-vg-10000138.txt`](evidence.md#e-at-registers-body-census-b-vg-10000138-txt)): National, Regional, Courts, Local.
- Bundesgesetzblattgesetz, §§ 3 to 6: what each part of the Bundesgesetzblatt publishes, and from whom ([`at/registers/body-census/bgblg-20002988.txt`](evidence.md#e-at-registers-body-census-bgblg-20002988-txt)): National.
- Bundesabgabenordnung, §§ 49 and 50: the federal finance administration, and the tax authorities of the Länder and the Gemeinden ([`at/registers/body-census/bao-10003940.txt`](evidence.md#e-at-registers-body-census-bao-10003940-txt)): Tax.
- Allgemeines Sozialversicherungsgesetz, §§ 23 to 25 and 30: the carriers of social insurance and their umbrella body ([`at/registers/body-census/asvg-10008147.txt`](evidence.md#e-at-registers-body-census-asvg-10008147-txt)): Social security.
- Nationalbankgesetz 1984, § 2: the Oesterreichische Nationalbank as the central bank ([`at/registers/body-census/nbg-10004409.txt`](evidence.md#e-at-registers-body-census-nbg-10004409-txt)): Central bank.
- Finanzmarktaufsichtsbehördengesetz, § 1: the Finanzmarktaufsichtsbehörde (banking, insurance, securities and pension fund supervision) ([`at/registers/body-census/fmabg-20001456.txt`](evidence.md#e-at-registers-body-census-fmabg-20001456-txt)): Securities.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Nationalrat | the National Council (the first chamber of parliament) | Bundesgesetz (Gesetzesbeschluss des Nationalrates) (no kind); Bundesverfassungsgesetz (no kind); Verordnung des Präsidenten des Nationalrates (no kind) | listed |
| National | Bundesrat | the Federal Council (the chamber of the Länder) | Geschäftsordnung des Bundesrates (no kind) | listed |
| National | Bundespräsident | the Federal President | allgemeine Entschließung (no kind); Anordnung (no kind); vorläufige gesetzändernde Verordnung (no kind); Staatsvertrag (no kind) | listed |
| National | Bundesregierung | the Federal Government, with the Federal Chancellor and each Federal Minister. The Federal Chancellor and each Federal Minister give out Verordnungen and Kundmachungen of their own; the Federal Minister of Finance has a row under Tax | Verordnung (no kind); Kundmachung (no kind) | listed |
| National | Volksanwaltschaft | the Ombudsman Board | Geschäftsordnung und Geschäftsverteilung der Volksanwaltschaft (no kind); Verordnung des Vorsitzenden der Volksanwaltschaft (no kind) | listed |
| National | ständiger gemeinsamer Ausschuss des Nationalrates und des Bundesrates | the standing joint committee of the two chambers, which settles the Federal Government's objections to the Länder's tax laws (§ 9 F-VG 1948) | Geschäftsordnung (no kind) | listed |
| Regional | Landtag (Burgenland) (`at-1`) | the Landtag, the parliament of Burgenland. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Burgenland) (`at-1`) | the government of Burgenland. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Kärnten) (`at-2`) | the Landtag, the parliament of Kärnten. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Kärnten) (`at-2`) | the government of Kärnten. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Niederösterreich) (`at-3`) | the Landtag, the parliament of Niederösterreich. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Niederösterreich) (`at-3`) | the government of Niederösterreich. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Oberösterreich) (`at-4`) | the Landtag, the parliament of Oberösterreich. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Oberösterreich) (`at-4`) | the government of Oberösterreich. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Salzburg) (`at-5`) | the Landtag, the parliament of Salzburg. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Salzburg) (`at-5`) | the government of Salzburg. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Steiermark) (`at-6`) | the Landtag, the parliament of Steiermark. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Steiermark) (`at-6`) | the government of Steiermark. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Tirol) (`at-7`) | the Landtag, the parliament of Tirol. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Tirol) (`at-7`) | the government of Tirol. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Landtag (Vorarlberg) (`at-8`) | the Landtag, the parliament of Vorarlberg. The B-VG names the nine Länder (Art. 2) and gives each a Landtag (Art. 95) | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Landesregierung (Vorarlberg) (`at-8`) | the government of Vorarlberg. The Landeshauptmann heads it, publishes the Land's laws and acts for the Federation in the Land (mittelbare Bundesverwaltung, Art. 102) | Verordnung (no kind) | listed |
| Regional | Gemeinderat der Bundeshauptstadt Wien (als Landtag) (`at-9`) | the municipal council of Vienna, acting as the Landtag of the Land Vienna | Landesgesetz (no kind); Landesverfassungsgesetz (no kind) | listed |
| Regional | Stadtsenat der Bundeshauptstadt Wien (als Landesregierung) (`at-9`) | the city senate of Vienna, acting as the government of the Land Vienna. The Bürgermeister acts as the Landeshauptmann (Art. 108) | Verordnung (no kind) | listed |
| Courts | Verfassungsgerichtshof | the Constitutional Court | Erkenntnis (no kind); Beschluss (no kind); Rechtssatz (no kind); Geschäftsordnung des Verfassungsgerichtshofes (no kind) | left to ECLI |
| Courts | Verwaltungsgerichtshof | the Supreme Administrative Court | Erkenntnis (no kind); Beschluss (no kind); Geschäftsordnung des Verwaltungsgerichtshofes (no kind) | left to ECLI |
| Courts | Bundesverwaltungsgericht | the Federal Administrative Court | Erkenntnis (no kind); Beschluss (no kind) | left to ECLI |
| Courts | Bundesfinanzgericht | the Federal Fiscal Court (tax and customs appeals) | Erkenntnis (no kind); Beschluss (no kind) | left to ECLI |
| Courts | Verwaltungsgericht des Landes | the administrative court of each Land: one row for the nine, as the B-VG names them | Erkenntnis (no kind); Beschluss (no kind) | left to ECLI |
| Courts | Oberster Gerichtshof | the Supreme Court (civil and criminal cases) | not named by a text on disk yet | left to ECLI |
| Courts | die ordentlichen Gerichte | the ordinary courts below the Supreme Court (district and regional courts, the higher regional courts): one row as the B-VG names them | not named by a text on disk yet | left to ECLI |
| Courts | Rechnungshof | the Court of Audit. Not a court of the judiciary: the B-VG names it in its chapter on audit | Verordnung des Präsidenten des Rechnungshofes (no kind) | left to ECLI |
| Tax | Bundesminister für Finanzen | the Federal Minister of Finance, the highest federal tax authority | Verordnung (no kind) | listed |
| Tax | Finanzamt Österreich | the Austrian Tax Office | Auskunftsbescheid (no kind) | listed |
| Tax | Finanzamt für Großbetriebe | the Tax Office for Large Businesses | Auskunftsbescheid (no kind) | listed |
| Tax | Zollamt Österreich | the Austrian Customs Office | not named by a text on disk yet | listed |
| Tax | Amt für Betrugsbekämpfung | the Anti-Fraud Office | not named by a text on disk yet | listed |
| Tax | Zentrale Services | the central services of the federal finance administration | not named by a text on disk yet | listed |
| Tax | Prüfdienst für Lohnabgaben und Beiträge | the audit service for payroll taxes and contributions | not named by a text on disk yet | listed |
| Tax | Abgabenbehörden der Länder und Gemeinden | the tax authorities of the Länder and the municipalities: one row for all of them | not named by a text on disk yet | listed |
| Social security | Österreichische Gesundheitskasse | the Austrian Health Insurance Fund | Satzung (no kind); Krankenordnung (no kind) | listed |
| Social security | Allgemeine Unfallversicherungsanstalt | the General Accident Insurance Institution | Satzung (no kind) | listed |
| Social security | Sozialversicherungsanstalt der Selbständigen | the social insurance institution of the self-employed and farmers | Satzung (no kind) | listed |
| Social security | Pensionsversicherungsanstalt | the Pension Insurance Institution | Satzung (no kind) | listed |
| Social security | Versicherungsanstalt öffentlich Bediensteter, Eisenbahnen und Bergbau | the insurance institution of public servants, railways and mining | Satzung (no kind) | listed |
| Social security | Dachverband der Sozialversicherungsträger | the umbrella association of the social insurance carriers | Richtlinien (no kind) | listed |
| Central bank | Oesterreichische Nationalbank | the Austrian central bank | Verordnung (no kind) | listed |
| Securities | Finanzmarktaufsichtsbehörde (FMA) | the Financial Market Authority (banking, insurance, securities and pension funds) | Verordnung (no kind); Rundschreiben (no kind); Leitfaden (no kind); Mindeststandard (no kind); Auskunftsbescheid (no kind) | listed |
| Local | die Gemeinden und Gemeindeverbände | the municipalities (the towns with their own statute among them) and their associations: one row for all of them | ortspolizeiliche Verordnung (no kind); Verordnung (no kind) | outside version 0 |
| Other | Austrian Financial Reporting and Auditing Committee (AFRAC) | the private Austrian committee on financial reporting and auditing. A private association that no law names, which is why the area Accounting stays open; an ordinance of the Federal Minister of Finance cites its opinions | Stellungnahme (no kind) | listed |
| Other | Fachsenat der Kammer der Steuerberater und Wirtschaftsprüfer für Betriebswirtschaft | the business economics panel of the chamber of tax advisers and auditors | Fachgutachten (no kind) | listed |

## `be` Belgium

Areas closed: 9 of 9.

The closed lists:

- La Constitution belge, coordinated text of 17 February 1994 as the Senate publishes it, up to date with the revision of 12 June 2025 ([`be/registers/body-census/constitution-coordonnee-senat-fr.txt`](evidence.md#e-be-registers-body-census-constitution-coordonnee-senat-fr-txt)): National, Regional, Courts, Local.
- Loi du 22 février 1998 fixant le statut organique de la Banque Nationale de Belgique (unofficial consolidation of October 2026, published by the Bank) ([`be/registers/body-census/nbb-loi-organique-1998-coordination-2026-10.txt`](evidence.md#e-be-registers-body-census-nbb-loi-organique-1998-coordination-2026-10-txt)): Central bank.
- Loi du 2 août 2002 relative à la surveillance du secteur financier et aux services financiers, artt. 44 and 45 (unofficial consolidation published by the FSMA, last change the Loi du 25 mars 2025) ([`be/registers/body-census/fsma-loi-2002-08-02-coordination-2025-04.txt`](evidence.md#e-be-registers-body-census-fsma-loi-2002-08-02-coordination-2025-04-txt)): Securities.
- Code de droit économique, art. III.93 (the extract the Commission des normes comptables publishes) ([`be/registers/body-census/cnc-code-de-droit-economique-extrait.txt`](evidence.md#e-be-registers-body-census-cnc-code-de-droit-economique-extrait-txt)): Accounting.
- Arrêté royal du 17 février 2002 portant création du Service public fédéral Finances, artt. 1 and 2 (Justel, up to date on 28 January 2019) ([`be/registers/body-census/spf-finances-ar-2002-02-17-justel-2019-01-28.txt`](evidence.md#e-be-registers-body-census-spf-finances-ar-2002-02-17-justel-2019-01-28-txt)): Tax.
- Loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs, artt. 5 and 9 (Justel, up to date on 2 July 2026) ([`be/registers/body-census/onss-loi-1969-06-27-justel-2026-07-02.txt`](evidence.md#e-be-registers-body-census-onss-loi-1969-06-27-justel-2026-07-02-txt)): Social security.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | la Chambre des représentants | the Chamber of Representatives | Loi (no kind, text held); Règlement (no kind) | text on disk |
| National | le Sénat | the Senate | Loi (no kind, text held); Règlement (no kind); Avis motivé (no kind) | text on disk |
| National | le Roi | the King: he holds the federal executive power, and sanctions and promulgates the laws. No act of the King has effect unless a minister signs it too (Article 106) | Arrêté royal (no kind, text held) | text on disk |
| National | le Gouvernement fédéral | the Federal Government (the Council of Ministers) | not named by a text on disk yet | listed |
| Regional | le Parlement de la Communauté française | the Parliament of the French Community. A Community has no ISO 3166-2 code, so the row keeps the code of Belgium | Décret (no kind) | listed |
| Regional | le Gouvernement de la Communauté française | the Government of the French Community. A Community has no ISO 3166-2 code, so the row keeps the code of Belgium | Arrêté (no kind) | listed |
| Regional | le Parlement de la Communauté flamande, dénommé Parlement flamand (`be-vlg`) | the Flemish Parliament. It also exercises the powers of the Flemish Region (Article 137), so the row takes the Region's code; the Community has none | Décret (no kind) | listed |
| Regional | le Gouvernement de la Communauté flamande (`be-vlg`) | the Flemish Government. It also exercises the powers of the Flemish Region (Article 137), so the row takes the Region's code; the Community has none | Arrêté du Gouvernement flamand (no kind) | listed |
| Regional | le Parlement de la Communauté germanophone | the Parliament of the German-speaking Community. A Community has no ISO 3166-2 code, so the row keeps the code of Belgium | Décret (no kind) | listed |
| Regional | le Gouvernement de la Communauté germanophone | the Government of the German-speaking Community. A Community has no ISO 3166-2 code, so the row keeps the code of Belgium | Arrêté (no kind) | listed |
| Regional | le Parlement de la Région wallonne (`be-wal`) | the Walloon Parliament | Décret (no kind) | listed |
| Regional | le Gouvernement de la Région wallonne (`be-wal`) | the Walloon Government | Arrêté (no kind) | listed |
| Regional | le Parlement de la Région de Bruxelles-Capitale (`be-bru`) | the Parliament of the Brussels-Capital Region. The Constitution calls its acts «la règle visée à l'article 134»; they are the ordonnances | Règle visée à l'article 134 (ordonnance) (no kind); Ordonnance spéciale (no kind) | listed |
| Regional | le gouvernement de la Région de Bruxelles-Capitale (`be-bru`) | the Government of the Brussels-Capital Region | Arrêté (no kind) | listed |
| Regional | les groupes linguistiques au Parlement de la Région de Bruxelles-Capitale, et des Collèges (`be-bru`) | the French and Dutch language groups of the Brussels Parliament and their Colleges, for community matters in Brussels: one row as the Constitution names them together. Under Article 138 the French language group and its College may exercise powers of the French Community | Décret (no kind); Arrêté (no kind) | listed |
| Regional | le Collège réuni de la Commission communautaire commune (`be-bru`) | the Common Community Commission and its United College (the two Colleges together) | not named by a text on disk yet | listed |
| Courts | la Cour constitutionnelle | the Constitutional Court | Arrêt (no kind); Décision (no kind) | left to ECLI |
| Courts | la Cour de cassation | the Court of Cassation | Arrêt (no kind) | left to ECLI |
| Courts | les cours d'appel | the five courts of appeal (Brussels, Ghent, Antwerp, Liège, Mons), one row as the Constitution names them | Arrêt (no kind) | left to ECLI |
| Courts | les juridictions du travail | the labour courts, one row as the Constitution names them | Jugement (no kind); Arrêt (no kind) | left to ECLI |
| Courts | les tribunaux de commerce | the commercial courts (the law now calls them tribunaux de l'entreprise), one row as the Constitution names them | Jugement (no kind) | left to ECLI |
| Courts | les tribunaux de l'application des peines | the sentence-enforcement courts | Jugement (no kind) | left to ECLI |
| Courts | les juridictions militaires | the military courts, which exist only in a state of war | not named by a text on disk yet | left to ECLI |
| Courts | les cours et tribunaux | the other courts of the judicial order (the courts of first instance, the justices of the peace, the police courts, the assize courts with their jury), which the Constitution names only in these general words | Jugement (no kind); Arrêt (no kind) | left to ECLI |
| Courts | le Conseil d'État | the Council of State: the supreme administrative court, and an adviser on draft laws and decrees | Arrêt (no kind); Avis (no kind) | left to ECLI |
| Courts | les juridictions administratives | the other administrative courts, one row as the Constitution names them | not named by a text on disk yet | left to ECLI |
| Courts | la Cour des comptes | the Court of Audit | not named by a text on disk yet | left to ECLI |
| Tax | le Service public fédéral Finances | the Federal Public Service Finance: taxes, duties, customs and excise. Its general administrations include the tax administration and the customs and excise administration (art. 4ter); its Service des Décisions Anticipées gives the tax rulings | Décision anticipée en matières fiscales (no kind) | listed |
| Social security | l'Office national de Sécurité sociale | the National Social Security Office | not named by a text on disk yet | listed |
| Central bank | la Banque Nationale de Belgique | the National Bank of Belgium | Règlement (no kind); Circulaire (no kind); Recommandation (no kind) | listed |
| Securities | la FSMA (Autorité des services et marchés financiers) | the Financial Services and Markets Authority | Règlement (no kind); Circulaire (no kind); Recommandation (no kind) | listed |
| Accounting | la Commission des normes comptables | the Accounting Standards Board | Avis (no kind); Recommandation (no kind); Décision Individuelle relevant du Droit Comptable (no kind) | listed |
| Local | les institutions provinciales et communales | the provinces and the communes: one row for all of them | Règlement (no kind) | outside version 0 |

## `bg` Bulgaria

Areas closed: 9 of 9.

The closed lists:

- Конституция на Република България, член 62, 73, 86, 102, 105, 114, 115, 119, 124, 125, 135, 138, 139, 143, 147 and 151 ([`bg/registers/body-census/konstitutsiya-na-republika-balgariya.txt`](evidence.md#e-bg-registers-body-census-konstitutsiya-na-republika-balgariya-txt)): National, Courts, Local.
- Закон за нормативните актове, член 2, 7, 8 and 37: the kinds of normative act and who issues them ([`bg/registers/body-census/zakon-za-normativnite-aktove.txt`](evidence.md#e-bg-registers-body-census-zakon-za-normativnite-aktove-txt)): National, Local.
- Закон за Българската народна банка, член 1 ([`bg/registers/body-census/zakon-za-balgarskata-narodna-banka.txt`](evidence.md#e-bg-registers-body-census-zakon-za-balgarskata-narodna-banka-txt)): Central bank.
- Закон за Комисията за финансов надзор, член 1 and 2 ([`bg/registers/body-census/zakon-za-komisiyata-za-finansov-nadzor.txt`](evidence.md#e-bg-registers-body-census-zakon-za-komisiyata-za-finansov-nadzor-txt)): Securities.
- Кодекс за социалното осигуряване, член 33 ([`bg/registers/body-census/kodeks-za-sotsialnoto-osiguryavane.txt`](evidence.md#e-bg-registers-body-census-kodeks-za-sotsialnoto-osiguryavane-txt)): Social security.
- Закон за счетоводството, член 36: the national accounting standards ([`bg/registers/body-census/zakon-za-schetovodstvoto.txt`](evidence.md#e-bg-registers-body-census-zakon-za-schetovodstvoto-txt)): Accounting.
- Закон за Националната агенция за приходите, член 2: the revenue agency ([`bg/registers/body-census/zakon-za-natsionalnata-agentsiya-za-prihodite.txt`](evidence.md#e-bg-registers-body-census-zakon-za-natsionalnata-agentsiya-za-prihodite-txt)): Tax.
- No body in the area Regional: Bulgaria is divided only into municipalities and regions, and a region is a unit for State government run by a governor the Council of Ministers appoints, with no power of its own to make law ([`bg/registers/body-census/konstitutsiya-na-republika-balgariya.txt`](evidence.md#e-bg-registers-body-census-konstitutsiya-na-republika-balgariya-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Народно събрание | the National Assembly (the parliament) | Закон (no kind); Решение (no kind); Декларация (no kind); Обръщение (no kind); Правилник (no kind) | listed |
| National | Президент на Републиката | the President of the Republic | Указ (no kind) | listed |
| National | Министерски съвет | the Council of Ministers (the Government) | Постановление (no kind); Разпореждане (no kind); Решение (no kind); Правилник (no kind); Наредба (no kind) | listed |
| National | министрите | the ministers, one row for all of them. The law on normative acts adds the heads of other State agencies, whose normative acts the State Gazette also publishes | Правилник (no kind); Наредба (no kind); Инструкция (no kind); Заповед (no kind) | listed |
| National | областен управител | the regional governor: the State's officer in each region, appointed by the Council of Ministers, one row for all of them | not named by a text on disk yet | listed |
| Courts | Конституционен съд | the Constitutional Court | Решение (no kind) | left to ECLI |
| Courts | Върховен касационен съд | the Supreme Court of Cassation | Акт на правораздаването (no kind) | left to ECLI |
| Courts | Върховен административен съд | the Supreme Administrative Court | Акт на правораздаването (no kind) | left to ECLI |
| Courts | апелативни съдилища | the courts of appeal | Акт на правораздаването (no kind) | left to ECLI |
| Courts | окръжни съдилища | the district courts | Акт на правораздаването (no kind) | left to ECLI |
| Courts | военни съдилища | the military courts | Акт на правораздаването (no kind) | left to ECLI |
| Courts | районни съдилища | the regional (first-instance) courts | Акт на правораздаването (no kind) | left to ECLI |
| Courts | специализирани съдилища | the specialised courts that a law creates (the administrative courts among them), one row as the Constitution names them | Акт на правораздаването (no kind) | left to ECLI |
| Tax | Национална агенция за приходите | the National Revenue Agency, under the Minister of Finance | Задължителни указания (no kind); Методически указания (no kind) | listed |
| Social security | Национален осигурителен институт | the National Social Security Institute | Наредба на надзорния съвет (no kind) | listed |
| Central bank | Българска народна банка | the Bulgarian National Bank | Наредба (no kind) | listed |
| Securities | Комисия за финансов надзор | the Financial Supervision Commission (securities markets, insurance and supplementary pensions) | Наредба (no kind); Инструкция (no kind); Указания (no kind) | listed |
| Accounting | Министерски съвет | the Council of Ministers, as it adopts the national accounting standards | Национален счетоводен стандарт (no kind) | listed |
| Local | общините: общинските съвети и кметовете | the municipalities, with their municipal councils and mayors: one row for all of them | Наредба (no kind) | outside version 0 |

## `hr` Croatia

Areas closed: 9 of 9.

The closed lists:

- Ustav Republike Hrvatske (consolidated text, NN 85/2010), članak 53, 71, 80, 81, 94, 99, 101, 108, 113, 119, 126, 131, 134 and 136 ([`hr/registers/body-census/ustav-republike-hrvatske-nn-85-2010.txt`](evidence.md#e-hr-registers-body-census-ustav-republike-hrvatske-nn-85-2010-txt)): National, Regional, Courts, Central bank, Local.
- Zakon o sudovima (NN 28/2013), članak 14: the courts ([`hr/registers/body-census/zakon-o-sudovima-nn-28-2013.txt`](evidence.md#e-hr-registers-body-census-zakon-o-sudovima-nn-28-2013-txt)): Courts.
- Zakon o izmjenama i dopunama Zakona o sudovima (NN 67/2018), članak 7: the words of članak 14 stavak 3 ([`hr/registers/body-census/zakon-o-izmjenama-zakona-o-sudovima-nn-67-2018.txt`](evidence.md#e-hr-registers-body-census-zakon-o-izmjenama-zakona-o-sudovima-nn-67-2018-txt)): Courts.
- Zakon o Poreznoj upravi (consolidated, in force from 1 March 2024), članak 2 ([`hr/registers/body-census/zakon-o-poreznoj-upravi.txt`](evidence.md#e-hr-registers-body-census-zakon-o-poreznoj-upravi-txt)): Tax.
- Zakon o carinskoj službi (consolidated up to NN 39/2019), članak 2 ([`hr/registers/body-census/zakon-o-carinskoj-sluzbi.txt`](evidence.md#e-hr-registers-body-census-zakon-o-carinskoj-sluzbi-txt)): Tax.
- Zakon o mirovinskom osiguranju (NN 96/2025) ([`hr/registers/body-census/zakon-o-mirovinskom-osiguranju-nn-96-2025.txt`](evidence.md#e-hr-registers-body-census-zakon-o-mirovinskom-osiguranju-nn-96-2025-txt)): Social security.
- Zakon o Hrvatskoj agenciji za nadzor financijskih usluga (NN 140/2005), članak 2 ([`hr/registers/body-census/zakon-o-hrvatskoj-agenciji-za-nadzor-financijskih-usluga-nn-140-2005.txt`](evidence.md#e-hr-registers-body-census-zakon-o-hrvatskoj-agenciji-za-nadzor-financijskih-usluga-nn-140-2005-txt)): Securities.
- Zakon o računovodstvu (NN 85/2024), članak 15 and 17 ([`hr/registers/body-census/zakon-o-racunovodstvu-nn-85-2024.txt`](evidence.md#e-hr-registers-body-census-zakon-o-racunovodstvu-nn-85-2024-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Hrvatski sabor | the Croatian Parliament | Zakon (no kind, text held); Poslovnik (no kind); Odluka (no kind) | text on disk |
| National | Predsjednik Republike Hrvatske | the President of the Republic | Odluka (no kind); Uredba sa zakonskom snagom (no kind) | listed |
| National | Vlada Republike Hrvatske | the Government, with the Prime Minister and each minister. A minister gives out ordinances (pravilnici) | Uredba (no kind); Pravilnik (of a minister) (no kind) | listed |
| Regional | jedinice područne (regionalne) samouprave: županije | the units of regional self-government: the counties, one row for all of them. Each county has an elected assembly and a prefect (župan); a law may give the City of Zagreb the position of a county | Statut (no kind) | listed |
| Courts | Ustavni sud Republike Hrvatske | the Constitutional Court | Odluka (no kind) | left to ECLI |
| Courts | Vrhovni sud Republike Hrvatske | the Supreme Court | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | općinski sudovi | the municipal courts | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | županijski sudovi | the county courts | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | trgovački sudovi | the commercial courts | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | upravni sudovi | the administrative courts (tax disputes among their cases) | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | Visoki trgovački sud Republike Hrvatske | the High Commercial Court | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | Visoki upravni sud Republike Hrvatske | the High Administrative Court | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | Visoki prekršajni sud Republike Hrvatske | the High Misdemeanour Court | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Courts | Visoki kazneni sud Republike Hrvatske | the High Criminal Court | Presuda (no kind); Rješenje (no kind) | left to ECLI |
| Tax | Porezna uprava | the Tax Administration (inside the Ministry of Finance) | Obvezujuće mišljenje (no kind); Stručno mišljenje (no kind); Uputa (no kind) | listed |
| Tax | Carinska uprava | the Customs Administration (inside the Ministry of Finance) | Obavijest o primjeni propisa (no kind); Obvezujuće mišljenje (no kind) | listed |
| Social security | Hrvatski zavod za mirovinsko osiguranje | the Croatian Pension Insurance Institute | Pravilnik (no kind) | listed |
| Central bank | Hrvatska narodna banka | the Croatian National Bank | not named by a text on disk yet | listed |
| Securities | Hrvatska agencija za nadzor financijskih usluga | the Croatian Financial Services Supervisory Agency (securities, insurance and pensions) | Propis (no kind); Pravilnik (no kind) | listed |
| Accounting | Odbor za standarde financijskog izvještavanja | the Financial Reporting Standards Board | Hrvatski standardi financijskog izvještavanja (no kind) | listed |
| Local | jedinice lokalne samouprave: općine i gradovi | the units of local self-government: the municipalities and towns, one row for all of them | Statut (no kind) | outside version 0 |

## `cy` Cyprus

Areas closed: 8 of 9. Open: Accounting.

The closed lists:

- Το Σύνταγμα της Κυπριακής Δημοκρατίας (the Constitution, consolidated by the Law Office of the Republic to Law 51(I) of 2010), άρθρα 36, 46, 52, 54, 61, 73, 86, 87, 133, 152 and 153 ([`cy/registers/body-census/syntagma-law-office.txt`](evidence.md#e-cy-registers-body-census-syntagma-law-office-txt)): National, Regional, Courts.
- Ο περί της Κεντρικής Τράπεζας της Κύπρου Νόμος του 2002 (consolidated to Law 114(I) of 2024): the Central Bank of Cyprus ([`cy/registers/body-census/kentriki-trapeza-nomos-2002-enopoiisi-2024.txt`](evidence.md#e-cy-registers-body-census-kentriki-trapeza-nomos-2002-enopoiisi-2024-txt)): Central bank.
- Ο περί Επιτροπής Κεφαλαιαγοράς Κύπρου Νόμος του 2009, 73(I)/2009 (consolidated to Law 45(I) of 2022): the Cyprus Securities and Exchange Commission ([`cy/registers/body-census/epitropi-kefalaiagoras-nomos-73-i-2009-enopoiisi.txt`](evidence.md#e-cy-registers-body-census-epitropi-kefalaiagoras-nomos-73-i-2009-enopoiisi-txt)): Securities.
- Ο περί Βεβαιώσεως και Εισπράξεως Φόρων Νόμος του 1978 (4/1978): the Tax Department, which examines and assesses ([`cy/registers/body-census/n-4-1978-vevaioseos-eispraxeos-foron.txt`](evidence.md#e-cy-registers-body-census-n-4-1978-vevaioseos-eispraxeos-foron-txt)): Tax.
- Ο Περί Έκτακτης Εισφοράς για την Άμυνα της Δημοκρατίας Νόμος του 2002 (117(I)/2002), άρθρο 2: the Tax Commissioner, head of the Tax Department ([`cy/registers/body-census/n-117-i-2002-ektaktis-eisforas-amyna.txt`](evidence.md#e-cy-registers-body-census-n-117-i-2002-ektaktis-eisforas-amyna-txt)): Tax.
- Ο περί Τελωνειακού Κώδικα Νόμος του 2004 (94(I)/2004), άρθρα 2 and 4: the Department of Customs and its Director ([`cy/registers/body-census/n-94-i-2004-teloneiakou-kodika.txt`](evidence.md#e-cy-registers-body-census-n-94-i-2004-teloneiakou-kodika-txt)): Tax.
- Ο περί Κοινωνικών Ασφαλίσεων Νόμος του 2010 (59(I)/2010), άρθρο 2: the Social Insurance Services and their Director ([`cy/registers/body-census/n-59-i-2010-koinonikon-asfaliseon.txt`](evidence.md#e-cy-registers-body-census-n-59-i-2010-koinonikon-asfaliseon-txt)): Social security.
- Ο περί Κοινοτήτων Νόμος του 1999 (86(I)/1999), άρθρο 2: the local authorities (the councils of the municipalities and the communities, the clusters of communities, the district self-government organisations) ([`cy/registers/body-census/n-86-i-1999-koinotiton.txt`](evidence.md#e-cy-registers-body-census-n-86-i-1999-koinotiton-txt)): Local.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Πρόεδρος της Δημοκρατίας | the President of the Republic | not named by a text on disk yet | listed |
| National | Αντιπρόεδρος της Δημοκρατίας | the Vice-President of the Republic. The office has not been filled since 1963 | not named by a text on disk yet | listed |
| National | Υπουργικό Συμβούλιο | the Council of Ministers, and each Minister | Διάταγμα (no kind); Κανονισμός (no kind) | listed |
| National | Βουλή των Αντιπροσώπων | the House of Representatives (the parliament) | Νόμος (no kind, text held); Απόφαση της Βουλής των Αντιπροσώπων (no kind); Κανονισμός της Βουλής (no kind) | text on disk |
| Regional | Ελληνική Κοινοτική Συνέλευση | the Greek Communal Chamber. A community, not a region: it has no ISO 3166-2 code, so the row keeps the code of the State. Law 12 of 1965 passed its powers to the Ministry of Education and the House of Representatives, and it no longer sits | Κοινοτικός νόμος (no kind) | listed |
| Regional | Τουρκική Κοινοτική Συνέλευση | the Turkish Communal Chamber. A community, not a region: it has no ISO 3166-2 code, so the row keeps the code of the State. It has not sat in the institutions of the Republic since 1963. The northern part of the island is not under the effective control of the Republic, and the census lists no body there | Κοινοτικός νόμος (no kind) | listed |
| Courts | Ανώτατο Συνταγματικό Δικαστήριο | the Supreme Constitutional Court. From 1964 it and the High Court sat as one Supreme Court; since 2023 a Supreme Constitutional Court and a Supreme Court sit apart again | Απόφαση (no kind) | left to ECLI |
| Courts | Ανώτατο Δικαστήριο | the Supreme Court (the High Court of the text of 1960) | Απόφαση (no kind) | left to ECLI |
| Courts | κατώτερα δικαστήρια, τα οποία θα ιδρυθώσι δια νόμου | the lower courts that a law sets up (the Court of Appeal, the district courts and the other courts below the Supreme Court), one row as the Constitution names them | Απόφαση (no kind) | left to ECLI |
| Courts | δικαστήρια προβλεπόμενα υπό κοινοτικού νόμου | the courts that a communal law provides for, on personal status and religious matters | Απόφαση (no kind) | left to ECLI |
| Tax | Τμήμα Φορολογίας | the Tax Department, headed by the Tax Commissioner. The law that sets it up, ο περί Τμήματος Φορολογίας Νόμος, is not on disk; the tax laws on disk name it and its head | not named by a text on disk yet | listed |
| Tax | Τμήμα Τελωνείων | the Department of Customs, headed by its Director | Γνωστοποίηση του Διευθυντή (no kind) | listed |
| Social security | Υπηρεσίες Κοινωνικών Ασφαλίσεων | the Social Insurance Services of the Ministry of Labour and Social Insurance. The regulations under the Social Insurance Law are made by the Council of Ministers | not named by a text on disk yet | listed |
| Central bank | Κεντρική Τράπεζα της Κύπρου | the Central Bank of Cyprus. The Constitution set up the Issuing Bank of the Republic and allowed it to become the central bank (άρθρο 121) | Οδηγία (no kind) | listed |
| Securities | Επιτροπή Κεφαλαιαγοράς Κύπρου | the Cyprus Securities and Exchange Commission. Its law gives it the supervision of the stock exchange and of the markets in financial instruments | Οδηγία (no kind, text held) | text on disk |
| Local | αρχές τοπικής διοίκησης (δήμοι και κοινότητες) | the local authorities (the municipalities, the communities and their clusters, and the district self-government organisations): one row for all of them. The municipalities and communities in the northern part of the island, which is not under the effective control of the Republic, are not in this row | Κανονισμοί (no kind) | outside version 0 |
| Other | Αρχή Δημόσιας Εποπτείας Ελεγκτικού Επαγγέλματος (ΑΔΕΕλΕπ) | the Public Audit Oversight Authority. It oversees the auditors and may give binding directives on audit matters; it does not set accounting standards | Δεσμευτική οδηγία (no kind) | listed |

## `cz` Czechia

Areas closed: 9 of 9.

The closed lists:

- Ústava České republiky (ústavní zákon č. 1/1993 Sb., as in force from 1 January 2026), čl. 15, 54, 67, 79, 83, 91, 99 and 104 ([`cz/registers/body-census/ustava-cr.txt`](evidence.md#e-cz-registers-body-census-ustava-cr-txt)): National, Courts, Local.
- Zákon č. 222/2016 Sb., o Sbírce zákonů a mezinárodních smluv, § 2 and 4: what the Collection of Laws publishes ([`cz/registers/body-census/zakon-o-sbirce-zakonu.txt`](evidence.md#e-cz-registers-body-census-zakon-o-sbirce-zakonu-txt)): National.
- Zákon č. 35/2021 Sb., o Sbírce právních předpisů územních samosprávných celků a některých správních úřadů, § 1 ([`cz/registers/body-census/zakon-o-sbirce-pravnich-predpisu-usc.txt`](evidence.md#e-cz-registers-body-census-zakon-o-sbirce-pravnich-predpisu-usc-txt)): Regional, Local.
- Ústavní zákon č. 347/1997 Sb., o vytvoření vyšších územních samosprávných celků, čl. 1: the 14 regions ([`cz/registers/body-census/ustavni-zakon-o-vytvoreni-vusc.txt`](evidence.md#e-cz-registers-body-census-ustavni-zakon-o-vytvoreni-vusc-txt)): Regional.
- Zákon č. 129/2000 Sb., o krajích (krajské zřízení), § 1: the organs of a region ([`cz/registers/body-census/zakon-o-krajich.txt`](evidence.md#e-cz-registers-body-census-zakon-o-krajich-txt)): Regional.
- Zákon č. 131/2000 Sb., o hlavním městě Praze, § 1: the organs of the City of Prague ([`cz/registers/body-census/zakon-o-hlavnim-meste-praze.txt`](evidence.md#e-cz-registers-body-census-zakon-o-hlavnim-meste-praze-txt)): Regional.
- Zákon č. 456/2011 Sb., o Finanční správě České republiky, § 1 ([`cz/registers/body-census/zakon-o-financni-sprave.txt`](evidence.md#e-cz-registers-body-census-zakon-o-financni-sprave-txt)): Tax.
- Zákon č. 17/2012 Sb., o Celní správě České republiky, § 1 ([`cz/registers/body-census/zakon-o-celni-sprave.txt`](evidence.md#e-cz-registers-body-census-zakon-o-celni-sprave-txt)): Tax.
- Zákon č. 582/1991 Sb., o organizaci a provádění sociálního zabezpečení, § 3: the organs of social security ([`cz/registers/body-census/zakon-o-organizaci-a-provadeni-socialniho-zabezpeceni.txt`](evidence.md#e-cz-registers-body-census-zakon-o-organizaci-a-provadeni-socialniho-zabezpeceni-txt)): Social security.
- Zákon č. 6/1993 Sb., o České národní bance, § 1: the central bank and the supervisor of the financial market ([`cz/registers/body-census/zakon-o-ceske-narodni-bance.txt`](evidence.md#e-cz-registers-body-census-zakon-o-ceske-narodni-bance-txt)): Central bank, Securities.
- Zákon č. 563/1991 Sb., o účetnictví, § 36: who gives out the Czech accounting standards ([`cz/registers/body-census/zakon-o-ucetnictvi.txt`](evidence.md#e-cz-registers-body-census-zakon-o-ucetnictvi-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Poslanecká sněmovna | the Chamber of Deputies (the lower chamber of Parliament). A statute passes both chambers; it is listed here once | Ústavní zákon (no kind); Zákon (no kind); Usnesení Poslanecké sněmovny (no kind); Sdělení předsedy Poslanecké sněmovny (no kind) | listed |
| National | Senát | the Senate (the upper chamber of Parliament) | Zákonné opatření Senátu (no kind); Usnesení Senátu (no kind); Rozhodnutí předsedy Senátu o vyhlášení volby prezidenta republiky (no kind) | listed |
| National | Prezident republiky | the President of the Republic | Rozhodnutí prezidenta republiky (no kind) | listed |
| National | Vláda | the Government, with its chair, the Prime Minister | Nařízení vlády (no kind); Usnesení vlády (no kind); Rozhodnutí předsedy vlády o vyhlášení nouzového stavu (no kind) | listed |
| National | ministerstva | the ministries: one row, as the Constitution names them | Vyhláška (no kind); Sdělení (no kind) | listed |
| National | jiné ústřední správní úřady | the other central administrative authorities: one row, as the law names them | Vyhláška (no kind); Sdělení (no kind) | listed |
| National | Státní volební komise | the State Electoral Commission | Sdělení (no kind) | listed |
| National | Národní rozpočtová rada | the National Budget Council | Sdělení (no kind) | listed |
| Regional | Zastupitelstvo hlavního města Prahy (`cz-10`) | the assembly of the City of Prague (a region and a municipality at once) | Obecně závazná vyhláška (no kind) | listed |
| Regional | Rada hlavního města Prahy (`cz-10`) | the council (the executive) of the City of Prague | Nařízení hlavního města Prahy (no kind) | listed |
| Regional | Zastupitelstvo Středočeského kraje (`cz-20`) | the regional assembly of Středočeský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Středočeského kraje (`cz-20`) | the regional council (the executive) of Středočeský kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Jihočeského kraje (`cz-31`) | the regional assembly of Jihočeský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Jihočeského kraje (`cz-31`) | the regional council (the executive) of Jihočeský kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Plzeňského kraje (`cz-32`) | the regional assembly of Plzeňský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Plzeňského kraje (`cz-32`) | the regional council (the executive) of Plzeňský kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Karlovarského kraje (`cz-41`) | the regional assembly of Karlovarský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Karlovarského kraje (`cz-41`) | the regional council (the executive) of Karlovarský kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Ústeckého kraje (`cz-42`) | the regional assembly of Ústecký kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Ústeckého kraje (`cz-42`) | the regional council (the executive) of Ústecký kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Libereckého kraje (`cz-51`) | the regional assembly of Liberecký kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Libereckého kraje (`cz-51`) | the regional council (the executive) of Liberecký kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Královéhradeckého kraje (`cz-52`) | the regional assembly of Královéhradecký kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Královéhradeckého kraje (`cz-52`) | the regional council (the executive) of Královéhradecký kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Pardubického kraje (`cz-53`) | the regional assembly of Pardubický kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Pardubického kraje (`cz-53`) | the regional council (the executive) of Pardubický kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Kraje Vysočina (`cz-63`) | the regional assembly of Kraj Vysočina. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Kraje Vysočina (`cz-63`) | the regional council (the executive) of Kraj Vysočina | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Jihomoravského kraje (`cz-64`) | the regional assembly of Jihomoravský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Jihomoravského kraje (`cz-64`) | the regional council (the executive) of Jihomoravský kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Olomouckého kraje (`cz-71`) | the regional assembly of Olomoucký kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Olomouckého kraje (`cz-71`) | the regional council (the executive) of Olomoucký kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Moravskoslezského kraje (`cz-80`) | the regional assembly of Moravskoslezský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Moravskoslezského kraje (`cz-80`) | the regional council (the executive) of Moravskoslezský kraj | Nařízení kraje (no kind) | listed |
| Regional | Zastupitelstvo Zlínského kraje (`cz-72`) | the regional assembly of Zlínský kraj. It gives out generally binding ordinances within the region's own powers, not statutes: Czechia is a unitary State | Obecně závazná vyhláška kraje (no kind) | listed |
| Regional | Rada Zlínského kraje (`cz-72`) | the regional council (the executive) of Zlínský kraj | Nařízení kraje (no kind) | listed |
| Regional | správní úřady | the State administrative authorities whose legal acts the Collection of legal acts of the territorial self-governing units publishes: one row, as the law names them. They act for a part of the territory when a law lets them make rules there | Právní předpis správního úřadu (no kind) | listed |
| Courts | Ústavní soud | the Constitutional Court | Nález (no kind); Sdělení Ústavního soudu (no kind) | left to ECLI |
| Courts | Nejvyšší soud | the Supreme Court | Rozhodnutí (no kind) | left to ECLI |
| Courts | Nejvyšší správní soud | the Supreme Administrative Court | Rozhodnutí (no kind) | left to ECLI |
| Courts | vrchní, krajské a okresní soudy | the high, regional and district courts: one row, as the Constitution names them | Rozhodnutí (no kind) | left to ECLI |
| Tax | Finanční správa České republiky | the Financial Administration (the tax administration). Its organs are the General Financial Directorate, the Appellate Financial Directorate and the tax offices | Rozhodnutí o závazném posouzení (no kind) | listed |
| Tax | Celní správa České republiky | the Customs Administration | not named by a text on disk yet | listed |
| Social security | Česká správa sociálního zabezpečení | the Czech Social Security Administration. The regional social security administrations and the institute for medical assessment, which § 3 also names, are its internal units (§ 3a); the ministries that § 3 names are in the national row | not named by a text on disk yet | listed |
| Central bank | Česká národní banka | the Czech National Bank (also the supervisor of the whole financial market) | Vyhláška (no kind); Opatření obecné povahy (no kind); Úřední sdělení České národní banky (no kind) | listed |
| Accounting | Ministerstvo financí | the Ministry of Finance, as the body that gives out the Czech accounting standards. One of the ministries of the national row; here for the standards (§ 36) | České účetní standardy (no kind) | listed |
| Local | obce | the municipalities: one row for all of them | Obecně závazná vyhláška (no kind); Nařízení obce (no kind) | outside version 0 |

## `dk` Denmark

Areas closed: 9 of 9.

The closed lists:

- Danmarks Riges Grundlov (lov nr. 169 af 5. juni 1953), § 3, 12 to 14, 17, 23, 28, 48, 59, 60 and 82 ([`dk/registers/body-census/grundloven-1953.txt`](evidence.md#e-dk-registers-body-census-grundloven-1953-txt)): National, Courts, Local.
- Lovtidendeloven (lovbekendtgørelse nr. 1098 af 10. august 2016), § 2 and 4: what Lovtidende publishes ([`dk/registers/body-census/lovtidendeloven-lbk-2016-1098.txt`](evidence.md#e-dk-registers-body-census-lovtidendeloven-lbk-2016-1098-txt)): National.
- Retsplejeloven (lovbekendtgørelse nr. 1298 af 7. november 2025), § 1 and 1 a: the courts ([`dk/registers/body-census/retsplejeloven-lbk-2025-1298.txt`](evidence.md#e-dk-registers-body-census-retsplejeloven-lbk-2025-1298-txt)): Courts.
- Skatteforvaltningsloven (lovbekendtgørelse nr. 1228 af 13. oktober 2025), § 1 to 13: the tax administration and its appeal bodies ([`dk/registers/body-census/skatteforvaltningsloven-lbk-2025-1228.txt`](evidence.md#e-dk-registers-body-census-skatteforvaltningsloven-lbk-2025-1228-txt)): Tax.
- Lov om Udbetaling Danmark (lovbekendtgørelse nr. 975 af 5. november 2026), § 1 ([`dk/registers/body-census/udbetaling-danmark-lbk-2026-975.txt`](evidence.md#e-dk-registers-body-census-udbetaling-danmark-lbk-2026-975-txt)): Social security.
- Lov om Danmarks Nationalbank (lov nr. 116 af 7. april 1936), § 1 ([`dk/registers/body-census/nationalbankloven-1936.txt`](evidence.md#e-dk-registers-body-census-nationalbankloven-1936-txt)): Central bank.
- Lov om kapitalmarkeder (lovbekendtgørelse nr. 464 af 1. maj 2026), § 211: the supervisor ([`dk/registers/body-census/kapitalmarkedsloven-lbk-2026-464.txt`](evidence.md#e-dk-registers-body-census-kapitalmarkedsloven-lbk-2026-464-txt)): Securities.
- Årsregnskabsloven (lovbekendtgørelse nr. 402 af 23. marts 2026), § 136: the accounting standards ([`dk/registers/body-census/aarsregnskabsloven-lbk-2026-402.txt`](evidence.md#e-dk-registers-body-census-aarsregnskabsloven-lbk-2026-402-txt)): Accounting.
- Regionsloven (lovbekendtgørelse nr. 1031 af 10. juli 2025), § 2, 3 and 5 ([`dk/registers/body-census/regionsloven-lbk-2025-1031.txt`](evidence.md#e-dk-registers-body-census-regionsloven-lbk-2025-1031-txt)): Regional.
- Lov om Færøernes Hjemmestyre (lov nr. 137 af 23. marts 1948), § 1 and 4 ([`dk/registers/body-census/faeroernes-hjemmestyre-1948.txt`](evidence.md#e-dk-registers-body-census-faeroernes-hjemmestyre-1948-txt)): Regional.
- Lov om Grønlands Selvstyre (lov nr. 473 af 12. juni 2009), § 1 ([`dk/registers/body-census/groenlands-selvstyre-2009.txt`](evidence.md#e-dk-registers-body-census-groenlands-selvstyre-2009-txt)): Regional.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Folketinget | the Folketing (the parliament). It makes the laws together with the King (Grundlov § 3) | Lov (no kind); Forretningsorden (no kind) | listed |
| National | Kongen | the King (the head of State, who acts through the ministers) | Lov (no kind); Foreløbig lov (no kind); Kongelig anordning (no kind) | listed |
| National | ministrene | the ministers (the government), with the agencies under each ministry | Bekendtgørelse (no kind) | listed |
| Regional | regionsrådene | the regional councils of the five regions. One row for the five regions, which the act names only together: dk-81, dk-82, dk-83, dk-84 and dk-85 (Region Østdanmark takes the place of dk-84 and dk-85 from 2027). § 5: they have no tasks but those the law gives them | Styrelsesvedtægt (no kind) | listed |
| Regional | Lagtinget | the Løgting, the parliament of the Faroe Islands. The Faroe Islands have no ISO 3166-2 code under Denmark (ISO 3166-1: FO); part of the Realm, outside the EU | Lagtingslov (no kind) | listed |
| Regional | Landsstyret | the Landsstýri, the government of the Faroe Islands. No ISO 3166-2 code under Denmark (ISO 3166-1: FO) | not named by a text on disk yet | listed |
| Regional | Inatsisartut | the parliament of Greenland. Greenland has no ISO 3166-2 code under Denmark (ISO 3166-1: GL); part of the Realm, outside the EU | not named by a text on disk yet | listed |
| Regional | Naalakkersuisut | the government of Greenland. No ISO 3166-2 code under Denmark (ISO 3166-1: GL) | not named by a text on disk yet | listed |
| Courts | Højesteret | the Supreme Court | Dom (no kind); Kendelse (no kind) | left to ECLI |
| Courts | landsretterne | the two high courts (Østre Landsret and Vestre Landsret), one row as the act names them together | Dom (no kind); Kendelse (no kind) | left to ECLI |
| Courts | byretterne | the district courts, one row as the act names them together | Dom (no kind); Kendelse (no kind) | left to ECLI |
| Courts | Sø- og Handelsretten | the Maritime and Commercial High Court | Dom (no kind); Kendelse (no kind) | left to ECLI |
| Courts | Tinglysningsretten | the Land Registration Court | Kendelse (no kind) | left to ECLI |
| Courts | Den Særlige Klageret | the Special Court of Indictment and Revision (reopening of criminal cases, discipline of judges) | Kendelse (no kind) | left to ECLI |
| Courts | Rigsretten | the Court of Impeachment (cases against ministers) | not named by a text on disk yet | left to ECLI |
| Tax | told- og skatteforvaltningen | the tax and customs administration of the Ministry of Taxation (its agencies, Skattestyrelsen and Toldstyrelsen among them) | Bindende svar (no kind) | listed |
| Tax | Skatterådet | the Tax Council (binding rulings in matters of principle) | Bindende svar (no kind) | listed |
| Tax | Landsskatteretten | the National Tax Tribunal (the highest administrative appeal body in tax matters) | Afgørelse (no kind) | listed |
| Tax | skatteankenævn, vurderingsankenævn og motorankenævn | the local tax, valuation and motor appeal boards, one row as the act names them together. Their secretariat, Skatteankeforvaltningen, decides some appeals itself | not named by a text on disk yet | listed |
| Social security | Udbetaling Danmark | Payment Denmark (it pays out pensions, family and housing benefits), run with the help of ATP | not named by a text on disk yet | listed |
| Central bank | Danmarks Nationalbank | the central bank of Denmark | not named by a text on disk yet | listed |
| Securities | Finanstilsynet | the Danish Financial Supervisory Authority | Regler (no kind) | listed |
| Accounting | Erhvervsstyrelsen | the Danish Business Authority. It may let one or more independent organisations draw up the standards (§ 136 stk. 2) | Standard (no kind); Regler (no kind) | listed |
| Local | kommunerne | the municipalities: one row for all of them | Anordning (af stedlige myndigheder) (no kind) | outside version 0 |
| Other | Ankestyrelsen | the National Social Appeals Board | Afgørelse (no kind) | listed |

## `ee` Estonia

Areas closed: 9 of 9.

The closed lists:

- Eesti Vabariigi põhiseadus (the Constitution), §§ 56, 59, 77, 78, 86, 87, 94, 111, 148, 149 and 155 ([`ee/registers/body-census/ps-pohiseadus.txt`](evidence.md#e-ee-registers-body-census-ps-pohiseadus-txt)): National, Courts, Central bank, Local.
- Riigi Teataja seadus, §§ 2 and 3: the acts the official journal publishes, by the body that gives each ([`ee/registers/body-census/rts-riigi-teataja-seadus.txt`](evidence.md#e-ee-registers-body-census-rts-riigi-teataja-seadus-txt)): National.
- Kohtute seadus, § 7: the court institutions ([`ee/registers/body-census/ks-kohtute-seadus.txt`](evidence.md#e-ee-registers-body-census-ks-kohtute-seadus-txt)): Courts.
- Vabariigi Valitsuse seadus, § 65 and § 67: the boards in the area of the Ministry of Finance and of the Ministry of Social Affairs ([`ee/registers/body-census/vvs-vabariigi-valitsuse-seadus.txt`](evidence.md#e-ee-registers-body-census-vvs-vabariigi-valitsuse-seadus-txt)): Tax, Social security.
- Finantsinspektsiooni seadus, §§ 2 and 4: the Financial Supervision Authority and the laws whose markets it supervises ([`ee/registers/body-census/fis-finantsinspektsiooni-seadus.txt`](evidence.md#e-ee-registers-body-census-fis-finantsinspektsiooni-seadus-txt)): Securities.
- Raamatupidamise seadus, §§ 32 and 34: the Accounting Standards Board and its guidelines ([`ee/registers/body-census/rps-raamatupidamise-seadus.txt`](evidence.md#e-ee-registers-body-census-rps-raamatupidamise-seadus-txt)): Accounting.
- Kohaliku omavalitsuse korralduse seadus: the regulations of the council and the government of each rural municipality and city ([`ee/registers/body-census/koks-kohaliku-omavalitsuse-korralduse-seadus.txt`](evidence.md#e-ee-registers-body-census-koks-kohaliku-omavalitsuse-korralduse-seadus-txt)): Local.
- No body in the area Regional: The Constitution makes Estonia a unitary State whose administrative division a law sets; no region has a legislature or a power to make rules of its own ([`ee/registers/body-census/ps-pohiseadus.txt`](evidence.md#e-ee-registers-body-census-ps-pohiseadus-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | rahvas (rahvahääletusel) | the people, voting in a referendum | Rahvahääletuse otsus (no kind); Põhiseadus (no kind, text held) | text on disk |
| National | Riigikogu | the Riigikogu (the parliament) | Seadus (no kind, text held); Riigikogu otsus (no kind); Riigikogu avaldus (no kind); Riigikogu deklaratsioon (no kind); Riigikogu pöördumine (no kind); Riigikogu juhatuse otsus (no kind) | text on disk |
| National | Vabariigi President | the President of the Republic | Seadlus (no kind); Vabariigi Presidendi otsus (no kind); Vabariigi Presidendi käskkiri (no kind) | listed |
| National | Vabariigi Valitsus | the Government of the Republic, the Prime Minister and each minister. The Constitution gives the Government its regulations and orders, and each minister his own regulations and directives (§ 94); the Prime Minister's orders are in Riigi Teataja seadus | Vabariigi Valitsuse määrus (no kind); Vabariigi Valitsuse korraldus (no kind); Ministri määrus (no kind); Ministri käskkiri (no kind); Peaministri korraldus (no kind) | listed |
| National | Kaitseväe juhataja | the Commander of the Defence Forces | Otsus (no kind) | listed |
| National | Vabariigi Valimiskomisjon | the National Electoral Committee | Vabariigi Valimiskomisjoni otsus (no kind) | listed |
| Courts | Riigikohus | the Supreme Court, also the court of constitutional review | Riigikohtu lahend (no kind) | left to ECLI |
| Courts | ringkonnakohtud | the circuit courts of appeal, one row as the Constitution names them | Kohtulahend (no kind) | left to ECLI |
| Courts | maa- ja linnakohtud | the county and city courts of first instance, one row as the Constitution names them. Kohtute seadus names only county courts (maakohus) today | Kohtulahend (no kind) | left to ECLI |
| Courts | halduskohtud | the administrative courts of first instance, one row as the Constitution names them | Kohtulahend (no kind) | left to ECLI |
| Tax | Maksu- ja Tolliamet | the Tax and Customs Board | not named by a text on disk yet | listed |
| Social security | Sotsiaalkindlustusamet | the Social Insurance Board | not named by a text on disk yet | listed |
| Central bank | Eesti Pank | the Bank of Estonia, the central bank | Eesti Panga presidendi määrus (no kind); Eesti Panga Nõukogu otsus (no kind) | listed |
| Securities | Finantsinspektsioon | the Financial Supervision Authority, which also supervises the securities market. An autonomous agency at Eesti Pank; the rules it needs are given as regulations of the President of Eesti Pank | Soovituslik juhend (no kind) | listed |
| Accounting | Raamatupidamise Toimkond | the Accounting Standards Board. It drafts each guideline; the minister responsible sets it by regulation (Raamatupidamise seadus, § 34 lõige 4) | Raamatupidamise Toimkonna juhend (no kind) | listed |
| Local | kohaliku omavalitsuse üksused (vallad ja linnad) | the local authorities (rural municipalities and cities): one row for all of them | Kohaliku omavalitsuse määrus (no kind) | outside version 0 |

## `fi` Finland

Areas closed: 9 of 9.

The closed lists:

- Suomen perustuslaki 731/1999 (consolidated with 817/2018), 3, 80, 91, 98, 101, 120 and 121 §§ ([`fi/registers/body-census/perustuslaki-1999-731.txt`](evidence.md#e-fi-registers-body-census-perustuslaki-1999-731-txt)): National, Regional, Courts, Central bank, Local.
- Laki Suomen säädöskokoelmasta 188/2000 (consolidated with 1033/2024), 2 and 5 §§ ([`fi/registers/body-census/saadoskokoelmalaki-2000-188.txt`](evidence.md#e-fi-registers-body-census-saadoskokoelmalaki-2000-188-txt)): National.
- Tuomioistuinlaki 673/2016 (consolidated with 314/2026), 1 luku 2 §: the courts ([`fi/registers/body-census/tuomioistuinlaki-2016-673.txt`](evidence.md#e-fi-registers-body-census-tuomioistuinlaki-2016-673-txt)): Courts.
- Laki Verohallinnosta 503/2010 (consolidated with 385/2025), 1 and 3 §§ ([`fi/registers/body-census/laki-verohallinnosta-2010-503.txt`](evidence.md#e-fi-registers-body-census-laki-verohallinnosta-2010-503-txt)): Tax.
- Tullilaki 304/2016 (consolidated with 640/2026), 1 luku: the customs authority ([`fi/registers/body-census/tullilaki-2016-304.txt`](evidence.md#e-fi-registers-body-census-tullilaki-2016-304-txt)): Tax.
- Laki Kansaneläkelaitoksesta 731/2001 (consolidated with 1057/2025), 1 § ([`fi/registers/body-census/laki-kansanelakelaitoksesta-2001-731.txt`](evidence.md#e-fi-registers-body-census-laki-kansanelakelaitoksesta-2001-731-txt)): Social security.
- Laki Finanssivalvonnasta 878/2008 (consolidated with 782/2026), 2 § ([`fi/registers/body-census/laki-finanssivalvonnasta-2008-878.txt`](evidence.md#e-fi-registers-body-census-laki-finanssivalvonnasta-2008-878-txt)): Securities.
- Kirjanpitolaki 1336/1997 (consolidated with 555/2026), 8 luku 1 and 2 §§ ([`fi/registers/body-census/kirjanpitolaki-1997-1336.txt`](evidence.md#e-fi-registers-body-census-kirjanpitolaki-1997-1336-txt)): Accounting.
- Självstyrelselag för Åland 1144/1991 (consolidated with 911/2020), 3, 20 and 21 §§ ([`fi/registers/body-census/sjalvstyrelselag-for-aland-1991-1144.txt`](evidence.md#e-fi-registers-body-census-sjalvstyrelselag-for-aland-1991-1144-txt)): Regional.
- Laki hyvinvointialueesta 611/2021 (consolidated with 411/2026), 1 and 2 §§ ([`fi/registers/body-census/laki-hyvinvointialueesta-2021-611.txt`](evidence.md#e-fi-registers-body-census-laki-hyvinvointialueesta-2021-611-txt)): Regional.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Eduskunta | the Parliament | Laki (no kind); Eduskunnan työjärjestys (no kind); Valtion talousarvio (no kind) | listed |
| National | Tasavallan presidentti | the President of the Republic | Tasavallan presidentin asetus (no kind) | listed |
| National | Valtioneuvosto | the Government (the Council of State) | Valtioneuvoston asetus (no kind) | listed |
| National | ministeriöt | the ministries, one row for all of them | Ministeriön asetus (no kind) | listed |
| National | muu viranomainen | the other authorities that a law empowers to give out legal rules, one row for all of them as the Constitution names them together. It gives out määräykset when a law empowers it (perustuslaki 80 §); each publishes them in its own collection | Määräys (no kind) | listed |
| Regional | Ålands lagting (`fi-01`) | the Parliament of Åland | Landskapslag (no kind) | listed |
| Regional | Ålands landskapsregering (`fi-01`) | the Government of Åland | Landskapsförordning (no kind) | listed |
| Regional | hyvinvointialueet | the wellbeing services counties (health, social services and rescue, from 2023), one row as the act names them together. The 21 counties follow the regions (ISO 3166-2 fi-02 to fi-19), with Uusimaa (fi-18) split into four and the City of Helsinki keeping these tasks itself; Åland has none | Hallintosääntö (no kind) | listed |
| Regional | saamelaisten itsehallinto saamelaisten kotiseutualueella | the Sámi self-government on language and culture in the Sámi homeland (the Sámi Parliament). The act that sets up the Sámi Parliament is not on disk; no text on disk names rules it gives out | not named by a text on disk yet | listed |
| Courts | korkein oikeus | the Supreme Court | Ratkaisu (no kind) | left to ECLI |
| Courts | hovioikeudet | the courts of appeal, one row as the act names them together | Ratkaisu (no kind) | left to ECLI |
| Courts | käräjäoikeudet | the district courts, one row as the act names them together | Ratkaisu (no kind) | left to ECLI |
| Courts | korkein hallinto-oikeus | the Supreme Administrative Court (tax cases among its work) | Ratkaisu (no kind) | left to ECLI |
| Courts | hallinto-oikeudet | the administrative courts, one row as the act names them together (the Åland Administrative Court among them) | Ratkaisu (no kind) | left to ECLI |
| Courts | markkinaoikeus | the Market Court | Ratkaisu (no kind) | left to ECLI |
| Courts | työtuomioistuin | the Labour Court | Ratkaisu (no kind) | left to ECLI |
| Courts | vakuutusoikeus | the Insurance Court (the highest instance in social security cases) | Ratkaisu (no kind) | left to ECLI |
| Courts | valtakunnanoikeus | the High Court of Impeachment (charges against ministers and the highest officials) | not named by a text on disk yet | left to ECLI |
| Tax | Verohallinto | the Finnish Tax Administration. It gives out määräykset when a law empowers it (perustuslaki 80 §) | Määräys (no kind) | listed |
| Tax | keskusverolautakunta | the Central Tax Board (binding advance rulings). A board within the Tax Administration; the tax rectification board sits beside it | Ennakkoratkaisu (no kind) | listed |
| Tax | Tulli | Finnish Customs. It gives out määräykset when a law empowers it (perustuslaki 80 §) | Määräys (no kind) | listed |
| Social security | Kansaneläkelaitos (Kela) | the Social Insurance Institution of Finland | not named by a text on disk yet | listed |
| Central bank | Suomen Pankki | the Bank of Finland | not named by a text on disk yet | listed |
| Securities | Finanssivalvonta | the Financial Supervisory Authority (it works in connection with the Bank of Finland) | Määräys (no kind) | listed |
| Accounting | kirjanpitolautakunta | the Accounting Board (set up by the Ministry of Economic Affairs and Employment) | Ohje (no kind); Lausunto (no kind) | listed |
| Local | kunnat | the municipalities: one row for all of them | not named by a text on disk yet | outside version 0 |

## `fr` France

Areas closed: 9 of 9.

The closed lists:

- Constitution du 4 octobre 1958 (in force, up to date with the revision of 8 March 2024), Titres II to V, VII to XI bis, XII and XIII ([`fr/registers/body-census/constitution-1958-en-vigueur.txt`](evidence.md#e-fr-registers-body-census-constitution-1958-en-vigueur-txt)): National, Regional, Courts, Local.
- Code des relations entre le public et l'administration, art. L221-9: what the Journal officiel publishes ([`fr/registers/body-census/code-relations-public-administration-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-relations-public-administration-legi-2026-11-08-txt)): National.
- Code de l'organisation judiciaire: the judicial courts (art. L261-1, the other courts of special jurisdiction) ([`fr/registers/body-census/code-organisation-judiciaire-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-organisation-judiciaire-legi-2026-11-08-txt)): Courts.
- Code de justice administrative, art. L1: the administrative courts ([`fr/registers/body-census/code-justice-administrative-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-justice-administrative-legi-2026-11-08-txt)): Courts.
- Code des juridictions financières: the Cour des comptes, the regional and territorial audit chambers, the Cour d'appel financière ([`fr/registers/body-census/code-juridictions-financieres-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-juridictions-financieres-legi-2026-11-08-txt)): Courts.
- Loi du 24 mai 1872 relative au Tribunal des conflits, art. 1 ([`fr/registers/body-census/loi-1872-05-24-tribunal-des-conflits-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-loi-1872-05-24-tribunal-des-conflits-legi-2026-11-08-txt)): Courts.
- Décret n° 2008-310 du 3 avril 2008, art. 1: the direction générale des finances publiques ([`fr/registers/body-census/decret-2008-310-dgfip-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-decret-2008-310-dgfip-legi-2026-11-08-txt)): Tax.
- Décret n° 2007-1664 du 26 novembre 2007, art. 1: the direction générale des douanes et droits indirects ([`fr/registers/body-census/decret-2007-1664-dgddi-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-decret-2007-1664-dgddi-legi-2026-11-08-txt)): Tax.
- Code de la sécurité sociale, livre II, titres I and II: the local, regional and national bodies of the régime général ([`fr/registers/body-census/code-securite-sociale-partie-legislative-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-securite-sociale-partie-legislative-legi-2026-11-08-txt)): Social security.
- Code monétaire et financier, artt. L141-1 (the Banque de France) and L621-1 (the Autorité des marchés financiers) ([`fr/registers/body-census/code-monetaire-et-financier-partie-legislative-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-code-monetaire-et-financier-partie-legislative-legi-2026-11-08-txt)): Central bank, Securities.
- Ordonnance n° 2009-79 du 22 janvier 2009 créant l'Autorité des normes comptables, art. 1 ([`fr/registers/body-census/ordonnance-2009-79-anc-legi-2026-11-08.txt`](evidence.md#e-fr-registers-body-census-ordonnance-2009-79-anc-legi-2026-11-08-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Le Président de la République | the President of the Republic | Décret du Président de la République (`decret`) | **done** |
| National | Le Gouvernement | the Government, with the Prime Minister and each minister. The Prime Minister holds the power to make regulations (Article 21) and signs the décrets; a minister signs the arrêtés | Ordonnance (`ordonnance`); Décret (`decret`); Arrêté (`arrete`) | **done** |
| National | Le Parlement | the Parliament (the Assemblée nationale and the Sénat): it votes the law | Loi (`loi`); Loi organique (`loi-organique`); Loi de finances (`loi`); Loi de financement de la sécurité sociale (`loi`); Loi de programmation (`loi`); Loi constitutionnelle (`loi-constit`) | **done** |
| National | L'Assemblée nationale | the National Assembly | Règlement (no kind); Résolution (no kind); Résolution européenne (no kind); Avis motivé (principe de subsidiarité) (no kind) | listed |
| National | Le Sénat | the Senate | Règlement (no kind); Résolution (no kind); Résolution européenne (no kind); Avis motivé (principe de subsidiarité) (no kind) | listed |
| National | Le Conseil supérieur de la magistrature | the High Council of the Judiciary. Titre VIII (the judicial authority) sets it up; it is not a court | Avis (no kind) | listed |
| National | Le Conseil économique, social et environnemental | the Economic, Social and Environmental Council | Avis (no kind) | listed |
| National | Le Défenseur des droits | the Defender of Rights | not named by a text on disk yet | listed |
| Regional | la Guadeloupe (`fr-971`) | Guadeloupe, an overseas département and région (Article 73): it may adapt the laws and, when empowered, set rules of its own. The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | la Guyane (`fr-973`) | French Guiana, an overseas département and région (Article 73): it may adapt the laws and, when empowered, set rules of its own. The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | la Martinique (`fr-972`) | Martinique, an overseas département and région (Article 73): it may adapt the laws and, when empowered, set rules of its own. The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | La Réunion (`fr-974`) | Réunion, an overseas département and région (Article 73): it may adapt the laws and, when empowered, set rules of its own. The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | Mayotte (`fr-976`) | Mayotte, an overseas département and région (Article 73): it may adapt the laws and, when empowered, set rules of its own. The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | Saint Barthélemy (`fr-bl`) | Saint Barthélemy, an overseas collectivité with its own statute (Article 74). The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | Saint-Martin (`fr-mf`) | Saint Martin, an overseas collectivité with its own statute (Article 74). The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | Saint-Pierre-et-Miquelon (`fr-pm`) | Saint Pierre and Miquelon, an overseas collectivité with its own statute (Article 74). The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | les îles Wallis et Futuna (`fr-wf`) | Wallis and Futuna, an overseas collectivité with its own statute (Article 74). The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | la Polynésie française (`fr-pf`) | French Polynesia, an overseas collectivité with its own statute (Article 74). The Constitution names the collectivité, not its organs: one row at that grain | Délibération (no kind) | listed |
| Regional | la Nouvelle-Calédonie (`fr-nc`) | New Caledonia, under the transitional Titre XIII. The Constitution names its assemblée délibérante and lets some of its acts go to the Conseil constitutionnel before they are published | Délibération (no kind); Acte de l'assemblée délibérante de la Nouvelle-Calédonie (no kind) | listed |
| Courts | Le Conseil constitutionnel | the Constitutional Council | Décision (no kind); Avis (no kind) | left to ECLI |
| Courts | La Haute Cour | the High Court: the Parliament sitting to remove the President from office | Décision (no kind) | left to ECLI |
| Courts | La Cour de justice de la République | the Court of Justice of the Republic (it tries members of the Government) | not named by a text on disk yet | left to ECLI |
| Courts | le Tribunal des conflits | the Jurisdiction Disputes Tribunal (between the judicial and the administrative courts) | Décision (no kind) | left to ECLI |
| Courts | la Cour de cassation | the Court of Cassation | Arrêt (no kind); Avis (no kind) | left to ECLI |
| Courts | la cour d'appel | the courts of appeal, one row as the code names them | Décision (no kind) | left to ECLI |
| Courts | le tribunal judiciaire | the courts of first instance (in criminal matters, the tribunal correctionnel and the tribunal de police), one row as the code names them | Décision (no kind) | left to ECLI |
| Courts | la cour d'assises | the assize courts, at first instance and on appeal | Décision (no kind) | left to ECLI |
| Courts | les juridictions des mineurs | the juvenile courts (the tribunal pour enfants, the juge des enfants, the cour d'assises des mineurs), one row as the code names them | Décision (no kind) | left to ECLI |
| Courts | le tribunal de commerce | the commercial courts. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | le tribunal maritime | the maritime courts. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | le juge de l'expropriation | the expropriation judges. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | les juridictions des forces armées | the courts of the armed forces. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | le tribunal d'application des peines | the sentence-enforcement courts. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | le tribunal paritaire des baux ruraux | the agricultural lease courts. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | le conseil de prud'hommes | the labour courts. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | les prud'homies de pêche | the fishermen's tribunals of the Mediterranean coast. One of the other courts of special jurisdiction that art. L261-1 lists | Décision (no kind) | left to ECLI |
| Courts | les juridictions et commissions placées auprès de la Cour de cassation | the courts and boards attached to the Court of Cassation (the review court for criminal cases among them), one row as the code names them | not named by a text on disk yet | left to ECLI |
| Courts | le Conseil d'Etat | the Council of State: the highest administrative court, and the Government's adviser on draft laws and decrees | Décision (no kind); Avis (no kind) | left to ECLI |
| Courts | les tribunaux administratifs et les cours administratives d'appel | the administrative courts and the administrative courts of appeal, one row as the code names them | Jugement (no kind); Arrêt (no kind) | left to ECLI |
| Courts | les autres juridictions administratives | the specialised administrative courts, which the code names only in these general words | not named by a text on disk yet | left to ECLI |
| Courts | la Cour des comptes | the Court of Audit | Arrêt (no kind) | left to ECLI |
| Courts | les chambres régionales et territoriales des comptes | the regional and territorial audit chambers, one row as the code names them | Arrêt (no kind) | left to ECLI |
| Courts | la Cour d'appel financière | the Financial Court of Appeal | not named by a text on disk yet | left to ECLI |
| Tax | la direction générale des finances publiques | the Directorate General of Public Finances (the tax administration) | Instruction (Bulletin officiel des finances publiques-impôts) (`fr:bofip-849`, named by a rule from an official list) | **done** |
| Tax | la direction générale des douanes et droits indirects | the Directorate General of Customs and Excise | Instruction (Bulletin officiel des douanes) (`dgddi-bod`) | **done** |
| Social security | la Caisse nationale de l'assurance maladie | the National Health Insurance Fund. Its circulaires have no kind yet (lexpin-master, 19 December 2026): as of 20 octobre 2026, the day its page of circulaires prints, the application that serves them is stopped for maintenance, and a copy is sent on request by e-mail. That is a closed service, not a rule of the body: the kind waits for a text held. | Circulaire (no kind) | listed |
| Social security | la Caisse nationale d'assurance vieillesse | the National Old-Age Insurance Fund. Its circulaires to the pension funds: one series a year, keyed by the number, the year being the part that is the year of the circulaire's day, two digits as 19YY (lexpin-master, 19 December 2026). Each PDF held prints its «Référence», the number of its file name. The site's own page id is not the key, and its lettres ministérielles are not of this kind. | Circulaire (`cnav-circulaire`) | **done** |
| Social security | la Caisse nationale des allocations familiales | the National Family Allowance Fund | Instruction au réseau (`cnaf-instruction`) | **done** |
| Social security | la Caisse nationale de solidarité pour l'autonomie | the National Solidarity Fund for Autonomy | Décision du directeur (`cnsa-decision`) | **done** |
| Social security | l'Agence centrale des organismes de sécurité sociale | the Central Agency of Social Security Bodies (it heads the network of the Urssaf, which collect the contributions). Its lettres circulaires to the Urssaf: one series a year, each keyed by the number it prints, a later text of one number with a hyphen (lexpin-master, 19 December 2026). All 2,027 that the Urssaf's own list counts print their number, each the one its file name gives; 15 were read by OCR. Its letters name it «Urssaf Caisse nationale - Acoss»; the kind keeps the code's name. | Lettre circulaire (`acoss-lettre-circulaire`) | **done** |
| Social security | les organismes locaux et régionaux | the local and regional social security bodies (the primary health insurance funds, the family allowance funds, the Urssaf, the regional pension funds): one row as the code names them. No kind yet. Each fund's règlement intérieur (L217-1) follows the State's model, annexed to the arrêté of 19 June 1947; LEGI holds the arrêtés that change the model (NOR SPSS9300551A, of 23 February 1993), not that arrêté itself. Each CAF publishes a règlement intérieur d'action sociale that prints no number; the CPAM, CARSAT, URSSAF and CGSS are not checked yet. Mayotte's fund is under the ordonnance n° 96-1122, not this code, so this row does not list it | Décision individuelle (not published by its body, outside version 0); Rescrit (not published by its body, outside version 0); Délégation de signature (no kind); Règlement intérieur d'action sociale (no kind, text held) | text on disk |
| Central bank | la Banque de France | the Bank of France. Its Registre officiel is the Banque's own list of its acts, in seven sub-collections; four series number their acts by year and share their numbers, so each has a kind, read from the heading's words (lexpin-master, 19 December 2026). The Journal officiel published nine decisions of the Banque (1994 to 2023), keyed in `bdf-decision`. The adjudications in the Registre are tables of the State's bond auctions, no act | Arrêté du Conseil général (`bdf-arrete`); Décision réglementaire (`bdf-decision-reglementaire`); Circulaire (`bdf-circulaire`); Décision du Gouverneur prise dans le cadre du SEBC (`bdf-decision`); Délégation de pouvoirs et de signature (no kind); Décision (listes, nominations, désignations, règlements intérieurs) (no kind); Recommandation (no kind) | kind for some |
| Securities | l'Autorité des marchés financiers | the Financial Markets Authority. Its commission des sanctions decides in one case, after a rapporteur and a hearing (art. L621-15); among its twelve members are two of the Conseil d'Etat and two of the Cour de cassation, and its president is one of them (art. L621-2); its decisions go to the courts on appeal (art. L621-30). So its decisions, and the agreements it homologates (art. L621-14-1), are decisions of a judicial nature by a body that is no court: outside version 0 (clause 1). Both are published | Règlement général (no kind); Instruction, position, recommandation (doctrine) (`amf-doc`); Décision (du collège ou du président) (`amf-decision`); Décision de la commission des sanctions (a decision of a judicial nature, outside version 0); Accord de composition administrative, homologué (a decision of a judicial nature, outside version 0) | kind for some |
| Accounting | l'Autorité des normes comptables (ANC) | the Accounting Standards Authority. Its regulations take effect once the ministers approve them by arrêté and the Journal officiel publishes them (art. 4) | Règlement (`anc-reglement`); Avis (`anc-avis`) | **done** |
| Local | les communes, les départements, les régions, les collectivités à statut particulier | the local authorities: the communes, the départements, the régions and the collectivités with a special status (Corsica among them): one row for all of them. Article 72 names them in one list and gives each the same power to make rules for its own tasks; no région makes law, so the régions are here and not regional rows | Délibération (no kind) | outside version 0 |
| Other | l'Autorité de contrôle prudentiel et de résolution | the Prudential Supervision and Resolution Authority (banks and insurers). Its commission des sanctions decides in one case, after a hearing (art. L612-38); of its six members, two are of the Conseil d'Etat and one of the Cour de cassation, and one of the Conseil d'Etat's presides (art. L612-9); its decisions go to the Conseil d'Etat (art. L612-16). So its decisions are decisions of a judicial nature by a body that is no court: outside version 0 (clause 1), as the AMF's. They are published. The decisions in the Journal officiel of the Autorité de contrôle des assurances et des mutuelles, the body before it, have no kind yet: the census lists today's bodies | Instruction (`acpr-instruction`); Décision (du collège de supervision, du président, du secrétaire général, du collège de résolution) (`acpr-decision`); Recommandation (`acpr-recommandation`); Position (`acpr-position`); Notice (no kind); Ligne directrice (no kind); Principe d'application sectoriel (no kind); Avis (no kind); Liste (no kind); Décision de la commission des sanctions (a decision of a judicial nature, outside version 0) | kind for some |

Kinds of the register that no body gives out (no body is named for them, so none is counted):

- Décret-loi (`decret-loi`): A décret-loi was a decree of the Government of the Third Republic with the force of a law, made under a law that let it act in the domain of the law. The State's legal database records 40, from 12 February 1924 to 15 May 1940; no body of the Constitution of 1958 makes one. ([`fr/registers/act-kinds/legi-facts-2026-11-08.txt`](evidence.md#e-fr-registers-act-kinds-legi-facts-2026-11-08-txt)).

## `de` Germany

Areas closed: 9 of 9.

The closed lists:

- Grundgesetz für die Bundesrepublik Deutschland (as last amended on 22 March 2025): chapters III to VI, Art. 28, 80, 82, 88, 92 to 96 and 114 ([`de/registers/body-census/gg-bjnr000010949.txt`](evidence.md#e-de-registers-body-census-gg-bjnr000010949-txt)): National, Regional, Courts, Central bank, Local.
- Verkündungs- und Bekanntmachungsgesetz, § 1: what the Bundesgesetzblatt promulgates and the Bundesanzeiger publishes ([`de/registers/body-census/vkbkmg-bjnr275210022.txt`](evidence.md#e-de-registers-body-census-vkbkmg-bjnr275210022-txt)): National.
- Finanzverwaltungsgesetz, §§ 1 and 2: the federal and the Länder finance authorities ([`de/registers/body-census/fvg-bjnr014270971.txt`](evidence.md#e-de-registers-body-census-fvg-bjnr014270971-txt)): Tax.
- Bundesbankgesetz, § 3: the Deutsche Bundesbank as the central bank ([`de/registers/body-census/bbankg-bjnr007450957.txt`](evidence.md#e-de-registers-body-census-bbankg-bjnr007450957-txt)): Central bank.
- Finanzdienstleistungsaufsichtsgesetz, § 1: the Bundesanstalt für Finanzdienstleistungsaufsicht ([`de/registers/body-census/findag-bjnr131010002.txt`](evidence.md#e-de-registers-body-census-findag-bjnr131010002-txt)): Securities.
- Sozialgesetzbuch, Erstes Buch, §§ 19 to 23: the carriers of each branch of social insurance ([`de/registers/body-census/sgb-1-bjnr030150975.txt`](evidence.md#e-de-registers-body-census-sgb-1-bjnr030150975-txt)): Social security.
- Sozialgesetzbuch, Viertes Buch, §§ 1, 28b and 34: the carriers, and the central bodies that set joint principles ([`de/registers/body-census/sgb-4-bjnr138450976.txt`](evidence.md#e-de-registers-body-census-sgb-4-bjnr138450976-txt)): Social security.
- Handelsgesetzbuch, §§ 342q and 342r: the private accounting standards body and the Rechnungslegungsbeirat ([`de/registers/body-census/hgb-bjnr002190897.txt`](evidence.md#e-de-registers-body-census-hgb-bjnr002190897-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Bundestag | the Federal Parliament | Bundesgesetz (`bgbl-1`); Bundesgesetz zu einem Vertrag (Gesetz zu dem Vertrag) (`bgbl-2`); Bundesgesetz (before 1951, in the gazette with no Part) (`bgbl`); Geschäftsordnung (no kind) | kind for some |
| National | Bundesrat | the Federal Council, through which the Länder take part in federal law-making | Geschäftsordnung (no kind) | listed |
| National | Gemeinsamer Ausschuß | the Joint Committee of the Bundestag and the Bundesrat. It makes laws only in a state of defence, when the Bundestag cannot meet (Art. 115e) | Gesetz des Gemeinsamen Ausschusses (no kind) | listed |
| National | Bundespräsident | the Federal President. The Federal President also signs every federal law into force (Art. 82) | Anordnung (no kind); Verfügung (no kind) | listed |
| National | Bundesregierung | the Federal Government, with the Federal Chancellor and each Federal Minister. A Federal Minister gives out Rechtsverordnungen too (Art. 80); the Federal Ministry of Finance has its own row under Tax | Rechtsverordnung (`bgbl-1`); Rechtsverordnung (in the Bundesanzeiger, before 2012) (`banz`); Rechtsverordnung (in the official part of the Bundesanzeiger, from 2012) (`banz-at`); allgemeine Verwaltungsvorschriften (no kind); Geschäftsordnung (no kind); amtliche Bekanntmachung (no kind) | kind for some |
| Regional | die Volksvertretung des Landes Baden-Württemberg (`de-bw`) | the parliament of Baden-Württemberg. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Baden-Württemberg) (`de-bw`) | the government of Baden-Württemberg. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Bayern (`de-by`) | the parliament of Bayern. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Bayern) (`de-by`) | the government of Bayern. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Berlin (`de-be`) | the parliament of Berlin. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Berlin) (`de-be`) | the government of Berlin. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Brandenburg (`de-bb`) | the parliament of Brandenburg. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Brandenburg) (`de-bb`) | the government of Brandenburg. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Bremen (`de-hb`) | the parliament of Bremen. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Bremen) (`de-hb`) | the government of Bremen. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Hamburg (`de-hh`) | the parliament of Hamburg. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Hamburg) (`de-hh`) | the government of Hamburg. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Hessen (`de-he`) | the parliament of Hessen. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Hessen) (`de-he`) | the government of Hessen. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Mecklenburg-Vorpommern (`de-mv`) | the parliament of Mecklenburg-Vorpommern. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Mecklenburg-Vorpommern) (`de-mv`) | the government of Mecklenburg-Vorpommern. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Niedersachsen (`de-ni`) | the parliament of Niedersachsen. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Niedersachsen) (`de-ni`) | the government of Niedersachsen. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Nordrhein-Westfalen (`de-nw`) | the parliament of Nordrhein-Westfalen. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Nordrhein-Westfalen) (`de-nw`) | the government of Nordrhein-Westfalen. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Rheinland-Pfalz (`de-rp`) | the parliament of Rheinland-Pfalz. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Rheinland-Pfalz) (`de-rp`) | the government of Rheinland-Pfalz. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Saarland (`de-sl`) | the parliament of Saarland. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Saarland) (`de-sl`) | the government of Saarland. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Sachsen (`de-sn`) | the parliament of Sachsen. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Sachsen) (`de-sn`) | the government of Sachsen. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Sachsen-Anhalt (`de-st`) | the parliament of Sachsen-Anhalt. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Sachsen-Anhalt) (`de-st`) | the government of Sachsen-Anhalt. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Schleswig-Holstein (`de-sh`) | the parliament of Schleswig-Holstein. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Schleswig-Holstein) (`de-sh`) | the government of Schleswig-Holstein. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Regional | die Volksvertretung des Landes Thüringen (`de-th`) | the parliament of Thüringen. The Grundgesetz names the Land in its preamble and asks for its parliament in general words; the Land's own constitution gives the parliament its name (Landtag, Bürgerschaft, Abgeordnetenhaus) | Landesgesetz (no kind) | listed |
| Regional | die Landesregierung (Thüringen) (`de-th`) | the government of Thüringen. The Grundgesetz names the Land in its preamble and its government in general words; the Land's own constitution gives the government its name (Landesregierung, Staatsregierung, Senat) | Rechtsverordnung (no kind) | listed |
| Courts | Bundesverfassungsgericht | the Federal Constitutional Court | Entscheidung (no kind); Geschäftsordnung (no kind) | left to ECLI |
| Courts | Bundesgerichtshof | the Federal Court of Justice (civil and criminal cases) | not named by a text on disk yet | left to ECLI |
| Courts | Bundesverwaltungsgericht | the Federal Administrative Court | not named by a text on disk yet | left to ECLI |
| Courts | Bundesfinanzhof | the Federal Fiscal Court (tax and customs cases) | not named by a text on disk yet | left to ECLI |
| Courts | Bundesarbeitsgericht | the Federal Labour Court | not named by a text on disk yet | left to ECLI |
| Courts | Bundessozialgericht | the Federal Social Court | not named by a text on disk yet | left to ECLI |
| Courts | Gemeinsamer Senat | the Joint Panel of the five supreme federal courts, which keeps their case law uniform | not named by a text on disk yet | left to ECLI |
| Courts | ein Bundesgericht für Angelegenheiten des gewerblichen Rechtsschutzes | the federal court for industrial property (patents, trade marks). The Grundgesetz names it in general words; the Federation set it up as the Bundespatentgericht | not named by a text on disk yet | left to ECLI |
| Courts | Wehrstrafgerichte | the military criminal courts. The Grundgesetz lets the Federation set them up, for a state of defence and for forces abroad; none has been set up | not named by a text on disk yet | left to ECLI |
| Courts | Bundesgerichte zur Entscheidung in Disziplinarverfahren und Beschwerdeverfahren | the federal courts for disciplinary and complaint cases of federal public servants. The Grundgesetz names them in general words; the Federation set up the Truppendienstgerichte under this power | not named by a text on disk yet | left to ECLI |
| Courts | die Gerichte der Länder | the courts of the Länder (every court below the federal courts, and the constitutional courts of the Länder): one row as the Grundgesetz names them | not named by a text on disk yet | left to ECLI |
| Courts | Bundesrechnungshof | the Federal Court of Audit. Not a court of the judiciary: the Grundgesetz names it in its chapter on finance, and its members have judicial independence | not named by a text on disk yet | left to ECLI |
| Tax | Bundesministerium der Finanzen | the Federal Ministry of Finance, the highest federal finance authority | Rechtsverordnung (no kind); Schreiben des Bundesministeriums der Finanzen (no kind); allgemeine fachliche Weisungen (no kind) | listed |
| Tax | Bundeszentralamt für Steuern | the Federal Central Tax Office | not named by a text on disk yet | listed |
| Tax | Informationstechnikzentrum Bund | the federal IT centre, a federal finance authority by law. It runs the federal IT; no text on disk shows it giving out rules | not named by a text on disk yet | listed |
| Tax | Generalzolldirektion | the Directorate General of Customs | not named by a text on disk yet | listed |
| Tax | die Hauptzollämter einschließlich ihrer Dienststellen (Zollämter) und die Zollfahndungsämter | the main customs offices with their customs offices, and the customs investigation offices: one row as the FVG names them | not named by a text on disk yet | listed |
| Tax | die für die Finanzverwaltung zuständige oberste Landesbehörde | the finance ministry of each Land: one row for all 16 | Rechtsverordnung (no kind) | listed |
| Tax | Oberbehörden (Landesfinanzbehörden) | the higher finance authorities a Land sets up (such as a Land tax office): one row for all of them | not named by a text on disk yet | listed |
| Tax | die Oberfinanzdirektionen | the regional finance directorates, where a Land keeps them: one row for all of them | not named by a text on disk yet | listed |
| Tax | die Finanzämter | the local tax offices: one row for all of them | not named by a text on disk yet | listed |
| Social security | Bundesagentur für Arbeit | the Federal Employment Agency, the carrier of unemployment insurance | Gemeinsame Grundsätze (no kind); Satzung (no kind) | listed |
| Social security | die Orts-, Betriebs- und Innungskrankenkassen | the local, company and guild sickness funds: one row for all of them | Satzung (no kind) | listed |
| Social security | die Ersatzkassen | the substitute sickness funds: one row for all of them | Satzung (no kind) | listed |
| Social security | die bei den Krankenkassen errichteten Pflegekassen | the long-term care funds set up at the sickness funds: one row for all of them | Satzung (no kind) | listed |
| Social security | Sozialversicherung für Landwirtschaft, Forsten und Gartenbau | the social insurance for agriculture, forestry and horticulture (its sickness fund, accident insurer and old-age fund) | Satzung (no kind) | listed |
| Social security | Deutsche Rentenversicherung Bund | the federal pension insurance carrier | Gemeinsame Grundsätze (no kind); Satzung (no kind) | listed |
| Social security | Deutsche Rentenversicherung Knappschaft-Bahn-See | the pension and sickness insurance carrier for miners, railway and sea workers | Gemeinsame Grundsätze (no kind); Satzung (no kind) | listed |
| Social security | die Regionalträger | the regional pension insurance carriers: one row for all of them | Satzung (no kind) | listed |
| Social security | die gewerblichen Berufsgenossenschaften | the trade accident insurance associations: one row for all of them | Satzung (no kind) | listed |
| Social security | die Gemeindeunfallversicherungsverbände, die Feuerwehr-Unfallkassen, die Unfallkassen der Länder und Gemeinden, die gemeinsamen Unfallkassen für den Landes- und kommunalen Bereich | the accident insurers of the Länder and the municipalities: one row for all of them | Satzung (no kind) | listed |
| Social security | Unfallversicherung Bund und Bahn | the accident insurer of the Federation and the railways | Satzung (no kind) | listed |
| Social security | Spitzenverband Bund der Krankenkassen | the national association of the sickness funds (it also acts for the long-term care funds) | Gemeinsame Grundsätze (no kind) | listed |
| Social security | Deutsche Gesetzliche Unfallversicherung e.V. | the national association of the accident insurers | Gemeinsame Grundsätze (no kind) | listed |
| Central bank | Deutsche Bundesbank | the German central bank | Bekanntmachung (no kind); Anordnung von Statistiken (no kind); Rechtsverordnung des Vorstandes der Deutschen Bundesbank (no kind) | listed |
| Securities | Bundesanstalt für Finanzdienstleistungsaufsicht (BaFin) | the Federal Financial Supervisory Authority (banking, insurance and securities) | Allgemeinverfügung (no kind); Rechtsverordnung (no kind) | listed |
| Accounting | Privates Rechnungslegungsgremium | the private accounting standards body that the Federal Ministry of Justice recognises by contract. The law names it only in general words, as a private body the ministry recognises; it does not name the body recognised today (the DRSC) | Empfehlungen zur Anwendung der Grundsätze über die Konzernrechnungslegung (no kind); Interpretationen der internationalen Rechnungslegungsstandards (no kind) | listed |
| Accounting | Rechnungslegungsbeirat | the accounting advisory board at the Federal Ministry of Justice. It is formed only when the ministry recognises no private body (§ 342r Absatz 9) | Empfehlungen (no kind) | listed |
| Local | die Gemeinden und die Gemeindeverbände | the municipalities and the associations of municipalities (the districts among them): one row for all of them | not named by a text on disk yet | outside version 0 |

Kinds of the register that no body gives out (no body is named for them, so none is counted):

- an act that the State does not identify by a place of a federal journal (`hist`): The series `hist` of the State's identifier holds 174 acts, of 1871 to 1990; 171 are of 1949 or before, such as the Einführungsgesetz zum Handelsgesetzbuch of 1897 and acts of the Länder of 1946 to 1949. Their makers are bodies of before the Grundgesetz, which the census of today's bodies does not list, and no one body gave out the series. ([`de/registers/eli-series/records.json`](evidence.md#e-de-registers-eli-series-records-json)).

## `gr` Greece

Areas closed: 9 of 9.

The closed lists:

- Σύνταγμα της Ελλάδας (ΦΕΚ Α΄ 211/2019), άρθρα 26, 43, 44, 81, 86, 93 to 100, 102 and 105 ([`gr/registers/body-census/syntagma-fek-a-211-2019.txt`](evidence.md#e-gr-registers-body-census-syntagma-fek-a-211-2019-txt)): National, Regional, Courts, Local.
- Ν. 3469/2006, άρθρο 7: the acts each issue of the Government Gazette publishes ([`gr/registers/body-census/n-3469-2006-ethniko-typografeio.txt`](evidence.md#e-gr-registers-body-census-n-3469-2006-ethniko-typografeio-txt)): National.
- Κώδικας Φορολογικής Διαδικασίας (Ν. 4987/2022), άρθρο 2: the tax administration ([`gr/registers/body-census/n-4987-2022-kodikas-forologikis-diadikasias.txt`](evidence.md#e-gr-registers-body-census-n-4987-2022-kodikas-forologikis-diadikasias-txt)): Tax.
- Ν. 4670/2020, άρθρο 1: e-Ε.Φ.Κ.Α. ([`gr/registers/body-census/n-4670-2020-e-efka.txt`](evidence.md#e-gr-registers-body-census-n-4670-2020-e-efka-txt)): Social security.
- Statute of the Bank of Greece (tenth edition, 2016, in English as the Bank publishes it), Articles 4, 35A and 55A ([`gr/registers/body-census/katastatiko-trapezas-tis-ellados-10i-ekdosi-en.txt`](evidence.md#e-gr-registers-body-census-katastatiko-trapezas-tis-ellados-10i-ekdosi-en-txt)): Central bank.
- Ν. 4557/2018, άρθρο 6: the supervising authorities ([`gr/registers/body-census/n-4557-2018-xeplyma-chrimatos.txt`](evidence.md#e-gr-registers-body-census-n-4557-2018-xeplyma-chrimatos-txt)): Securities.
- Ν. 4308/2014, άρθρο 39 παρ. 3: the standing committee on the accounting standards ([`gr/registers/body-census/n-4308-2014-ellinika-logistika-protypa.txt`](evidence.md#e-gr-registers-body-census-n-4308-2014-ellinika-logistika-protypa-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Βουλή των Ελλήνων | the Hellenic Parliament | Νόμος (no kind, text held); Κανονισμός της Βουλής (no kind); Πράξη της Βουλής (no kind) | text on disk |
| National | Πρόεδρος της Δημοκρατίας | the President of the Republic. A presidential decree is issued on the proposal of the competent minister; an act of legislative content on the proposal of the Council of Ministers | Προεδρικό διάταγμα (no kind); Πράξη Νομοθετικού Περιεχομένου (no kind); Διάγγελμα (no kind) | listed |
| National | Κυβέρνηση (Υπουργικό Συμβούλιο, Πρωθυπουργός, Υπουργοί) | the Government: the Council of Ministers, the Prime Minister and each minister | Πράξη του Υπουργικού Συμβουλίου (no kind); Κανονιστική απόφαση (no kind, text held) | text on disk |
| National | Ιερά Σύνοδος της Εκκλησίας της Ελλάδος | the Holy Synod of the Church of Greece, whose regulations the Gazette publishes in its first issue | Κανονισμός (no kind) | listed |
| Regional | Ιερή Κοινότητα του Αγίου Όρους (`gr-69`) | the Holy Community of Mount Athos: the representatives of the twenty monasteries, who govern it. Mount Athos is a self-governing part of the Greek State; a law sets the judicial power of the monastic authorities and of the Holy Community | not named by a text on disk yet | listed |
| Regional | οι είκοσι Ιερές Μονές του Αγίου Όρους (`gr-69`) | the twenty monasteries of Mount Athos, which draw up and vote its Charter. The Ecumenical Patriarchate and the Parliament ratify the Charter | Καταστατικός Χάρτης του Αγίου Όρους (no kind) | listed |
| Regional | διοικητής του Αγίου Όρους (`gr-69`) | the Governor of Mount Athos: the officer of the State there | not named by a text on disk yet | listed |
| Courts | Συμβούλιο της Επικρατείας | the Council of State (the supreme administrative court) | Απόφαση (no kind) | left to ECLI |
| Courts | Άρειος Πάγος | the Areios Pagos (the supreme civil and criminal court). The Constitution names it among the three supreme courts, without an article of its own | Απόφαση (no kind) | left to ECLI |
| Courts | Ελεγκτικό Συνέδριο | the Court of Audit | Απόφαση (no kind) | left to ECLI |
| Courts | Ανώτατο Ειδικό Δικαστήριο | the Special Highest Court | Απόφαση (no kind) | left to ECLI |
| Courts | Ειδικό Δικαστήριο (άρθρο 86) | the Special Court that tries members of the Government. It sits case by case, with members of the Council of State and of the Areios Pagos | Απόφαση (no kind) | left to ECLI |
| Courts | ειδικό δικαστήριο αγωγών κακοδικίας | the special court for actions against judges (κακοδικία) | Απόφαση (no kind) | left to ECLI |
| Courts | τα τακτικά διοικητικά δικαστήρια | the ordinary administrative courts (tax disputes among their cases), one row as the Constitution names them | Απόφαση (no kind) | left to ECLI |
| Courts | τα πολιτικά δικαστήρια | the civil courts, one row as the Constitution names them | Απόφαση (no kind) | left to ECLI |
| Courts | τα τακτικά ποινικά δικαστήρια | the ordinary criminal courts, one row as the Constitution names them | Απόφαση (no kind) | left to ECLI |
| Courts | μικτά ορκωτά δικαστήρια | the mixed jury courts | Απόφαση (no kind) | left to ECLI |
| Courts | δικαστήρια ανηλίκων | the juvenile courts | Απόφαση (no kind) | left to ECLI |
| Courts | στρατοδικεία, ναυτοδικεία και αεροδικεία | the military courts of the army, the navy and the air force, one row as the Constitution names them | Απόφαση (no kind) | left to ECLI |
| Courts | δικαστήριο λειών | the prize court | Απόφαση (no kind) | left to ECLI |
| Tax | Ανεξάρτητη Αρχή Δημοσίων Εσόδων (ΑΑΔΕ) | the Independent Authority for Public Revenue (tax and customs) | Απόφαση του Διοικητή (no kind); Ερμηνευτική εγκύκλιος (no kind); Οδηγία (no kind) | listed |
| Social security | Ηλεκτρονικός Εθνικός Φορέας Κοινωνικής Ασφάλισης (e-Ε.Φ.Κ.Α.) | the Electronic National Social Security Fund | not named by a text on disk yet | listed |
| Central bank | Τράπεζα της Ελλάδος | the Bank of Greece. The Statute on disk is the Bank's own English edition (the Greek text is the one with the force of law), so the two kinds that only the Statute names are printed in English | Πράξη του Διοικητή (no kind); Απόφαση της Επιτροπής Τραπεζικών και Πιστωτικών Θεμάτων (no kind); Act of the Monetary Policy Council (no kind); Act of the Executive Committee (no kind) | listed |
| Securities | Επιτροπή Κεφαλαιαγοράς | the Hellenic Capital Market Commission | not named by a text on disk yet | listed |
| Accounting | διαρκής επιτροπή για την υποστήριξη της εφαρμογής και την αξιολόγηση του ν. 4308/2014 | the standing committee that the Minister of Finance sets up to support and review the Greek Accounting Standards. The Greek Accounting Standards are the law itself (Ν. 4308/2014); the committee proposes their changes and the circulars and guidance that apply them | Εγκύκλιος και οδηγία εφαρμογής (as a proposal) (no kind) | listed |
| Local | οι οργανισμοί τοπικής αυτοδιοίκησης πρώτου και δεύτερου βαθμού | the local authorities of the first degree (the municipalities) and of the second degree (the regions): one row for all of them. The thirteen regions (περιφέρειες) are local authorities of the second degree; they make no law | Κανονιστική πράξη (no kind) | outside version 0 |

## `hu` Hungary

Areas closed: 5 of 9. Open: Regional, Tax, Social security, Accounting.

The closed lists:

- Magyarország Alaptörvénye (consolidated text in force on 1 October 2026, Magyar Közlöny 2026. évi 143. szám), cikk T), 1, 9, 15, 16, 18, 23, 24, 25, 31, 32 and 41 ([`hu/registers/body-census/alaptorveny-mk-2026-143.txt`](evidence.md#e-hu-registers-body-census-alaptorveny-mk-2026-143-txt)): National, Courts, Central bank, Securities, Local.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Országgyűlés | the National Assembly (the parliament) | Alaptörvény (és módosítása) (no kind); Törvény (no kind); Országgyűlési határozat (no kind) | listed |
| National | köztársasági elnök | the President of the Republic. The Fundamental Law names no kind of legal act that the President makes | not named by a text on disk yet | listed |
| National | Kormány | the Government | Kormányrendelet (no kind); Rendelet különleges jogrendben (no kind) | listed |
| National | miniszterelnök | the Prime Minister | Miniszterelnöki rendelet (no kind) | listed |
| National | miniszterek | the ministers: one row, as the Fundamental Law names them | Miniszteri rendelet (no kind) | listed |
| National | önálló szabályozó szervek | the autonomous regulatory bodies that a cardinal act sets up: one row, as the Fundamental Law names them | Az önálló szabályozó szerv vezetőjének rendelete (no kind) | listed |
| Courts | Alkotmánybíróság | the Constitutional Court. The Fundamental Law names no kind of document the Court gives out | not named by a text on disk yet | left to ECLI |
| Courts | Kúria | the Kúria (the supreme court) | Jogegységi határozat (no kind) | left to ECLI |
| Courts | bíróságok | the other courts (the courts of appeal, the regional and the district courts): one row, as the Fundamental Law names them | Határozat (no kind) | left to ECLI |
| Central bank | Magyar Nemzeti Bank | the Central Bank of Hungary (also the supervisor of the financial intermediary system) | A Magyar Nemzeti Bank elnökének rendelete (no kind) | listed |
| Local | helyi önkormányzatok | the local governments (of the villages, the towns, the capital and its districts, and the counties): one row for all of them. The counties may become regional rows once the Act on local governments is on disk | Önkormányzati rendelet (no kind); Önkormányzati határozat (no kind) | outside version 0 |

## `ie` Ireland

Areas closed: 9 of 9.

The closed lists:

- Constitution of Ireland (Bunreacht na hÉireann), English text, Articles 12, 15, 28, 28A, 34 and 38 ([`ie/legal-code/constitution/constitution-of-ireland-eisb.txt`](evidence.md#e-ie-legal-code-constitution-constitution-of-ireland-eisb-txt)): National, Courts, Local.
- Statutory Instruments Act 1947, sections 1 and 2: what a statutory instrument is, and the authorities that make one ([`ie/registers/body-census/statutory-instruments-act-1947.txt`](evidence.md#e-ie-registers-body-census-statutory-instruments-act-1947-txt)): National.
- Revenue Commissioners Order 1923, paragraph 6: the Revenue Commissioners established ([`ie/registers/body-census/revenue-commissioners-order-1923.txt`](evidence.md#e-ie-registers-body-census-revenue-commissioners-order-1923-txt)): Tax.
- S.I. No. 447 of 2020, the Employment Affairs and Social Protection (Alteration of Name of Department and Title of Minister) Order 2020: the Department of Social Protection ([`ie/registers/body-census/si-447-2020-department-of-social-protection.txt`](evidence.md#e-ie-registers-body-census-si-447-2020-department-of-social-protection-txt)): Social security.
- Central Bank Reform Act 2010, sections 5 and 6A of the Central Bank Act 1942 as it substitutes them: the Central Bank of Ireland and its regulation of financial service providers and markets ([`ie/registers/body-census/central-bank-reform-act-2010.txt`](evidence.md#e-ie-registers-body-census-central-bank-reform-act-2010-txt)): Central bank, Securities.
- Companies Act 2014 (revised), sections 275, 900 to 906 and 943: the supervisory authority and the accounting standards ([`ie/registers/body-census/companies-act-2014-revised.txt`](evidence.md#e-ie-registers-body-census-companies-act-2014-revised-txt)): Accounting.
- S.I. No. 84 of 2018, the Companies Act 2014 (Accounting Standards) (Prescribed Body) Regulations 2018: the body that issues the accounting standards ([`ie/registers/body-census/si-84-2018-accounting-standards-prescribed-body.txt`](evidence.md#e-ie-registers-body-census-si-84-2018-accounting-standards-prescribed-body-txt)): Accounting.
- Local Government Act 2001 (revised), sections 10, 11 and 199: the local government areas, their local authorities and their bye-laws ([`ie/registers/body-census/local-government-act-2001-revised.txt`](evidence.md#e-ie-registers-body-census-local-government-act-2001-revised-txt)): Local.
- No body in the area Regional: The Constitution vests the sole power of making laws for the State in the Oireachtas, and no region of Ireland has a legislature or a power to make rules of its own ([`ie/legal-code/constitution/constitution-of-ireland-eisb.txt`](evidence.md#e-ie-legal-code-constitution-constitution-of-ireland-eisb-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Oireachtas | the Oireachtas, the national parliament (the President and the two Houses) | Act of the Oireachtas (`act`); Private Act (`prv`); Amendment of the Constitution Act (`ca`) | **done** |
| National | Dáil Éireann | the House of Representatives | Standing orders (`ie:dail-so`, a code cited by a name) | **done** |
| National | Seanad Éireann | the Senate | Standing orders (`ie:seanad-so`, a code cited by a name) | **done** |
| National | President of Ireland (Uachtarán na hÉireann) | the President of Ireland | Statutory instrument (`si`) | **done** |
| National | the Government | the Government, and each member of the Government (the Ministers). The Statutory Instruments Act 1947 names the Government and any member of the Government apart; both are this row. A statute can also give the power to make a statutory instrument to another body (the rows that follow) | Statutory instrument (`si`); Statutory Rules, Orders and Regulations (1922 to 1947) (`sro`) | **done** |
| National | any Parliamentary Secretary | a Parliamentary Secretary, as the Act of 1947 names the office (a junior minister) | Statutory instrument (`si`) | **done** |
| National | any person or body, whether corporate or unincorporate, exercising throughout the State any function of government | any other person or body that exercises a function of government throughout the State: one row, in the words of the Act of 1947. The regulators below are among them | Statutory instrument (`si`) | **done** |
| National | any authority having for the time being power to make rules of court | the authorities that make the rules of court: one row, in the words of the Act of 1947 | Rules of court (a statutory instrument) (`si`) | **done** |
| Courts | Supreme Court | the Supreme Court, the court of final appeal | Decision (no kind) | left to ECLI |
| Courts | Court of Appeal | the Court of Appeal | Decision (no kind) | left to ECLI |
| Courts | High Court | the High Court | Decision (no kind) | left to ECLI |
| Courts | Courts of local and limited jurisdiction | the courts of local and limited jurisdiction (the Circuit Court and the District Court), one row as the Constitution names them. The courts of summary jurisdiction that try minor offences (Article 38.2) are among them | Decision (no kind) | left to ECLI |
| Courts | Special courts | the special courts for the trial of offences, one row as the Constitution names them | Decision (no kind) | left to ECLI |
| Courts | Military tribunals | the military tribunals (courts-martial), one row as the Constitution names them | Decision (no kind) | left to ECLI |
| Tax | The Revenue Commissioners | the Revenue Commissioners, the tax and customs administration | Regulations (a statutory instrument) (`si`); General guidelines (`ie:tdm-38-02-01`, named by a rule from an official list) | **done** |
| Social security | Department of Social Protection (an Roinn Coimirce Sóisialaí) | the Department of Social Protection. Its Minister, the Minister for Social Protection, makes its regulations, each a statutory instrument (S.I. No. 535 of 2024, the Social Welfare (Temporary Provisions) Regulations 2024, made under the Social Welfare Consolidation Act 2005) | Regulations (a statutory instrument) (`si`) | **done** |
| Central bank | Central Bank of Ireland | the Central Bank of Ireland, also the regulator of the financial markets. One row closes two areas: its law gives it the regulation of financial service providers and markets, so it is also the securities supervisor | Regulations (a statutory instrument) (`si`); Code (`ie:fitness-and-probity-standards`, a code cited by a name) | **done** |
| Accounting | Irish Auditing and Accounting Supervisory Authority (IAASA) | the supervisory authority for auditing and accounting. It co-operates in developing the accounting standards; the body prescribed under section 943(1)(h) issues them | Rules and guidelines (`ie:iaasa-guidelines-quality-assurance`, a code cited by a name); Auditing standards (`ie:isa-700`, a code cited by a name) | **done** |
| Accounting | The Financial Reporting Council Limited | the Financial Reporting Council of the United Kingdom, as the body that issues the accounting standards for Irish companies. A company of England and Wales: the Minister prescribed it for the definition of accounting standards in section 275(1) of the Companies Act 2014 | Statements of accounting standards (`ie:frs-102`, a code cited by a name) | **done** |
| Local | local authorities | the local authorities (the councils of the counties, the cities, and the cities and counties): one row for all of them | Bye-law (no kind) | outside version 0 |
| Other | the Executive Council | the Executive Council of the Irish Free State. It no longer exists: under the Constitution of 1937 the Government took its place. Its orders of 1922 to 1947 are still cited | Order (a statutory rule, order or regulation) (`sro`) | **done** |
| Other | any person or body of persons duly authorised by law to exercise limited functions and powers of a judicial nature | the persons and bodies that are not courts but decide matters other than criminal matters by law: one row, in the words of the Constitution. Article 37.1 of the Constitution: they are not courts, so they are not in the area of the courts. Their decisions are outside LexPin version 0 as court decisions are (clause 1); the Tax Appeals Commission is one such body | Decision (a function of a judicial nature) (a decision of a judicial nature, outside version 0) | outside version 0 |

## `it` Italy

Areas closed: 9 of 9.

The closed lists:

- Costituzione della Repubblica Italiana (in force on 30 November 2026), artt. 55, 64, 70, 87, 92, 99, 100, 102 to 104, 111, 114, 116, 117, 121, 131 and 134 ([`it/registers/body-census/costituzione-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-costituzione-vigenza-2026-11-30-txt)): National, Regional, Courts, Local.
- D.P.R. 28 dicembre 1985, n. 1092, art. 15: the acts the Raccolta ufficiale degli atti normativi publishes ([`it/registers/body-census/dpr-1092-1985-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dpr-1092-1985-vigenza-2026-11-30-txt)): National.
- R.D. 30 gennaio 1941, n. 12 (Ordinamento giudiziario), art. 1: the ordinary courts ([`it/registers/body-census/rd-12-1941-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-rd-12-1941-vigenza-2026-11-30-txt)): Courts.
- D.Lgs. 2 luglio 2010, n. 104 (Codice del processo amministrativo), allegato 1, artt. 4 to 6: the administrative courts ([`it/registers/body-census/dlgs-104-2010-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dlgs-104-2010-vigenza-2026-11-30-txt)): Courts.
- D.Lgs. 14 novembre 2024, n. 175 (Testo unico della giustizia tributaria), art. 1: the tax courts ([`it/registers/body-census/dlgs-175-2024-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dlgs-175-2024-vigenza-2026-11-30-txt)): Courts.
- D.Lgs. 30 luglio 1999, n. 300, art. 57: the agenzie fiscali ([`it/registers/body-census/dlgs-300-1999-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dlgs-300-1999-vigenza-2026-11-30-txt)): Tax.
- Legge 9 marzo 1989, n. 88: INPS and INAIL ([`it/registers/body-census/legge-88-1989-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-legge-88-1989-vigenza-2026-11-30-txt)): Social security.
- D.Lgs. 1 settembre 1993, n. 385 (Testo unico bancario), art. 4: the Banca d'Italia ([`it/registers/body-census/dlgs-385-1993-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dlgs-385-1993-vigenza-2026-11-30-txt)): Central bank.
- D.L. 8 aprile 1974, n. 95 (converted by Legge 7 giugno 1974, n. 216), art. 1: the Commissione nazionale per le società e la borsa ([`it/registers/body-census/dl-95-1974-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dl-95-1974-vigenza-2026-11-30-txt)): Securities.
- D.Lgs. 28 febbraio 2005, n. 38, art. 9-bis: the Organismo italiano di contabilità ([`it/registers/body-census/dlgs-38-2005-vigenza-2026-11-30.txt`](evidence.md#e-it-registers-body-census-dlgs-38-2005-vigenza-2026-11-30-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | il Parlamento | the Parliament (the Chamber of Deputies and the Senate): it makes the laws | Legge (no kind, text held); Legge costituzionale (no kind) | text on disk |
| National | la Camera dei deputati | the Chamber of Deputies | Regolamento (no kind) | listed |
| National | il Senato della Repubblica | the Senate of the Republic | Regolamento (no kind) | listed |
| National | il Presidente della Repubblica | the President of the Republic | Decreto del Presidente della Repubblica (no kind, text held) | text on disk |
| National | il Governo della Repubblica | the Government: the President of the Council of Ministers and the ministers, who together are the Council of Ministers | Decreto-legge (no kind, text held); Decreto legislativo (no kind, text held); Decreto del Presidente del Consiglio dei Ministri (no kind); Decreto ministeriale (no kind); Delibera di Comitato di Ministri (no kind) | text on disk |
| National | il Consiglio nazionale dell'economia e del lavoro | the National Council for Economics and Labour (it advises the Chambers and the Government) | not named by a text on disk yet | listed |
| National | il Consiglio superiore della magistratura | the High Council of the Judiciary. The Constitution sets it up in its title on the judiciary; it is not a court | Provvedimento disciplinare (no kind) | listed |
| Regional | il Consiglio regionale (Piemonte) (`it-21`) | the Regional Council of Piedmont: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Piemonte) (`it-21`) | the Regional Executive of Piedmont and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Valle d'Aosta) (`it-23`) | the Regional Council of Aosta Valley: it makes the regional laws. A Region with a special statute adopted by constitutional law (Article 116); its statute calls the council the Consiglio della Valle | Legge regionale (no kind) | listed |
| Regional | la Giunta e il suo presidente (Valle d'Aosta) (`it-23`) | the Regional Executive of Aosta Valley and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Lombardia) (`it-25`) | the Regional Council of Lombardy: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Lombardia) (`it-25`) | the Regional Executive of Lombardy and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Trentino-Alto Adige) (`it-32`) | the Regional Council of Trentino-Alto Adige/Südtirol: it makes the regional laws. A Region with a special statute adopted by constitutional law (Article 116); it is made up of the autonomous Provinces of Trento and Bolzano, which have rows of their own | Legge regionale (no kind) | listed |
| Regional | la Giunta e il suo presidente (Trentino-Alto Adige) (`it-32`) | the Regional Executive of Trentino-Alto Adige/Südtirol and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Veneto) (`it-34`) | the Regional Council of Veneto: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Veneto) (`it-34`) | the Regional Executive of Veneto and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Friuli-Venezia Giulia) (`it-36`) | the Regional Council of Friuli Venezia Giulia: it makes the regional laws. A Region with a special statute adopted by constitutional law (Article 116) | Legge regionale (no kind) | listed |
| Regional | la Giunta e il suo presidente (Friuli-Venezia Giulia) (`it-36`) | the Regional Executive of Friuli Venezia Giulia and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Liguria) (`it-42`) | the Regional Council of Liguria: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Liguria) (`it-42`) | the Regional Executive of Liguria and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Emilia-Romagna) (`it-45`) | the Regional Council of Emilia-Romagna: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Emilia-Romagna) (`it-45`) | the Regional Executive of Emilia-Romagna and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Toscana) (`it-52`) | the Regional Council of Tuscany: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Toscana) (`it-52`) | the Regional Executive of Tuscany and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Umbria) (`it-55`) | the Regional Council of Umbria: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Umbria) (`it-55`) | the Regional Executive of Umbria and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Marche) (`it-57`) | the Regional Council of Marche: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Marche) (`it-57`) | the Regional Executive of Marche and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Lazio) (`it-62`) | the Regional Council of Lazio: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Lazio) (`it-62`) | the Regional Executive of Lazio and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Abruzzi) (`it-65`) | the Regional Council of Abruzzo: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Abruzzi) (`it-65`) | the Regional Executive of Abruzzo and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Molise) (`it-67`) | the Regional Council of Molise: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Molise) (`it-67`) | the Regional Executive of Molise and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Campania) (`it-72`) | the Regional Council of Campania: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Campania) (`it-72`) | the Regional Executive of Campania and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Puglia) (`it-75`) | the Regional Council of Apulia: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Puglia) (`it-75`) | the Regional Executive of Apulia and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Basilicata) (`it-77`) | the Regional Council of Basilicata: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Basilicata) (`it-77`) | the Regional Executive of Basilicata and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Calabria) (`it-78`) | the Regional Council of Calabria: it makes the regional laws | Legge regionale (no kind); Statuto (no kind) | listed |
| Regional | la Giunta e il suo presidente (Calabria) (`it-78`) | the Regional Executive of Calabria and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Sicilia) (`it-82`) | the Regional Council of Sicily: it makes the regional laws. A Region with a special statute adopted by constitutional law (Article 116); its statute calls the council the Assemblea regionale siciliana | Legge regionale (no kind) | listed |
| Regional | la Giunta e il suo presidente (Sicilia) (`it-82`) | the Regional Executive of Sicily and its President | Regolamento regionale (no kind) | listed |
| Regional | il Consiglio regionale (Sardegna) (`it-88`) | the Regional Council of Sardinia: it makes the regional laws. A Region with a special statute adopted by constitutional law (Article 116) | Legge regionale (no kind) | listed |
| Regional | la Giunta e il suo presidente (Sardegna) (`it-88`) | the Regional Executive of Sardinia and its President | Regolamento regionale (no kind) | listed |
| Regional | la Provincia autonoma di Trento (`it-tn`) | the autonomous Province of Trento. The Constitution names the Province, not its organs (the statute of Trentino-Alto Adige names them): one row at that grain | not named by a text on disk yet | listed |
| Regional | la Provincia autonoma di Bolzano (`it-bz`) | the autonomous Province of Bolzano (South Tyrol). The Constitution names the Province, not its organs (the statute of Trentino-Alto Adige names them): one row at that grain | not named by a text on disk yet | listed |
| Courts | la Corte costituzionale | the Constitutional Court | Sentenza (no kind) | left to ECLI |
| Courts | la Corte di cassazione | the Supreme Court of Cassation | Sentenza (no kind) | left to ECLI |
| Courts | la corte di appello | the courts of appeal, one row as the list names them | Sentenza (no kind) | left to ECLI |
| Courts | il tribunale ordinario | the ordinary courts of first instance, one row as the list names them | Sentenza (no kind) | left to ECLI |
| Courts | il giudice di pace | the justices of the peace | Sentenza (no kind) | left to ECLI |
| Courts | il tribunale per i minorenni | the juvenile courts | Sentenza (no kind) | left to ECLI |
| Courts | il magistrato di sorveglianza | the supervisory judges (the execution of sentences) | not named by a text on disk yet | left to ECLI |
| Courts | il tribunale di sorveglianza | the supervisory courts (the execution of sentences) | not named by a text on disk yet | left to ECLI |
| Courts | il Consiglio di Stato | the Council of State: the highest administrative court, and an adviser to the Government | Decisione (no kind); Parere (no kind) | left to ECLI |
| Courts | i tribunali amministrativi regionali | the regional administrative courts, one row as the list names them | Sentenza (no kind) | left to ECLI |
| Courts | il Consiglio di giustizia amministrativa per la Regione siciliana | the Council of Administrative Justice for Sicily (the appeal court for the administrative court of Sicily) | Sentenza (no kind) | left to ECLI |
| Courts | la Corte dei conti | the Court of Auditors | Decisione (no kind) | left to ECLI |
| Courts | i tribunali militari | the military courts, one row as the Constitution names them | Sentenza (no kind) | left to ECLI |
| Courts | le corti di giustizia tributaria di primo e secondo grado | the tax courts of first instance (one in each province) and of second instance (one in each region), one row as the list names them | Sentenza (no kind) | left to ECLI |
| Tax | l'agenzia delle entrate | the Revenue Agency | Provvedimento del Direttore dell'Agenzia delle entrate (no kind); Risposta a istanza di interpello (no kind) | listed |
| Tax | l'agenzia delle dogane e dei monopoli | the Customs and Monopolies Agency | Provvedimento del Direttore dell'Agenzia delle dogane (no kind) | listed |
| Tax | l'agenzia del demanio | the State Property Agency. It manages the property of the State; the law counts it among the agenzie fiscali | not named by a text on disk yet | listed |
| Social security | l'Istituto nazionale della previdenza sociale (INPS) | the National Social Security Institute | not named by a text on disk yet | listed |
| Social security | l'Istituto nazionale per l'assicurazione contro gli infortuni sul lavoro (INAIL) | the National Institute for Insurance against Accidents at Work | not named by a text on disk yet | listed |
| Central bank | la Banca d'Italia | the Bank of Italy | Regolamento (no kind); Istruzioni (no kind) | listed |
| Securities | la Commissione nazionale per le societa' e la borsa | the Companies and Stock Exchange Commission (CONSOB) | Regolamento (no kind) | listed |
| Accounting | l'Organismo italiano di contabilita' (OIC) | the Italian Accounting Standard Setter | Principio contabile nazionale (no kind) | listed |
| Local | i Comuni, le Province e le Citta' metropolitane | the municipalities, the provinces and the metropolitan cities: one row for all of them | Regolamento (no kind); Statuto (no kind) | outside version 0 |

## `lv` Latvia

Areas closed: 9 of 9.

The closed lists:

- Latvijas Republikas Satversme (the Constitution), 2., 5., 35., 55., 64., 82. and 85. pants ([`lv/registers/body-census/satversme.txt`](evidence.md#e-lv-registers-body-census-satversme-txt)): National, Courts.
- Oficiālo publikāciju un tiesiskās informācijas likums, 3. to 9. pants: the acts published in the official journal «Latvijas Vēstnesis», by the body that gives each ([`lv/registers/body-census/oficialo-publikaciju-un-tiesiskas-informacijas-likums.txt`](evidence.md#e-lv-registers-body-census-oficialo-publikaciju-un-tiesiskas-informacijas-likums-txt)): National.
- Par tiesu varu, 1. and 29. pants: the courts that hold judicial power ([`lv/registers/body-census/par-tiesu-varu.txt`](evidence.md#e-lv-registers-body-census-par-tiesu-varu-txt)): Courts.
- Valsts ieņēmumu dienesta likums, 2. and 3. pants: the State Revenue Service ([`lv/registers/body-census/valsts-ienemumu-dienesta-likums.txt`](evidence.md#e-lv-registers-body-census-valsts-ienemumu-dienesta-likums-txt)): Tax.
- Par valsts sociālo apdrošināšanu: the State Social Insurance Agency and its tasks ([`lv/registers/body-census/par-valsts-socialo-apdrosinasanu.txt`](evidence.md#e-lv-registers-body-census-par-valsts-socialo-apdrosinasanu-txt)): Social security.
- Latvijas Bankas likums, 2., 5. and 8. pants: the central bank, which also regulates and supervises the financial market ([`lv/registers/body-census/latvijas-bankas-likums.txt`](evidence.md#e-lv-registers-body-census-latvijas-bankas-likums-txt)): Central bank, Securities.
- Grāmatvedības likums, 30. pants: the Ministry of Finance's competence in accounting ([`lv/registers/body-census/gramatvedibas-likums.txt`](evidence.md#e-lv-registers-body-census-gramatvedibas-likums-txt)): Accounting.
- Pašvaldību likums, 2. and 44. pants: the municipality and its binding regulations ([`lv/registers/body-census/pasvaldibu-likums.txt`](evidence.md#e-lv-registers-body-census-pasvaldibu-likums-txt)): Local.
- No body in the area Regional: The Constitution gives the right to make laws to the Saeima and the people alone; no region has a legislature or a power to make rules of its own ([`lv/registers/body-census/satversme.txt`](evidence.md#e-lv-registers-body-census-satversme-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Latvijas tauta (tautas nobalsošanā) | the people, voting in a referendum | Likums (no kind) | listed |
| National | Saeima | the Saeima (the parliament) | Likums (no kind, text held); Saeimas lēmums (no kind) | text on disk |
| National | Valsts Prezidents | the President of the State | Valsts prezidenta tiesību akts (no kind) | listed |
| National | Ministru kabinets | the Cabinet of Ministers, the Prime Minister and the ministers | Ministru kabineta noteikumi (no kind); Ministru kabineta instrukcija (no kind); Ministru kabineta ieteikums (no kind); Ministru kabineta sēdes protokollēmums (no kind); Ministru kabineta rīkojums (no kind); Ministru prezidenta rīkojums (no kind) | listed |
| Courts | Satversmes tiesa | the Constitutional Court | Tiesas nolēmums (no kind) | left to ECLI |
| Courts | Augstākā tiesa | the Supreme Court | Tiesas nolēmums (no kind) | left to ECLI |
| Courts | apgabaltiesas | the regional courts (the administrative regional court among them), one row as the Constitution names them | Tiesas nolēmums (no kind) | left to ECLI |
| Courts | rajona (pilsētas) tiesas | the district (city) courts of first instance, one row as the Constitution names them. The law on the judicial power sets up the Economic Affairs Court at this level (29. pants) | Tiesas nolēmums (no kind) | left to ECLI |
| Courts | kara tiesas | the military courts, in a state of war or emergency only | Tiesas nolēmums (no kind) | left to ECLI |
| Tax | Valsts ieņēmumu dienests | the State Revenue Service, the tax and customs administration | not named by a text on disk yet | listed |
| Social security | Valsts sociālās apdrošināšanas aģentūra | the State Social Insurance Agency | not named by a text on disk yet | listed |
| Central bank | Latvijas Banka | the Bank of Latvia, the central bank and, since 2023, the regulator and supervisor of the financial market. One row closes two areas: its law gives it the regulation and supervision of the financial market | Latvijas Bankas noteikumi (no kind) | listed |
| Accounting | Finanšu ministrija | the Ministry of Finance, which drafts the accounting rules. It drafts the accounting rules; the Saeima or the Cabinet adopts them | not named by a text on disk yet | listed |
| Local | pašvaldības | the municipalities: one row for all of them | Saistošie noteikumi (no kind) | outside version 0 |

## `lt` Lithuania

Areas closed: 7 of 9. Open: Social security, Accounting.

The closed lists:

- Lietuvos Respublikos Konstitucija (the Constitution, consolidated from 2022-05-22), 4, 55, 67, 69, 77, 85, 91, 95, 102, 111, 119, 124 and 125 straipsniai ([`lt/registers/body-census/konstitucija-suvestine-2022-05-22.txt`](evidence.md#e-lt-registers-body-census-konstitucija-suvestine-2022-05-22-txt)): National, Courts, Central bank, Local.
- Teisėkūros pagrindų įstatymas, Nr. XI-2220 (consolidated from 2026-07-01), 6 straipsnio 2 dalis: the acts the Register of Legal Acts publishes, by the body that gives each ([`lt/registers/body-census/teisekuros-pagrindu-istatymas-suvestine-2026-07-01.txt`](evidence.md#e-lt-registers-body-census-teisekuros-pagrindu-istatymas-suvestine-2026-07-01-txt)): National.
- Teismų įstatymas, Nr. I-480 (consolidated from 2024-09-01), 12 straipsnis: the courts of general competence and the specialised courts ([`lt/registers/body-census/teismu-istatymas-suvestine-2024-09-01.txt`](evidence.md#e-lt-registers-body-census-teismu-istatymas-suvestine-2024-09-01-txt)): Courts.
- Mokesčių administravimo įstatymas, Nr. IX-2112 (consolidated from 2026-07-01), 15 straipsnis: the State Tax Inspectorate and the customs administer the taxes, and no other body ([`lt/registers/body-census/mokesciu-administravimo-istatymas-suvestine-2026-07-01.txt`](evidence.md#e-lt-registers-body-census-mokesciu-administravimo-istatymas-suvestine-2026-07-01-txt)): Tax.
- Lietuvos banko įstatymas, Nr. I-678 (consolidated from 2026-12-01), 1, 8, 9 and 42 straipsniai: the central bank, which also supervises the financial market ([`lt/registers/body-census/lietuvos-banko-istatymas-suvestine-2026-12-01.txt`](evidence.md#e-lt-registers-body-census-lietuvos-banko-istatymas-suvestine-2026-12-01-txt)): Central bank, Securities.
- No body in the area Regional: The territory is not divided into any State formations (10 straipsnis), and the Government runs the higher administrative units (123 straipsnis): no region has an assembly or a government of its own. The collegiums of the regional development councils, which the Law on the Framework of Legislation names among the givers of normative acts, are counted in one row with the other bodies it names together (area other) ([`lt/registers/body-census/konstitucija-suvestine-2022-05-22.txt`](evidence.md#e-lt-registers-body-census-konstitucija-suvestine-2022-05-22-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Tauta (referendumu) | the Nation, voting in a referendum | Konstitucija (no kind, text held); Įstatymas (no kind) | text on disk |
| National | Seimas | the Seimas (the parliament), its Speaker and its Board | Konstitucijos pataisa (no kind); Konstitucinis įstatymas (no kind); Įstatymas (no kind, text held); Seimo statutas (no kind); Seimo nutarimas (no kind); Seimo Pirmininko potvarkis (no kind); Seimo valdybos sprendimas (no kind) | text on disk |
| National | Respublikos Prezidentas | the President of the Republic | Dekretas (no kind); Potvarkis (no kind) | listed |
| National | Lietuvos Respublikos Vyriausybė | the Government, the Prime Minister and each minister | Vyriausybės nutarimas (no kind, text held); Vyriausybės sprendimas (no kind); Vyriausybės rezoliucija (no kind); Ministro Pirmininko potvarkis (no kind); Ministro įsakymas (no kind, text held) | text on disk |
| National | Vyriausybės įstaigų, kitų valstybės institucijų ir įstaigų vadovai ir kolegialios institucijos | the heads of the Government's agencies and of the other State institutions and bodies, and the collegial institutions: one row, as the law names them together. The tax administrators and the Bank of Lithuania have rows of their own. The order held is one of the director of the Authority of Audit, Accounting, Property Valuation and Insolvency Management under the Ministry of Finance | Norminis teisės aktas (no kind); Įsakymas (no kind, text held) | text on disk |
| Courts | Konstitucinis Teismas | the Constitutional Court | Konstitucinio Teismo nutarimas (no kind); Konstitucinio Teismo sprendimas (no kind); Konstitucinio Teismo reglamentas (no kind) | left to ECLI |
| Courts | Lietuvos Aukščiausiasis Teismas | the Supreme Court of Lithuania | Sprendimas (no kind); Nutartis (no kind); Nutarimas (no kind) | left to ECLI |
| Courts | Lietuvos apeliacinis teismas | the Court of Appeal of Lithuania | Sprendimas (no kind); Nuosprendis (no kind); Nutartis (no kind); Nutarimas (no kind) | left to ECLI |
| Courts | apygardų teismai | the regional courts, one row as the Constitution names them | Sprendimas (no kind); Nuosprendis (no kind); Nutartis (no kind); Nutarimas (no kind) | left to ECLI |
| Courts | apylinkių teismai | the district courts of first instance, one row as the Constitution names them | Sprendimas (no kind); Nuosprendis (no kind); Nutartis (no kind); Nutarimas (no kind) | left to ECLI |
| Courts | Lietuvos vyriausiasis administracinis teismas | the Supreme Administrative Court of Lithuania | Sprendimas (no kind); Nutartis (no kind); Nutarimas (no kind) | left to ECLI |
| Courts | Regionų administracinis teismas | the Regional Administrative Court, the administrative court of first instance | Sprendimas (no kind) | left to ECLI |
| Tax | Valstybinė mokesčių inspekcija | the State Tax Inspectorate under the Ministry of Finance | Apibendrintas mokesčio įstatymo paaiškinimas (no kind); Išankstinis įsipareigojimas (no kind) | listed |
| Tax | Lietuvos Respublikos muitinė | the Customs of Lithuania, headed by the Customs Department under the Ministry of Finance. The Ministry of Environment and the Ministry of Agriculture administer some taxes in part (16 straipsnis); they are in the Government's row | Apibendrintas mokesčio įstatymo paaiškinimas (no kind) | listed |
| Central bank | Lietuvos bankas | the Bank of Lithuania, the central bank and the supervisor of the financial market. One row closes two areas: its law gives it the supervision of the financial market, the securities market included | Lietuvos banko valdybos nutarimas (no kind); Lietuvos banko valdybos pirmininko įsakymas (no kind) | listed |
| Local | savivaldybės (savivaldybių tarybos ir merai) | the municipalities, through their councils and mayors: one row for all of them | Savivaldybės tarybos sprendimas (no kind); Savivaldybės mero aktas (no kind) | outside version 0 |
| Other | įgaliotos atlikti viešąjį administravimą asociacijos, valstybės ar savivaldybės įmonės, viešosios įstaigos, bendrovės ir regionų plėtros tarybų kolegijos | the associations, State or municipal enterprises, public bodies and companies authorised to perform public administration, and the collegiums of the regional development councils: one row, as the law names them together | Norminis teisės aktas (no kind) | listed |

## `lu` Luxembourg

Areas closed: 9 of 9.

The closed lists:

- Constitution du Grand-Duché de Luxembourg (consolidated on 29 August 2026): Chapters III to VII and IX, Art. 83, 107, 119, 128 and 129 ([`lu/registers/body-census/constitution-consolide-20260829.txt`](evidence.md#e-lu-registers-body-census-constitution-consolide-20260829-txt)): National, Courts, Local.
- Loi du 23 décembre 2016 concernant le Journal officiel du Grand-Duché de Luxembourg, Art. 2: what the Mémorial A holds ([`lu/registers/body-census/loi-2016-12-23-journal-officiel.txt`](evidence.md#e-lu-registers-body-census-loi-2016-12-23-journal-officiel-txt)): National.
- Loi modifiée du 7 mars 1980 sur l’organisation judiciaire (consolidated on 16 September 2026): the courts of the judicial order ([`lu/registers/body-census/loi-1980-03-07-organisation-judiciaire-consolide-20260916.txt`](evidence.md#e-lu-registers-body-census-loi-1980-03-07-organisation-judiciaire-consolide-20260916-txt)): Courts.
- Loi modifiée du 7 novembre 1996 portant organisation des juridictions de l’ordre administratif (consolidated on 16 September 2025), Art. 1er ([`lu/registers/body-census/loi-1996-11-07-juridictions-ordre-administratif-consolide-20250916.txt`](evidence.md#e-lu-registers-body-census-loi-1996-11-07-juridictions-ordre-administratif-consolide-20250916-txt)): Courts.
- Loi modifiée du 19 décembre 2008 ayant pour objet la coopération interadministrative et judiciaire et le renforcement des moyens de l’Administration des contributions directes, de l’Administration de l’enregistrement et des domaines et de l’Administration des douanes et accises (consolidated on 27 December 2024) ([`lu/registers/body-census/loi-2008-12-19-cooperation-interadministrative-consolide-20241227.txt`](evidence.md#e-lu-registers-body-census-loi-2008-12-19-cooperation-interadministrative-consolide-20241227-txt)): Tax.
- Loi modifiée du 10 août 2018 portant organisation de l’Administration de l’enregistrement, des domaines et de la TVA (consolidated on 23 December 2025), Art. 1er ([`lu/registers/body-census/loi-2018-08-10-administration-enregistrement-domaines-tva-consolide-20251223.txt`](evidence.md#e-lu-registers-body-census-loi-2018-08-10-administration-enregistrement-domaines-tva-consolide-20251223-txt)): Tax.
- Loi modifiée du 27 juillet 1993 portant organisation de l’administration des douanes et accises (consolidated on 1 October 2015), Art. 1er ([`lu/registers/body-census/loi-1993-07-27-administration-douanes-accises-consolide-20151001.txt`](evidence.md#e-lu-registers-body-census-loi-1993-07-27-administration-douanes-accises-consolide-20151001-txt)): Tax.
- Code de la sécurité sociale (edition of 1 January 2026), Art. 396 (the social security institutions) and Art. 454 (the social security courts) ([`lu/registers/body-census/code-securite-sociale-20260101.txt`](evidence.md#e-lu-registers-body-census-code-securite-sociale-20260101-txt)): Social security, Courts.
- Loi modifiée du 23 décembre 1998 relative au statut monétaire et à la Banque centrale du Luxembourg (consolidated on 30 July 2021), Art. 2 ([`lu/registers/body-census/loi-1998-12-23-banque-centrale-consolide-20210730.txt`](evidence.md#e-lu-registers-body-census-loi-1998-12-23-banque-centrale-consolide-20210730-txt)): Central bank.
- Loi modifiée du 23 décembre 1998 portant création d’une commission de surveillance du secteur financier (consolidated on 20 November 2026), Art. 1er ([`lu/registers/body-census/loi-1998-12-23-cssf-consolide-20261120.txt`](evidence.md#e-lu-registers-body-census-loi-1998-12-23-cssf-consolide-20261120-txt)): Securities.
- Loi modifiée du 19 décembre 2002 concernant le registre de commerce et des sociétés ainsi que la comptabilité et les comptes annuels des entreprises (consolidated on 23 December 2025), Art. 73 ([`lu/registers/body-census/loi-2002-12-19-rcs-comptabilite-consolide-20251223.txt`](evidence.md#e-lu-registers-body-census-loi-2002-12-19-rcs-comptabilite-consolide-20251223-txt)): Accounting.
- No body in the area Regional: The Constitution makes the State indivisible and names no region; its only territorial authorities with powers of their own are the communes (Chapter IX), and the cantons and judicial districts are only limits that the law sets (Art. 7) ([`lu/registers/body-census/constitution-consolide-20260829.txt`](evidence.md#e-lu-registers-body-census-constitution-consolide-20260829-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Chambre des Députés | the Chamber of Deputies (the parliament) | loi (no kind); révision de la Constitution (no kind); Règlement de la Chambre des Députés (no kind) | listed |
| National | Grand-Duc | the Grand Duke, the head of State | règlement grand-ducal (no kind); arrêté grand-ducal (no kind); traité (no kind); mesures réglementaires (état de crise) (no kind) | listed |
| National | Gouvernement | the Government, with the Prime Minister and each minister | règlement ministériel (no kind); arrêté ministériel (no kind); règlement interne (no kind) | listed |
| National | Conseil d’État | the Council of State (it gives its opinion on every bill and draft regulation) | avis (no kind) | listed |
| National | Ombudsman | the Ombudsman. No text on disk shows it giving out rules | not named by a text on disk yet | listed |
| National | Conseil national de la justice | the National Council of Justice (it oversees the working of the courts and proposes the judges). Not a court; no text on disk shows it giving out rules | not named by a text on disk yet | listed |
| National | les établissements publics, les chambres professionnelles et les organes des professions libérales | the public bodies, the professional chambers and the bodies of the liberal professions that a law gives a power to make regulations: one row for all of them. One row in the Constitution's general words; the central bank, the financial supervisor, the social security institutions and the accounting standards body have rows of their own | règlement (no kind) | listed |
| Courts | Cour Constitutionnelle | the Constitutional Court | arrêt (no kind) | left to ECLI |
| Courts | Cour de cassation | the Court of Cassation, the highest court of the judicial order (part of the Cour supérieure de justice) | arrêt (no kind) | left to ECLI |
| Courts | Cour d’appel | the Court of Appeal (part of the Cour supérieure de justice) | arrêt (no kind) | left to ECLI |
| Courts | les tribunaux d’arrondissement de Luxembourg et de Diekirch | the two district courts: one row as the law names them | jugement (no kind) | left to ECLI |
| Courts | les justices de paix | the three justices of the peace (Luxembourg, Esch-sur-Alzette, Diekirch): one row as the law names them | jugement (no kind) | left to ECLI |
| Courts | les tribunaux du travail | the labour courts, one at the seat of each justice of the peace: one row as the law names them | jugement (no kind) | left to ECLI |
| Courts | Cour militaire | the Military Court | arrêt (no kind) | left to ECLI |
| Courts | Cour administrative | the Administrative Court, the highest court of the administrative order (tax cases among them) | arrêt (no kind) | left to ECLI |
| Courts | Tribunal administratif | the Administrative Tribunal (first instance, tax cases among them) | jugement (no kind) | left to ECLI |
| Courts | Conseil arbitral de la sécurité sociale | the social security arbitration council (the first-instance social security court) | jugement (no kind) | left to ECLI |
| Courts | Conseil supérieur de la sécurité sociale | the higher social security council (the social security court of appeal) | arrêt (no kind) | left to ECLI |
| Courts | Cour des comptes | the Court of Auditors. Not a court of the judiciary: the Constitution names it in its section on the finances of the State | not named by a text on disk yet | left to ECLI |
| Tax | Administration des contributions directes | the direct tax administration | not named by a text on disk yet | listed |
| Tax | Administration de l’enregistrement, des domaines et de la TVA | the registration duties, state property and VAT administration. Its name until 2018 was Administration de l'enregistrement et des domaines, as the 2008 law still prints it | not named by a text on disk yet | listed |
| Tax | Administration des douanes et accises | the customs and excise administration | not named by a text on disk yet | listed |
| Social security | Caisse nationale de santé | the national health fund | statuts (no kind) | listed |
| Social security | les caisses de maladie visées à l’article 48 | the sickness funds of the public sector: one row for all of them | not named by a text on disk yet | listed |
| Social security | Mutualité des employeurs | the employers' mutual insurance | statuts (no kind) | listed |
| Social security | Association d’assurance accident | the accident insurance association | règlement d’ordre intérieur (no kind) | listed |
| Social security | Caisse nationale d’assurance pension | the national pension insurance fund | not named by a text on disk yet | listed |
| Social security | Fonds de compensation | the compensation fund that manages the pension reserve | not named by a text on disk yet | listed |
| Social security | Caisse pour l’avenir des enfants | the family benefits fund | règlement d’ordre intérieur (no kind) | listed |
| Social security | Centre commun de la sécurité sociale | the joint social security centre (affiliation and contribution collection for all institutions) | règlement d’ordre intérieur (no kind) | listed |
| Central bank | Banque centrale du Luxembourg | the central bank of Luxembourg | règlement (no kind) | listed |
| Securities | Commission de surveillance du secteur financier (CSSF) | the financial sector supervisory commission (banks, investment firms, funds and the securities markets) | règlement (no kind) | listed |
| Accounting | Commission des normes comptables (CNC) | the accounting standards commission | avis (no kind); recommandation (no kind) | listed |
| Local | les communes | the communes: one row for all of them | règlement communal (no kind) | outside version 0 |

## `mt` Malta

Areas closed: 9 of 9.

The closed lists:

- Constitution of Malta, articles 48, 51, 67, 72, 79, 95, 99 and 115A ([`mt/registers/body-census/constitution-eng.txt`](evidence.md#e-mt-registers-body-census-constitution-eng-txt)): National, Courts, Local.
- Interpretation Act (Cap. 249), articles 2 and 8: what an Act is, and the instruments made under one ([`mt/registers/body-census/cap-249-interpretation-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-249-interpretation-act-eng-txt)): National.
- Code of Organization and Civil Procedure (Cap. 12), articles 3 and 4: the superior and inferior courts ([`mt/registers/body-census/cap-12-code-of-organization-and-civil-procedure-eng.txt`](evidence.md#e-mt-registers-body-census-cap-12-code-of-organization-and-civil-procedure-eng-txt)): Courts.
- Criminal Code (Cap. 9), articles 436 and 498: the Criminal Court and the Court of Criminal Appeal ([`mt/registers/body-census/cap-9-criminal-code-eng.txt`](evidence.md#e-mt-registers-body-census-cap-9-criminal-code-eng-txt)): Courts.
- Commissioner for Tax and Customs Act (Cap. 517), article 3: the Commissioner for Tax and Customs ([`mt/registers/body-census/cap-517-commissioner-for-tax-and-customs-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-517-commissioner-for-tax-and-customs-act-eng-txt)): Tax.
- Central Bank of Malta Act (Cap. 204), article 3: the Central Bank of Malta ([`mt/registers/body-census/cap-204-central-bank-of-malta-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-204-central-bank-of-malta-act-eng-txt)): Central bank.
- Malta Financial Services Authority Act (Cap. 330), articles 2 and 3: the Malta Financial Services Authority and the markets it supervises ([`mt/registers/body-census/cap-330-malta-financial-services-authority-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-330-malta-financial-services-authority-act-eng-txt)): Securities.
- Accountancy Profession Act (Cap. 281), articles 6 to 8: the Accountancy Board, on whose recommendation the Minister sets the accounting standards ([`mt/registers/body-census/cap-281-accountancy-profession-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-281-accountancy-profession-act-eng-txt)): Accounting.
- Local Government Act (Cap. 363), articles 34 and 37A and the Eleventh Schedule: the Local Councils, the six regions and their Regional Councils ([`mt/registers/body-census/cap-363-local-government-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-363-local-government-act-eng-txt)): Regional, Local.
- No body in the area Social security: The Social Security Act gives the power to make its rules to the Minister, by regulations published in the Gazette (a Legal Notice, which the Cabinet's line gives out); the Social Security Division and its Director General decide claims and give out no rules of their own ([`mt/registers/body-census/cap-318-social-security-act-eng.txt`](evidence.md#e-mt-registers-body-census-cap-318-social-security-act-eng-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Parliament of Malta | the Parliament of Malta (the President and the House of Representatives) | Act of Parliament (`act`) | **done** |
| National | House of Representatives | the House of Representatives | Standing Orders (`mt:sl-const-2`, named by a rule from an official list) | **done** |
| National | President of Malta | the President of Malta | Order (`ln`) | **done** |
| National | Cabinet | the Cabinet: the Prime Minister and the other Ministers, each of whom makes regulations | Regulations (`ln`); Legal Notice (`ln`) | **done** |
| Courts | Constitutional Court | the Constitutional Court | Judgment (no kind) | left to ECLI |
| Courts | Court of Appeal | the Court of Appeal | Judgment (no kind) | left to ECLI |
| Courts | Civil Court | the Civil Court | Judgment (no kind) | left to ECLI |
| Courts | Family Court | the Family Court | Judgment (no kind) | left to ECLI |
| Courts | Criminal Court | the Criminal Court | Judgment (no kind) | left to ECLI |
| Courts | Court of Criminal Appeal | the Court of Criminal Appeal | Judgment (no kind) | left to ECLI |
| Courts | Court of Magistrates (Malta) | the Court of Magistrates for the Island of Malta, in civil and in criminal matters | Judgment (no kind) | left to ECLI |
| Courts | Court of Magistrates (Gozo) | the Court of Magistrates for the Islands of Gozo and Comino, in civil and in criminal matters | Judgment (no kind) | left to ECLI |
| Tax | Commissioner for Tax and Customs | the Commissioner for Tax and Customs, head of the Malta Tax and Customs Administration. The office was called the Commissioner for Revenue; the Act now reads every reference to it as one to the Commissioner for Tax and Customs | Guidelines (`cftc-gl`) | **done** |
| Central bank | Central Bank of Malta | the Central Bank of Malta | Directive (`mt:cbm-directive-1`, a code cited by a name) | **done** |
| Securities | Malta Financial Services Authority | the Malta Financial Services Authority, the supervisor of the financial markets, securities among them | Rules (`mt:mfsa-rule-4`, a code cited by a name); Guidelines (no kind) | kind for some |
| Accounting | Accountancy Board | the Accountancy Board. It recommends; the Minister makes the regulations that define the accounting standards (article 8) | Directives (`mt:accountancy-board-directive-1`, a code cited by a name) | **done** |
| Local | Regional Council of the Northern Region | the Regional Council of the Northern Region. The Local Government Act, article 37A(3), makes the Regional Council "another level of Local Government" (the file prints the sentence around a note of the margin), with a power to make bye-laws: so it is local, and its acts are outside LexPin version 0. Malta's ISO 3166-2 codes are for its Local Councils and none is for a region, so the row keeps the code of the State | Bye-laws (no kind) | outside version 0 |
| Local | Regional Council of the Eastern Region | the Regional Council of the Eastern Region. The Local Government Act, article 37A(3), makes the Regional Council "another level of Local Government" (the file prints the sentence around a note of the margin), with a power to make bye-laws: so it is local, and its acts are outside LexPin version 0. Malta's ISO 3166-2 codes are for its Local Councils and none is for a region, so the row keeps the code of the State | Bye-laws (no kind) | outside version 0 |
| Local | Regional Council of the Western Region | the Regional Council of the Western Region. The Local Government Act, article 37A(3), makes the Regional Council "another level of Local Government" (the file prints the sentence around a note of the margin), with a power to make bye-laws: so it is local, and its acts are outside LexPin version 0. Malta's ISO 3166-2 codes are for its Local Councils and none is for a region, so the row keeps the code of the State | Bye-laws (no kind) | outside version 0 |
| Local | Regional Council of the Port Region | the Regional Council of the Port Region. The Local Government Act, article 37A(3), makes the Regional Council "another level of Local Government" (the file prints the sentence around a note of the margin), with a power to make bye-laws: so it is local, and its acts are outside LexPin version 0. Malta's ISO 3166-2 codes are for its Local Councils and none is for a region, so the row keeps the code of the State | Bye-laws (no kind) | outside version 0 |
| Local | Regional Council of the Southern Region | the Regional Council of the Southern Region. The Local Government Act, article 37A(3), makes the Regional Council "another level of Local Government" (the file prints the sentence around a note of the margin), with a power to make bye-laws: so it is local, and its acts are outside LexPin version 0. Malta's ISO 3166-2 codes are for its Local Councils and none is for a region, so the row keeps the code of the State | Bye-laws (no kind) | outside version 0 |
| Local | Regional Council of the Gozo Region | the Regional Council of the Gozo Region. The Local Government Act, article 37A(3), makes the Regional Council "another level of Local Government" (the file prints the sentence around a note of the margin), with a power to make bye-laws: so it is local, and its acts are outside LexPin version 0. Malta's ISO 3166-2 codes are for its Local Councils and none is for a region, so the row keeps the code of the State | Bye-laws (no kind) | outside version 0 |
| Local | Local Councils | the Local Councils: one row for all of them | Bye-laws (no kind) | outside version 0 |

## `nl` Netherlands

Areas closed: 9 of 9.

The closed lists:

- Grondwet (toestand 22 February 2023), artikelen 42, 50, 51, 73, 81, 89, 125, 127, 132a, 133 and 134 ([`nl/registers/body-census/grondwet-2023-02-22.txt`](evidence.md#e-nl-registers-body-census-grondwet-2023-02-22-txt)): National, Regional, Local.
- Bekendmakingswet (toestand 1 January 2024), artikelen 2, 4, 5 and 6: who issues each official journal and what each one publishes ([`nl/registers/body-census/bekendmakingswet-2024-01-01.txt`](evidence.md#e-nl-registers-body-census-bekendmakingswet-2024-01-01-txt)): National, Regional, Local.
- Wet op de rechterlijke organisatie (toestand 1 July 2025), artikel 2: the courts of the judiciary ([`nl/registers/body-census/wet-op-de-rechterlijke-organisatie-2025-07-01.txt`](evidence.md#e-nl-registers-body-census-wet-op-de-rechterlijke-organisatie-2025-07-01-txt)): Courts.
- Algemene wet bestuursrecht (toestand 1 July 2026), artikel 8:9: the highest administrative courts ([`nl/legal-code/awb/source/BWBR0005537_2026-07-01_1.xml`](evidence.md#e-nl-legal-code-awb-source-bwbr0005537-2026-07-01-1-xml)): Courts.
- Uitvoeringsregeling Belastingdienst 2003 (toestand 1 January 2026), artikel 2: the tax and customs administration ([`nl/registers/body-census/uitvoeringsregeling-belastingdienst-2003-2026-01-01.txt`](evidence.md#e-nl-registers-body-census-uitvoeringsregeling-belastingdienst-2003-2026-01-01-txt)): Tax.
- Wet structuur uitvoeringsorganisatie werk en inkomen (toestand 1 July 2026), artikelen 2 and 3 ([`nl/registers/body-census/wet-suwi-2026-07-01.txt`](evidence.md#e-nl-registers-body-census-wet-suwi-2026-07-01-txt)): Social security.
- Bankwet 1998 (toestand 22 September 2026), artikel 1 ([`nl/registers/body-census/bankwet-1998-2026-09-22.txt`](evidence.md#e-nl-registers-body-census-bankwet-1998-2026-09-22-txt)): Central bank.
- Wet op het financieel toezicht (toestand 29 September 2026), artikelen 1:1 and 1:25: the supervisors ([`nl/registers/body-census/wet-op-het-financieel-toezicht-2026-09-29.txt`](evidence.md#e-nl-registers-body-census-wet-op-het-financieel-toezicht-2026-09-29-txt)): Securities.
- Regeling financiële verantwoording regionale publieke media-instellingen en de RPO 2024 (toestand 4 June 2024), its annex: who publishes the accounting guidelines ([`nl/registers/body-census/regeling-verantwoording-regionale-media-2024-06-04.txt`](evidence.md#e-nl-registers-body-census-regeling-verantwoording-regionale-media-2024-06-04-txt)): Accounting.
- Wet openbare lichamen Bonaire, Sint Eustatius en Saba (toestand 15 September 2026), artikelen 1 to 4 ([`nl/registers/body-census/wet-openbare-lichamen-bes-2026-09-15.txt`](evidence.md#e-nl-registers-body-census-wet-openbare-lichamen-bes-2026-09-15-txt)): Local.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Staten-Generaal | the States General (the parliament: the Tweede Kamer and the Eerste Kamer). It makes the laws together with the government (Grondwet artikel 81) | Wet (`stb`); Reglement van Orde van de Tweede Kamer (`nl:rvo-tk`, a code cited by a name); Reglement van Orde van de Eerste Kamer (`nl:rvo-ek`, a code cited by a name); Reglement van Orde voor de Verenigde Vergadering (`nl:rvo-vv`, a code cited by a name); Kamerstuk (`kst`); Handelingen (`h`); Aanhangsel van de Handelingen (`ah`) | **done** |
| National | de regering (de Koning en de ministers) | the Government: the King and the ministers, with the state secretaries. A minister gives out the ministeriële regelingen; the King and a minister together the koninklijke besluiten | Wet (`stb`); Algemene maatregel van bestuur (`stb`); Koninklijk besluit (`stb`); Ministeriële regeling (`stcrt`); Beleidsregel (`stcrt`) | **done** |
| National | Raad van State | the Council of State (it advises on bills and general orders in council). Its court, the Afdeling bestuursrechtspraak, is a row of its own under Courts | Advies (`rvs`) | **done** |
| National | openbare lichamen voor beroep en bedrijf en andere openbare lichamen | the public bodies for trades and professions and the other public bodies set up by law, one row as the Grondwet names them together | Algemeen verbindend voorschrift (`stcrt`); Beleidsregel (`stcrt`) | **done** |
| National | bestuursorganen die niet behoren tot een openbaar lichaam | the administrative authorities that belong to no public body (independent agencies under private law), one row as the Bekendmakingswet names them together. The central bank and the conduct supervisor are among them; each has a row of its own | Algemeen verbindend voorschrift (`stcrt`); Beleidsregel (`stcrt`) | **done** |
| Regional | provinciale staten van Drenthe (`nl-dr`) | the provincial council of Drenthe | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Drenthe (`nl-dr`) | the provincial executive of Drenthe, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Flevoland (`nl-fl`) | the provincial council of Flevoland | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Flevoland (`nl-fl`) | the provincial executive of Flevoland, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Fryslân (`nl-fr`) | the provincial council of Fryslân | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Fryslân (`nl-fr`) | the provincial executive of Fryslân, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Gelderland (`nl-ge`) | the provincial council of Gelderland | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Gelderland (`nl-ge`) | the provincial executive of Gelderland, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Groningen (`nl-gr`) | the provincial council of Groningen | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Groningen (`nl-gr`) | the provincial executive of Groningen, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Limburg (`nl-li`) | the provincial council of Limburg | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Limburg (`nl-li`) | the provincial executive of Limburg, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Noord-Brabant (`nl-nb`) | the provincial council of Noord-Brabant | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Noord-Brabant (`nl-nb`) | the provincial executive of Noord-Brabant, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Noord-Holland (`nl-nh`) | the provincial council of Noord-Holland | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Noord-Holland (`nl-nh`) | the provincial executive of Noord-Holland, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Overijssel (`nl-ov`) | the provincial council of Overijssel | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Overijssel (`nl-ov`) | the provincial executive of Overijssel, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Utrecht (`nl-ut`) | the provincial council of Utrecht | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Utrecht (`nl-ut`) | the provincial executive of Utrecht, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Zeeland (`nl-ze`) | the provincial council of Zeeland | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Zeeland (`nl-ze`) | the provincial executive of Zeeland, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | provinciale staten van Zuid-Holland (`nl-zh`) | the provincial council of Zuid-Holland | Provinciale verordening (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | gedeputeerde staten van Zuid-Holland (`nl-zh`) | the provincial executive of Zuid-Holland, with the King's commissioner. It issues the provinciaal blad | Algemeen verbindend voorschrift (`prb`); Beleidsregel (`prb`) | **done** |
| Regional | de besturen van de waterschappen | the boards of the water boards. Public bodies for water management that the provinces set up and whose areas span parts of the country; one row as the Grondwet names them together; they have no ISO 3166-2 code | Algemeen verbindend voorschrift (`wsb`); Beleidsregel (`wsb`) | **done** |
| Courts | Hoge Raad der Nederlanden | the Supreme Court of the Netherlands (civil, criminal and tax cases) | Arrest (no kind); Beschikking (no kind) | left to ECLI |
| Courts | de gerechtshoven | the courts of appeal, one row as the act names them together (tax appeals among their cases) | Arrest (no kind); Beschikking (no kind); Uitspraak (no kind) | left to ECLI |
| Courts | de rechtbanken | the district courts, one row as the act names them together (first-instance tax and administrative cases among them) | Vonnis (no kind); Beschikking (no kind); Uitspraak (no kind) | left to ECLI |
| Courts | Afdeling bestuursrechtspraak van de Raad van State | the Administrative Jurisdiction Division of the Council of State (the general highest administrative court) | Uitspraak (no kind) | left to ECLI |
| Courts | Centrale Raad van Beroep | the Central Appeals Tribunal (social security and civil service cases) | Uitspraak (no kind) | left to ECLI |
| Courts | College van Beroep voor het bedrijfsleven | the Trade and Industry Appeals Tribunal | Uitspraak (no kind) | left to ECLI |
| Tax | Belastingdienst | the Tax and Customs Administration. Three directorates-general: Belastingdienst (tax), Douane (customs) and Toeslagen (allowances); the policy decisions on tax are the minister's (see the Government) | Standpunt van een kennisgroep (`kg`) | **done** |
| Social security | Uitvoeringsinstituut werknemersverzekeringen (UWV) | the Employee Insurance Agency | Beleidsregel (`stcrt`) | **done** |
| Social security | Sociale verzekeringsbank (SVB) | the Social Insurance Bank (the national insurances: old-age pension, child benefit) | Beleidsregel (`stcrt`) | **done** |
| Central bank | De Nederlandsche Bank N.V. | the central bank of the Netherlands (also the prudential supervisor) | Nadere regels (`stcrt`); Beleidsregel (`stcrt`) | **done** |
| Securities | Autoriteit Financiële Markten (AFM) | the Authority for the Financial Markets (the conduct supervisor) | Nadere regels (`stcrt`); Beleidsregel (`stcrt`) | **done** |
| Accounting | Raad voor de Jaarverslaggeving | the Dutch Accounting Standards Board. A private body that no law sets up; the courts read its guidelines as an authoritative source for artikel 2:362 lid 1 of the Civil Code | Richtlijnen voor de jaarverslaggeving (RJ Bundel) (`nl:rj`, a code cited by a name); Richtlijnen voor de jaarverslaggeving voor micro- en kleine rechtspersonen (RJk-bundel) (`nl:rjk`, a code cited by a name) | **done** |
| Local | de gemeenten (de gemeenteraad, het college van burgemeester en wethouders en de burgemeester) | the municipalities: one row for all of them. The bodies of joint arrangements under the Wet gemeenschappelijke regelingen, which act for several municipalities (or provinces, or water boards) together and issue a publicatieblad (Bekendmakingswet artikel 2 lid 5), are counted here | Gemeentelijke verordening (no kind); Beleidsregel (no kind) | outside version 0 |
| Local | de openbare lichamen Bonaire, Sint Eustatius en Saba | the three public bodies of the Caribbean Netherlands, which act as municipalities. Bonaire (nl-bq1), Saba (nl-bq2) and Sint Eustatius (nl-bq3); part of the State, not of the EU (overseas territories); each has an island council and an executive; one row like the municipalities | Eilandsverordening (no kind); Beleidsregel (no kind) | outside version 0 |

Kinds of the register that no body gives out (no body is named for them, so none is counted):

- Verdrag (`trb`): A treaty binds the Kingdom of the Netherlands, not one body: the government makes it, the Staten-Generaal approve it, and the Tractatenblad prints it. The census lists the bodies that give out acts of their own, so the journal of the treaties is given out by none of them. ([`nl/registers/body-census/grondwet-2023-02-22.txt`](evidence.md#e-nl-registers-body-census-grondwet-2023-02-22-txt)).

## `pl` Poland

Areas closed: 9 of 9.

The closed lists:

- Konstytucja Rzeczypospolitej Polskiej z dnia 2 kwietnia 1997 r., art. 10, 87, 94, 147, 149, 164, 175, 184, 188, 199, 213 and 227 (the unified text of the Chancellery of the Sejm) ([`pl/registers/body-census/konstytucja-rp.txt`](evidence.md#e-pl-registers-body-census-konstytucja-rp-txt)): National, Courts, Central bank, Local.
- Ustawa z dnia 20 lipca 2000 r. o ogłaszaniu aktów normatywnych i niektórych innych aktów prawnych, art. 8 to 13: what each official journal publishes ([`pl/registers/body-census/ustawa-o-oglaszaniu-aktow-normatywnych.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-oglaszaniu-aktow-normatywnych-txt)): National, Regional, Local.
- Ustawa z dnia 24 lipca 1998 r. o wprowadzeniu zasadniczego trójstopniowego podziału terytorialnego państwa, art. 2 to 4: the 16 voivodeships, their voivodes and their assemblies ([`pl/registers/body-census/ustawa-o-trojstopniowym-podziale-terytorialnym.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-trojstopniowym-podziale-terytorialnym-txt)): Regional.
- Ustawa z dnia 5 czerwca 1998 r. o samorządzie województwa, art. 15: the organs of a voivodeship ([`pl/registers/body-census/ustawa-o-samorzadzie-wojewodztwa.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-samorzadzie-wojewodztwa-txt)): Regional.
- Ustawa z dnia 16 listopada 2016 r. o Krajowej Administracji Skarbowej, art. 1 and 11 ([`pl/registers/body-census/ustawa-o-krajowej-administracji-skarbowej.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-krajowej-administracji-skarbowej-txt)): Tax.
- Ustawa z dnia 13 października 1998 r. o systemie ubezpieczeń społecznych, art. 3: who carries out the social insurance ([`pl/registers/body-census/ustawa-o-systemie-ubezpieczen-spolecznych.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-systemie-ubezpieczen-spolecznych-txt)): Social security.
- Ustawa z dnia 20 grudnia 1990 r. o ubezpieczeniu społecznym rolników, art. 2: who carries out the farmers' social insurance ([`pl/registers/body-census/ustawa-o-ubezpieczeniu-spolecznym-rolnikow.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-ubezpieczeniu-spolecznym-rolnikow-txt)): Social security.
- Ustawa z dnia 29 sierpnia 1997 r. o Narodowym Banku Polskim ([`pl/registers/body-census/ustawa-o-narodowym-banku-polskim.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-narodowym-banku-polskim-txt)): Central bank.
- Ustawa z dnia 21 lipca 2006 r. o nadzorze nad rynkiem finansowym, art. 3 ust. 4: the supervisor of the whole financial market ([`pl/registers/body-census/ustawa-o-nadzorze-nad-rynkiem-finansowym.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-nadzorze-nad-rynkiem-finansowym-txt)): Securities.
- Ustawa z dnia 29 września 1994 r. o rachunkowości, art. 10 ust. 3: who gives out the national accounting standards ([`pl/registers/body-census/ustawa-o-rachunkowosci.txt`](evidence.md#e-pl-registers-body-census-ustawa-o-rachunkowosci-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Sejm | the Sejm (the lower chamber of parliament). The Marshal of the Sejm, its organ, gives out the consolidated texts of the statutes | Ustawa (`ustawa`); Ustawa o zmianie Konstytucji (no kind); Uchwała Sejmu (`uchwala`); Regulamin Sejmu (no kind); Obwieszczenie Marszałka Sejmu (tekst jednolity ustawy) (`obwieszczenie`); Postanowienie Marszałka Sejmu (no kind) | kind for some |
| National | Senat | the Senate (the upper chamber of parliament). It shares the legislative power with the Sejm; a statute is listed under the Sejm, which passes it | Uchwała Senatu (no kind); Regulamin Senatu (no kind); Apel (`apel`); Opinia (`opinia`) | kind for some |
| National | Zgromadzenie Narodowe | the National Assembly (the Sejm and the Senate sitting together) | Regulamin Zgromadzenia Narodowego (no kind); Uchwała Zgromadzenia Narodowego (no kind); Konstytucja (its record prints the type «Ustawa») (`ustawa`) | kind for some |
| National | Prezydent Rzeczypospolitej Polskiej | the President of the Republic | Rozporządzenie z mocą ustawy (no kind); Rozporządzenie (`rozporzadzenie`); Zarządzenie (`zarzadzenie`); Postanowienie (`postanowienie`) | kind for some |
| National | Rada Ministrów | the Council of Ministers (the government) | Rozporządzenie (no kind); Uchwała Rady Ministrów (`uchwala`); Stanowisko (`stanowisko`) | kind for some |
| National | Prezes Rady Ministrów | the Prime Minister (the President of the Council of Ministers) | Rozporządzenie (no kind); Zarządzenie Prezesa Rady Ministrów (`zarzadzenie`); Pismo okólne (`pismo-okolne`) | kind for some |
| National | ministrowie kierujący działami administracji rządowej | the ministers, each heading a branch of the government administration: one row, as the Constitution names them | Rozporządzenie (`rozporzadzenie`); Obwieszczenie (`obwieszczenie`); Komunikat (`komunikat`); Zawiadomienie (`zawiadomienie`); Okólnik (`okolnik`); Instrukcja (`instrukcja`); Przepisy (`przepisy`); Przepisy wykonawcze (`przepisy-wykonawcze`); Sprostowanie (`sprostowanie`); Wyjaśnienie (`wyjasnienie`); Zarządzenie (no kind); Zarządzenie (in a journal with a code) (`zarzadzenie`); Decyzja (in a journal with a code) (`decyzja`); Postanowienie (in a journal with a code) (`postanowienie`); Ogłoszenie (in a journal with a code) (`ogloszenie`); Informacja (in a journal with a code) (`informacja`) | kind for some |
| National | przewodniczący określonych w ustawach komitetów | the chairs of the committees that a statute sets up, when they sit in the Council of Ministers | Rozporządzenie (no kind) | listed |
| National | Krajowa Rada Radiofonii i Telewizji | the National Broadcasting Council | Rozporządzenie (no kind); Uchwała (no kind); Ogłoszenie (of its chair) (`ogloszenie`) | kind for some |
| National | Państwowa Komisja Wyborcza | the National Electoral Commission | Uchwała (no kind); Obwieszczenie (no kind); Informacja (`informacja`) | kind for some |
| National | urzędy centralne | the central offices of the government administration, each with its own official journal: one row, as the law names them | Akt normatywny (no kind); Zarządzenie (in a journal with a code) (`zarzadzenie`); Decyzja (in a journal with a code) (`decyzja`); Wytyczne (in a journal with a code) (`wytyczne`); Obwieszczenie (in a journal with a code) (`obwieszczenie`); Porozumienie (in a journal with a code) (`porozumienie`); Aneks (in a journal with a code) (`aneks`); Regulamin (in a journal with a code) (`regulamin`); Komunikat (in a journal with a code) (`komunikat`); Wykaz (in a journal with a code) (`wykaz`); Informacja (in a journal with a code) (`informacja`); Zarządzenie wewnętrzne (in a journal with a code) (`zarzadzenie-wewnetrzne`); Komunikat (in the journal of the Urząd Lotnictwa Cywilnego) (`komunikat`); Ogłoszenie (in the journal of the Urząd Lotnictwa Cywilnego) (`ogloszenie`); Obwieszczenie (in the journal of the Urząd Lotnictwa Cywilnego) (`obwieszczenie`); Wytyczne (in the journal of the Urząd Lotnictwa Cywilnego) (`wytyczne`); Decyzja (in the journal of the Urząd Lotnictwa Cywilnego) (`decyzja`); Zarządzenie (in the journal of the Urząd Lotnictwa Cywilnego) (`zarzadzenie`) | kind for some |
| Regional | Sejmik Województwa Dolnośląskiego (`pl-02`) | the regional assembly (sejmik) of the dolnośląskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Dolnośląskiego (`pl-02`) | the executive board of the dolnośląskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Aneks (`aneks`); Komunikat (`komunikat`); Porozumienie (`porozumienie`) | **done** |
| Regional | Wojewoda Dolnośląski (`pl-02`) | the voivode of the dolnośląskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Obwieszczenie (`obwieszczenie`); Ogłoszenie (`ogloszenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Kujawsko-Pomorskiego (`pl-04`) | the regional assembly (sejmik) of the kujawsko-pomorskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (no kind); Statut województwa (no kind); Uchwała budżetowa (no kind) | listed |
| Regional | Zarząd Województwa Kujawsko-Pomorskiego (`pl-04`) | the executive board of the kujawsko-pomorskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | not named by a text on disk yet | listed |
| Regional | Wojewoda Kujawsko-Pomorski (`pl-04`) | the voivode of the kujawsko-pomorskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (no kind) | listed |
| Regional | Sejmik Województwa Lubelskiego (`pl-06`) | the regional assembly (sejmik) of the lubelskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (no kind); Statut województwa (no kind); Uchwała budżetowa (no kind) | listed |
| Regional | Zarząd Województwa Lubelskiego (`pl-06`) | the executive board of the lubelskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | not named by a text on disk yet | listed |
| Regional | Wojewoda Lubelski (`pl-06`) | the voivode of the lubelskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (no kind) | listed |
| Regional | Sejmik Województwa Lubuskiego (`pl-08`) | the regional assembly (sejmik) of the lubuskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Lubuskiego (`pl-08`) | the executive board of the lubuskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Komunikat (`komunikat`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Lubuski (`pl-08`) | the voivode of the lubuskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rejestr (`rejestr`); Rozporządzenie porządkowe (`rozporzadzenie-porzadkowe`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Łódzkiego (`pl-10`) | the regional assembly (sejmik) of the łódzkie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Łódzkiego (`pl-10`) | the executive board of the łódzkie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Łódzki (`pl-10`) | the voivode of the łódzkie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Małopolskiego (`pl-12`) | the regional assembly (sejmik) of the małopolskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`); Obwieszczenie (`obwieszczenie`) | **done** |
| Regional | Zarząd Województwa Małopolskiego (`pl-12`) | the executive board of the małopolskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Aneks (`aneks`); Porozumienie (`porozumienie`); Sprawozdanie (`sprawozdanie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Małopolski (`pl-12`) | the voivode of the małopolskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozporządzenie porządkowe (`rozporzadzenie-porzadkowe`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Mazowieckiego (`pl-14`) | the regional assembly (sejmik) of the mazowieckie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`); Porozumienie (`porozumienie`) | **done** |
| Regional | Zarząd Województwa Mazowieckiego (`pl-14`) | the executive board of the mazowieckie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Komunikat (`komunikat`); Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Mazowiecki (`pl-14`) | the voivode of the mazowieckie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozporządzenie porządkowe (`rozporzadzenie-porzadkowe`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Wskazanie nadzorcze (`wskazanie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Opolskiego (`pl-16`) | the regional assembly (sejmik) of the opolskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Opolskiego (`pl-16`) | the executive board of the opolskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Aneks (`aneks`); Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Opolski (`pl-16`) | the voivode of the opolskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Ogłoszenie (`ogloszenie`); Porozumienie (`porozumienie`); Postanowienie (`postanowienie`); Rozporządzenie porządkowe (`rozporzadzenie-porzadkowe`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Podkarpackiego (`pl-18`) | the regional assembly (sejmik) of the podkarpackie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`); Obwieszczenie (`obwieszczenie`) | **done** |
| Regional | Zarząd Województwa Podkarpackiego (`pl-18`) | the executive board of the podkarpackie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Komunikat (`komunikat`) | **done** |
| Regional | Wojewoda Podkarpacki (`pl-18`) | the voivode of the podkarpackie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Podlaskiego (`pl-20`) | the regional assembly (sejmik) of the podlaskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Podlaskiego (`pl-20`) | the executive board of the podlaskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Aneks (`aneks`); Komunikat (`komunikat`); Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Podlaski (`pl-20`) | the voivode of the podlaskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Ogłoszenie (`ogloszenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Pomorskiego (`pl-22`) | the regional assembly (sejmik) of the pomorskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Pomorskiego (`pl-22`) | the executive board of the pomorskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Komunikat (`komunikat`); Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Pomorski (`pl-22`) | the voivode of the pomorskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Dokument (`dokument`); Obwieszczenie (`obwieszczenie`); Ogłoszenie (`ogloszenie`); Porozumienie (`porozumienie`); Rozporządzenie porządkowe (`rozporzadzenie-porzadkowe`); Rozstrzygnięcie (`rozstrzygniecie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Śląskiego (`pl-24`) | the regional assembly (sejmik) of the śląskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Śląskiego (`pl-24`) | the executive board of the śląskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Aneks (`aneks`); Komunikat (`komunikat`); Porozumienie (`porozumienie`); Sprawozdanie (`sprawozdanie`) | **done** |
| Regional | Wojewoda Śląski (`pl-24`) | the voivode of the śląskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Informacja (`informacja`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozporządzenie porządkowe (`rozporzadzenie-porzadkowe`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Świętokrzyskiego (`pl-26`) | the regional assembly (sejmik) of the świętokrzyskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Świętokrzyskiego (`pl-26`) | the executive board of the świętokrzyskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Komunikat (`komunikat`); Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Świętokrzyski (`pl-26`) | the voivode of the świętokrzyskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Warmińsko-Mazurskiego (`pl-28`) | the regional assembly (sejmik) of the warmińsko-mazurskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`) | **done** |
| Regional | Zarząd Województwa Warmińsko-Mazurskiego (`pl-28`) | the executive board of the warmińsko-mazurskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Komunikat (`komunikat`); Porozumienie (`porozumienie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Warmińsko-Mazurski (`pl-28`) | the voivode of the warmińsko-mazurskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | Sejmik Województwa Wielkopolskiego (`pl-30`) | the regional assembly (sejmik) of the wielkopolskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (no kind); Statut województwa (no kind); Uchwała budżetowa (no kind) | listed |
| Regional | Zarząd Województwa Wielkopolskiego (`pl-30`) | the executive board of the wielkopolskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | not named by a text on disk yet | listed |
| Regional | Wojewoda Wielkopolski (`pl-30`) | the voivode of the wielkopolskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (no kind) | listed |
| Regional | Sejmik Województwa Zachodniopomorskiego (`pl-32`) | the regional assembly (sejmik) of the zachodniopomorskie voivodeship. It makes local law that binds in the voivodeship (akty prawa miejscowego), not statutes: Poland is a unitary State. Its journal prints each of the three as an «Uchwała» | Akt prawa miejscowego (`uchwala`); Statut województwa (`uchwala`); Uchwała budżetowa (`uchwala`); Obwieszczenie (`obwieszczenie`) | **done** |
| Regional | Zarząd Województwa Zachodniopomorskiego (`pl-32`) | the executive board of the zachodniopomorskie voivodeship. It carries out the assembly's resolutions; no law on disk names a rule it makes, and its journal prints the acts it gives out | Aneks (`aneks`); Porozumienie (`porozumienie`); Sprawozdanie (`sprawozdanie`); Uchwała (`uchwala`) | **done** |
| Regional | Wojewoda Zachodniopomorski (`pl-32`) | the voivode of the zachodniopomorskie voivodeship (the representative of the Council of Ministers there). A body of the State, not of the voivodeship's self-government; its acts are printed in the voivodeship's journal, and keyed under the voivodeship's code. Its journal prints its local law as a «Rozporządzenie» | Akt prawa miejscowego (`rozporzadzenie`); Aneks (`aneks`); Obwieszczenie (`obwieszczenie`); Ogłoszenie (`ogloszenie`); Porozumienie (`porozumienie`); Rozstrzygnięcie nadzorcze (`rozstrzygniecie-nadzorcze`); Zarządzenie (`zarzadzenie`) | **done** |
| Regional | organy administracji niezespolonej | the field bodies of the State administration outside the voivode's office: one row, as the law names them. Like the voivode, they make local law for the area they act for | Akt prawa miejscowego (no kind) | listed |
| Courts | Trybunał Konstytucyjny | the Constitutional Tribunal | Orzeczenie (a «Wyrok»: its record prints the type «Orzeczenie») (`orzeczenie`); Postanowienie (`postanowienie`) | **done** |
| Courts | Trybunał Stanu | the State Tribunal (it tries the highest officers of State) | Wyrok (no kind) | left to ECLI |
| Courts | Sąd Najwyższy | the Supreme Court | Wyrok (no kind) | left to ECLI |
| Courts | sądy powszechne | the common courts (the courts of appeal, the regional and the district courts): one row, as the Constitution names them | Wyrok (no kind) | left to ECLI |
| Courts | Naczelny Sąd Administracyjny | the Supreme Administrative Court | Wyrok (no kind) | left to ECLI |
| Courts | inne sądy administracyjne | the other administrative courts (the voivodeship administrative courts): one row, as the Constitution names them | Wyrok (no kind) | left to ECLI |
| Courts | sądy wojskowe | the military courts: one row, as the Constitution names them | Wyrok (no kind) | left to ECLI |
| Tax | Krajowa Administracja Skarbowa (KAS) | the National Revenue Administration (tax and customs). One row for the administration and its organs (art. 11: the minister of public finance, the Head of KAS, the director of the National Tax Information and the tax and customs offices) | Interpretacja ogólna (no kind); Interpretacja indywidualna (no kind); Wiążąca informacja stawkowa (no kind) | listed |
| Social security | Zakład Ubezpieczeń Społecznych (ZUS) | the Social Insurance Institution | Interpretacja indywidualna (no kind) | listed |
| Social security | Kasa Rolniczego Ubezpieczenia Społecznego (KRUS) | the Agricultural Social Insurance Fund (the farmers' social insurance) | Interpretacja indywidualna (no kind) | listed |
| Central bank | Narodowy Bank Polski (NBP) | the National Bank of Poland. Its organs are its President, the Monetary Policy Council and its Management Board | Uchwała (no kind); Zarządzenie Prezesa NBP (no kind); Założenia polityki pieniężnej (no kind) | listed |
| Securities | Komisja Nadzoru Finansowego (KNF) | the Polish Financial Supervision Authority. One supervisor for the whole financial market: banks, insurance, pensions and the capital market | Uchwała (`uchwala`); Rekomendacja (`uchwala`) | **done** |
| Accounting | Komitet Standardów Rachunkowości | the Accounting Standards Committee | Krajowy standard rachunkowości (no kind) | listed |
| Local | gminy i powiaty | the municipalities and the districts, with the metropolitan union: one row for all of them | Akt prawa miejscowego (no kind); Statut gminy, statut powiatu (no kind); Uchwała budżetowa (no kind) | outside version 0 |
| Other | Rada Regencyjna | the Regency Council, as the records of two acts of 1918 name the body | Orędzie (`oredzie`); Reskrypt (`reskrypt`) | **done** |
| Other | Rada Państwa | the Council of State, as the record of a Dekret of 1989 names the body | Dekret (`dekret`) | **done** |
| Other | Prezydium Komitetu Nagród Państwowych | the Presidium of the State Awards Committee, as the record of its Wytyczne of 1971 names the body | Wytyczne (`wytyczne`) | **done** |

Kinds of the register that no body gives out (no body is named for them, so none is counted):

- Umowa międzynarodowa (`umowa-miedzynarodowa`); Konwencja (`konwencja`); Traktat (`traktat`); Układ (`uklad`); Protokół (`protokol`); Akt (`akt`); Deklaracja (`deklaracja`); Statut (`statut`); Rezolucja (`rezolucja`); Dokument wypowiedzenia (`dokument-wypowiedzenia`); Oświadczenie (`oswiadczenie`); Oświadczenie rządowe (`oswiadczenie-rzadowe`); Sprawozdanie (`sprawozdanie`); Umowa (`umowa`); Umowa zbiorowa (`umowa-zbiorowa`); Wypis (`wypis`); Lista (`lista`): The record of each act of these kinds in the Dziennik Ustaw or the Monitor Polski names no body that gave it out: the international agreements and the acts about them, the government's statements, and acts of before 1957. An international agreement is made by States together; the Constitution says who concludes it (the Council of Ministers, art. 146) and who ratifies it (the President, art. 133) ([`pl/registers/eli-act-types/act-types.json`](evidence.md#e-pl-registers-eli-act-types-act-types-json)).

## `pt` Portugal

Areas closed: 9 of 9.

The closed lists:

- Constituição da República Portuguesa (as republished on 12 August 2005), artigos 102.º, 110.º, 119.º, 209.º, 230.º, 231.º, 236.º and 241.º ([`pt/legal-code/constituicao/lei-constitucional-1-2005-dr-2005-08-12.reading.txt`](evidence.md#e-pt-legal-code-constituicao-lei-constitucional-1-2005-dr-2005-08-12-reading-txt)): National, Regional, Courts, Central bank, Local.
- Lei n.º 74/98, artigo 8.º n.º 1 (as republished by Lei n.º 43/2014): the categories of act the Diário da República numbers apart ([`pt/legal-code/lei-formulario-74-98/lei-43-2014-dr-2014-07-11.reading.txt`](evidence.md#e-pt-legal-code-lei-formulario-74-98-lei-43-2014-dr-2014-07-11-reading-txt)): National.
- Lei Geral Tributária, artigo 1.º n.º 3: who makes up the tax administration ([`pt/tax-code/lgt/lgt-dre-2025-03-27-raw.txt`](evidence.md#e-pt-tax-code-lgt-lgt-dre-2025-03-27-raw-txt)): Tax.
- Decreto-Lei n.º 83/2012, artigos 1.º and 3.º: the Instituto da Segurança Social, I. P., and its mission, the management of the social security schemes ([`pt/registers/body-census/decreto-lei-83-2012-dr-2012-03-30.reading.txt`](evidence.md#e-pt-registers-body-census-decreto-lei-83-2012-dr-2012-03-30-reading-txt)): Social security.
- Lei n.º 83/2017, artigo 2.º: the sector authorities ([`pt/legal-code/aml/lei-83-2017-consolidado-2025-12-22.txt`](evidence.md#e-pt-legal-code-aml-lei-83-2017-consolidado-2025-12-22-txt)): Securities.
- Decreto-Lei n.º 158/2009 (the SNC, as republished by Decreto-Lei n.º 98/2015), annex, 5.2: who proposes the standards ([`pt/accounting/snc-decreto-lei-158-2009/decreto-lei-98-2015-republica-dl-158-2009.reading.txt`](evidence.md#e-pt-accounting-snc-decreto-lei-158-2009-decreto-lei-98-2015-republica-dl-158-2009-reading-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Assembleia da República | the Assembly of the Republic (the parliament) | Lei Constitucional (`lei-constitucional`); Lei Orgânica (`lei-organica`); Lei (`lei`); Resolução da Assembleia da República (`ar-resolucao`); Declaração (`declaracao`); Declaração de Retificação (`decl-ret`); Regimento da Assembleia da República (the act, numbered) (`ar-regimento`); Regimento da Assembleia da República (the rules, in the annex of n.º 1/2020) (`pt:rar`, a code cited by a name) | **done** |
| National | Presidente da República | the President of the Republic | Decreto do Presidente da República (`pr-decreto`) | **done** |
| National | Governo | the Government, with the Council of Ministers and each member of the Government. The Council of Ministers gives out the Resoluções; a member of the Government the Portarias and the Despachos | Decreto-Lei (`dl`); Decreto (`decreto`); Decreto Regulamentar (`dreg`); Resolução do Conselho de Ministros (`cm-resolucao`); Portaria (`portaria`); Despacho (`despacho`); Despacho Normativo (`despacho-normativo`); Despacho Conjunto (`despacho-conjunto`); Regulamento (Diário da República, 2.ª série) (`regulamento`); Aviso (`aviso`); Declaração de Retificação (`decl-ret`) | **done** |
| National | Conselho de Estado | the Council of State (it advises the President) | Parecer (`ce-parecer`); Regimento do Conselho de Estado (the rules of 1984) (`pt:rce`, a code cited by a name); Regimento do Conselho de Estado (an act that amends it, numbered) (`ce-regimento`) | **done** |
| Regional | Assembleia Legislativa da Região Autónoma dos Açores (`pt-20`) | the Legislative Assembly of the Azores | Decreto Legislativo Regional (`dlr`); Resolução (`alr-resolucao`); Decreto Regional (`decreto-regional`); Regimento (the annex of Resolução n.º 15/2003/A) (`pt-20:ral`, a code cited by a name) | **done** |
| Regional | Governo Regional dos Açores (`pt-20`) | the Regional Government of the Azores | Decreto Regulamentar Regional (`drr`); Portaria (`portaria`); Resolução do Conselho do Governo (`cgr-resolucao`) | **done** |
| Regional | Assembleia Legislativa da Região Autónoma da Madeira (`pt-30`) | the Legislative Assembly of Madeira | Decreto Legislativo Regional (`dlr`); Resolução (`alr-resolucao`); Decreto Regional (`decreto-regional`); Regimento (Resolução n.º 1/2000/M is its own text) (`alr-resolucao`) | **done** |
| Regional | Governo Regional da Madeira (`pt-30`) | the Regional Government of Madeira | Decreto Regulamentar Regional (`drr`); Portaria (`portaria`); Resolução do Conselho do Governo (`cgr-resolucao`); Despacho (`despacho`); Declaração de Retificação (`decl-ret`) | **done** |
| Regional | Representante da República para a Região Autónoma dos Açores | the Representative of the Republic for the Azores | Decreto (`rr-acores-decreto`) | **done** |
| Regional | Representante da República para a Região Autónoma da Madeira | the Representative of the Republic for Madeira | Decreto (`rr-madeira-decreto`) | **done** |
| Courts | Tribunal Constitucional | the Constitutional Court | Acórdão (`tc-acordao`) | **done** |
| Courts | Supremo Tribunal de Justiça | the Supreme Court of Justice | Acórdão (`stj-acordao`) | **done** |
| Courts | os tribunais judiciais de primeira e de segunda instância | the ordinary courts of first and second instance (the courts of appeal and the district courts), one row as the Constitution names them | Decisão (no kind) | left to ECLI |
| Courts | Supremo Tribunal Administrativo | the Supreme Administrative Court | Acórdão (`sta-acordao`) | **done** |
| Courts | os demais tribunais administrativos e fiscais | the other administrative and tax courts, one row as the Constitution names them | Decisão (no kind) | left to ECLI |
| Courts | Tribunal de Contas | the Court of Auditors | Acórdão (`tdc-acordao`) | **done** |
| Courts | tribunais marítimos | the maritime courts | Decisão (no kind) | left to ECLI |
| Courts | tribunais arbitrais | the arbitration courts (tax arbitration among them) | Decisão (no kind) | left to ECLI |
| Courts | julgados de paz | the justices of the peace | Decisão (no kind) | left to ECLI |
| Tax | Autoridade Tributária e Aduaneira | the Tax and Customs Authority | Ofício-Circulado (`at-oc`); Informação vinculativa (`at-fd`); Circular (`at-circ`) | **done** |
| Social security | Instituto da Segurança Social, I. P. (ISS, I. P.) | the Social Security Institute | Guia Prático (`pt:iss-gp-1009`, named by a rule from an official list); Perguntas Frequentes (`pt:iss-pf-trabalhadores-independentes`, a code cited by a name); Deliberação (of its Conselho Diretivo, in the 2.ª série) (`deliberacao`) | **done** |
| Central bank | Banco de Portugal | the Bank of Portugal | Aviso (`bdp-aviso`); Instrução (`bdp-instrucao`) | **done** |
| Securities | Comissão do Mercado de Valores Mobiliários (CMVM) | the Securities Market Commission | Regulamento da CMVM (`cmvm-regulamento`); Instrução da CMVM (`cmvm-instrucao`) | **done** |
| Accounting | Comissão de Normalização Contabilística (CNC) | the Accounting Standards Committee. It proposes the standards; the Diário da República publishes each as an Aviso | Aviso (a standard of the SNC) (`aviso`) | **done** |
| Local | as autarquias locais (freguesias e municípios) | the local authorities (parishes and municipalities): one row for all of them | Regulamento (no kind) | outside version 0 |
| Other | Autoridade de Supervisão de Seguros e Fundos de Pensões | the Insurance and Pension Funds Supervisory Authority | Norma Regulamentar (`asf-nr`) | **done** |
| Other | Unidade de Implementação da Lei de Enquadramento Orçamental (UNILEO) | the unit that puts the budget framework law in place | Norma Técnica (`unileo-nt`) | **done** |
| Other | Direção-Geral dos Impostos (DGCI) | the former tax directorate. It no longer exists: the Autoridade Tributária e Aduaneira took its place in 2012 | Circular (`at-circ`); Informação (not published by its body, outside version 0) | **done** |
| Other | Direcção-Geral das Alfândegas e dos Impostos Especiais sobre o Consumo | the former customs and excise directorate. It no longer exists: the Autoridade Tributária e Aduaneira took its place in 2012 | Circular (`dgaiec-circ`) | **done** |
| Other | Centro de Estudos Fiscais | the tax studies centre of the tax administration | Parecer (not published by its body, outside version 0) | outside version 0 |
| Other | Conselho Superior de Estatística (CSE) | the council that steers the national statistics system. Its Deliberação n.º 967/2010 approves the classification of occupations (CPP/2010) that the IFICI and NHR portarias name | Deliberação (in the 2.ª série) (`deliberacao`) | **done** |
| Other | Comissão Interministerial de Coordenação do Acordo de Parceria | the inter-ministry committee that runs the EU partnership agreement funds | Deliberação (`cic2020-deliberacao`) | **done** |
| Other | Comissão Interministerial de Coordenação do Portugal 2030 (CIC Portugal 2030) | the inter-ministry committee that runs the EU funds of 2021 to 2027. It took over the powers of the committee of the Acordo de Parceria (Decreto-Lei n.º 5/2023, artigo 72.º n.º 1). It decides as a plenária, as a permanente and as a subcommittee for the FAMI programme, and each numbers its own | Deliberação (`cic2030-deliberacao`) | **done** |

## `ro` Romania

Areas closed: 8 of 9. Open: Social security.

The closed lists:

- Constituţia României (as revised by Legea nr. 429/2003), articolele 61, 67, 73, 100, 102, 108, 115, 121 to 123, 126, 133, 140, 142 and 147 ([`ro/registers/body-census/constitutia-romaniei-2003.txt`](evidence.md#e-ro-registers-body-census-constitutia-romaniei-2003-txt)): National, Courts, Local.
- Legea nr. 304/2022 privind organizarea judiciară, articolul 2 (2): the courts ([`ro/registers/body-census/legea-304-2022-organizarea-judiciara.txt`](evidence.md#e-ro-registers-body-census-legea-304-2022-organizarea-judiciara-txt)): Courts.
- Codul de procedură fiscală (Legea nr. 207/2015), articolul 1 points 30 to 32 and articolul 5: the tax administration ([`ro/registers/body-census/codul-de-procedura-fiscala-legea-207-2015.txt`](evidence.md#e-ro-registers-body-census-codul-de-procedura-fiscala-legea-207-2015-txt)): Tax.
- Legea nr. 129/2019, articolul 26 (1): the supervisors ([`ro/registers/body-census/legea-129-2019-spalarea-banilor.txt`](evidence.md#e-ro-registers-body-census-legea-129-2019-spalarea-banilor-txt)): Securities.
- Regulamentul nr. 2/2021 privind organizarea şi funcţionarea Băncii Naţionale a României, articolul 2 ([`ro/registers/body-census/regulamentul-bnr-2-2021.txt`](evidence.md#e-ro-registers-body-census-regulamentul-bnr-2-2021-txt)): Central bank.
- Legea contabilităţii nr. 82/1991 (republished), articolul 4: who issues the accounting rules ([`ro/registers/body-census/legea-contabilitatii-82-1991.txt`](evidence.md#e-ro-registers-body-census-legea-contabilitatii-82-1991-txt)): Accounting.
- No body in the area Regional: Romania is a unitary State whose territory is organised only in communes, towns and counties, all of them local authorities ([`ro/registers/body-census/constitutia-romaniei-2003.txt`](evidence.md#e-ro-registers-body-census-constitutia-romaniei-2003-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Parlamentul (Camera Deputaţilor şi Senatul) | the Parliament, made of the Chamber of Deputies and the Senate. Each chamber also adopts its own decisions and its own rules of procedure | Lege constituţională (no kind); Lege organică (no kind); Lege ordinară (no kind); Hotărâre (no kind); Moţiune (no kind); Regulament (no kind) | listed |
| National | Preşedintele României | the President of Romania | Decret (no kind) | listed |
| National | Guvernul | the Government, with the Prime Minister and each minister. A minister gives out orders (ordine) | Hotărâre (no kind); Ordonanţă (no kind); Ordonanţă de urgenţă (no kind); Ordin al ministrului (no kind) | listed |
| National | prefectul | the prefect: the Government's representative in each county and in Bucharest, one row for all of them | not named by a text on disk yet | listed |
| National | Consiliul Superior al Magistraturii | the Superior Council of the Magistracy | Hotărâre (no kind) | listed |
| Courts | Curtea Constituţională | the Constitutional Court | Decizie (no kind) | left to ECLI |
| Courts | Înalta Curte de Casaţie şi Justiţie | the High Court of Cassation and Justice | Hotărâre judecătorească (no kind); Hotărâre prealabilă (no kind) | left to ECLI |
| Courts | curţi de apel | the courts of appeal | Hotărâre judecătorească (no kind) | left to ECLI |
| Courts | tribunale | the county courts (tribunals) | Hotărâre judecătorească (no kind) | left to ECLI |
| Courts | tribunale specializate | the specialised tribunals | Hotărâre judecătorească (no kind) | left to ECLI |
| Courts | instanţe militare | the military courts | Hotărâre judecătorească (no kind) | left to ECLI |
| Courts | judecătorii | the first-instance courts (judecătorii) | Hotărâre judecătorească (no kind) | left to ECLI |
| Courts | Curtea de Conturi | the Court of Accounts. It audits public money; since 2003 the specialised courts decide the disputes that arise from its work | not named by a text on disk yet | left to ECLI |
| Tax | Agenția Națională de Administrare Fiscală (A.N.A.F.) | the National Agency for Fiscal Administration, the customs administration among its structures | Ordin al președintelui A.N.A.F. (no kind); Soluție fiscală individuală anticipată (no kind); Acord de preț în avans (no kind) | listed |
| Tax | Ministerul Finanțelor Publice | the Ministry of Public Finance, as a tax authority | Ordin al ministrului finanțelor publice (no kind) | listed |
| Tax | Comisia fiscală centrală | the Central Tax Commission, inside the Ministry of Public Finance: its decisions make the tax codes apply in one way | Decizie (no kind) | listed |
| Central bank | Banca Națională a României | the National Bank of Romania | Regulament (no kind); Ordin (no kind); Normă (no kind); Circulară (no kind); Decizie (no kind) | listed |
| Securities | Autoritatea de Supraveghere Financiară | the Financial Supervisory Authority (securities, insurance and private pensions) | Reglementare sectorială (no kind); Instrucţiune sectorială (no kind); Reglementare contabilă (for the entities it supervises) (no kind) | listed |
| Accounting | Ministerul Economiei şi Finanţelor | the ministry of finance, as the accounting law names it in the text on disk (today the Ministry of Finance). The National Bank and the Financial Supervisory Authority issue the accounting rules of the entities they supervise, with the ministry's opinion | Norme şi reglementări contabile (no kind) | listed |
| Local | autorităţile administraţiei publice locale: consiliile locale, primarii şi consiliile judeţene | the local authorities of the communes, towns and counties (local councils, mayors and county councils): one row for all of them | Hotărâre a consiliului local (no kind) | outside version 0 |

## `sk` Slovakia

Areas closed: 9 of 9.

The closed lists:

- Ústava Slovenskej republiky (č. 460/1992 Zb., as in force from 1 November 2025), čl. 56, 64, 68, 69, 72, 101, 108, 123, 124 and 143 ([`sk/registers/body-census/ustava-sr.txt`](evidence.md#e-sk-registers-body-census-ustava-sr-txt)): National, Regional, Courts, Central bank, Local.
- Zákon č. 400/2015 Z. z. o tvorbe právnych predpisov a o Zbierke zákonov Slovenskej republiky, § 1 and 13: the kinds of legal act and the other acts the Collection publishes ([`sk/registers/body-census/zakon-o-tvorbe-pravnych-predpisov-a-zbierke-zakonov.txt`](evidence.md#e-sk-registers-body-census-zakon-o-tvorbe-pravnych-predpisov-a-zbierke-zakonov-txt)): National.
- Zákon č. 221/1996 Z. z. o územnom a správnom usporiadaní Slovenskej republiky, § 1 and 2: the municipalities and the higher territorial units ([`sk/registers/body-census/zakon-o-uzemnom-a-spravnom-usporiadani.txt`](evidence.md#e-sk-registers-body-census-zakon-o-uzemnom-a-spravnom-usporiadani-txt)): Regional, Local.
- Zákon č. 302/2001 Z. z. o samospráve vyšších územných celkov, § 1 and 2: the 8 self-governing regions and their organs ([`sk/registers/body-census/zakon-o-samosprave-vyssich-uzemnych-celkov.txt`](evidence.md#e-sk-registers-body-census-zakon-o-samosprave-vyssich-uzemnych-celkov-txt)): Regional.
- Zákon č. 35/2019 Z. z. o finančnej správe, § 2: the State bodies for taxes, fees and customs ([`sk/registers/body-census/zakon-o-financnej-sprave.txt`](evidence.md#e-sk-registers-body-census-zakon-o-financnej-sprave-txt)): Tax.
- Zákon č. 461/2003 Z. z. o sociálnom poistení, § 120: who carries out the social insurance ([`sk/registers/body-census/zakon-o-socialnom-poisteni.txt`](evidence.md#e-sk-registers-body-census-zakon-o-socialnom-poisteni-txt)): Social security.
- Zákon č. 566/1992 Zb. o Národnej banke Slovenska, § 1 and 2: the central bank and the supervisor of the financial market ([`sk/registers/body-census/zakon-o-narodnej-banke-slovenska.txt`](evidence.md#e-sk-registers-body-census-zakon-o-narodnej-banke-slovenska-txt)): Central bank, Securities.
- Zákon č. 431/2002 Z. z. o účtovníctve, § 4: who sets the accounting rules ([`sk/registers/body-census/zakon-o-uctovnictve.txt`](evidence.md#e-sk-registers-body-census-zakon-o-uctovnictve-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Národná rada Slovenskej republiky | the National Council (the parliament) | Ústavný zákon (no kind); Zákon (no kind); Uznesenie Národnej rady Slovenskej republiky (no kind); Rozhodnutie predsedu národnej rady (no kind); Úplné znenie (vyhlásené predsedom národnej rady) (no kind) | listed |
| National | Prezident Slovenskej republiky | the President of the Republic | Rozhodnutie prezidenta (no kind) | listed |
| National | Vláda Slovenskej republiky | the Government | Nariadenie vlády (no kind); Rozhodnutie vlády (no kind); Uznesenie vlády (no kind) | listed |
| National | ministerstvá | the ministries: one row, as the Constitution names them | Vyhláška (no kind); Opatrenie (no kind) | listed |
| National | ostatné ústredné orgány štátnej správy | the other central bodies of the State administration: one row, as the law names them | Vyhláška (no kind); Opatrenie (no kind) | listed |
| National | iné orgány štátnej správy | the other bodies of the State administration that a law lets give out legal acts: one row, as the law names them | Vyhláška (no kind); Opatrenie (no kind) | listed |
| Regional | Zastupiteľstvo Bratislavského samosprávneho kraja (`sk-bl`) | the assembly of the Bratislava self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Bratislavského samosprávneho kraja (`sk-bl`) | the chair (the executive) of the Bratislava self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Trnavského samosprávneho kraja (`sk-ta`) | the assembly of the Trnava self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Trnavského samosprávneho kraja (`sk-ta`) | the chair (the executive) of the Trnava self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Trenčianskeho samosprávneho kraja (`sk-tc`) | the assembly of the Trenčín self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Trenčianskeho samosprávneho kraja (`sk-tc`) | the chair (the executive) of the Trenčín self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Nitrianskeho samosprávneho kraja (`sk-ni`) | the assembly of the Nitra self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Nitrianskeho samosprávneho kraja (`sk-ni`) | the chair (the executive) of the Nitra self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Žilinského samosprávneho kraja (`sk-zi`) | the assembly of the Žilina self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Žilinského samosprávneho kraja (`sk-zi`) | the chair (the executive) of the Žilina self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Banskobystrického samosprávneho kraja (`sk-bc`) | the assembly of the Banská Bystrica self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Banskobystrického samosprávneho kraja (`sk-bc`) | the chair (the executive) of the Banská Bystrica self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Košického samosprávneho kraja (`sk-ki`) | the assembly of the Košice self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Košického samosprávneho kraja (`sk-ki`) | the chair (the executive) of the Košice self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Regional | Zastupiteľstvo Prešovského samosprávneho kraja (`sk-pv`) | the assembly of the Prešov self-governing region. It gives out generally binding ordinances, not statutes: the territory of Slovakia is one and indivisible | Všeobecne záväzné nariadenie (no kind) | listed |
| Regional | Predseda Prešovského samosprávneho kraja (`sk-pv`) | the chair (the executive) of the Prešov self-governing region. No text on disk names a rule the chair gives out | not named by a text on disk yet | listed |
| Courts | Ústavný súd Slovenskej republiky | the Constitutional Court | Rozhodnutie Ústavného súdu (no kind) | left to ECLI |
| Courts | Najvyšší súd Slovenskej republiky | the Supreme Court | Rozsudok (no kind) | left to ECLI |
| Courts | Najvyšší správny súd Slovenskej republiky | the Supreme Administrative Court | Rozsudok (no kind) | left to ECLI |
| Courts | ostatné súdy | the other courts (the regional, district and administrative courts): one row, as the Constitution names them | Rozsudok (no kind) | left to ECLI |
| Tax | finančná správa | the Financial Administration (tax and customs). The Financial Directorate, the tax offices, the customs offices and the criminal office of the financial administration make it up (§ 2 ods. 2); the ministry of finance, which § 2 also names, is in the national row | not named by a text on disk yet | listed |
| Social security | Sociálna poisťovňa | the Social Insurance Agency | not named by a text on disk yet | listed |
| Central bank | Národná banka Slovenska | the National Bank of Slovakia (also the supervisor of the financial market) | Všeobecne záväzný právny predpis (opatrenie) (no kind) | listed |
| Accounting | Ministerstvo financií Slovenskej republiky | the Ministry of Finance, as the body that sets the accounting procedures. One of the ministries of the national row; here for the accounting rules it sets by measure (§ 4) | Opatrenie (postupy účtovania) (no kind) | listed |
| Local | obce | the municipalities (and towns): one row for all of them | Všeobecne záväzné nariadenie (no kind) | outside version 0 |

## `si` Slovenia

Areas closed: 9 of 9.

The closed lists:

- Ustava Republike Slovenije (NPB 12), člen 80, 86, 94, 96, 101, 102, 108, 110, 127, 139, 150 and 160 to 167 ([`si/registers/body-census/ustava-republike-slovenije-npb12.txt`](evidence.md#e-si-registers-body-census-ustava-republike-slovenije-npb12-txt)): National, Courts, Local.
- Zakon o sodiščih (ZS, NPB 30), člen 98: the courts until 31 December 2026 ([`si/registers/body-census/zakon-o-sodiscih-npb30.txt`](evidence.md#e-si-registers-body-census-zakon-o-sodiscih-npb30-txt)): Courts.
- Zakon o sodiščih (ZS-1, 2025), člen 10: the courts from 1 January 2027 ([`si/registers/body-census/zakon-o-sodiscih-zs-1.txt`](evidence.md#e-si-registers-body-census-zakon-o-sodiscih-zs-1-txt)): Courts.
- Zakon o Banki Slovenije (ZBS-1, NPB 5), člen 1 ([`si/registers/body-census/zakon-o-banki-slovenije-npb5.txt`](evidence.md#e-si-registers-body-census-zakon-o-banki-slovenije-npb5-txt)): Central bank.
- Zakon o finančni upravi (ZFU, NPB 5), člen 9 and 11 ([`si/registers/body-census/zakon-o-financni-upravi-npb5.txt`](evidence.md#e-si-registers-body-census-zakon-o-financni-upravi-npb5-txt)): Tax.
- Zakon o pokojninskem in invalidskem zavarovanju (ZPIZ-2, NPB 27), člen 5 ([`si/registers/body-census/zakon-o-pokojninskem-in-invalidskem-zavarovanju-npb27.txt`](evidence.md#e-si-registers-body-census-zakon-o-pokojninskem-in-invalidskem-zavarovanju-npb27-txt)): Social security.
- Zakon o trgu finančnih instrumentov (ZTFI-1, NPB 5), člen 1 ([`si/registers/body-census/zakon-o-trgu-financnih-instrumentov-npb5.txt`](evidence.md#e-si-registers-body-census-zakon-o-trgu-financnih-instrumentov-npb5-txt)): Securities.
- Zakon o gospodarskih družbah (ZGD-1, NPB 24), člen 53 and 54: the Slovenian accounting standards ([`si/registers/body-census/zakon-o-gospodarskih-druzbah-npb24.txt`](evidence.md#e-si-registers-body-census-zakon-o-gospodarskih-druzbah-npb24-txt)): Accounting.
- Zakon o lokalni samoupravi (ZLS, NPB 36), člen 29: what a municipal council adopts ([`si/registers/body-census/zakon-o-lokalni-samoupravi-npb36.txt`](evidence.md#e-si-registers-body-census-zakon-o-lokalni-samoupravi-npb36-txt)): Local.
- No body in the area Regional: The Constitution makes a province (pokrajina), the only level it allows above the municipality, a self-governing local community, so Slovenia has no region with law or rules of its own apart from its local communities ([`si/registers/body-census/ustava-republike-slovenije-npb12.txt`](evidence.md#e-si-registers-body-census-ustava-republike-slovenije-npb12-txt)).

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Državni zbor | the National Assembly (the parliament) | Zakon (no kind); Ustavni zakon (no kind, text held); Poslovnik državnega zbora (no kind) | text on disk |
| National | Državni svet | the National Council (it represents social, economic, professional and local interests) | Poslovnik državnega sveta (no kind) | listed |
| National | Predsednik republike | the President of the Republic | Uredba z zakonsko močjo (no kind) | listed |
| National | Vlada | the Government, with the Prime Minister and each minister. A minister gives out regulations (pravilniki) | Uredba (no kind); Pravilnik (of a minister) (no kind) | listed |
| Courts | Ustavno sodišče | the Constitutional Court | Odločba (no kind) | left to ECLI |
| Courts | Vrhovno sodišče Republike Slovenije | the Supreme Court | Odločba (no kind) | left to ECLI |
| Courts | Računsko sodišče | the Court of Audit. The highest body that audits State accounts and all public spending; the Constitution calls it a court | not named by a text on disk yet | left to ECLI |
| Courts | višja sodišča | the higher courts (courts of appeal) | Odločba (no kind) | left to ECLI |
| Courts | okrožna sodišča | the regional courts | Odločba (no kind) | left to ECLI |
| Courts | okrajna sodišča | the district courts. They end on 1 January 2027: under ZS-1 they become outside departments of the regional courts | Odločba (no kind) | left to ECLI |
| Courts | specializirana sodišča (delovna in socialna sodišča, upravno sodišče) | the specialised courts: the labour and social courts and the Administrative Court (tax disputes among its cases), one row as the law names them | Odločba (no kind) | left to ECLI |
| Tax | Finančna uprava | the Financial Administration (tax and customs) | Pojasnilo (no kind); Navodilo (no kind) | listed |
| Social security | Zavod za pokojninsko in invalidsko zavarovanje Slovenije | the Pension and Disability Insurance Institute | Splošni akt za izvajanje zavarovanja (no kind) | listed |
| Central bank | Banka Slovenije | the Bank of Slovenia | Splošni akt (no kind); Podzakonski predpis (no kind); Navodilo (no kind) | listed |
| Securities | Agencija za trg vrednostnih papirjev | the Securities Market Agency | Predpis (podrobnejša pravila) (no kind); Odločba (no kind) | listed |
| Accounting | Slovenski inštitut za revizijo | the Slovenian Institute of Auditors, which adopts the Slovenian accounting standards with the consent of the ministers for the economy and finance | Slovenski računovodski standardi (no kind); Pojasnila slovenskih računovodskih standardov (no kind); Kontni okvir (no kind) | listed |
| Local | občine | the municipalities (with the urban municipalities): one row for all of them | Statut občine (no kind); Odlok (no kind) | outside version 0 |

## `es` Spain

Areas closed: 9 of 9.

The closed lists:

- Constitución Española (BOE consolidated text, last change 20 May 2026), artículos 56, 66, 72, 97, 107, 122, 123, 136, 137, 140, 141, 152, 154, 159 and 164 ([`es/legal-code/constitucion/constitucion-espanola-boe-consolidado.txt`](evidence.md#e-es-legal-code-constitucion-constitucion-espanola-boe-consolidado-txt)): National, Regional, Courts, Local.
- Ley 50/1997, del Gobierno, artículo 24: the forms of the Government's decisions ([`es/registers/body-census/ley-50-1997-del-gobierno.txt`](evidence.md#e-es-registers-body-census-ley-50-1997-del-gobierno-txt)): National.
- Ley Orgánica 6/1985, del Poder Judicial, artículo 26: the courts ([`es/registers/body-census/lo-6-1985-del-poder-judicial.txt`](evidence.md#e-es-registers-body-census-lo-6-1985-del-poder-judicial-txt)): Courts.
- Estatuto de Autonomía para Andalucía (Ley Orgánica 2/2007), artículo 99 ([`es/registers/body-census/estatuto-andalucia-lo-2-2007.txt`](evidence.md#e-es-registers-body-census-estatuto-andalucia-lo-2-2007-txt)): Regional.
- Estatuto de Autonomía de Aragón (Ley Orgánica 5/2007), artículo 32 ([`es/registers/body-census/estatuto-aragon-lo-5-2007.txt`](evidence.md#e-es-registers-body-census-estatuto-aragon-lo-5-2007-txt)): Regional.
- Estatuto de Autonomía para Asturias (Ley Orgánica 7/1981), artículo 22 ([`es/registers/body-census/estatuto-asturias-lo-7-1981.txt`](evidence.md#e-es-registers-body-census-estatuto-asturias-lo-7-1981-txt)): Regional.
- Estatuto de Autonomía de Canarias (Ley Orgánica 1/2018), artículo 1 ([`es/registers/body-census/estatuto-canarias-lo-1-2018.txt`](evidence.md#e-es-registers-body-census-estatuto-canarias-lo-1-2018-txt)): Regional.
- Estatuto de Autonomía para Cantabria (Ley Orgánica 8/1981), artículo 7 ([`es/registers/body-census/estatuto-cantabria-lo-8-1981.txt`](evidence.md#e-es-registers-body-census-estatuto-cantabria-lo-8-1981-txt)): Regional.
- Estatuto de Autonomía de Castilla y León (Ley Orgánica 14/2007), artículo 19 ([`es/registers/body-census/estatuto-castilla-y-leon-lo-14-2007.txt`](evidence.md#e-es-registers-body-census-estatuto-castilla-y-leon-lo-14-2007-txt)): Regional.
- Estatuto de Autonomía de Castilla-La Mancha (Ley Orgánica 9/1982), artículo 8 ([`es/registers/body-census/estatuto-castilla-la-mancha-lo-9-1982.txt`](evidence.md#e-es-registers-body-census-estatuto-castilla-la-mancha-lo-9-1982-txt)): Regional.
- Estatuto de Autonomía de Cataluña (Ley Orgánica 6/2006), artículo 2 ([`es/registers/body-census/estatuto-cataluna-lo-6-2006.txt`](evidence.md#e-es-registers-body-census-estatuto-cataluna-lo-6-2006-txt)): Regional.
- Estatuto de Autonomía de Extremadura (Ley Orgánica 1/2011), artículo 15 ([`es/registers/body-census/estatuto-extremadura-lo-1-2011.txt`](evidence.md#e-es-registers-body-census-estatuto-extremadura-lo-1-2011-txt)): Regional.
- Estatuto de Autonomía para Galicia (Ley Orgánica 1/1981), artículo 9 ([`es/registers/body-census/estatuto-galicia-lo-1-1981.txt`](evidence.md#e-es-registers-body-census-estatuto-galicia-lo-1-1981-txt)): Regional.
- Estatuto de Autonomía de las Illes Balears (Ley Orgánica 1/2007), artículo 39 ([`es/registers/body-census/estatuto-illes-balears-lo-1-2007.txt`](evidence.md#e-es-registers-body-census-estatuto-illes-balears-lo-1-2007-txt)): Regional.
- Estatuto de Autonomía de La Rioja (Ley Orgánica 3/1982), artículo 15 ([`es/registers/body-census/estatuto-la-rioja-lo-3-1982.txt`](evidence.md#e-es-registers-body-census-estatuto-la-rioja-lo-3-1982-txt)): Regional.
- Estatuto de Autonomía de la Comunidad de Madrid (Ley Orgánica 3/1983), artículo 8 ([`es/registers/body-census/estatuto-madrid-lo-3-1983.txt`](evidence.md#e-es-registers-body-census-estatuto-madrid-lo-3-1983-txt)): Regional.
- Estatuto de Autonomía para la Región de Murcia (Ley Orgánica 4/1982), artículo 20 ([`es/registers/body-census/estatuto-murcia-lo-4-1982.txt`](evidence.md#e-es-registers-body-census-estatuto-murcia-lo-4-1982-txt)): Regional.
- Ley Orgánica 13/1982, de reintegración y amejoramiento del Régimen Foral de Navarra, artículo 10 ([`es/registers/body-census/lorafna-navarra-lo-13-1982.txt`](evidence.md#e-es-registers-body-census-lorafna-navarra-lo-13-1982-txt)): Regional.
- Estatuto de Autonomía para el País Vasco (Ley Orgánica 3/1979), artículo 24 ([`es/registers/body-census/estatuto-pais-vasco-lo-3-1979.txt`](evidence.md#e-es-registers-body-census-estatuto-pais-vasco-lo-3-1979-txt)): Regional.
- Estatuto de Autonomía de la Comunitat Valenciana (Ley Orgánica 5/1982), artículo 20 ([`es/registers/body-census/estatuto-comunitat-valenciana-lo-5-1982.txt`](evidence.md#e-es-registers-body-census-estatuto-comunitat-valenciana-lo-5-1982-txt)): Regional.
- Estatuto de Autonomía de Ceuta (Ley Orgánica 1/1995), artículo 6 ([`es/registers/body-census/estatuto-ceuta-lo-1-1995.txt`](evidence.md#e-es-registers-body-census-estatuto-ceuta-lo-1-1995-txt)): Regional.
- Estatuto de Autonomía de Melilla (Ley Orgánica 2/1995), artículo 6 ([`es/registers/body-census/estatuto-melilla-lo-2-1995.txt`](evidence.md#e-es-registers-body-census-estatuto-melilla-lo-2-1995-txt)): Regional.
- Ley 27/1983 of the Basque Parliament, artículo 1: the foral organs of the Historical Territories ([`es/registers/body-census/ley-pais-vasco-27-1983-territorios-historicos.txt`](evidence.md#e-es-registers-body-census-ley-pais-vasco-27-1983-territorios-historicos-txt)): Regional.
- Ley 58/2003, General Tributaria, artículos 5 and 228: the tax administration and the economic-administrative bodies ([`es/registers/body-census/ley-58-2003-general-tributaria.txt`](evidence.md#e-es-registers-body-census-ley-58-2003-general-tributaria-txt)): Tax.
- Real Decreto 206/2024, artículo 4: the bodies of the Secretaría de Estado de Hacienda ([`es/registers/body-census/rd-206-2024-estructura-ministerio-de-hacienda.txt`](evidence.md#e-es-registers-body-census-rd-206-2024-estructura-ministerio-de-hacienda-txt)): Tax.
- Real Decreto Legislativo 8/2015 (Ley General de la Seguridad Social), artículos 66 and 74 and disposición adicional novena ([`es/registers/body-census/rdlg-8-2015-ley-general-de-la-seguridad-social.txt`](evidence.md#e-es-registers-body-census-rdlg-8-2015-ley-general-de-la-seguridad-social-txt)): Social security.
- Ley 13/1994, de Autonomía del Banco de España ([`es/registers/body-census/ley-13-1994-autonomia-del-banco-de-espana.txt`](evidence.md#e-es-registers-body-census-ley-13-1994-autonomia-del-banco-de-espana-txt)): Central bank.
- Ley 6/2023, de los Mercados de Valores y de los Servicios de Inversión, título II: the CNMV ([`es/registers/body-census/ley-6-2023-mercados-de-valores.txt`](evidence.md#e-es-registers-body-census-ley-6-2023-mercados-de-valores-txt)): Securities.
- Ley 22/2015, de Auditoría de Cuentas, artículo 1: the accounting rules and who approves them ([`es/registers/body-census/ley-22-2015-auditoria-de-cuentas.txt`](evidence.md#e-es-registers-body-census-ley-22-2015-auditoria-de-cuentas-txt)): Accounting.
- Ley 7/1985, Reguladora de las Bases del Régimen Local, artículos 3, 4 and 84 ([`es/registers/body-census/ley-7-1985-bases-del-regimen-local.txt`](evidence.md#e-es-registers-body-census-ley-7-1985-bases-del-regimen-local-txt)): Local.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Cortes Generales | the Cortes Generales (the parliament: the Congreso de los Diputados and the Senado). Each chamber makes its own Reglamento | Ley Orgánica (`lo`); Ley (`l`); Reglamento del Congreso de los Diputados (and each reform of it) (`congreso-reg`); Reglamento del Senado (and each reform of it) (`senado-reg`); Acuerdo of the Mesas del Congreso de los Diputados y del Senado (the Estatuto del Personal de las Cortes Generales and each change of it) (`mesas-a`); Reglamento de las Cortes Generales (of the joint sittings) (no kind) | kind for some |
| National | El Rey | the King, the Head of State. He sanctions and promulgates the laws and issues the decrees agreed in the Consejo de Ministros (artículo 62) | Real Decreto (`rd`) | **done** |
| National | Gobierno | the Government, with the Consejo de Ministros and each minister. The Consejo de Ministros and the President give out the Reales Decretos; each minister the Órdenes | Real Decreto-ley (`rdl`); Real Decreto Legislativo (`rdlg`); Real Decreto (`rd`); Orden Ministerial (`o`); Orden Ministerial with a number of the Ministerio de Defensa (`def-om`); Acuerdo del Consejo de Ministros (`cm-a`) | **done** |
| National | Consejo de Estado | the Council of State (the Government's highest advisory body) | Dictamen (`ce-dic`) | **done** |
| National | Consejo General del Poder Judicial | the General Council of the Judiciary (the governing body of the judiciary, not a court) | Reglamento (`cgpj-reg`) | **done** |
| Regional | Parlamento de Andalucía (`es-an`) | the Parliament of Andalusia | Ley (`l`) | **done** |
| Regional | Consejo de Gobierno (Junta de Andalucía) (`es-an`) | the Government of Andalusia | Decreto-ley (`dl`); Decreto legislativo (`dlg`) | **done** |
| Regional | Cortes de Aragón (`es-ar`) | the Parliament of Aragon | Ley (`l`) | **done** |
| Regional | Gobierno de Aragón (o Diputación General) (`es-ar`) | the Government of Aragon | Decreto-ley (`dl`); Decreto legislativo (`dlg`); Informe (of its advisory board on public contracts, the Junta de Contratación Pública) (`jcca-inf`) | **done** |
| Regional | Junta General del Principado de Asturias (`es-as`) | the Parliament of Asturias | Ley (`l`) | **done** |
| Regional | Consejo de Gobierno (Principado de Asturias) (`es-as`) | the Government of Asturias | Decreto legislativo (`dlg`) | **done** |
| Regional | Parlamento de Canarias (`es-cn`) | the Parliament of the Canary Islands | Ley (`l`) | **done** |
| Regional | Gobierno de Canarias (`es-cn`) | the Government of the Canary Islands | Decreto-ley (`dl`); Decreto legislativo (`dlg`) | **done** |
| Regional | Parlamento de Cantabria (`es-cb`) | the Parliament of Cantabria | Ley (`l`) | **done** |
| Regional | Gobierno de Cantabria (`es-cb`) | the Government of Cantabria | Decreto Legislativo (`dlg`); Orden (of a department) (`o`) | **done** |
| Regional | Cortes de Castilla y León (`es-cl`) | the Parliament of Castile and León | Ley (`l`) | **done** |
| Regional | Junta de Castilla y León (`es-cl`) | the Government of Castile and León | Decreto-ley (`dl`); Decreto Legislativo (`dlg`); Acuerdo (of the Junta; its President numbers the President's own apart) (`a`) | **done** |
| Regional | Cortes de Castilla-La Mancha (`es-cm`) | the Parliament of Castile-La Mancha | Ley (`l`) | **done** |
| Regional | Consejo de Gobierno (Junta de Comunidades de Castilla-La Mancha) (`es-cm`) | the Government of Castile-La Mancha | Decreto Legislativo (`dlg`); Decreto (of the Consejo de Gobierno or of the President: one series by year) (`d`) | **done** |
| Regional | Parlamento de Cataluña (`es-ct`) | the Parliament of Catalonia | Ley (`l`) | **done** |
| Regional | Gobierno de la Generalitat (`es-ct`) | the Government of Catalonia | Decreto-ley (`dl`); Decreto Legislativo (`dlg`); Acuerdo (`a`); Resolución (of a department) (`res`); Orden (of a department) (`o`) | **done** |
| Regional | Asamblea de Extremadura (`es-ex`) | the Assembly of Extremadura | Ley (`l`) | **done** |
| Regional | Junta de Extremadura (`es-ex`) | the Government of Extremadura | Decreto-ley (`dl`); Decreto legislativo (`dlg`) | **done** |
| Regional | Parlamento de Galicia (`es-ga`) | the Parliament of Galicia | Ley (`l`) | **done** |
| Regional | Junta de Galicia (`es-ga`) | the Government of Galicia (the Xunta) | Decreto Legislativo (`dlg`) | **done** |
| Regional | Parlamento de las Illes Balears (`es-ib`) | the Parliament of the Balearic Islands. The four Consejos Insulares are local authorities of the islands: the row of the local authorities holds them | Ley (`l`) | **done** |
| Regional | Gobierno de las Illes Balears (`es-ib`) | the Government of the Balearic Islands. The four Consejos Insulares are local authorities of the islands: the row of the local authorities holds them | Decreto ley (`dl`); Decreto Legislativo (`dlg`) | **done** |
| Regional | Parlamento de La Rioja (`es-ri`) | the Parliament of La Rioja | Ley (`l`) | **done** |
| Regional | Gobierno de La Rioja (`es-ri`) | the Government of La Rioja. Its Statute lets the Parliament delegate the power to make law to it, and La Rioja has made no Decreto Legislativo (the register of Spain's regions), so no person fetches anything. The row changes on the day La Rioja makes its first one: that one gets the kind `dlg`, and the row is done | Decreto Legislativo (no kind) | listed |
| Regional | Asamblea de Madrid (`es-md`) | the Assembly of Madrid | Ley (`l`) | **done** |
| Regional | Gobierno de la Comunidad de Madrid (`es-md`) | the Government of the Community of Madrid | Decreto Legislativo (`dlg`) | **done** |
| Regional | Asamblea Regional (Región de Murcia) (`es-mc`) | the Regional Assembly of Murcia | Ley (`l`) | **done** |
| Regional | Consejo de Gobierno (Región de Murcia) (`es-mc`) | the Government of the Region of Murcia | Decreto-ley (`dl`); Decreto Legislativo (`dlg`) | **done** |
| Regional | Parlamento o Cortes de Navarra (`es-nc`) | the Parliament of Navarre. By its foral regime, Navarra's tax activity is ruled by its Convenio Económico with the State (artículo 45) | Ley Foral (`lf`) | **done** |
| Regional | Gobierno de Navarra o Diputación Foral (`es-nc`) | the Government of Navarre. By its foral regime, Navarra's tax activity is ruled by its Convenio Económico with the State (artículo 45) | Decreto-ley Foral (`dlf`); Decreto Foral Legislativo (`dflg`); Decreto Foral (of the Government; its President numbers the President's own apart) (`df`); Orden Foral (of a Consejero; each numbers its own, and the number prints no mark of its office) (no kind, text held) | kind for some |
| Regional | Parlamento Vasco (`es-pv`) | the Basque Parliament | Ley (`l`) | **done** |
| Regional | Gobierno Vasco (`es-pv`) | the Basque Government | Decreto Legislativo (`dlg`) | **done** |
| Regional | Corts Valencianes (`es-vc`) | the Parliament of the Valencian Community | Ley (`l`) | **done** |
| Regional | Consell (Generalitat) (`es-vc`) | the Government of the Valencian Community | Decreto-ley (`dl`); Decreto Legislativo (`dlg`) | **done** |
| Regional | Asamblea de Ceuta (`es-ce`) | the Assembly of Ceuta. A city with a Statute of Autonomy and no power to make laws: its Statute gives it a power to make regulations. It also holds a town council's powers (its Statute, artículo 12.2), and the City's taxes are a town's (artículo 36): its Ordenanza, the ordenanzas fiscales among them, is an act of a municipality, outside version 0 (the register of Spain's regions) | Reglamento (no kind) | listed |
| Regional | Consejo de Gobierno (Ceuta) (`es-ce`) | the Government of Ceuta. A city with a Statute of Autonomy and no power to make laws: its Statute gives it a power to make regulations | Reglamento (no kind) | listed |
| Regional | Asamblea de Melilla (`es-ml`) | the Assembly of Melilla. A city with a Statute of Autonomy and no power to make laws: its Statute gives it a power to make regulations. It also holds a town council's powers (its Statute, artículo 12.2), and the City's taxes are a town's (artículo 36): its Ordenanza, the ordenanzas fiscales among them, is an act of a municipality, outside version 0 (the register of Spain's regions) | Reglamento (of the Asamblea; it has no number) (`reg`) | **done** |
| Regional | Consejo de Gobierno (Melilla) (`es-ml`) | the Government of Melilla. A city with a Statute of Autonomy and no power to make laws: its Statute gives it a power to make regulations | Decreto (of the President; one book for the City, by year) (`d`); Orden (of a Consejería or the Patronato de Turismo; each numbers its own, and the number prints no mark of its body) (no kind, text held); Resolución (of a Consejería or another body; one body's count goes from 704 down to 8 in 2026) (no kind); Decreto del Consejo de Gobierno (it has no number; the Council registers it in its book of Acuerdos) (`dcg`) | kind for some |
| Regional | Juntas Generales (Territorio Histórico de Álava) (`es-vi`) | the General Assembly of Álava (Araba), a Historical Territory of the Basque Country | Norma Foral (`nf`) | **done** |
| Regional | Diputación Foral (Territorio Histórico de Álava) (`es-vi`) | the Provincial Council of Álava (Araba), the Territory's government | Decreto Foral (of the Diputación Foral) (`df`); Decreto Normativo de Urgencia Fiscal (`dnuf`) | **done** |
| Regional | Juntas Generales (Territorio Histórico de Vizcaya) (`es-bi`) | the General Assembly of Bizkaia, a Historical Territory of the Basque Country | Norma Foral (`nf`) | **done** |
| Regional | Diputación Foral (Territorio Histórico de Vizcaya) (`es-bi`) | the Provincial Council of Bizkaia, the Territory's government | Decreto Foral (of the Diputación Foral) (`df`) | **done** |
| Regional | Juntas Generales (Territorio Histórico de Guipúzcoa) (`es-ss`) | the General Assembly of Gipuzkoa, a Historical Territory of the Basque Country | Norma Foral (`nf`) | **done** |
| Regional | Diputación Foral (Territorio Histórico de Guipúzcoa) (`es-ss`) | the Provincial Council of Gipuzkoa, the Territory's government | Decreto Foral (of the Diputación Foral) (`df`) | **done** |
| Regional | Delegado del Gobierno | the Government Delegate in each Autonomous Community, one row for all of them. A body of the State that heads its administration in a Community. The State journal's titles also name its offices in Ceuta and Melilla | Resolución (`delgob-res`) | **done** |
| Courts | Tribunal Constitucional | the Constitutional Court | Sentencia (`tc-sentencia`) | **done** |
| Courts | Tribunal Supremo | the Supreme Court | Sentencia (no kind) | left to ECLI |
| Courts | Tribunal de Cuentas | the Court of Auditors (it also judges the liability of those who handle public funds) | not named by a text on disk yet | left to ECLI |
| Courts | Audiencia Nacional | the National High Court | Sentencia (no kind) | left to ECLI |
| Courts | Tribunal Central de Instancia | the Central Court of First Instance | Sentencia (no kind) | left to ECLI |
| Courts | Tribunales Superiores de Justicia | the High Courts of Justice, one in each Autonomous Community: one row as the law names them | Sentencia (no kind) | left to ECLI |
| Courts | Audiencias Provinciales | the Provincial Courts, one row as the law names them | Sentencia (no kind) | left to ECLI |
| Courts | Tribunales de Instancia | the Courts of First Instance, one row as the law names them. Ley Orgánica 1/2025 put them in the place of the former Juzgados | Sentencia (no kind) | left to ECLI |
| Courts | Jueces y juezas de paz | the justices of the peace, one row as the law names them | Sentencia (no kind) | left to ECLI |
| Tax | Agencia Estatal de Administración Tributaria (AEAT) | the State Tax Administration Agency | Instrucción (`aeat-ins`); Resolución with a number (of its Departamento de Gestión Tributaria) (`aeat-gt-res`); Nota informativa NI GA (of its Departamento de Aduanas e Impuestos Especiales) (`aeat-ni-ga`) | **done** |
| Tax | Dirección General de Tributos | the Directorate-General for Taxes of the Ministry of Finance | Consulta vinculante (`dgt-cv`); Resolución (with a number) (`dgt-res`); Circular (`dgt-cir`) | **done** |
| Tax | Tribunal Económico-Administrativo Central | the Central Economic-Administrative Tribunal (an administrative body that decides tax appeals, not a court) | Resolución (a decision of a judicial nature, outside version 0) | outside version 0 |
| Tax | los tribunales económico-administrativos regionales y locales | the regional and local economic-administrative tribunals, one row as the law names them | Resolución (a decision of a judicial nature, outside version 0) | outside version 0 |
| Social security | Instituto Nacional de la Seguridad Social | the National Social Security Institute (the benefits) | Resolución (`inss-res`) | **done** |
| Social security | Instituto Nacional de Gestión Sanitaria | the National Institute of Health Management | Resolución (`ingesa-res`) | **done** |
| Social security | Instituto de Mayores y Servicios Sociales | the Institute for the Elderly and Social Services | Resolución (`imserso-res`) | **done** |
| Social security | Tesorería General de la Seguridad Social | the General Treasury of Social Security (enrolment, contributions, collection) | Resolución (`tgss-res`) | **done** |
| Social security | Instituto Social de la Marina | the Social Institute of the Navy (the special scheme for sea workers) | Resolución (`ism-res`) | **done** |
| Central bank | Banco de España | the Bank of Spain | Circular monetaria (`bde-mon-cir`); Circular (`bde-cir`) | **done** |
| Securities | Comisión Nacional del Mercado de Valores (CNMV) | the National Securities Market Commission | Circular (`cnmv-cir`); Carta Circular (`cnmv-cc`); Guía técnica (`cnmv-gt`) | **done** |
| Accounting | Instituto de Contabilidad y Auditoría de Cuentas (ICAC) | the Institute of Accounting and Auditing. The Government approves the Plan General de Contabilidad by Real Decreto; the ICAC approves the binding rules that develop it | Resolución (its normas de obligado cumplimiento) (`icac-res`) | **done** |
| Local | las Entidades Locales (el Municipio, la Provincia, la Isla) | the local authorities (municipalities, provinces, islands and their groupings): one row for all of them | Ordenanza (no kind); Bando (no kind); Ordenanza fiscal (no kind) | outside version 0 |
| Other | Jefatura del Estado | the Head of State, as the record of a Decreto-ley of 1961 names the body. The record of Decreto-ley 19/1961 names it as the department. The State prints «Real Decreto-ley» today, which is the Gobierno's row | Decreto-ley (`dl`) | **done** |
| Other | Presidencia del Gobierno | the Presidency of the Government, as the record of a Decreto of 1975 names the body. The record of Decreto 2181/1975 names it as the department. The State prints «Real Decreto» today, which is the Gobierno's row | Decreto (`d`) | **done** |
| Other | Comisión Nacional de los Mercados y la Competencia (CNMC) | the National Commission on Markets and Competition | Circular (`cnmc-cir`) | **done** |
| Other | Comisión Nacional de Energía | the National Energy Commission, as the title of its Circular of 2011 names it. The record of its Circular 3/2011 names a ministry as the department; the title names the commission | Circular (`cne-cir`) | **done** |

## `se` Sweden

Areas closed: 9 of 9.

The closed lists:

- Regeringsformen (1974:152, consolidated up to SFS 2026:1879), 1 kap. 4 to 7 §§, 8 kap., 9 kap. 13 §, 11 kap. 1 § and 14 kap. ([`se/registers/body-census/regeringsformen-1974-152.txt`](evidence.md#e-se-registers-body-census-regeringsformen-1974-152-txt)): National, Regional, Courts, Central bank, Local.
- Lag (1976:633) om kungörande av lagar och andra författningar (up to SFS 2018:99), 3 and 9 §§: the collections of rules and who publishes in each ([`se/registers/body-census/kungorandelagen-1976-633.txt`](evidence.md#e-se-registers-body-census-kungorandelagen-1976-633-txt)): National, Regional.
- Författningssamlingsförordning (1976:725, up to SFS 2026:1403), 1 §: rules and general advice ([`se/registers/body-census/forfattningssamlingsforordningen-1976-725.txt`](evidence.md#e-se-registers-body-census-forfattningssamlingsforordningen-1976-725-txt)): National.
- Förordning (2017:154) med instruktion för Skatteverket (up to SFS 2026:190), 1 § ([`se/registers/body-census/skatteverket-instruktion-2017-154.txt`](evidence.md#e-se-registers-body-census-skatteverket-instruktion-2017-154-txt)): Tax.
- Förordning (2016:1332) med instruktion för Tullverket (up to SFS 2024:776), 1 § ([`se/registers/body-census/tullverket-instruktion-2016-1332.txt`](evidence.md#e-se-registers-body-census-tullverket-instruktion-2016-1332-txt)): Tax.
- Lag (1998:189) om förhandsbesked i skattefrågor (up to SFS 2024:734), 1 §: the body that gives advance rulings ([`se/registers/body-census/forhandsbesked-i-skattefragor-1998-189.txt`](evidence.md#e-se-registers-body-census-forhandsbesked-i-skattefragor-1998-189-txt)): Tax.
- Socialförsäkringsbalk (2010:110, up to SFS 2026:1658), 1 kap. 2 § ([`se/registers/body-census/socialforsakringsbalken-2010-110.txt`](evidence.md#e-se-registers-body-census-socialforsakringsbalken-2010-110-txt)): Social security.
- Förordning (2009:93) med instruktion för Finansinspektionen (up to SFS 2022:766), 1 § ([`se/registers/body-census/finansinspektionen-instruktion-2009-93.txt`](evidence.md#e-se-registers-body-census-finansinspektionen-instruktion-2009-93-txt)): Securities.
- Bokföringslag (1999:1078, up to SFS 2024:342), 8 kap. 1 §: good accounting practice ([`se/registers/body-census/bokforingslagen-1999-1078.txt`](evidence.md#e-se-registers-body-census-bokforingslagen-1999-1078-txt)): Accounting.

| Area | Body | In English | Gives out | Status |
| --- | --- | --- | --- | --- |
| National | Riksdagen | the Riksdag (the parliament) | Lag (no kind); Grundlag (no kind); Riksdagsordningen (no kind) | listed |
| National | statschefen (Konungen eller drottning) | the head of State (the King or Queen). The Regeringsformen gives the head of State no part in making law or rules | not named by a text on disk yet | listed |
| National | Regeringen | the Government | Förordning (no kind) | listed |
| National | myndigheter under regeringen | the agencies under the government, one row for all of them as the kungörandelag names them together. It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§); each central agency publishes in a collection of its own (kungörandelag 6 §) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| National | riksdagsförvaltningen och förvaltningsmyndigheter under riksdagen | the Riksdag administration and the agencies under the Riksdag (the Parliamentary Ombudsmen and the National Audit Office among them). The Riksbank is one of them and has its own row | Föreskrift (no kind) | listed |
| Regional | kommuner på regional nivå (regionerna) | the regions (municipalities at the regional level), one row as the Regeringsformen names them together. Each region covers a county (ISO 3166-2 se-ab to se-z). They give out föreskrifter when a lag or a förordning empowers them (Regeringsformen 8 kap. 9 and 10 §§) | Föreskrift (no kind) | listed |
| Regional | länsstyrelserna | the county administrative boards: the State in each county, one row for all of them. One in each of the 21 counties (ISO 3166-2 se-ab to se-z); each issues the county's collection of rules | Författning (i länets författningssamling) (no kind); Allmänna råd (no kind) | listed |
| Courts | Högsta domstolen | the Supreme Court | Dom (no kind); Beslut (no kind) | left to ECLI |
| Courts | hovrätterna | the courts of appeal, one row as the Regeringsformen names them together | Dom (no kind); Beslut (no kind) | left to ECLI |
| Courts | tingsrätterna | the district courts, one row as the Regeringsformen names them together | Dom (no kind); Beslut (no kind) | left to ECLI |
| Courts | Högsta förvaltningsdomstolen | the Supreme Administrative Court (tax cases among its work) | Dom (no kind); Beslut (no kind) | left to ECLI |
| Courts | kammarrätterna | the administrative courts of appeal, one row as the Regeringsformen names them together | Dom (no kind); Beslut (no kind) | left to ECLI |
| Courts | förvaltningsrätterna | the administrative courts, one row as the Regeringsformen names them together | Dom (no kind); Beslut (no kind) | left to ECLI |
| Courts | andra domstolar (inrättade med stöd av lag) | the other courts set up by law (the Labour Court among them), one row as the Regeringsformen names them together | not named by a text on disk yet | left to ECLI |
| Tax | Skatteverket | the Swedish Tax Agency. It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§). It also runs part of social insurance (socialförsäkringsbalk 1 kap. 2 §) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| Tax | Tullverket | the Swedish Customs Service. It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| Tax | Skatterättsnämnden | the Board for Advance Tax Rulings | Förhandsbesked (no kind) | listed |
| Social security | Försäkringskassan | the Swedish Social Insurance Agency. It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| Social security | Pensionsmyndigheten | the Swedish Pensions Agency. It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| Social security | Fondtorgsnämnden | the Fund Selection Board (the funds of the premium pension). It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| Central bank | Riksbanken | the Riksbank, the central bank (an agency under the Riksdag) | Föreskrift (no kind) | listed |
| Securities | Finansinspektionen | the Financial Supervisory Authority. It gives out föreskrifter when a lag or a förordning empowers it (Regeringsformen 8 kap. 10 and 11 §§). It also answers for good accounting practice in banks, investment firms and insurers (bokföringslag 8 kap. 1 §) | Föreskrift (no kind); Allmänna råd (no kind) | listed |
| Accounting | Bokföringsnämnden | the Swedish Accounting Standards Board | Allmänna råd (no kind) | listed |
| Local | kommuner på lokal nivå (kommunerna) | the municipalities: one row for all of them. They give out föreskrifter when a lag or a förordning empowers them (Regeringsformen 8 kap. 9 and 10 §§) | Föreskrift (no kind) | outside version 0 |

## How a census moves forward

These are the editor's steps. A contributor helps by sending, in an issue, the closed list or the document with its official address.

1. Put on disk the closed list of an open area, with where it came from: the constitution, the law on the official journal, the law on the courts, the law that names a supervisor.
2. Add one row for each body the list names, by the words it prints, with what the body gives out.
3. For a document with no kind: hold one such document on disk, then give it its kind in the register (a kind goes into a register only from a text on disk).
4. Make this file again from the census lists and the registers, so each count follows them.
