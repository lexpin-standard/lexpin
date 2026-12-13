# LexPin register: the voivodeships of Poland

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for the voivodeships of Poland

LEXPIN-5-07: this file is the register of the acts of the voivodeship journals of Poland. A voivodeship is a region
whose assembly makes local law that binds in its area. So it is a jurisdiction of its own, under its ISO 3166-2 code
in lower case (LEXPIN-4-04): `pl-02` is dolnośląskie, `pl-14` is mazowieckie. An act of the State's journals is never
under a voivodeship's code. The default language is Polish (`pl`): a reference writes the labels the Polish text
prints (LEXPIN-4-12) and names no `lang`.

The law on publication has each voivode give out a journal: «Wojewoda wydaje wojewódzki dziennik urzędowy.» (art.
23). The journal prints (art. 13):

- the local law of the voivode and of the voivodeship's assembly;
- the agreements between the voivodeship, the State's administration and the local authorities;
- the voivodeship's budget;
- the acts of every district and municipality in the voivodeship.

An act of the voivode, or of an organ of the voivodeship, has a key under the voivodeship's code. The organs are the
assembly (the sejmik) and the executive board (the zarząd). The law on the voivodeship's self-government says so (art.
15): «Organami samorządu województwa są: 1) sejmik województwa; 2) zarząd województwa.»

The voivode is a body of the State. Its acts are printed in the voivodeship's journal, so they are keyed there. An act
of a district or a municipality is local (clause 1): it has no key, though the same journal prints it.

The key rule:

- The journal's own site gives each act an identifier: the journal's code, the year and the act's position
  (`POL_WOJ_DS/2025/328`). The key is the voivodeship's code, the kind, the year and the position:
  `POL_WOJ_DS/2025/328` is `pl-02:uchwala.2025.328`, and that key gives back `POL_WOJ_DS/2025/328`. The voivodeship's
  code says which journal, so the key has no fourth part.
- The kind is the type that the journal's record prints, as for every Polish act (`lexpin-register-pl.md`). It is the
  type in small letters, each Polish letter as its plain letter and a space as `-`. Spaces at the ends of the type are
  taken away first: a journal's own list of types prints «Porozumienie » with a space.
- Who made the act is the record's field `releasedBy` («Sejmik Województwa Dolnośląskiego»), never the title. A record
  that names no organ of the journal's voivodeship gives no key.
