# LexPin register: Poland (`pl`)

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Poland

LEXPIN-5-07: this file is the register of the acts of Poland. The jurisdiction is `pl`. A numbered act's key is made
from the official journal's record of the act, by the rule below. A code cited by a name has a row.
The default language is Polish (`pl`): a reference writes the labels the Polish text prints (LEXPIN-4-12) and names
no `lang`.

A Polish act has no number of its own. Poland identifies an act by its official journal, the journal's year and the
act's position in that year. The law of 20 July 2000 on the publication of normative acts says so (art. 20 ust. 1):
«Dziennik urzędowy wydaje się z zachowaniem kolejności pozycji w danym roku kalendarzowym». The Sejm's own service of
Polish acts gives each act that identifier. For example, the law of the value added tax is `DU/2004/535`, position 535
of the Dziennik Ustaw of 2004.

The identifier does not say what sort of act it is. The sort is a field of the journal's record of the act, the type:
«Ustawa», «Rozporządzenie», «Obwieszczenie». In every numbered key the sort comes first, after the jurisdiction (LEXPIN-4-05), so a key is made
from the record.

| Kind | Type of act | The key from the journal's record |
| --- | --- | --- |
| `akt` | Akt | Dz.U. 2007 nr 236 poz. 1736 → `pl:akt.2007.1736` |
| `apel` | Apel | M.P. 2026 poz. 777 → `pl:apel.2026.777.mp` |
| `decyzja` | Decyzja | Dz.U. 2013 poz. 782 → `pl:decyzja.2013.782` |
| `deklaracja` | Deklaracja | Dz.U. 2002 nr 195 poz. 1648 → `pl:deklaracja.2002.1648` |
| `dekret` | Dekret | Dz.U. 1989 nr 42 poz. 230 → `pl:dekret.1989.230` |
| `dokument-wypowiedzenia` | Dokument wypowiedzenia | Dz.U. 2019 poz. 1485 → `pl:dokument-wypowiedzenia.2019.1485` |
| `informacja` | Informacja | M.P. 2015 poz. 293 → `pl:informacja.2015.293.mp` |
| `instrukcja` | Instrukcja | Dz.U. 1920 nr 20 poz. 113 → `pl:instrukcja.1920.113` |
| `komunikat` | Komunikat | M.P. 2017 poz. 1221 → `pl:komunikat.2017.1221.mp` |
| `konwencja` | Konwencja | Dz.U. 2013 poz. 1371 → `pl:konwencja.2013.1371` |
| `lista` | Lista | M.P. 1956 nr 106 poz. 1246 → `pl:lista.1956.1246.mp` |
| `obwieszczenie` | Obwieszczenie | M.P. 2026 poz. 1190 → `pl:obwieszczenie.2026.1190.mp` |
| `ogloszenie` | Ogłoszenie | M.P. 2026 poz. 935 → `pl:ogloszenie.2026.935.mp` |
| `okolnik` | Okólnik | M.P. 1969 nr 3 poz. 32 → `pl:okolnik.1969.32.mp` |
| `opinia` | Opinia | M.P. 2021 poz. 525 → `pl:opinia.2021.525.mp` |
| `oredzie` | Orędzie | Dz.U. 1918 nr 17 poz. 39 → `pl:oredzie.1918.39` |
| `orzeczenie` | Orzeczenie | Dz.U. 2010 nr 225 poz. 1474 → `pl:orzeczenie.2010.1474` |
| `oswiadczenie` | Oświadczenie | Dz.U. 2018 poz. 41 → `pl:oswiadczenie.2018.41` |
| `oswiadczenie-rzadowe` | Oświadczenie rządowe | Dz.U. 2026 poz. 1552 → `pl:oswiadczenie-rzadowe.2026.1552` |
| `pismo-okolne` | Pismo okólne | M.P. 1974 nr 35 poz. 207 → `pl:pismo-okolne.1974.207.mp` |
| `porozumienie` | Porozumienie | Dz.U. 2022 poz. 577 → `pl:porozumienie.2022.577` |
| `postanowienie` | Postanowienie | M.P. 2026 poz. 1192 → `pl:postanowienie.2026.1192.mp` |
| `protokol` | Protokół | Dz.U. 2024 poz. 162 → `pl:protokol.2024.162` |
| `przepisy` | Przepisy | Dz.U. 1920 nr 15 poz. 80 → `pl:przepisy.1920.80` |
| `przepisy-wykonawcze` | Przepisy wykonawcze | Dz.U. 1920 nr 114 poz. 755 → `pl:przepisy-wykonawcze.1920.755` |
| `regulamin` | Regulamin | Dz.U. 1920 nr 73 poz. 506 → `pl:regulamin.1920.506` |
| `reskrypt` | Reskrypt | Dz.U. 1918 nr 6 poz. 13 → `pl:reskrypt.1918.13` |
| `rezolucja` | Rezolucja | Dz.U. 1966 nr 7 poz. 41 → `pl:rezolucja.1966.41` |
| `rozporzadzenie` | Rozporządzenie | Dz.U. 2012 poz. 1 → `pl:rozporzadzenie.2012.1` |
| `sprawozdanie` | Sprawozdanie | M.P. 2009 nr 45 poz. 674 → `pl:sprawozdanie.2009.674.mp` |
| `sprostowanie` | Sprostowanie | Dz.U. 1919 nr 92 poz. 502 → `pl:sprostowanie.1919.502` |
| `stanowisko` | Stanowisko | M.P. 2023 poz. 295 → `pl:stanowisko.2023.295.mp` |
| `statut` | Statut | Dz.U. 2010 nr 203 poz. 1345 → `pl:statut.2010.1345` |
| `traktat` | Traktat | Dz.U. 2026 poz. 1344 → `pl:traktat.2026.1344` |
| `uchwala` | Uchwała | M.P. 2004 nr 30 poz. 535 → `pl:uchwala.2004.535.mp` |
| `uklad` | Układ | Dz.U. 2010 nr 1 poz. 1 → `pl:uklad.2010.1` |
| `umowa` | Umowa | M.P. 1935 nr 287 poz. 369 → `pl:umowa.1935.369.mp` |
| `umowa-miedzynarodowa` | Umowa międzynarodowa | Dz.U. 2026 poz. 1551 → `pl:umowa-miedzynarodowa.2026.1551` |
| `umowa-zbiorowa` | Umowa zbiorowa | M.P. 1937 nr 80 poz. 115 → `pl:umowa-zbiorowa.1937.115.mp` |
| `ustawa` | Ustawa | Dz.U. 2004 nr 54 poz. 535 → `pl:ustawa.2004.535` |
| `wyjasnienie` | Wyjaśnienie | M.P. 1932 nr 181 poz. 216 → `pl:wyjasnienie.1932.216.mp` |
| `wykaz` | Wykaz | M.P. 1956 nr 6 poz. 55 → `pl:wykaz.1956.55.mp` |
| `wypis` | Wypis | M.P. 1930 nr 38 poz. 65 → `pl:wypis.1930.65.mp` |
| `wytyczne` | Wytyczne | M.P. 1971 nr 16 poz. 119 → `pl:wytyczne.1971.119.mp` |
| `zarzadzenie` | Zarządzenie | M.P. 2026 poz. 669 → `pl:zarzadzenie.2026.669.mp` |
| `zawiadomienie` | Zawiadomienie | M.P. 2001 nr 24 poz. 421 → `pl:zawiadomienie.2001.421.mp` |
| `aneks` | Aneks | `KOMENDA_GLOWNA_STRAZY_GRANICZNEJ/2026/40` → `pl:aneks.2026.40.komenda-glowna-strazy-granicznej` |
| `zarzadzenie-wewnetrzne` | Zarządzenie wewnętrzne | `URZAD_KOMUNIKACJI_ELEKTRONICZNEJ/2020/2` → `pl:zarzadzenie-wewnetrzne.2020.2.urzad-komunikacji-elektronicznej` |

