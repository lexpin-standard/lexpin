# LexPin register: the provinces of the Netherlands

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for the provinces of the Netherlands

LEXPIN-5-07: this file is the register of the acts of the twelve provinces of the Netherlands. A province is a region
that makes its own acts. So it is a jurisdiction of its own, under its ISO 3166-2 code in lower case (LEXPIN-4-04):
`nl-dr` is Drenthe, `nl-zh` is Zuid-Holland. An act of the State is never under a province's code, and an act of a
province is never under `nl`. The default language is Dutch (`nl`): a reference writes the labels the Dutch text
prints (LEXPIN-4-12), and names no `lang`.

The law on publication has each province issue its own journal: «Gedeputeerde staten van de provincie geven een
provinciaal blad uit.» (Bekendmakingswet, artikel 2, eerste lid). A province's binding rules, its policy rules and its
other general decisions are published in it (artikel 6). So a province's kind is that journal, `prb`, as the State's
kinds are its journals (`lexpin-register-nl.md`).

| Kind | Journal | The key from the State's identifier |
| --- | --- | --- |
| `prb` | Provinciaal blad | in each of the twelve provinces (`nl-dr`, `nl-fl`, `nl-fr`, `nl-ge`, `nl-gr`, `nl-li`, `nl-nb`, `nl-nh`, `nl-ov`, `nl-ut`, `nl-ze`, `nl-zh`): `prb-2024-20123` of Drenthe → `nl-dr:prb.2024.20123` |

| Jurisdiction | Province | Kind | The key from the State's identifier |
| --- | --- | --- | --- |
| `nl-dr` | Drenthe | `prb` | `prb-2024-20123` → `nl-dr:prb.2024.20123` (the Belastingverordening provincie Drenthe 2025) |
| `nl-fl` | Flevoland | `prb` | `prb-2025-19618` → `nl-fl:prb.2025.19618` (the Verordening op de heffing van opcenten op de hoofdsom van de motorrijtuigenbelasting Flevoland) |
| `nl-fr` | Fryslân | `prb` | `prb-2024-19995` → `nl-fr:prb.2024.19995` (the Verordening provinciale opcenten provincie Fryslân) |
| `nl-ge` | Gelderland | `prb` | `prb-2024-18094` → `nl-ge:prb.2024.18094` (the Heffingsverordening opcenten op de hoofdsom van de Motorrijtuigenbelasting 2025) |
| `nl-gr` | Groningen | `prb` | `prb-2024-17823` → `nl-gr:prb.2024.17823` (the Legesverordening provincie Groningen 2024) |
| `nl-li` | Limburg | `prb` | `prb-2024-19419` → `nl-li:prb.2024.19419` (the Grondwaterheffingsverordening Limburg 2025) |
| `nl-nb` | Noord-Brabant | `prb` | `prb-2024-17045` → `nl-nb:prb.2024.17045` (the Verordening heffing opcenten motorrijtuigenbelasting Noord-Brabant 2025) |
| `nl-nh` | Noord-Holland | `prb` | `prb-2025-18967` → `nl-nh:prb.2025.18967` (the Verordening op de heffing van Opcenten op de hoofdsom van de motorrijtuigenbelasting) |
| `nl-ov` | Overijssel | `prb` | `prb-2024-19375` → `nl-ov:prb.2024.19375` (the Belastingverordening Overijssel 2025) |
| `nl-ut` | Utrecht | `prb` | `prb-2024-18707` → `nl-ut:prb.2024.18707` (the Verordening op de heffing van opcenten op de hoofdsom van de motorrijtuigenbelasting provincie Utrecht) |
| `nl-ze` | Zeeland | `prb` | `prb-2023-13360` → `nl-ze:prb.2023.13360` (the Verordening Provinciale Opcenten Provincie Zeeland) |
| `nl-zh` | Zuid-Holland | `prb` | `prb-2024-18666` → `nl-zh:prb.2024.18666` (the Verordening op de heffing van opcenten op de hoofdsom van de motorrijtuigenbelasting) |

Each example is one tax regulation of the province: a tax, a surcharge on the road tax, a levy or the fees. The State's
journals' site serves its page, held on disk ([`nl/registers/provinces/`](../evidence.md#e-nl-registers-provinces)).

The key rule:

- The journals' site numbers the publications of all the provinces in one series a year. For example, number 1000 of
  2024 is of Flevoland, 1002 of Limburg and 1003 of Gelderland (1001 has no page). So the number names one act.
- The page of each publication states its identifier (`prb-2024-20123`, scheme `OVERHEIDop.PrbID`). It also states the
  province that publishes it (`DC.creator`, scheme `OVERHEID.Provincie`: «Drenthe»). The key is the province's code,
  the kind, the year and the number of the publication. `prb-2024-20123` of Drenthe is `nl-dr:prb.2024.20123`, and
  that key gives back `prb-2024-20123`.
- The province is the one the page names, never one read from the title.
- The page names each province by its own name. For eleven, it is the Dutch name of the code in the Unicode list of
  ISO 3166-2 codes (the release that [`eu/registers/region-codes/`](../evidence.md#e-eu-registers-region-codes) holds). For `nl-fr` the list
  writes «Friesland», and the province and its journal write «Fryslân».

Some things are not reached:

- The acts of the municipalities and of the public bodies of Bonaire, Sint Eustatius and Saba are local (clause 1):
  they have no key.
- The bodies of a joint arrangement of several provinces issue a journal of their own («geven een publicatieblad
  uit», artikel 2, vijfde lid). The journals' site holds it as the «Blad gemeenschappelijke regeling». It has no
  kind.

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 3 December 2026 | Written. Each of the twelve provinces is a jurisdiction under its ISO 3166-2 code, and its kind is its journal, the Provinciaal blad (`prb`). The key is made from the State's identifier of a publication and the province its page names (`nl-dr:prb.2024.20123`). |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
