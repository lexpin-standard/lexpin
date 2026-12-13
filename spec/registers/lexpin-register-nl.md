# LexPin register: the Netherlands (`nl`)

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for the Netherlands

LEXPIN-5-07: this file is the register of the acts of the Netherlands. The jurisdiction is `nl`. An act's key comes
from the State's own identifier of the publication that made it, by the rule below. The default language is Dutch
(`nl`): a reference writes the labels the Dutch text prints (LEXPIN-4-12), and names no `lang`. The State's record of
each act held states its language as `nl`.

The Netherlands' own list is its law on publication, the Bekendmakingswet. «De bekendmaking van wetten, algemene
maatregelen van bestuur en andere koninklijke besluiten waarbij algemeen verbindende voorschriften worden
vastgesteld, geschiedt door plaatsing in het Staatsblad.» (artikel 4). «De bekendmaking van de volgende besluiten
geschiedt door plaatsing in de Staatscourant: a. bij ministeriële regeling vastgestelde algemeen verbindende
voorschriften; …» (artikel 5). Article 5 also names the binding rules of other public bodies, the policy rules and the
other general decisions of the State.

A Dutch act has no number of its own. The State names it in two ways:

- The act as it is in force, by an identifier with no year. The identifier stays the same through every amendment:
  `BWBR0002629` is the Wet op de omzetbelasting 1968, and the State holds 85 versions of it under that one identifier.
- The act as made, by the publication that made it. The record of `BWBR0002629` names `bron="Stb.1968-329"`, and the
  Staatsblad's own page of that publication states the identifier `stb-1968-329`.

The sort of act is in the record, but not as a kind for every journal. The Staatsblad's page states a sort for each
publication («Wet», «AMvB»). The Staatscourant's page states a rubric instead («algemeen verbindend voorschrift
(ministeriële regeling)», «overige overheidsinformatie»). So the kind of a Dutch key is the journal, as the State's
identifier of a publication names it (LEXPIN-4-08). Germany's kind is the Part of its gazette in the same way.