Each example is the place the service prints for an act whose record is held
([`pl/registers/eli-act-types/`](../evidence.md#e-pl-registers-eli-act-types)). The last two rows differ: they give the identifier of an act of
another journal, from that journal's own record ([`pl/registers/journals-eli/`](../evidence.md#e-pl-registers-journals-eli)).

A kind's name is the type in small letters. Each Polish letter becomes its plain letter, and a space becomes `-`:
«Uchwała» is `uchwala`, «Umowa międzynarodowa» is `umowa-miedzynarodowa`.

The key rule:

- The id is the act's position at its first publication. The year is the journal's year (LEXPIN-4-08), even when the
  act's own day falls in an earlier year. The «Rozporządzenie Ministra Gospodarki z dnia 12 grudnia 2011 r.» is
  position 1 of the Dziennik Ustaw of 2012, so it is `pl:rozporzadzenie.2012.1`.
- Up to 2011 a place prints an issue number too («Dz.U. 2011 nr 177 poz. 1054»). From 2012 it prints none («Dz.U. 2012
  poz. 1»). A key has none: positions run through the whole year.
- The kind is the type that the record prints. It is never read from the act's title. The record of the Constitution
  prints the type «Ustawa». The record of the «Wyrok Trybunału Konstytucyjnego z dnia 18 listopada 2010 r.» prints
  «Orzeczenie», so that ruling is `pl:orzeczenie.2010.1474`. One «Oświadczenie rządowe» has the type «Oświadczenie»
  (`DU/2018/41`), and another has the type «Oświadczenie rządowe» (`DU/2026/1552`).
- A resolver that holds the record refuses a key whose kind is not the record's type: `pl:ustawa.2010.1474` is
  refused, and the answer names `pl:orzeczenie.2010.1474`. The State's identifier has no sort of act in it, so without
  that check one act would have two keys.

The official journals whose acts have a key are a closed list:

| Journal | Its code in the State's identifier | The fourth part of a key |
| --- | --- | --- |
| Dziennik Ustaw | `DU` | none |
| Monitor Polski | `MP` | `mp` |
| Dziennik Urzędowy Komisji Nadzoru Finansowego | `DU_KNF` | `du-knf` |
| Dziennik Urzędowy Ministra Zdrowia | `DUM_MZ` | `dum-mz` |
| Dziennik Urzędowy Ministra Spraw Wewnętrznych i Administracji | `MINISTRA_SPRAW_WEWNETRZNYCH_I_ADMINISTRACJI` | `ministra-spraw-wewnetrznych-i-administracji` |
| Dziennik Urzędowy Ministra Rolnictwa i Rozwoju Wsi | `MINISTRA_ROLNICTWA_I_ROZWOJU_WSI` | `ministra-rolnictwa-i-rozwoju-wsi` |
| Dziennik Urzędowy Centralnego Biura Antykorupcyjnego | `CENTRALNE_BIURO_ANTYKORUPCYJNEGO` | `centralne-biuro-antykorupcyjnego` |
| Dziennik Urzędowy Generalnej Dyrekcji Dróg Krajowych i Autostrad | `DU_GDDKIA` | `du-gddkia` |
| Dziennik Urzędowy Komendy Głównej Policji | `DU_KGP` | `du-kgp` |
| Dziennik Urzędowy Komendy Głównej Straży Granicznej | `KOMENDA_GLOWNA_STRAZY_GRANICZNEJ` | `komenda-glowna-strazy-granicznej` |
| Dziennik Urzędowy Urzędu Komunikacji Elektronicznej | `URZAD_KOMUNIKACJI_ELEKTRONICZNEJ` | `urzad-komunikacji-elektronicznej` |
| Dziennik Urzędowy Urzędu Lotnictwa Cywilnego | `URZAD_LOTNICTWA_CYWILNEGO` | `urzad-lotnictwa-cywilnego` |

The fourth part of a key is the journal's code in small letters, with `-` for `_`. The Sejm's service holds the
Dziennik Ustaw and the Monitor Polski.

The journal of the Komisja Nadzoru Finansowego is on its own site. That site gives each act an identifier of the same
form, with the journal's code. `DU_KNF/2024/1` is position 1 of 2024, and its record prints the type «Ogłoszenie» and
the place «Dz. Urz. KNF z 2024 r. poz. 1». So it is `pl:ogloszenie.2024.1.du-knf`.
The site holds 518 acts of 2012 to 2026, of six types, and each type is a kind above: «Komunikat», «Uchwała»,
«Ogłoszenie», «Decyzja», «Obwieszczenie» and «Zarządzenie». The positions of each year run from 1 with no gap.

The Komisja issues a recommendation by a resolution in its journal. «Uchwała nr 60/2024 Komisji Nadzoru Finansowego z
dnia 26 lutego 2024 r. w sprawie wydania Rekomendacji G» is `DU_KNF/2024/5`, so `pl:uchwala.2024.5.du-knf`. Evidence:
[`pl/registers/journal-knf/`](../evidence.md#e-pl-registers-journal-knf).

The nine journals after it belong to three ministers and six central offices. Each is on its own site, which serves
the same interface with the journal's code. Each is also on the government legislation centre's list of official
journals, with that site. `DU_KGP/2026/130` is position 130 of 2026 of the journal of the Komenda Główna Policji, and
its record prints the type «Zarządzenie», so it is `pl:zarzadzenie.2026.130.du-kgp`. Position 130 of 2026 of the
Dziennik Ustaw is another act.

On 11 December 2026 eight of the sites held 9,181 acts. The ninth journal, the Urząd Lotnictwa Cywilnego's, held
1,855 acts on 13 December 2026. So the nine journals hold 11,036 acts, of 13 types. A record's printed place does not
always name its journal («DZ. URZ. 2026.130»). So a key comes from the record's journal, year and position. The
positions of each year run from 1, with three exceptions: the Centralne Biuro Antykorupcyjne's list of 2007 starts at
2, the Urząd Komunikacji Elektronicznej's list of 2021 has no position 16, and the Urząd Lotnictwa Cywilnego's list of
2012 has no position 104. Up to 2012 some of these journals print an issue number too. A key has none, as for the
Dziennik Ustaw. Evidence: [`pl/registers/journals-eli/`](../evidence.md#e-pl-registers-journals-eli).

The law of the value added tax names the journal of the Urząd Lotnictwa Cywilnego: «w drodze obwieszczenia, w
Dzienniku Urzędowym Urzędu Lotnictwa Cywilnego». Its site answers no automated request. It answered none on 4 December
2026 and none on 11 December 2026. So on 13 December 2026 the editor saved its pages by hand, in a browser: its list of
journals and its list of each year. Nothing was done to get around the refusal. No record of an act was fetched, so
the record of each latest act is that act's item in its year's list. The item gives the journal, the year, the
position and the type, so it gives the key. `URZAD_LOTNICTWA_CYWILNEGO/2026/36` is position 36 of 2026, and its item
prints the type «Obwieszczenie», so it is `pl:obwieszczenie.2026.36.urzad-lotnictwa-cywilnego`. Its six types are
kinds above: «Komunikat», «Ogłoszenie», «Obwieszczenie», «Wytyczne», «Decyzja» and «Zarządzenie».

Eleven of the 13 types are kinds of the Sejm's service. Two are not: «Aneks» and «Zarządzenie wewnętrzne». Each of the
two is a kind by the rule for every kind: the journal's record of one act of it is held. They are the last two rows
of the table of kinds.

A position belongs to one journal. Position 535 of 2004 is the law of the value added tax in the Dziennik Ustaw
(`pl:ustawa.2004.535`). In the Monitor Polski it is a resolution of the Sejm (`pl:uchwala.2004.535.mp`). The key and
the State's identifier each give the other: `pl:ustawa.2004.535` is `DU/2004/535` (take the kind away), and
`pl:uchwala.2004.535.mp` is `MP/2004/535`.

A cite names a consolidated text. Poland's texts cite an act by its day, its title and the place of a consolidated
text of it: «ustawy z dnia 11 marca 2004 r. o podatku od towarów i usług (Dz. U. z 2025 r. poz. 775)». The law says
where a consolidated text is announced (art. 16 ust. 4): «Tekst jednolity ogłasza się w formie obwieszczenia w
dzienniku urzędowym, w którym dany akt normatywny ogłoszono». Position 775 of 2025 is such an Obwieszczenie, and its
record names the act it is of: `DU/2004/535`.

So a cite by that place names an edition of the law, never a key. The edition is the day of the announcement:
`pl:ustawa.2004.535@2025-05-21`. A reader needs two records for it. The record of the cited place says which act, and
the act's own record gives its type. `pl:ustawa.2025.775` is refused. The announcement is an act too, with words of
its own: `pl:obwieszczenie.2025.775` names the announcement, never the law.

A unified text that the Chancellery of the Sejm prepares is neither an announcement nor a law. It prints
its own day on each page, and that day is its edition (LEXPIN-4-09): `pl:ustawa.2000.718@2026-08-03`.

A place is printed in more than one way, and each way gives the same journal, year and position:

- with a year: «Dz. U. z 2025 r. poz. 775»;
- more than one place: «Dz. U. z 2019 r. poz. 1461 oraz z 2026 r. poz. 912»;
- with an issue number: «Dz. U. Nr 84, poz. 426, z 1995 r. Nr 38, poz. 184»;
- as the service prints it: «Dz.U. 2004 nr 54 poz. 535», «M.P. 2026 poz. 1190»;
- with no year: «wyroku Trybunału Konstytucyjnego z dnia 18 listopada 2010 r. sygn. akt P 29/09 (Dz. U. poz. 1474)» is
  `DU/2010/1474`, and «ustawą z dnia 16 czerwca 2023 r. ... (Dz. U. poz. 1598» is `DU/2023/1598`. In both, the year
  is the year of the cited act's own day. The rule that says when a cite leaves the year out is not held, so the
  register states no rule for it: the journal's record says the year.

The service's list has 51 types. 46 of them are kinds of the table above: the service's record of an act of each is
held. The table's two other kinds come from the records of other journals (above). Five types have no kind:
«Interpretacja», «Karta», «Raport», «Rozkaz» and «Zalecenie». The service holds no act of these five, and its empty
answer for each is held.

Four groups of official journals have no code yet, so an act of a journal of one of them has no key. Three groups are
of the law's own list (art. 8):

- the journals of the ministers («dzienniki urzędowe ministrów kierujących działami administracji rządowej») whose
  sites serve no code, 23 of the 26 that the government legislation centre lists;
- the journals of the central offices («dzienniki urzędowe urzędów centralnych») whose sites serve none, 12 of the 18
  central offices it lists;
- the journals of three voivodeships («wojewódzkie dzienniki urzędowe»: kujawsko-pomorskie, lubelskie,
  wielkopolskie), whose sites did not answer. The 13 others are in the register of Poland's voivodeships
  (`lexpin-register-pl-regions.md`), each under the voivodeship's code.

The centre's list of the offices' journals names two more, which are no central office: the Komisja Nadzoru
Finansowego's, which has its code (above), and the Narodowy Bank Polski's. The fourth group is that one journal,
outside the law's list: the «Dziennik Urzędowy Narodowego Banku Polskiego», which the law on the central bank sets up.

Each journal comes in with the State's own print of one of its acts. The second check is a count of every place of an official journal that a Polish text held cites in brackets. It read
eleven texts: the law of the value added tax, the Constitution and nine laws of the census of bodies. Every place it
read is of the Dziennik Ustaw or of the Official Journal of the European Union.

Some documents are not reached, and no text held cites one of them by a number:

- a document that a body numbers itself and that is in no official journal (a judgment of a court by its file number,
  an interpretation of the tax administration);
- the «rozporządzenia z mocą ustawy» of the President;
- a judgment of the Trybunał Stanu.

A new Polish text can show a journal with no code.

Codes cited by a name:

An act that people cite by its name has a row. The Constitution is `pl:konstytucja`: its record prints the title
«Konstytucja Rzeczypospolitej Polskiej z dnia 2 kwietnia 1997 r.». The record's place is `DU/1997/483` and its type is
«Ustawa», so `pl:ustawa.1997.483` names the same act. Two keys for one act are both valid only when each resolves to
the same official id (LEXPIN-5-07).

| Key | Code |
| --- | --- |
| `pl:konstytucja` | Konstytucja Rzeczypospolitej Polskiej |

An act cites its own places as «art. 87 ust. 6e pkt 4 lit. c»: the article, the ustęp, the punkt, the litera. A
reference writes `art_87/par_6e/pnt_4/pnt_c`.

Worked examples:

| Citation | LexPin |
| --- | --- |
| Ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług, art. 113 ust. 2 pkt 2, the consolidated text announced on 1 September 2026 | `pl:ustawa.2004.535@2026-09-01/art_113/par_2/pnt_2` |
| The same law, art. 87 ust. 6e pkt 4 lit. c | `pl:ustawa.2004.535@2026-09-01/art_87/par_6e/pnt_4/pnt_c` |
| Ustawa z dnia 20 lipca 2000 r. o ogłaszaniu aktów normatywnych i niektórych innych aktów prawnych, art. 20 ust. 1 | `pl:ustawa.2000.718@2026-08-03/art_20/par_1` |
| Wyrok Trybunału Konstytucyjnego z dnia 18 listopada 2010 r. sygn. akt P 29/09 (Dz. U. poz. 1474) | `pl:orzeczenie.2010.1474` |
| Uchwała Sejmu Rzeczypospolitej Polskiej z dnia 2 lipca 2004 r. (M.P. 2004 nr 30 poz. 535) | `pl:uchwala.2004.535.mp` |
| Obwieszczenie Marszałka Sejmu Rzeczypospolitej Polskiej z dnia 1 września 2026 r. (Dz.U. 2026 poz. 1263), its point 1 | `pl:obwieszczenie.2026.1263@orig/pnt_1` |
| Konstytucja Rzeczypospolitej Polskiej, art. 87 ust. 1 | `pl:konstytucja@2015-01-07/art_87/par_1` |

A citation of a whole act gives the act's key. The key names the act and no one text of it, so it is no reference
until a reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 1 December 2026 | First text. A Polish act has no number of its own: the key takes the position of the act's first publication in its official journal and the journal's year. 46 kinds, each the type that the journal's record prints, from the record of an act of that type; a key whose kind is not the record's type is refused. Two journals with a code (the Monitor Polski is `mp`). A cite by the place of a consolidated text names an edition. The Constitution as a code cited by a name, `pl:konstytucja`. Seven worked examples. |
| v0 working draft | 4 December 2026 | The Dziennik Urzędowy Komisji Nadzoru Finansowego has its code, `du-knf`, from its own site's identifier of its acts (`DU_KNF/2024/1` is `pl:ogloszenie.2024.1.du-knf`). The fourth part of a key is the journal's code in small letters, with `-` for `_`. Four journals have no code. |
| v0 working draft | 4 December 2026 | The acts of the voivode and of the organs of 13 voivodeships move to the register of Poland's voivodeships, `lexpin-register-pl-regions.md`, each under the voivodeship's code. The journals of kujawsko-pomorskie, lubelskie and wielkopolskie stay without a code. |
| v0 working draft | 5 December 2026 | Every worked example of a place names its edition (LexPin v0, LEXPIN-4-01). A unified text of the Chancellery of the Sejm is an edition by the day it prints on each page (`@2026-08-03`, `@2015-01-07`); the announcement of 1 September 2026 is read as first published (`@orig`). The two rows that cite a whole act give its key, which is no reference. |
| v0 working draft | 11 December 2026 | Eight journals of ministers and of central offices have their code. Each journal's code comes from the journal's own site's identifier of its acts, as the Komisja Nadzoru Finansowego's does. Three are the journals of the Ministers of Health (`dum-mz`), of the Interior and Administration (`ministra-spraw-wewnetrznych-i-administracji`) and of Agriculture and Rural Development (`ministra-rolnictwa-i-rozwoju-wsi`). Five are those of the Centralne Biuro Antykorupcyjne (`centralne-biuro-antykorupcyjnego`), the Generalna Dyrekcja Dróg Krajowych i Autostrad (`du-gddkia`), the Komenda Główna Policji (`du-kgp`: `DU_KGP/2026/130` is `pl:zarzadzenie.2026.130.du-kgp`), the Komenda Główna Straży Granicznej (`komenda-glowna-strazy-granicznej`) and the Urząd Komunikacji Elektronicznej (`urzad-komunikacji-elektronicznej`). Two kinds come in from their records: `aneks` and `zarzadzenie-wewnetrzne`. The journals of the other ministers and central offices stay without a code, among them the Urząd Lotnictwa Cywilnego's, whose site answered no request. |
| v0 working draft | 12 December 2026 | The journals with no code are four groups, not four journals. The central offices whose journals have no code are 13 of 18. The government legislation centre's list of the offices' journals also names the Komisja Nadzoru Finansowego and the Narodowy Bank Polski, which are no central office. So the Narodowy Bank Polski's journal was counted twice. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 13 December 2026 | The journal of the Urząd Lotnictwa Cywilnego has its code, `urzad-lotnictwa-cywilnego`. Its site answers no automated request. So the editor saved its pages by hand, in a browser: the list of its journals and the list of each year. It holds 1,855 acts of 2012 to 2026, of six types, each a kind of the register. No record of an act was fetched, so each latest act's record is its item in its year's list. `URZAD_LOTNICTWA_CYWILNEGO/2026/36` is `pl:obwieszczenie.2026.36.urzad-lotnictwa-cywilnego`. Nine journals of ministers and of central offices now have their code. The central offices whose journals have no code are 12 of 18. |