- A voivodeship has a kind when the journal's record of one act of that kind is held. The records held are those of
  the first act of 2025 of each organ and each type ([`pl/registers/voivodeship-journals/`](../evidence.md#e-pl-registers-voivodeship-journals)).

| Kind | Type | The key from the journal's record |
| --- | --- | --- |
| `aneks` | Aneks | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/400` → `pl-02:aneks.2025.400` (Aneks nr 1 Wójta Gminy Niechlów; Zarządu Województwa Dolnośląskiego, of the board) |
| `obwieszczenie` | Obwieszczenie | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/120` → `pl-02:obwieszczenie.2025.120` (Obwieszczenie Wojewody Dolnośląskiego, of the voivode) |
| `porozumienie` | Porozumienie | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/1490` → `pl-02:porozumienie.2025.1490` (Porozumienie nr 16/2024 Wojewody Dolnośląskiego; Zarządu Powiatu Jaworskiego, of the voivode) |
| `rozporzadzenie` | Rozporządzenie | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/1` → `pl-02:rozporzadzenie.2025.1` (Rozporządzenie nr 25 Wojewody Dolnośląskiego; Wojewody Wielkopolskiego, of the voivode) |
| `rozstrzygniecie-nadzorcze` | Rozstrzygnięcie nadzorcze | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/30` → `pl-02:rozstrzygniecie-nadzorcze.2025.30` (Rozstrzygnięcie nadzorcze nr PN-N.4131.107.2.2024.MN Wojewody Dolnośląskiego, of the voivode) |
| `uchwala` | Uchwała | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/328` → `pl-02:uchwala.2025.328` (Uchwała nr X/235/24 Sejmiku Województwa Dolnośląskiego, of the assembly) |
| `zarzadzenie` | Zarządzenie | in `pl-02`, `pl-08`, `pl-10`, `pl-12`, `pl-14`, `pl-16`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`, `pl-32`: `POL_WOJ_DS/2025/175` → `pl-02:zarzadzenie.2025.175` (Zarządzenie nr 9 Wojewody Dolnośląskiego, of the voivode) |
| `komunikat` | Komunikat | in `pl-02`, `pl-08`, `pl-14`, `pl-18`, `pl-20`, `pl-22`, `pl-24`, `pl-26`, `pl-28`: `POL_WOJ_DS/2025/3321` → `pl-02:komunikat.2025.3321` (Komunikat Zarządu Województwa Dolnośląskiego, of the board) |
| `rozporzadzenie-porzadkowe` | Rozporządzenie porządkowe | in `pl-08`, `pl-12`, `pl-14`, `pl-16`, `pl-22`, `pl-24`: `POL_WOJ_LS/2025/3081` → `pl-08:rozporzadzenie-porzadkowe.2025.3081` (Rozporządzenie porządkowe Wojewody Lubuskiego, of the voivode) |
| `ogloszenie` | Ogłoszenie | in `pl-02`, `pl-16`, `pl-20`, `pl-22`, `pl-32`: `POL_WOJ_DS/2025/2948` → `pl-02:ogloszenie.2025.2948` (Ogłoszenie Wojewody Dolnośląskiego, of the voivode) |
| `sprawozdanie` | Sprawozdanie | in `pl-12`, `pl-24`, `pl-32`: `POL_WOJ_MP/2025/2811` → `pl-12:sprawozdanie.2025.2811` (Sprawozdanie Zarządu Województwa Małopolskiego, of the board) |
| `dokument` | Dokument | in `pl-22`: `POL_WOJ_PM/2025/207` → `pl-22:dokument.2025.207` (Dokument Wojewody Pomorskiego, of the voivode) |
| `informacja` | Informacja | in `pl-24`: `POL_WOJ_SL/2025/3852` → `pl-24:informacja.2025.3852` (Informacja Wojewody Śląskiego, of the voivode) |
| `postanowienie` | Postanowienie | in `pl-16`: `POL_WOJ_OP/2025/2789` → `pl-16:postanowienie.2025.2789` (Postanowienie Nr IN.VII.743.94.2025.EW Wojewody Opolskiego, of the voivode) |
| `rejestr` | Rejestr | in `pl-08`: `POL_WOJ_LS/2025/1503` → `pl-08:rejestr.2025.1503` (Rejestr Wojewody Lubuskiego, of the voivode) |
| `rozstrzygniecie` | Rozstrzygnięcie | in `pl-22`: `POL_WOJ_PM/2025/2305` → `pl-22:rozstrzygniecie.2025.2305` (Rozstrzygnięcie nr PN.I.4131.33.2025.MP Wojewody Pomorskiego, of the voivode) |
| `wskazanie-nadzorcze` | Wskazanie nadzorcze | in `pl-14`: `POL_WOJ_MZ/2025/2299` → `pl-14:wskazanie-nadzorcze.2025.2299` (Wskazanie nadzorcze nr WP-I.4131.12.2025 Wojewody Mazowieckiego, of the voivode) |

| Jurisdiction | Voivodeship | Journal | Code | An act of its assembly |
| --- | --- | --- | --- | --- |
| `pl-02` | dolnośląskie | Dz. Urz. Woj. Dolnośląskiego | `POL_WOJ_DS` | `POL_WOJ_DS/2025/328` → `pl-02:uchwala.2025.328` (Uchwała nr X/235/24 Sejmiku Województwa Dolnośląskiego) |
| `pl-08` | lubuskie | Dz. Urz. Woj. Lubuskiego | `POL_WOJ_LS` | `POL_WOJ_LS/2025/67` → `pl-08:uchwala.2025.67` (Uchwała nr VI/93/24 Sejmiku Województwa Lubuskiego) |
| `pl-10` | łódzkie | Dz. Urz. Woj. Łódzkiego | `POL_WOJ_LD` | `POL_WOJ_LD/2025/849` → `pl-10:uchwala.2025.849` (Uchwała nr X/121/25 Sejmiku Województwa Łódzkiego) |
| `pl-12` | małopolskie | Dz. Urz. Woj. Małopolskiego | `POL_WOJ_MP` | `POL_WOJ_MP/2025/261` → `pl-12:uchwala.2025.261` (Uchwała Nr XIII/130/24 Sejmiku Województwa Małopolskiego) |
| `pl-14` | mazowieckie | Dz. Urz. Woj. Mazowieckiego | `POL_WOJ_MZ` | `POL_WOJ_MZ/2025/2415` → `pl-14:uchwala.2025.2415` (Uchwała nr 2/25 Sejmiku Województwa Mazowieckiego) |
| `pl-16` | opolskie | Dz. Urz. Woj. Opolskiego | `POL_WOJ_OP` | `POL_WOJ_OP/2025/274` → `pl-16:uchwala.2025.274` (Uchwała Nr XII/148/2025 Sejmiku Województwa Opolskiego) |
| `pl-18` | podkarpackie | Dz. Urz. Woj. Podkarpackiego | `POL_WOJ_PK` | `POL_WOJ_PK/2025/20` → `pl-18:uchwala.2025.20` (Uchwała nr X/159/24 Sejmiku Województwa Podkarpackiego) |
| `pl-20` | podlaskie | Dz. Urz. Woj. Podlaskiego | `POL_WOJ_PL` | `POL_WOJ_PL/2025/66` → `pl-20:uchwala.2025.66` (Uchwała nr VII/77/2024 Sejmiku Województwa Podlaskiego) |
| `pl-22` | pomorskie | Dz. Urz. Woj. Pomorskiego | `POL_WOJ_PM` | `POL_WOJ_PM/2025/88` → `pl-22:uchwala.2025.88` (Uchwała nr 108/X/24 Sejmiku Województwa Pomorskiego) |
| `pl-24` | śląskie | Dz. Urz. Woj. Śląskiego | `POL_WOJ_SL` | `POL_WOJ_SL/2025/54` → `pl-24:uchwala.2025.54` (Uchwała nr VII/9/2/2024 Sejmiku Województwa Śląskiego) |
| `pl-26` | świętokrzyskie | Dz. Urz. Woj. Świętokrzyskiego | `POL_WOJ_SK` | `POL_WOJ_SK/2025/348` → `pl-26:uchwala.2025.348` (Uchwała nr XI/155/25 Sejmiku Województwa Świętokrzyskiego) |
| `pl-28` | warmińsko-mazurskie | Dz. Urz. Woj. Warmińsko-Mazurskiego | `POL_WOJ_WM` | `POL_WOJ_WM/2025/853` → `pl-28:uchwala.2025.853` (Uchwała nr X/169/25 Sejmiku Województwa Warmińsko-Mazurskiego) |
| `pl-32` | zachodniopomorskie | Dz. Urz. Woj. Zachodniopomorskiego | `POL_WOJ_ZP` | `POL_WOJ_ZP/2025/534` → `pl-32:uchwala.2025.534` (Uchwała Nr VI/81/25 Sejmiku Województwa Zachodniopomorskiego) |

Each example is the first act of 2025 of its organ and its type in the voivodeship's journal, as the journal's own
record prints it. The records are held on disk ([`pl/registers/voivodeship-journals/`](../evidence.md#e-pl-registers-voivodeship-journals)): 149 records
of 13 journals. Each voivodeship's name is the one that the government legislation centre's list of journals gives it.

Some things are not reached:

- The journals of kujawsko-pomorskie (`pl-04`), lubelskie (`pl-06`) and wielkopolskie (`pl-30`). Their sites answered
  no request on 4 December 2026. So no record of an act of them is held, and they have no kind yet.
- An act of a district or a municipality is local (clause 1): it has no key, though the voivodeship's journal prints
  it.
- The marshal chairs the voivodeship's board («W skład zarządu województwa, liczącego 5 osób, wchodzi marszałek
  województwa jako jego przewodniczący», art. 31). The marshal is no organ of the voivodeship (art. 15), so an act
  whose record names the marshal only has no key.
- No text held cites a place of a voivodeship journal («Dz. Urz. Woj. Dolnośląskiego z 2025 r. poz. 328»), so the
  citation reader does not read one yet.

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 4 December 2026 | Written. Thirteen voivodeships of Poland are jurisdictions under their ISO 3166-2 codes. An act of the voivode or of an organ of the voivodeship is keyed by its position in the voivodeship's journal. Its kind is the type the journal's record prints, and who made it is the record's `releasedBy` (`POL_WOJ_DS/2025/328` is `pl-02:uchwala.2025.328`). Three journals did not answer and have no kind. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
