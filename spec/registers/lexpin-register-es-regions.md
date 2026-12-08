# LexPin register: Spain's Autonomous Communities

**Version:** v0 working draft, 5 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Spain's Autonomous Communities

LEXPIN-5-07: this file is the register of the acts of Spain's Autonomous Communities. A Community is a region that
makes its own acts, so it is a jurisdiction of its own, under its ISO 3166-2 code in lower case (LEXPIN-4-04):
`es-ct` is Cataluña, `es-nc` is Navarra. Spain's own specification of its identifier of acts lists the code of each
([`es/registers/eli-act-types/`](../evidence.md#e-es-registers-eli-act-types)). An act of the State is never under a Community's code, and an
act of a Community is never under `es`. A numbered act's key comes from the State's own identifier of the act by the
rule below. The default language is Spanish (`es`), the language of the text that the State's journal holds: a
reference writes the labels that text prints (LEXPIN-4-12), and names no `lang`.

Navarra has its own jurisdiction, `es-nc`, and three kinds: a Ley Foral is `lf`, a Decreto-ley Foral is `dlf`, and
a Decreto Foral Legislativo is `dflg` (the «Decreto Foral Legislativo 1/2017, de 26 de julio» is
`es-nc:dflg.2017.1`). The Boletín Oficial del Estado prints Navarra's acts with the rank of a law too, and its own
record of one act of each is held ([`es/registers/acts-of-navarra/`](../evidence.md#e-es-registers-acts-of-navarra)). The record of the «Ley Foral 12/1993, de 15 de noviembre»
prints where the act is from («Autonómico»), the body («Comunidad Foral de Navarra») and the rank («Ley Foral»). The
State's identifier of that act has Navarra's code and the table's value of the type: `eli/es-nc/lf/1993/11/15/12`.
The number is Navarra's own, by year, so the key is made as the State's is: `es-nc:lf.1993.12`. The year is the
number's: the State's journal printed that law on 12 January 1994. A foral rank on a record that is not Navarra's
gives no key.

Each of the 16 other Communities has a kind only when the Boletín Oficial del Estado's collection holds one act of
that Community and that rank, with the State's own identifier or as a record of the Community's own journal: a
Community's own journal is a source for its own acts. The journal's own data of one such act for each Community and
rank is held ([`es/registers/acts-of-the-communities/`](../evidence.md#e-es-registers-acts-of-the-communities)). The data of the «Decreto-ley 1/2009, de 22 de
diciembre» of Cataluña says where the act is from («Autonómico»), the body («Comunidad Autónoma de Cataluña») and the
rank («Decreto-ley»), and the State's identifier of that act is `eli/es-ct/dl/2009/12/22/1`.

The key rule:

- The State's identifier says whose act it is and of which type. The key is the identifier's code, type, year and
  number: `eli/es-ct/dl/2009/12/22/1` gives `es-ct:dl.2009.1`. The identifier has the act's day too; the key has not.
- The code says whose act it is, never the name. The journal writes the name of a Community in more than one way:
  one act of the Illes Balears is under «Comunidad Autónoma de las Islas Baleares» and another under «Comunidad
  Autónoma de las Illes Balears», and the code of both is `es-ib`.
- The type is the value that Spain's table of types gives it: `l`, `dl`, `dlg`. The table writes
  «Decreto-legislativo»; the journal's data writes «Decreto Legislativo».
- The number is the Community's own, by year, and the record has a field of its own for it. The year is the
  number's, not the year in which the State's journal printed the act: the Ley 3/1982 of Andalucía, of 21 December
  1982, is in the issue of 9 February 1983, and it is `es-an:l.1982.3`.
- A record of a Community's own journal has no State's identifier. It names the body by a code, and the code is the
  Community's whose records with the State's identifier have it. The type is the rank's, and the year and the number
  are the official number's: the «Decreto-ley 5/2012, de 27 de noviembre» of Andalucía, a record of the Boletín
  Oficial de la Junta de Andalucía, is `es-an:dl.2012.5`.
- Two types of the table that are no rank of law have a kind where a Community numbers them and the collection
  holds one with the State's identifier. The Junta de Castilla y León numbers its Acuerdos by year: «Acuerdo 111/2020,
  de 30 de diciembre» is `eli/es-cl/a/2020/12/30/111` and `es-cl:a.2020.111`. A department of Cataluña numbers its
  Resoluciones with its letters: «Resolución INT/2836/2013, de 20 de diciembre» is `eli/es-ct/res/2013/12/20/int2836`,
  and the key writes the letters and the number as the identifier does, in small letters with no slash:
  `es-ct:res.2013.int2836`. The Resoluciones of the País Vasco that the collection holds have no number, so they have
  no kind.
- Catalonia's own journal, the Diari Oficial de la Generalitat de Catalunya, serves the data of each of its documents
  with the identifier it gives the act. It gives an Orden of a department its identifier, with the department's
  letters before the number: «Orden ECF/183/2009, de 8 de abril» is `eli/es-ct/o/2009/04/08/ecf183/dof`, and
  `es-ct:o.2009.ecf183`. The journal writes its own number with zeros before it («ECF/0183/2009»); the key writes the
  number as the identifier does. The journal gives its Acuerdos no identifier, so they have no kind by this rule.
- A kind of one Community is no kind of another. `es-ga:dl.2010.4` is refused: Galicia's Statute gives its government
  no power to make a decree-law. A kind of the State is no kind of a Community: a Real Decreto is `es:rd`, never
  `es-ct:rd`.

Seven Communities have no Decreto-ley: the Statute of each gives the power to make law to its Parliament and lets it
delegate that power to the Government, and it gives the Government no power to make a decree-law (Asturias,
Cantabria, Castilla-La Mancha, Galicia, Madrid, the País Vasco, La Rioja). The journal's collection holds no
Decreto-ley of any of them. So `dl` is no kind of these seven, and it is not open for them. A rank of which the
collection holds no act of a Community stays open for that Community: the Decreto Legislativo of La Rioja, whose
Statute lets its Parliament delegate the power to make law. Some things have no kind in any Community yet: a Decreto
and an Orden of a Community, and Navarra's Decreto Foral and Orden Foral. Ceuta and Melilla have a code in Spain's specification (`es-ce`, `es-ml`), and the journal's collection
holds no act of either. Each open rank is in `../lexpin-register-state.md` with its body and the text to get.

## The Communities

Each row is a jurisdiction, with the name that Spain's specification prints and the kinds that it has.

| Jurisdiction | Community | Kinds |
| --- | --- | --- |
| `es-an` | Comunidad Autónoma de Andalucía | `l`, `dl`, `dlg` |
| `es-ar` | Comunidad Autónoma de Aragón | `l`, `dl`, `dlg` |
| `es-as` | Comunidad Autónoma del Principado de Asturias | `l`, `dlg` |
| `es-cb` | Comunidad Autónoma de Cantabria | `l`, `dlg` |
| `es-cl` | Comunidad de Castilla y León | `l`, `dl`, `dlg`, `a` |
| `es-cm` | Comunidad Autónoma de Castilla-La Mancha | `l`, `dlg` |
| `es-cn` | Comunidad Autónoma de Canarias | `l`, `dl`, `dlg` |
| `es-ct` | Comunidad Autónoma de Cataluña | `l`, `dl`, `dlg`, `o`, `res` |
| `es-ex` | Comunidad Autónoma de Extremadura | `l`, `dl`, `dlg` |
| `es-ga` | Comunidad Autónoma de Galicia | `l`, `dlg` |
| `es-ib` | Comunidad Autónoma de las Illes Balears | `l`, `dl`, `dlg` |
| `es-mc` | Comunidad Autónoma de la Región de Murcia | `l`, `dl`, `dlg` |
| `es-md` | Comunidad de Madrid | `l`, `dlg` |
| `es-pv` | Comunidad Autónoma del País Vasco | `l`, `dlg` |
| `es-ri` | Comunidad Autónoma de la Rioja | `l` |
| `es-vc` | Comunitat Valenciana | `l`, `dl`, `dlg` |
| `es-nc` | Comunidad Foral de Navarra | `lf`, `dlf`, `dflg` |

## The Historical Territories

The Basque Country has three Historical Territories, and each makes its own tax law: «son Órganos Forales de los
Territorios Históricos sus respectivas Juntas Generales y Diputaciones Forales» (Ley 27/1983 of the Basque
Parliament). The Juntas Generales give out Normas Forales and the Diputación Foral gives out Decretos Forales, each
numbered by year. A Territory is a province with its own ISO 3166-2 code, so it is a jurisdiction of its own, as a
Community is (LEXPIN-4-04): `es-bi` is Bizkaia. An act of a Territory is never under `es-pv`, the Community's code.

The State's journal holds none of these acts. Each Territory prints them in its own official journal, and one act of
each kind is held as that journal prints it ([`es/registers/acts-of-the-territories/`](../evidence.md#e-es-registers-acts-of-the-territories)). The key is
the Territory's code, the kind, the year and the number of the heading: «Norma Foral 9/2024, de 22 de mayo» of Álava
is `es-vi:nf.2024.9`. Bizkaia's journal prints the rank in capitals («NORMA FORAL 4/2024»); the key is the same.
Bizkaia's Diputado General numbers his own Decretos Forales apart from the Diputación's («DECRETO FORAL 208/2026,
de 23 de noviembre, de la Diputada General», while the Diputación was at 96), and `df` is the Diputación's: a
Decreto Foral of the Diputado General has no kind. Other ranks of the Territories have no kind yet, as no text held
cites one: the Decreto Foral Normativo, Gipuzkoa's Decreto Foral-Norma, and the Órdenes Forales, which each
department numbers on its own.

| Jurisdiction | Territory | Kinds |
| --- | --- | --- |
| `es-vi` | Territorio Histórico de Álava | `nf`, `df`, `dnuf` |
| `es-bi` | Territorio Histórico de Bizkaia | `nf`, `df` |
| `es-ss` | Territorio Histórico de Gipuzkoa | `nf`, `df` |

## The kinds

A new kind is put at the end of this table.

| Kind | Act | The key from its official number |
| --- | --- | --- |
| `lf` | Ley foral (of Navarra: its key is under `es-nc`) | Ley Foral 12/1993 → `es-nc:lf.1993.12` |
| `dlf` | Decreto-ley foral (of Navarra: its key is under `es-nc`) | Decreto-ley Foral 1/2020 → `es-nc:dlf.2020.1` |
| `dflg` | Decreto foral legislativo (of Navarra: its key is under `es-nc`) | Decreto Foral Legislativo 1/2017 → `es-nc:dflg.2017.1` |
| `l` | Ley of an Autonomous Community: `es-an`, `es-ar`, `es-as`, `es-cb`, `es-cl`, `es-cm`, `es-cn`, `es-ct`, `es-ex`, `es-ga`, `es-ib`, `es-mc`, `es-md`, `es-pv`, `es-ri`, `es-vc` | Ley 3/1982 of Andalucía → `es-an:l.1982.3` |
| `dl` | Decreto-ley of an Autonomous Community: `es-an`, `es-ar`, `es-cl`, `es-cn`, `es-ct`, `es-ex`, `es-ib`, `es-mc`, `es-vc` | Decreto-ley 1/2009 of Cataluña → `es-ct:dl.2009.1` |
| `dlg` | Decreto legislativo of an Autonomous Community: `es-an`, `es-ar`, `es-as`, `es-cb`, `es-cl`, `es-cm`, `es-cn`, `es-ct`, `es-ex`, `es-ga`, `es-ib`, `es-mc`, `es-md`, `es-pv`, `es-vc` | Decreto Legislativo 1/2002 of Madrid → `es-md:dlg.2002.1` |
| `nf` | Norma foral of a Historical Territory: `es-vi`, `es-bi`, `es-ss` | Norma Foral 4/2024 of Bizkaia → `es-bi:nf.2024.4` |
| `df` | Decreto foral (of the Diputación Foral) of a Historical Territory: `es-vi`, `es-bi`, `es-ss` | Decreto Foral 17/2024 of Gipuzkoa → `es-ss:df.2024.17` |
| `dnuf` | Decreto normativo de urgencia fiscal of a Historical Territory: `es-vi` | Decreto Normativo de Urgencia Fiscal 1/2024 of Álava → `es-vi:dnuf.2024.1` |
| `a` | Acuerdo of an Autonomous Community: `es-cl` (numbered by year) | Acuerdo 111/2020 of Castilla y León → `es-cl:a.2020.111` |
| `res` | Resolución of an Autonomous Community: `es-ct` (numbered with the letters of the department that gives it) | Resolución INT/2836/2013 of Cataluña → `es-ct:res.2013.int2836` |
| `o` | Orden of an Autonomous Community: `es-ct` (numbered with the letters of the department that gives it; from Catalonia's own journal) | Orden ECF/183/2009 of Cataluña → `es-ct:o.2009.ecf183` |

Each example is an act whose record is held (for a Historical Territory, the page of its journal; for Catalonia's
Orden, its journal's data).

## Worked examples

| Citation | LexPin |
| --- | --- |
| Ley Foral 12/1993, de 15 de noviembre, artículo 19 (an act of Navarra) | `es-nc:lf.1993.12@orig/art_19` |
| Decreto-ley 1/2009, de 22 de diciembre, of Cataluña | `es-ct:dl.2009.1` |
| Decreto-ley 5/2012, de 27 de noviembre, of Andalucía (a record of Andalucía's own journal) | `es-an:dl.2012.5` |
| Decreto Legislativo 1/2002, de 24 de octubre, of Madrid | `es-md:dlg.2002.1` |
| Ley 3/1982, de 21 de diciembre, of Andalucía | `es-an:l.1982.3` |
| Ley 1/1980, de 23 de mayo, of the País Vasco (the State's journal printed it in 2012) | `es-pv:l.1980.1` |

A citation of a whole act gives the act's key: it names the act and no one text of it, so it is no reference until a
reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 2 December 2026 | First text. The regions of Spain that make laws of their own have a register of their own: Navarra's three kinds come here from Spain's register with their words, and the 16 other Autonomous Communities get their kinds, each only from the State journal's own data of one act of that Community and rank with the State's identifier (`l` for each of the 16, `dl` for six, `dlg` for ten). The key comes from the State's identifier: `eli/es-ct/dl/2009/12/22/1` is `es-ct:dl.2009.1`. |
| v0 working draft | 4 December 2026 | The three Historical Territories of the Basque Country are jurisdictions of their own (`es-vi`, `es-bi`, `es-ss`), each with the Norma Foral (`nf`) and its Diputación Foral's Decreto Foral (`df`), and Álava with its Decreto Normativo de Urgencia Fiscal (`dnuf`), each read from an act as the Territory's own journal prints it. |
| v0 working draft | 4 December 2026 | A Community's own journal is a source for its own acts. Where the State's collection holds no act of a Community and a rank with the State's identifier, the kind is read from a record of the Community's own journal that the collection holds: the body's code says whose act it is. Andalucía, Castilla y León and the Región de Murcia get `dl`; Cantabria, Castilla y León, Castilla-La Mancha, Canarias and the Comunitat Valenciana get `dlg`. Seven Communities have no Decreto-ley by their Statutes, so `dl` is not open for them; the Decreto Legislativo of La Rioja stays open. |
| v0 working draft | 4 December 2026 | Two types of the table that are no rank of law, each where a Community numbers it and the State's collection holds one with the State's identifier: Castilla y León's Acuerdo (`es-cl:a.2020.111`) and Catalonia's Resolución, numbered with its department's letters (`es-ct:res.2013.int2836`). The Resoluciones of the País Vasco that the collection holds have no number. |
| v0 working draft | 4 December 2026 | Catalonia's Orden of a department (`o`), read from Catalonia's own journal, which gives it an identifier with the department's letters before the number: `eli/es-ct/o/2009/04/08/ecf183/dof` is `es-ct:o.2009.ecf183`. The journal gives its Acuerdos no identifier, so Catalonia has no kind `a`. |
| v0 working draft | 5 December 2026 | Navarra's worked example names its edition (LexPin v0, LEXPIN-4-01): Ley Foral 12/1993 as first published (`@orig`). The five rows that cite a whole act give its key, which is no reference. |