| Kind | Journal, or a body's document | The key from the State's identifier, or from the body's own number |
| --- | --- | --- |
| `stb` | Staatsblad | `stb-1968-329` → `nl:stb.1968.329` (the Wet op de omzetbelasting 1968); `stb-1992-315` → `nl:stb.1992.315` (the Algemene wet bestuursrecht) |
| `stcrt` | Staatscourant | `stcrt-2021-32898` → `nl:stcrt.2021.32898` (a regulation of the Staatssecretaris van Financiën of 21 June 2021) |
| `trb` | Tractatenblad | `trb-1951-114` → `nl:trb.1951.114` (the Tractatenblad's publication of the treaty of the States party to the North Atlantic Treaty on the status of their forces: the key names that publication only, LEXPIN-5-07) |
| `wsb` | Waterschapsblad | `wsb-2024-26534` → `nl:wsb.2024.26534` (the Verordening Watersysteemheffing Delfland 2025, of the Hoogheemraadschap van Delfland) |
| `rvs` | Advies van de Raad van State | `W06.26.00311/III` → `nl:rvs.2026.w06-26-00311-iii` (the Council's advice on the Besluit nadere uitvoering BRRD-implementatie) |
| `kg` | Standpunt van een kennisgroep van de Belastingdienst | `KG:211:2026:37` → `nl:kg.2026.211-37` (the position on the Poolse fundacja rodzinna) |
| `kst` | Kamerstuk | `kst-36243-25` of the parliamentary year 2024-2025 → `nl:kst.2024.36243-25` (the nader rapport on a bill amending the Wet op de rechterlijke organisatie) |
| `h` | Handelingen | `h-tk-20242025-47-3` → `nl:h.2024.tk-47-3` (item 3 of meeting 47 of the Tweede Kamer) |
| `ah` | Aanhangsel van de Handelingen | `ah-tk-20222023-459` → `nl:ah.2022.tk-459` (the answer of the Staatssecretaris on the knowledge groups' positions) |

Each example is a publication whose page the State's journals' site serves, held on disk
([`nl/registers/act-identifiers/`](../evidence.md#e-nl-registers-act-identifiers); the Waterschapsblad's: [`nl/registers/water-boards/`](../evidence.md#e-nl-registers-water-boards)).
The treaty of the `trb` example has more than two parties and no name in the `int` register yet. So a place in it has
no key in version 0.

The Staatscourant of the paper era. Until 2008 a number of the Staatscourant was a day's issue of the paper. An issue
held many publications: issue 250 of 2000 holds 55, one of them the Uitvoeringsregeling inkomstenbelasting 2001. The
journals' site gives each publication of 1995 to 2008 an identifier of the issue, the page and the publication's own
number (`stcrt-2000-250-p14-SC27044`; for a collective agreement, `stcrt-2008-122-CAO3301`).

From July 2008 the Staatscourant numbers each publication itself. Until December 2008 both forms run side by side:
`stcrt-2008-122` is the Regeling eisen rijgedrag, and issue 122 of 2008 holds 35 other publications, among them the
Leidraad Invordering 2008.

So the key of a publication of the paper era is the issue and the publication's own number, as a fourth part
(LEXPIN-4-05): `stcrt-2000-250-p14-SC27044` → `nl:stcrt.2000.250.sc27044`. The page is no part of the key, because
the number names one publication.

A record of the State's repository names only the issue (`Stcrt.2000-250`, `Supplement-Stcrt.2008-122`). A text
prints only the issue too («Stcrt. 2000, 250»). For 1995 to 2008 neither gives a key alone: the key comes from the
identifier of the publication with that title in that issue. Before 1995 the journals' site holds no publication of
the Staatscourant, and the issue is the key: `Stcrt.1968-169` is `nl:stcrt.1968.169`. The register lists each such act
by its title. Evidence: [`nl/registers/staatscourant-issues/`](../evidence.md#e-nl-registers-staatscourant-issues).

The water boards. «Het dagelijks bestuur van het waterschap geeft een waterschapsblad uit.» (artikel 2, derde lid). A
water board has no ISO 3166-2 code, so its act is named by the kind under the State's code (LEXPIN-4-04). The kind is
the journal, `wsb`. The journals' site numbers the publications of all the water boards in one series a year, so the
number names one act. Numbers 1000 to 1003 of 2024 are of three water boards: Waterschap Vallei en Veluwe,
Hoogheemraadschap van Schieland en de Krimpenerwaard, and Hoogheemraadschap Hollands Noorderkwartier.

Each page states the identifier of its publication (`wsb-2024-26534`, scheme `OVERHEIDop.WsbID`). The key is made from
it as from the Staatsblad's. A water board's tax regulations are among its acts: the Verordening Watersysteemheffing
Delfland 2025 is `nl:wsb.2024.26534`.

The advices of the Council of State. «De adviezen van de in dit hoofdstuk bedoelde colleges worden openbaar gemaakt
volgens regels bij de wet te stellen.» (Grondwet, artikel 80, eerste lid). The Council numbers each advice itself, and
a text cites an advice by that number: «Dit advies, gedateerd 22 juli 2026, nr. W16.26.00197/II» (the Staatscourant,
`stcrt-2026-32362`). The Staatscourant prints only some advices. Most advices on a bill are printed only in the
parliamentary papers. So an advice is keyed by the Council's number, under a kind named after the Council, `rvs`. For
an act of an authority, the kind names who issued it (LEXPIN-4-06).

The Council's list of its advices (`raadvanstate.nl/adviezen/`, 12967 advices on the day it was read) gives each its
number, «Kenmerk W06.26.00311/III». The number is a `W`, the ministry's number, the year in two digits, the Council's
number, and the chamber. The year of the key is the year the number names. The list starts in 1999
(`W03.99.0531/I`), so «99» is 1999 and any other two digits are of this century. The id is the number in small
letters, with each full stop and slash a hyphen: `W06.26.00311/III` → `nl:rvs.2026.w06-26-00311-iii`.

The Council's own address of an advice writes its number in the same way (`/adviezen/@161086/w06-26-00311-iii/`). For
some advices the address leaves the chamber out, and the key keeps the number as the list prints it. An advice the
Staatscourant also prints keeps the Council's number for its key: the publication `nl:stcrt.2026.32362` prints the
advice with the minister's answer to it. Evidence: [`nl/registers/council-of-state/`](../evidence.md#e-nl-registers-council-of-state).

The parliamentary papers. These are official publications on the journals' site: the papers of the States General
(Kamerstukken), the minutes of their meetings (Handelingen) and the answers to the members' questions (Aanhangsel van
de Handelingen). Each has the State's identifier (scheme `OVERHEIDop.ParlID`): `kst-36243-25`, `h-tk-20242025-47-3`,
`ah-tk-20222023-459`. They are no law, but a text reads the law through them. A text cites each by the chamber, the
parliamentary year and the number: «nader rapport d.d. 7 februari 2025 Kamerstukken II 2024/25, 36 243, nr. 25». The
Belastingdienst, on its knowledge groups, cites «Aanhangsel Handelingen II 2022/23, nr. 459». So each has a kind, the
journal its identifier names, as the Staatsblad has.

A paper's identifier has no year. Each page states the parliamentary year («2024-2025»), and so does each cite
(«2024/25»). So the year of the key is the first year of the parliamentary year. The id is the rest of the number, in
small letters, its parts joined by a hyphen:

- A paper: the dossier and its number, `kst-36243-25` → `nl:kst.2024.36243-25`. A paper of the Eerste Kamer is
  lettered: «Kamerstukken I 2024/25, 36 243, A» → `nl:kst.2024.36243-a`. A dossier of a budget has its chapter:
  «Kamerstukken II 2024/25, 36 600 IX, nr. 3» → `nl:kst.2024.36600-ix-3`. An older dossier has four digits:
  «Kamerstukken II 1967/68, 6000, nr. 17» → `nl:kst.1967.6000-17`. A paper of the Eerste Kamer may have a letter after
  its number: «nr. 117d» → `27896-117d`.
- The minutes: the chamber (`tk`, `ek`), the meeting and the item. «Handelingen II 2024/25, nr. 47, item 3» →
  `nl:h.2024.tk-47-3`.
- An answer: the chamber and its number. «Aanhangsel Handelingen II 2022/23, nr. 459» → `nl:ah.2022.tk-459`.

A cite of several dossiers at once («Kamerstukken I 2024/25, 36 600, 36 602, 36 603») names no one paper and has no
key. A cite of the minutes by a page, not an item («Handelingen I …, nr. 21, p. 123»), names no item and has no key
yet. The journals' search service counts 470 178 papers, 62 833 items of the minutes and 92 475 answers. Evidence:
[`nl/registers/parliamentary-papers/`](../evidence.md#e-nl-registers-parliamentary-papers).

The positions of the Belastingdienst's knowledge groups. A knowledge group answers a question on how a rule of the law
is read and applied. It publishes the answer, a position («standpunt»), on the Belastingdienst's site. In the site's
own words:

- «De kennisgroep neemt na een uitgebreide analyse een standpunt in.»
- «Deze standpunten kunnen worden aangemerkt als beleid van de Belastingdienst.»
- «De standpunten geven uitleg aan wet- en regelgeving in een specifiek geval en zijn bindend voor de inspecteurs.»

Each position has a number of its own: the group, the year and a number, «KG:211:2026:37». A position cites another by
that number. So a position has a kind named after the number's own mark, `kg` (LEXPIN-4-06).

The site prints one number in more than one way: «KG:204:2023: 5», «KG 202:2025:26», once the year first,
«KG:2026:211:19»; and before 2020 the last number in four digits, «KG:013:2018:0173». So the key is made from the
three parts, not from the string. It is the year of the number, then the group in three digits and the number with no
leading zero, joined by a hyphen: `KG:211:2026:37` → `nl:kg.2026.211-37`; `KG:2026:211:19` → `nl:kg.2026.211-19`. A
position that lapses, or that the group withdraws, keeps its number and its key. Its page prints a mark before it:
«[INGETROKKEN] KG:209:2024:2». Evidence: [`nl/registers/tax-knowledge-groups/`](../evidence.md#e-nl-registers-tax-knowledge-groups).

The key rule:

- The key and the State's identifier give each other, with nothing added and nothing taken away:
  `nl:stb.1968.329` is `stb-1968-329`.
- The record's own form of the publication that made an act gives the same key. `Stb.1968-329` is `nl:stb.1968.329`.
  `Stcrt.1968-169`, the regulation that is the Uitvoeringsbeschikking omzetbelasting 1968, is `nl:stcrt.1968.169`. A
  form of the Staatscourant of 1995 to 2008 names an issue of the paper and gives no key alone (above).
- A key names one act. Where the records name one publication as the maker of several acts, the key of that
  publication names none of them. For example, the records of Books 3, 5, 6 and 7 of the Civil Code all name
  `Stb.1991-600`, so the Civil Code is a code cited by a name, `nl:bw` (below).
- A text prints a place of a journal in brackets after the act's title: the series, a full stop, the year, a comma and
  the number. «(Stb. 1984, 364)» is `nl:stb.1984.364`. «(Trb. 1951, 114 en Trb. 1953, 10, Stb. 1953, 438)» names three
  publications. The three texts held print 17 such places, 15 of the Staatsblad and 2 of the Tractatenblad. A place
  of the Tractatenblad names the State's publication of a treaty, never the treaty. A place in the treaty is named
  only by its `int` key, where the `int` register gives it one (LexPin v0, LEXPIN-4-08, LEXPIN-5-07;
  `lexpin-register-int.md`).
- The key names the act as made. Its text in force on a day is an edition of it. The State's address of the version of
  1 January 2026 is `http://wetten.overheid.nl/id/BWBR0002629/2026-01-01/0`, so that text is
  `nl:stb.1968.329@2026-01-01`. Each amending act has a publication and a key of its own: `stb-2021-183`, «Wet van 7
  april 2021 tot wijziging van de Wet op de omzetbelasting 1968», is `nl:stb.2021.183`.
- A sort of act can be in two journals: the Staatsblad prints 38 ministerial regulations, of 1985 to 1994 and one of 2010.
  The key is of the journal that printed the act.

A Dutch text cites an act by its title. The State's markup names the act in force beside the words: «artikel 15 van de
wet», with `bwb-id="BWBR0002629"`. The three texts held mark 1 826 cites of another act. Each Dutch act but one is
named by the State's identifier in force. Each act of the European Union is named by its Celex number, so it has the
Union's key. The acts held, by the title they are cited by (`citeertitel`, which the record marks «officieel»):

| Title | Key | The State's identifier in force |
| --- | --- | --- |
| Wet op de omzetbelasting 1968 | `nl:stb.1968.329` | `BWBR0002629` |
| Uitvoeringsbesluit omzetbelasting 1968 | `nl:stb.1968.423` | `BWBR0002633` |
| Algemene wet bestuursrecht | `nl:stb.1992.315` | `BWBR0005537` |
| Uitvoeringsbeschikking omzetbelasting 1968 | `nl:stcrt.1968.169` | `BWBR0002634` |

The core acts of tax, company and procedure law. A text may cite an act by an abbreviation: «artikel 2:362 lid 1 BW».
The record of an act gives its citation title and the publication that made it, and so its key. The State's technical
record of the act (`.WTI`) gives its abbreviations (`afkortingen`). So each core act has a row: the citation title, the
abbreviations the record gives, the key, and the State's identifier in force. The four acts held above are not
repeated, and the Civil Code is `nl:bw` (below).

Two keys come from the issue of the paper that made the act (above). The Uitvoeringsregeling inkomstenbelasting 2001
is the publication of issue 250 of 2000 with its title. The record of the Leidraad Invordering 2008 names a supplement
of the paper (`Supplement-Stcrt.2008-122`), which the journals' site does not hold as a publication of its own. Only
one publication of that issue carries the record's title, «Bijlage bij besluit van 12 juni 2008, nr. CPP2008/1137M»: the
paper's notice of the supplement, `stcrt-2008-122-p7-SC86464`. An abbreviation is the record's, as the record writes
it; a text may print another form. Evidence: [`nl/registers/core-acts/`](../evidence.md#e-nl-registers-core-acts).

| Citation title | Abbreviations the record gives | Key | The State's identifier in force |
| --- | --- | --- | --- |
| Wet inkomstenbelasting 2001 | IB, Wet IB 2001 | `nl:stb.2000.215` | `BWBR0011353` |
| Wet op de vennootschapsbelasting 1969 | Vpb, Wet Vpb 1969 | `nl:stb.1969.445` | `BWBR0002672` |
| Algemene wet inzake rijksbelastingen | AWR | `nl:stb.1959.301` | `BWBR0002320` |
| Invorderingswet 1990 | IW, Iw 1990 | `nl:stb.1990.221` | `BWBR0004770` |
| Wet op de dividendbelasting 1965 | DB, Wet DB | `nl:stb.1965.621` | `BWBR0002515` |
| Wet bronbelasting 2021 | Wet Bb 2021 | `nl:stb.2019.513` | `BWBR0042952` |
| Successiewet 1956 | SW | `nl:stb.1956.362` | `BWBR0002226` |
| Wet op belastingen van rechtsverkeer | WBRV | `nl:stb.1970.611` | `BWBR0002740` |
| Wet op de loonbelasting 1964 | LB, Wet LB, Wet LB 1964 | `nl:stb.1964.514` | `BWBR0002471` |
| Wet minimumbelasting 2024 | (none) | `nl:stb.2023.510` | `BWBR0049111` |
| Wet op de belasting van personenauto's en motorrijwielen 1992 | BPM | `nl:stb.1992.709` | `BWBR0005806` |
| Wet op de motorrijtuigenbelasting 1994 | MRB, Wet MRB 1994 | `nl:stb.1994.17` | `BWBR0006324` |
| Wet belastingen op milieugrondslag | Wbm | `nl:stb.1994.923` | `BWBR0007168` |
| Wet op de accijns | WA | `nl:stb.1991.561` | `BWBR0005251` |
| Algemene douanewet | Adw | `nl:stb.2008.111` | `BWBR0023746` |
| Wet financiering sociale verzekeringen | Wfsv | `nl:stb.2005.36` | `BWBR0017745` |
| Uitvoeringsregeling inkomstenbelasting 2001 | Uitv reg IB 2001 | `nl:stcrt.2000.250.sc27044` | `BWBR0012031` |
| Uitvoeringsbesluit inkomstenbelasting 2001 | UBIB 2001, Uitv besl IB 2001 | `nl:stb.2000.641` | `BWBR0012066` |
| Uitvoeringsregeling loonbelasting 2011 | URLB 2011 | `nl:stcrt.2010.14212` | `BWBR0028236` |
| Uitvoeringsbesluit loonbelasting 1965 | Uitv besl LB | `nl:stb.1965.202` | `BWBR0002489` |
| Uitvoeringsregeling Algemene wet inzake rijksbelastingen 1994 | UR AWR 1994, Ur AWR | `nl:stcrt.1994.114` | `BWBR0006736` |
| Leidraad Invordering 2008 | Leidr. Inv. | `nl:stcrt.2008.122.sc86464` | `BWBR0024096` |
| Besluit vergelijking buitenlandse rechtsvormen | (none) | `nl:stb.2024.339` | `BWBR0050400` |
| Belastingregeling voor het Koninkrijk | BRK | `nl:stb.1964.425` | `BWBR0002464` |
| Belastingwet BES | (none) | `nl:stb.2010.845` | `BWBR0029244` |
| Wet op de internationale bijstandsverlening bij de heffing van belastingen | WIBB | `nl:stb.1986.249` | `BWBR0003954` |
| Wetboek van Koophandel | WvK | `nl:stb.1838.12` | `BWBR0001838` |
| Handelsregisterwet 2007 | Hrw 2007 | `nl:stb.2007.153` | `BWBR0021777` |
| Faillissementswet | FW, Fw | `nl:stb.1893.140` | `BWBR0001860` |
| Wetboek van Burgerlijke Rechtsvordering | Rv | `nl:stb.1828.14` | `BWBR0001827` |
| Wetboek van Strafrecht | Sr, WvS, WvSr | `nl:stb.1881.35` | `BWBR0001854` |
| Wet ter voorkoming van witwassen en financieren van terrorisme | Wv Wft, Wwft | `nl:stb.2008.303` | `BWBR0024282` |
| Wet op het financieel toezicht | Wft | `nl:stb.2006.475` | `BWBR0020368` |
| Uitvoeringswet Algemene verordening gegevensbescherming | UAVG | `nl:stb.2018.144` | `BWBR0040940` |
| Wet minimumloon en minimumvakantiebijslag | WML, Wml | `nl:stb.1968.657` | `BWBR0002638` |
| Algemene Ouderdomswet | AOW | `nl:stb.1956.281` | `BWBR0002221` |
| Zorgverzekeringswet | Zvw | `nl:stb.2005.358` | `BWBR0018450` |
| Pensioenwet | PW, Penw., Pw | `nl:stb.2006.705` | `BWBR0020809` |
| Wet op het notarisambt | WN, Wna | `nl:stb.1999.190` | `BWBR0010388` |

Codes cited by a name:

An act that people cite by its name has a row. The Constitution is `nl:grondwet`. The State's record of it
(`BWBR0001840`) gives its title, «Grondwet voor het Koninkrijk der Nederlanden van 24 augustus 1815». It also gives its
citation title, «Grondwet», which the record marks «officieel».

The texts on disk cite it 14 times, each time by that name and never by a journal. One cite is «artikel 107, tweede
lid, van de Grondwet», with `BWBR0001840` in the State's markup beside the words. The record names no publication
that made the act of 1815. It dates both titles to `bron="Stb.1840-54"`, the revision of 1840. So the register gives
the Constitution no key of a journal, and `nl:grondwet` is its key. It resolves to `BWBR0001840`.

The rules of procedure of the States General are codes cited by a name too. «De kamers stellen elk afzonderlijk en in
verenigde vergadering een reglement van orde vast.» (Grondwet, artikel 72). The State's repository of law holds each
as a «reglement». No journal made any of them: each record names a parliamentary paper as its source
(`Kst.2021-35322`, `Kst.2023-CLVI`, `Kst.1994-00005`). So each has a name for its key, from its title, and resolves to
its record. `nl:rvo-tk` is the Reglement van Orde van de Tweede Kamer der Staten-Generaal (`BWBR0044975`). `nl:rvo-ek`
is that of the Eerste Kamer (`BWBR0048272`). `nl:rvo-vv` is the Reglement van Orde voor de Verenigde Vergadering der
Staten-Generaal (`BWBR0006793`). An edition is the day of a version of the record: `nl:rvo-tk@2026-06-16`
(LEXPIN-4-09).

The Houses' former rules have records of their own. The Tweede Kamer's (`BWBR0006023`) was withdrawn on 31 March 2021.
The Eerste Kamer's (`BWBR0007428`) stopped having effect on 13 June 2023.

The guidelines of the Raad voor de Jaarverslaggeving are codes cited by a name too. No law sets up the board, and no
journal prints its guidelines: «De Raad voor de Jaarverslaggeving publiceert de RJ.» (the Regeling verantwoording
regionale publieke media-instellingen). The board publishes them in two yearly bundles. In its own words:

- «De RJ geeft hier invulling aan door het opstellen en publiceren van Richtlijnen voor de jaarverslaggeving voor de
  middelgrote en grote rechtspersonen en deze uit te geven in de jaarlijkse RJ Bundel.»
- «Voor micro- en kleine rechtspersonen wordt jaarlijks de zogenaamde ‘kleine bundel’ gepubliceerd.»

A text cites them by the bundle's name and the number of a paragraph: «RJ 270.108, RJ 270.108a». So `nl:rj` is the RJ
Bundel and `nl:rjk` the RJk-bundel. A paragraph is the basic numbered unit, its number as printed. «RJ 270.108» in a
text of May 2024 is `nl:rj@2024-01-01/art_270.108`, the paragraph in the bundle in force that day. A year's bundle is
in force from 1 January of that year: «de Bundel die ingaat op 1 januari 2019, komt in september 2018 uit». So its
edition is that day: the bundle of 2027 is `nl:rj@2027-01-01`. Evidence:
[`nl/registers/accounting-standards-board/`](../evidence.md#e-nl-registers-accounting-standards-board).

The Civil Code is a code cited by a name too. Each of its ten books is a record of its own in the State's repository
(«Burgerlijk Wetboek Boek 6», `BWBR0005289`; there is no Book 9). A text cites an article by the book and the article:
«artikel 2:362 lid 1 BW», or «artikel 393, eerste lid, van Boek 2 van het Burgerlijk Wetboek». The rule of a journal's
key fails for the books. The records of Books 3, 5, 6 and 7 all name one publication, `Stb.1991-600`, so its key would
name four acts.

So the Civil Code is `nl:bw`. The number of an article is the book and the article, as the Algemene wet
bestuursrecht's is its chapter and article: «2:362» is the article `art_2-362` of `nl:bw`. Each book resolves to its
record. An edition of `nl:bw` is the day of a version of the cited book's record: `nl:bw@2026-07-01/art_2-362` is
Book 2 in its version of 1 July 2026. Evidence: [`nl/registers/civil-code/`](../evidence.md#e-nl-registers-civil-code).

| Key | Code |
| --- | --- |
| `nl:grondwet` | Grondwet voor het Koninkrijk der Nederlanden |
| `nl:rvo-tk` | Reglement van Orde van de Tweede Kamer der Staten-Generaal |
| `nl:rvo-ek` | Reglement van Orde van de Eerste Kamer der Staten-Generaal |
| `nl:rvo-vv` | Reglement van Orde voor de Verenigde Vergadering der Staten-Generaal |
| `nl:rj` | Richtlijnen voor de jaarverslaggeving (RJ Bundel) |
| `nl:rjk` | Richtlijnen voor de jaarverslaggeving voor micro- en kleine rechtspersonen (RJk-bundel) |
| `nl:bw` | Burgerlijk Wetboek |

Some things are not reached:

- The journals of article 2 of the law on publication are of the provinces, the municipalities, the water boards, the
  public bodies of Bonaire, Sint Eustatius and Saba, and the joint bodies. The water boards' journal has its kind
  (`wsb`). The provinces' journal, the Provinciaal blad, has its kind under each province's code
  (`lexpin-register-nl-regions.md`). The acts of the others are local (clause 1).
- A number of the Staatscourant of a year that the journals' site does not hold (1968): it was not read whether such a
  number names one act.
- The State gives the versions of an act in force a day and a count (`2026-07-01/1`). A reference names an edition by
  its day only, so two versions of one day are not told apart.
- The law that names the Tractatenblad is not on disk. Its kind comes from the journal's own page of one publication.
- The Staatsblad also prints a correction of an earlier publication («Verbeterblad»). It has a number and a key, and
  it is no act.
- A Kingdom act («Rijkswet») is printed in the Staatsblad and has its key there.

Worked examples:

| Citation | LexPin |
| --- | --- |
| «artikel 17a, vierde lid, onderdeel b, van de Wet op de omzetbelasting 1968» | `nl:stb.1968.329@2026-01-01/art_17a/par_4/pnt_b` |
| the whole text in force on 1 January 2026 | `nl:stb.1968.329@2026-01-01` |
| «artikel 2:6 van de Algemene wet bestuursrecht» | `nl:stb.1992.315@2026-07-01/art_2-6` |
| «artikel 107, tweede lid, van de Grondwet» | `nl:grondwet@2023-02-22/art_107/par_2` |
| «artikel 21 van het Reglement van Orde» (in the rules of the Eerste Kamer) | `nl:rvo-ek@2026-09-09/art_21` |
| Artikel 8.15 of the rules of the Tweede Kamer, in the version of 16 June 2026 | `nl:rvo-tk@2026-06-16/art_8.15` |
| «Dit advies, gedateerd 22 juli 2026, nr. W16.26.00197/II» | `nl:rvs.2026.w16-26-00197-ii` |
| «RJ 270.108a» | `nl:rj@2024-01-01/art_270.108a` |
| the same paragraph in the bundle of 2027 | `nl:rj@2027-01-01/art_270.108a` |
| «KG:2026:211:19» (the head of the position on an ANBI's shares) | `nl:kg.2026.211-19` |
| «artikel 2:362 lid 1 BW» | `nl:bw@2026-07-01/art_2-362/par_1` |
| «Kamerstukken II 2024/25, 36 243, nr. 25» | `nl:kst.2024.36243-25` |
| «Aanhangsel Handelingen II 2022/23, nr. 459» | `nl:ah.2022.tk-459` |
| the Uitvoeringsregeling inkomstenbelasting 2001, «Stcrt. 2000, 250» | `nl:stcrt.2000.250.sc27044` |
| «artikel 393, eerste lid, van Boek 2 van het Burgerlijk Wetboek» | `nl:bw@2026-07-01/art_2-393/par_1` |
| «(Stb. 1984, 364)» | `nl:stb.1984.364` |
| «het Verdrag van Londen van 19 juni 1951 (Trb. 1951, 114 …)» | `nl:trb.1951.114` |

A citation of a whole act gives the act's key. It names the act and no one text of it, so it is no reference until a
reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 2 December 2026 | Written. A Dutch act has no number of its own. The kind is the journal of the State's identifier of the publication that made the act (`stb`, `stcrt`, `trb`), held against the law on publication, articles 4 and 5. The key and the identifier give each other. The acts held are listed by the title they are cited by. Dutch is the default language. The facts: [`nl/registers/act-identifiers/`](../evidence.md#e-nl-registers-act-identifiers). |
| v0 working draft | 2 December 2026 | The Constitution is a code cited by a name, `nl:grondwet`. The texts on disk cite it by its name 14 times. The State's record dates its titles to the revision of 1840, not to a publication that made the act of 1815. The facts: [`nl/registers/body-census/source/BWBR0001840/`](../evidence.md#e-nl-registers-body-census-source-bwbr0001840). |
| v0 working draft | 3 December 2026 | The water boards' journal, the Waterschapsblad, is a kind, `wsb`. A water board has no ISO 3166-2 code, so its act is keyed under `nl` (LEXPIN-4-04), by the journal's one series of all the water boards (`nl:wsb.2024.26534`, the Verordening Watersysteemheffing Delfland 2025). |
| v0 working draft | 3 December 2026 | The twelve provinces have a register of their own, `lexpin-register-nl-regions.md`: each province is a jurisdiction under its ISO 3166-2 code, its kind the Provinciaal blad (`prb`). |
| v0 working draft | 3 December 2026 | The rules of procedure of the States General are codes cited by a name: `nl:rvo-tk`, `nl:rvo-ek`, `nl:rvo-vv`. Each resolves to its record in the State's repository of law (no journal made them; each record names a parliamentary paper). Two worked examples. |
| v0 working draft | 3 December 2026 | The advices of the Council of State have a kind named after the Council, `rvs`, keyed by the Council's own number (`W06.26.00311/III` → `nl:rvs.2026.w06-26-00311-iii`). The table of kinds names a body's document beside the journals. A worked example. |
| v0 working draft | 3 December 2026 | The guidelines of the Raad voor de Jaarverslaggeving are codes cited by a name: `nl:rj` (the RJ Bundel) and `nl:rjk` (the RJk-bundel). A paragraph is `art_270.108`. A year's bundle is the edition of 1 January. Two worked examples. |
| v0 working draft | 3 December 2026 | The positions of the Belastingdienst's knowledge groups have the kind `kg`, keyed by the three parts of their own number, whichever way it is printed (`KG:211:2026:37` → `nl:kg.2026.211-37`). A worked example. |
| v0 working draft | 3 December 2026 | The Civil Code is a code cited by a name, `nl:bw`. The records of four of its books name one publication (`Stb.1991-600`), so a journal's key would name four acts. An article is its book and its number (`nl:bw/art_2-362`). A key rule: a key names one act. Two worked examples. |
| v0 working draft | 3 December 2026 | The Staatscourant of the paper era (1995 to 2008): a key is the issue and the publication's own number (`nl:stcrt.2000.250.sc27044`). A record's or a text's form of an issue of those years gives no key alone. Before 1995 the issue is the key. The parliamentary papers have kinds (`kst`, `h`, `ah`), and the year of a key is the first of the parliamentary year (`nl:kst.2024.36243-25`). Three worked examples. |
| v0 working draft | 3 December 2026 | The core acts of tax, company and procedure law: 39 rows, each with the abbreviations its record gives and its key. Two keys come from an issue of the paper: the Uitvoeringsregeling inkomstenbelasting 2001, `nl:stcrt.2000.250.sc27044`, and the Leidraad Invordering 2008, `nl:stcrt.2008.122.sc86464`. |
| v0 working draft | 5 December 2026 | Every worked example of a place names its edition (LexPin v0, LEXPIN-4-01). The edition is the day from which the State's record of each act is the text (`@2026-01-01`, `@2026-07-01`, `@2023-02-22`, `@2026-09-09`). A paragraph of the RJ Bundel cited in May 2024 is in the bundle of 2024 (`@2024-01-01`). An edition of the Civil Code is the day of a version of the cited book's record (`nl:bw@2026-07-01`, Book 2). The second row of the Wet op de omzetbelasting 1968 names its whole text of that day: a reference with an edition and no place. The seven rows that cite a whole act give its key, which is no reference. |
| v0 working draft | 7 December 2026 | A key of the Tractatenblad names the State's publication of a treaty, never the treaty. A place in the treaty is named only by its `int` key, where the `int` register gives it one (LexPin v0, LEXPIN-4-08, LEXPIN-5-07, as amended for agreements on 7 December 2026; `lexpin-register-int.md`). The `trb` row and the note on a journal's places say so. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
