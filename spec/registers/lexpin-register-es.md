# LexPin register: Spain (`es`)

**Version:** v0 working draft, 15 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Spain

LEXPIN-5-07: this file is the register of the acts of Spain. Its jurisdiction is `es`. A numbered act's key comes from
its official number, by the rule below. A code cited by a name has a row. The default language is Spanish (`es`). So a
reference writes the labels that the Spanish text prints (LEXPIN-4-12) and names no `lang`.

| Kind | Act | The key from its official number | Read from |
| --- | --- | --- | --- |
| `lo` | Ley orgánica | Ley Orgánica 8/1980 → `es:lo.1980.8` | Spain's table of types (`registers/eli-act-types/`) and a text held that cites it (`tax-code/`) |
| `l` | Ley | Ley 35/2006 → `es:l.2006.35` | Spain's table of types (`registers/eli-act-types/`) and a text held that cites it (`tax-code/`) |
| `rdl` | Real decreto-ley | Real Decreto-ley 35/2020 → `es:rdl.2020.35` | Spain's table of types (`registers/eli-act-types/`) and a text held that cites it (`tax-code/`) |
| `rdlg` | Real decreto legislativo | Real Decreto Legislativo 5/2004 → `es:rdlg.2004.5` | Spain's table of types (`registers/eli-act-types/`) and a text held that cites it (`tax-code/`) |
| `dl` | Decreto-ley (of the State: the name it printed before «Real Decreto-ley»; the one held is of 1961) | Decreto-ley 19/1961 → `es:dl.1961.19` | the journal's record (`registers/acts-by-type/`) |
| `rd` | Real decreto | Real Decreto 439/2007 → `es:rd.2007.439` | Spain's table of types (`registers/eli-act-types/`) and a text held that cites it (`tax-code/`) |
| `d` | Decreto (of the State: the name it printed before «Real Decreto»; the one held is of 1975) | Decreto 2181/1975 → `es:d.1975.2181` | the journal's record (`registers/acts-by-type/`) |
| `o` | Orden (of a ministry, with a number: the ministry's letters are part of it) | Orden HFP/1335/2021 → `es:o.2021.hfp1335` | Spain's table of types (`registers/eli-act-types/`) and a text held that cites it (`tax-code/`) |
| `dgt-cv` | Consulta vinculante of the Dirección General de Tributos | the number the ruling prints: V0009-11 → `es:dgt-cv.2011.9` | the rulings (`registers/dgt-consultas-numbers/`) |
| `dgt-res` | Resolución with a number of the Dirección General de Tributos | Resolución 2/2000 → `es:dgt-res.2000.2` | the journal's record (`registers/acts-by-type/`) |
| `bde-cir` | Circular of the Banco de España | Circular 4/2004 → `es:bde-cir.2004.4` | the journal's record (`registers/acts-by-type/`) |
| `cnmv-cir` | Circular of the Comisión Nacional del Mercado de Valores | Circular 1/1998 → `es:cnmv-cir.1998.1` | the journal's record (`registers/acts-by-type/`) |
| `cnmc-cir` | Circular of the Comisión Nacional de los Mercados y la Competencia | Circular 8/2019 → `es:cnmc-cir.2019.8` | the journal's record (`registers/acts-by-type/`) |
| `cne-cir` | Circular of the Comisión Nacional de Energía | Circular 3/2011 → `es:cne-cir.2011.3` | the journal's record (`registers/acts-by-type/`) |
| `tc-sentencia` | Sentencia of the Tribunal Constitucional | Sentencia 21/2022 → `es:tc-sentencia.2022.21` | the journal's record (`registers/acts-by-type/`) |
| `aeat-ins` | Instrucción of the Dirección General de la Agencia Estatal de Administración Tributaria | Instrucción 1/2008 → `es:aeat-ins.2008.1` | the journal's record (`registers/acts-by-type/`) |
| `aeat-gt-res` | Resolución with a number of the Departamento de Gestión Tributaria de la Agencia Estatal de Administración Tributaria | Resolución 1/2004 → `es:aeat-gt-res.2004.1` | the journal's record (`registers/acts-by-type/`) |
| `dgt-cir` | Circular of the Dirección General de Tributos | Circular 1/1992 → `es:dgt-cir.1992.1` | the journal's record (`registers/acts-by-type/`) |
| `def-om` | Orden Ministerial with a number of the Ministerio de Defensa (its Boletín Oficial de Defensa prints it) | Orden Ministerial 13/2009 → `es:def-om.2009.13` | the body's own copy (`registers/numbered-by-a-body/`) |
| `aeat-ni-ga` | Nota informativa NI GA of the Departamento de Aduanas e Impuestos Especiales de la Agencia Estatal de Administración Tributaria | NI GA 24/2020 → `es:aeat-ni-ga.2020.24` | the body's own copy (`registers/numbered-by-a-body/`) |
| `bde-mon-cir` | Circular monetaria of the Banco de España | Circular monetaria 1/1998 → `es:bde-mon-cir.1998.1` | the journal's record (`registers/acts-by-type/`) |
| `cgpj-reg` | Reglamento of the Consejo General del Poder Judicial | Reglamento 1/2010 → `es:cgpj-reg.2010.1` | the journal's record (`registers/acts-by-type/`) |
| `cnmv-cc` | Carta Circular of the Comisión Nacional del Mercado de Valores | Carta Circular 10/1998 → `es:cnmv-cc.1998.10` | the commission's yearly reports (`registers/cnmv-cartas-circulares/`) |

Each example is an act that a Spanish text held prints by that name. The judicial council's Reglamento is printed so
in the State journal's record of the Acuerdo that approves it. The securities commission's own yearly report prints
the Carta Circular so.

Each citation above gives the number first and the year second. Like every numbered key, the key puts the year second,
right after the kind. In the key of an Orden (`o`), the ministry's letters and the number are written together, with
no slash, in small letters. A Consulta vinculante's key comes from the number the ruling prints. In a number such as
V0009-11, the letter `V` is the kind's. The four digits are the number, which the key writes with no zero before it.
The two digits are the number's year, which the key writes in full (its century: «On `dgt-cv`», below).

Each kind is read from a text held, the one its row names («Read from», a folder under [`es/`](../evidence.md#e-es)).
Seventeen acts are held as the Boletín Oficial del Estado records each. A record is the journal's own: it gives the
body, the rank, the official number and the title ([`es/registers/acts-by-type/`](../evidence.md#e-es-registers-acts-by-type)). They give
thirteen kinds: `dl`, `d`, `dgt-res`, `bde-cir` (three records), `cnmv-cir` (two), `cnmc-cir`, `cne-cir`,
`tc-sentencia`, `aeat-ins`, `aeat-gt-res`, `dgt-cir`, `bde-mon-cir` and `cgpj-reg` (two). One rule gives each record
its key. The others are read from: the table of types of Spain's ELI and the texts held that cite them (`lo`, `l`,
`rdl`, `rdlg`, `rd`, `o`); the rulings (`dgt-cv`, `registers/dgt-consultas-numbers/`); the bodies' own copies
(`def-om`, `aeat-ni-ga`, `registers/numbered-by-a-body/`); the commission's yearly reports (`cnmv-cc`,
`registers/cnmv-cartas-circulares/`).

The body of an act is the one that its title names right after the day («Circular 3/2011, de 10 de noviembre, de la
Comisión Nacional de Energía»). When the title names none there, the body is the record's department. The record's
department alone is not enough. The record of that Circular names a ministry as its department, and so does the record
of the Resolución of the Dirección General de Tributos.

A Circular's kind names the body, because each body numbers its own. The Banco de España and the Comisión Nacional del
Mercado de Valores each gave a «Circular 6/2008» on 26 November 2008: `es:bde-cir.2008.6` and `es:cnmv-cir.2008.6`.
The State's own identifier tells the two apart only by a letter after the number (`6` and `6(b)`). So a key with no
body would name both.

The Dirección General de Tributos numbers its own Circulares too («Circular 1/1992, de 7 de enero»; the rulings cite
its «Circular 2/1989»). Each body numbers its own Instrucciones in the same way. The tax agency's Dirección General
has `aeat-ins`, and its customs department numbers its own apart («Instrucción 2/2004, de 8 de octubre, del
Departamento de Aduanas e Impuestos Especiales»). A Circular or an Instrucción of any other body has no kind until a
text cites one.

A judgment's number is the court's own («Sentencia 21/2022, de 9 de febrero de 2022»); an ECLI is never read for it.
The State printed «Decreto-ley» and «Decreto» before it printed «Real Decreto-ley» and «Real Decreto». An Autonomous
Community prints the same two names today. Its acts get their kind under its own jurisdiction, not here.

The Banco de España gives out two series of Circulares, as its law names them: «Circulares monetarias» and
«Circulares» (Ley 13/1994, de Autonomía del Banco de España, artículo 3). Each series is numbered by year. «Circular
monetaria número 1/1998, de 29 de septiembre» and «Circular número 1/1998, de 27 de enero» are two acts. The title
says which series it is: the first is `es:bde-mon-cir.1998.1`, the second `es:bde-cir.1998.1`. The State's own
identifier writes both with the type `cir` and the day (`eli/es/cir/1998/09/29/1`, `eli/es/cir/1998/01/27/1`). So a
key with the type and no day would name both.

The Consejo General del Poder Judicial is the governing body of the judiciary, not a court. It numbers its own
Reglamentos by year. The law has them printed in the State's journal: «Los Reglamentos aprobados por el Consejo
General del Poder Judicial se publicarán en el "Boletín Oficial del Estado"» (Ley Orgánica 6/1985, del Poder Judicial,
artículo 635).

The journal prints each one inside the Acuerdo of the Council's Pleno that approves it. The record of that Acuerdo has
the rank «Acuerdo» and no official number, so the key is read from its title. «Acuerdo de 25 de febrero de 2010, del
Pleno del Consejo General del Poder Judicial, por el que se aprueba el Reglamento 1/2010» is `es:cgpj-reg.2010.1`. The
Reglamento 2/2005, approved on 23 November 2005, is `es:cgpj-reg.2005.2`. A title that names a Reglamento with no
number gives no key, and neither does an Acuerdo of any other body.

Two bodies publish the documents they number themselves, not in the State's journal. The page of each copy that prints
its heading is held ([`es/registers/numbered-by-a-body/`](../evidence.md#e-es-registers-numbered-by-a-body)). The Ministerio de Defensa prints its
Órdenes Ministeriales in its Boletín Oficial de Defensa. «Orden Ministerial 13/2009, de 26 de marzo», in its issue of
30 March 2009, is `es:def-om.2009.13`. These are apart from the State's Órdenes with a ministry's letters (`o`: «Orden
DEF/1194/2009»). The tax agency's customs department publishes its Notas informativas on the agency's site, in series
of letters. «NI GA 24/2020 DE 8 DE OCTUBRE» is `es:aeat-ni-ga.2020.24`. A ruling calls one an «Instrucción NI GA
23/2020»; the key reads the series and the number.

The Comisión Nacional del Mercado de Valores numbers its Cartas Circulares by year: letters that its President sends
to the firms of the markets. Its own yearly reports say what they are and print their headings
([`es/registers/cnmv-cartas-circulares/`](../evidence.md#e-es-registers-cnmv-cartas-circulares)). There were 15 in 1998. The reports print «Carta Circular
10/1998, de 24 de noviembre» and «Carta Circular 3/1999, de 30 de septiembre». The second made known an agreement of
the Dirección General del Tesoro y Política Financiera and the commission. The reports do not say whether the Cartas
Circulares and the commission's Circulares (`cnmv-cir`) share one series of numbers. The kind names the document, so
the keys of the two differ either way. The kind is `cnmv-cc`.

A ruling cites the «Carta Circular 13/1998, de 28 de diciembre» of the two bodies. No page held prints it. It is read
as the commission's, as the commission's Carta Circular 3/1999 made known an agreement of the same two bodies:
`es:cnmv-cc.1998.13`.

Navarra and the 16 other Autonomous Communities each have a jurisdiction of their own (`es-nc`, `es-ct`). Their kinds,
and the rule for their keys, are in the register of Spain's Autonomous Communities (`lexpin-register-es-regions.md`).

Spain's own list of its types of act is the table of types of Spain's ELI, the identifier that the State gives each
act. The table is held with the technical specification it is part of
([`es/registers/eli-act-types/`](../evidence.md#e-es-registers-eli-act-types)). The specification states that the Comisión Sectorial de
Administración Electrónica approved it on 24/02/2022. A kind takes the value that the table gives the type: a Ley is
`l`, a Real decreto is `rd`.

On the number, the specification says: «Las normas con rango de ley y de decreto se identifican todas con un número
secuencial, seguido del año de emisión de la norma». On an Orden it says: «se considera como eli:number el código
alfanumérico completo. No obstante, para simplificar la URI se eliminará la barra inclinada que separa el elemento
alfabético y numérico y se emplearán únicamente letras minúsculas». Its own example writes ORDEN EYH/ 671/2016 as
`eyh671`. The State began to number its Órdenes after 2000. An Orden with no number («Orden de 18 de diciembre de
1995») has no key by this rule.

The table has 25 values. Eight are the first eight kinds above. Eight are no numbered act of the State:

- the Constitution (`c`; it is a code cited by a name, `es:ce`);
- a reform of it (`ref`);
- an international agreement (`ai`; an agreement between States is keyed under `int`);
- a Resolución (`res`: «Las resoluciones no se numeran ni por el Estado ni por la mayoría de las CCAA»);
- an Acuerdo (`a`: the State journal's record of an Acuerdo of the State, as the one of the Pleno of the Consejo
  General del Poder Judicial above, has no official number);
- three values that name no act (`alia`, `dia`, `sum`).

A Community that numbers its Resoluciones or its Acuerdos has the kind under its own code, in the register of Spain's
Autonomous Communities.

Three are numbered types that each body numbers apart (`ins`, `cir`, `reg`). Each one that a text held cites has its
body's kind (an Instrucción of the tax agency's Dirección General, and the Circulares of five bodies). So have the
Reglamentos of the Consejo General del Poder Judicial. One of any other body has none.

Six are types of Navarra or of an Autonomous Community (`lf`, `dlf`, `dflg`, `df`, `of`, `dlg`). Which of them has a
kind, and for which Community, is in the register of Spain's Autonomous Communities (`lexpin-register-es-regions.md`).

The second check is a count of every name of a numbered act or document that a Spanish text held cites. It found six
names that the table does not have. Three have their kind: `dgt-res`, `tc-sentencia` and `dgt-cv`.

On `dgt-cv`: the Dirección General de Tributos numbers its own binding rulings, and the rulings held print the number
(a summary of all of them: [`es/registers/dgt-consultas-numbers/`](../evidence.md#e-es-registers-dgt-consultas-numbers)). Of the 76,414 rulings held
(70,800 distinct numbers: the batches hold some rulings twice), 76,403 print a number of the form V0009-11, 1,484 of
them with a note of the site after it. The other eleven print no capital `V`: three a small `v` (v1649-19, and
v1735-25 held twice), and eight no letter. Of the 76,406 with a letter, 76,403 are dated in the number's year, one in
the next (V0091-00, of 26 July 2001, is `es:dgt-cv.2000.91`), and two print no day (V2820-09 and V2821-09).

- **The letter.** `V` or `v` is the kind's. The label rule writes every key in small letters, so the case of the
  print never decides a key: no number with a small `v` has a twin with a capital `V`.
- **The year.** The two digits are the year of the number, not of the ruling's day. The key writes the latest year
  that ends in those two digits and is not after a day known to be on or after the ruling's day. That day is the
  ruling's own, or else the day of the text that cites it, as a citation prints no ruling's day. So `-99` of a ruling
  of 1999 or of 2000 is 1999, and V0091-00 of 2001 is 2000, also for a text of 2005 that cites it.
- **No letter.** A number with no letter is of another series: the Dirección General's database of the rulings that
  do not bind. `dgt-cv` never keys it. Six of the eight share their digits with a binding ruling that is another
  ruling (0043-05, of 8 February 2005, and V0043-05, of 18 January 2005).
- **A note.** A number with a note of the site after it is keyed by its number. The note says what the number names:
  «Número de consulta anulado» (866 rulings) names no ruling, «Consulta contestada que no es objeto de publicación»
  (99) names a ruling whose text is not published, and «Consulta no vinculante (ver base de datos no vinculantes)» (8)
  names a ruling that does not bind, which is no `dgt-cv`.

One of the six had no kind: a Norma Foral of a Historical Territory of the Basque Country. It has its kind since 4
December 2026, under the Territory's own code, in the register of Spain's regions (`es-bi:nf.2013.11` is the one
cited). Two are outside version 0: a ruling of the Tribunal Económico-Administrativo Central and a judgment of the
Tribunal Supremo. Each is a decision in one case. A court's decision is outside version 0, and so is a decision of a
judicial nature by a body that is no court, as for Ireland.

Three more names were open. A Resolución with a number of a department of the tax agency has its kind since 4 December
2026 (`aeat-gt-res`). The Decreto-ley of a Community has its kind since 4 December 2026, in the register of Spain's
regions (`es-an:dl.2010.4` is the one cited). It is read from a record of the Community's own journal where the
State's journal holds none with the State's identifier. The Statutes of seven Communities give them no Decreto-ley.

The Decreto of a Community has its kind since 11 December 2026 in the Community of the one cited, Castilla-La Mancha,
in the register of Spain's regions (`es-cm:d.2021.108`). Its own journal numbers its President's Decretos and its
Government's in one series by year. A Decreto of another Community has no kind yet.

The count of 3 December 2026 read every folder and format under [`es`](../evidence.md#e-es): its 36 PDFs and 83,203 more
Spanish texts on disk, in parts (articles of laws, rulings and the tax agency's published answers). It found eight
more names, each cited only by the rulings of the Dirección General de Tributos (each cite copied with its ruling:
[`es/registers/cited-names/`](../evidence.md#e-es-registers-cited-names)):

- the Órdenes Ministeriales that the Ministerio de Defensa numbers itself;
- a Resolución and an Orden of a department of the Generalitat de Catalunya;
- an Orden of a department of another Autonomous Community;
- a report of Aragón's advisory board on public contracts;
- a numbered note of the tax agency's customs department;
- a Decreto Foral and a Decreto Normativo de Urgencia Fiscal of a Diputación Foral of the Basque Country.

It found two more decisions outside version 0: a judgment of the Audiencia Nacional and a court's decree.

Two of the eight have their kind since 4 December 2026, each read from a copy that its body publishes: the Órdenes
Ministeriales of the Ministerio de Defensa (`def-om`) and the notes of the customs department (`aeat-ni-ga`). Two more
have the kind of their Historical Territory, in the register of Spain's regions: the Decreto Foral of a Diputación
Foral (`es-bi:df.2014.47`) and Álava's Decreto Normativo de Urgencia Fiscal (`es-vi:dnuf.1999.1`). Two more have
Catalonia's kind there since 4 December 2026: the Resolución of a department of the Generalitat
(`es-ct:res.2006.uni53`) and its Orden, read from Catalonia's own journal (`es-ct:o.2009.ecf183`).

The only Circular of another body that the rulings cite is a «Carta Circular» of the Dirección General del Tesoro y
Política Financiera and the Comisión Nacional del Mercado de Valores: another name. It has its kind since 12 December
2026: the commission numbers its Cartas Circulares by year, and the cite, read as the commission's (above), is
`es:cnmv-cc.1998.13`.

The «Acuerdo GOV/19/2013, de 26 de febrero» that a ruling cites, the cite of the type `a` while it was open, has
Catalonia's kind since 10 December 2026, in the register of Spain's regions. Like the «Acuerdo GOV/99/2010» that the
State's journal prints, its number has the letters of Catalonia's Government, so the cite is `es-ct:a.2013.gov19`.

The «Acuerdo 103/2004» that a ruling cites names no Community, only a body of one («La Gerencia Regional de Salud»).
It has its kind since 11 December 2026, in the register of Spain's regions. Castilla y León's own journal lists the
Acuerdo of its Junta of that number, whose point 6 is the ruling's quote word for word, so the cite is
`es-cl:a.2004.103`.

The report of Aragón's advisory board on public contracts («Informe 13/2018, de 30 de mayo») has its kind since 12
December 2026, in the register of Spain's regions. A body that numbers its own documents has a kind named after it.
The board numbers its Informes by year and lists them itself, so the cite is `es-ar:jcca-inf.2018.13`.

The Orden of a department of another Community («Orden SAN 7/2021, de 26 de febrero») names no Community either. It
has its kind since 12 December 2026, in the register of Spain's regions. The State's database of grants holds the
order of Cantabria's department of health whose title is the ruling's word for word. Cantabria's departments number
their Órdenes by year with their letters, so the cite is `es-cb:o.2021.san7`.

So every name that the count found has its kind or is outside version 0. The acts of the European Union and of other
States that the texts cite belong to their own registers. Each open type and name is in `../lexpin-register-state.md`
with a cite, its body and the text to get.

Codes cited by a name:

A code has a row when its articles are numbered on their own, apart from the act that approves it. That is the case of
a Reglamento or a texto refundido that a Real Decreto or a Real Decreto Legislativo approves in one article («Artículo
único»). A law that is its own text has no row: the law of the personal income tax is `es:l.2006.35`, and the law of
the value added tax (Ley 37/1992) is `es:l.1992.37`. Each title is the one that the approving act prints. Each key is
the short name that the tax administration's own texts print for the code.

An act with no official number has a row by its name: the Constitution is `es:ce`, under the title its own text
prints. The text held is the consolidated text of the Boletín Oficial del Estado. It prints the day of its last
change, 20 May 2026: its edition is `2026-05-20`.

| Key | Code | Approved by |
| --- | --- | --- |
| `es:rirpf` | Reglamento del Impuesto sobre la Renta de las Personas Físicas | Real Decreto 439/2007 (`es:rd.2007.439`) |
| `es:trlirnr` | texto refundido de la Ley del Impuesto sobre la Renta de no Residentes | Real Decreto Legislativo 5/2004 (`es:rdlg.2004.5`) |
| `es:rirnr` | Reglamento del Impuesto sobre la Renta de no Residentes | Real Decreto 1776/2004 (`es:rd.2004.1776`) |
| `es:riva` | Reglamento del Impuesto sobre el Valor Añadido | Real Decreto 1624/1992 (`es:rd.1992.1624`) |
| `es:trlitpajd` | Texto refundido de la Ley del Impuesto sobre Transmisiones Patrimoniales y Actos Jurídicos Documentados | Real Decreto Legislativo 1/1993 (`es:rdlg.1993.1`) |
| `es:ritpajd` | Reglamento del Impuesto sobre Transmisiones Patrimoniales y Actos Jurídicos Documentados | Real Decreto 828/1995 (`es:rd.1995.828`) |
| `es:risd` | Reglamento del Impuesto sobre Sucesiones y Donaciones | Real Decreto 1629/1991 (`es:rd.1991.1629`) |
| `es:riiee` | Reglamento de los Impuestos Especiales | Real Decreto 1165/1995 (`es:rd.1995.1165`) |
| `es:trlis` | texto refundido de la Ley del Impuesto sobre Sociedades | Real Decreto Legislativo 4/2004 (`es:rdlg.2004.4`) |
| `es:trlirpf` | texto refundido de la Ley del Impuesto sobre la Renta de las Personas Físicas | Real Decreto Legislativo 3/2004 (`es:rdlg.2004.3`) |
| `es:trlrhl` | texto refundido de la Ley Reguladora de las Haciendas Locales | Real Decreto Legislativo 2/2004 (`es:rdlg.2004.2`) |
| `es:rgat` | Reglamento general de las actuaciones y los procedimientos de gestión e inspección tributaria y de desarrollo de las normas comunes de los procedimientos de aplicación de los tributos | Real Decreto 1065/2007 (`es:rd.2007.1065`) |
| `es:rof` | Reglamento por el que se regulan las obligaciones de facturación | Real Decreto 1619/2012 (`es:rd.2012.1619`) |
| `es:rrsif` | Reglamento que establece los requisitos que deben adoptar los sistemas y programas informáticos o electrónicos que soporten los procesos de facturación de empresarios y profesionales, y la estandarización de formatos de los registros de facturación | Real Decreto 1007/2023 (`es:rd.2023.1007`) |
| `es:ce` | Constitución Española | no act: it has no official number |

Nine of the codes have their row since 4 December 2026, from the short forms that the tax administration prints beside
an act's number (below). For each, the journal's copy of its act is read. Three passages are held: the act's heading,
the article that approves the code under its title, and the code's own first article
([`es/registers/codes-cited-by-name/`](../evidence.md#e-es-registers-codes-cited-by-name)). The texto refundido of the personal income tax law of 2004
was repealed in 2007, before the State consolidated it. Its copy is the issue of the journal that published it.

Two codes have their row since 15 December 2026, from the short names that the tax administration's own texts print
([`es/registers/codes-cited-by-name/short-names.json`](../evidence.md#e-es-registers-codes-cited-by-name-short-names-json)). The table of short forms below lists
neither. The rulings' field «NORMATIVA» prints the decree's number alone («RD 1619/2012»), or a form in four
spellings, which the count reads apart, and no one spelling is printed in 50 rulings or more («RFact» 33, «Rfact» 15,
«RFAct» 2, «RFACT» 2: 52 rulings in all, each with Real Decreto 1619/2012).

- The Reglamento of invoicing is `es:rof`. The Dirección General de Tributos defines the name in its answers: «…
  aprobado por el Real Decreto 1619/2012, de 30 de noviembre, en adelante ROF» (31 rulings, the first V2055-25, of 5
  November 2025).
- The Reglamento of the invoicing software is `es:rrsif`. The tax agency's own questions and answers print «… aprobado
  por el Real Decreto 1007/2023, de 5 de diciembre (RRSIF)», and its VAT manual lists «RRSIF» among its
  abbreviations.

The journal's copy of each act is read as for the other codes. Each act approves its Reglamento in one article and
the Reglamento numbers its own articles from 1. So an article of the decree is a place of the decree
(`es:rd.2012.1619`), and an article of the Reglamento is a place of the code (`es:rof`).

Short forms. The tax administration often cites a law or a code by a short form. Each binding ruling of the Dirección
General de Tributos prints, in its field «NORMATIVA», the short form beside the act's number («LIVA, Ley 37/1992»). So
the count of all 73,712 rulings on disk gives the act each form names ([`es/registers/short-forms/`](../evidence.md#e-es-registers-short-forms):
in how many rulings, one ruling each).

The table lists the forms printed in 50 rulings or more that name one act in four of five of them or more. «RIRPF»
names the Reglamento of 2007 in 5,401 rulings and the one of 2004 that it replaced (Real Decreto 1775/2004) in 854:
the key names the one of 2007.

Not listed:

- «IRPF», the tax's name, printed with the law and with its Reglamento;
- «RIS», printed with two Reglamentos of the corporate income tax in turn (Real Decreto 1777/2004 and Real Decreto
  634/2015);
- «IAE» and «TAINSIAE», the Tarifas and the Instrucción of the business activity tax (Real Decreto Legislativo
  1175/1990). The parts of the Tarifas and the Instrucción are «reglas» and «epígrafes», not articles, and neither has
  a row yet.

| Short form | The act the rulings print beside it | Key |
| --- | --- | --- |
| LIRPF | Ley 35/2006, of the personal income tax | `es:l.2006.35` |
| RIRPF | Real Decreto 439/2007, its Reglamento | `es:rirpf` |
| LIS | Ley 27/2014, of the corporate income tax | `es:l.2014.27` |
| TRLIS | Real Decreto Legislativo 4/2004, the texto refundido it replaced | `es:trlis` |
| TRLITPAJD | Real Decreto Legislativo 1/1993, the transfer and stamp tax | `es:trlitpajd` |
| TRLIRPF | Real Decreto Legislativo 3/2004, the texto refundido of the personal income tax | `es:trlirpf` |
| LIVA | Ley 37/1992, of the value added tax | `es:l.1992.37` |
| RIVA | Real Decreto 1624/1992, its Reglamento | `es:riva` |
| RITPAJD | Real Decreto 828/1995, the Reglamento of the transfer and stamp tax | `es:ritpajd` |
| TRLRHL | Real Decreto Legislativo 2/2004, local finances | `es:trlrhl` |
| RISD | Real Decreto 1629/1991, the Reglamento of the inheritance and gift tax | `es:risd` |
| RIIEE | Real Decreto 1165/1995, the Reglamento of the excise duties | `es:riiee` |
| TRLIRNR | Real Decreto Legislativo 5/2004, the non-residents' income tax | `es:trlirnr` |
| LISD | Ley 29/1987, of the inheritance and gift tax | `es:l.1987.29` |
| RGAT | Real Decreto 1065/2007, the Reglamento of tax management and inspection | `es:rgat` |
| LGT | Ley 58/2003, General Tributaria | `es:l.2003.58` |
| LIP | Ley 19/1991, of the wealth tax | `es:l.1991.19` |

The places of a Spanish act. Most of them are written as in any act (LexPin v0, Table 1): an artículo is `art`, an
apartado `par` (its label as printed, `par_uno` or `par_1`), a número `pnt` (`pnt_2` for «2.º») and a letra `pnt`.
Four kinds of place need a rule of their own.

- **A disposición.** An act prints its disposiciones after its articles, in four series: adicionales, transitorias,
  derogatorias and finales. Each disposición is `dsp`, and its label keeps the word of its series (LEXPIN-4-12):
  «Disposición adicional sexta» is `dsp_adicional-sexta`, «Disposición derogatoria única» is
  `dsp_derogatoria-unica`, and a «Disposición derogatoria» with no number is `dsp_derogatoria`. The ordinal is
  written as the act prints it. The State journal's texts print one ordinal in more than one form («vigésima
  primera», «vigesimoprimera», «vigésimo primera»), so each act's own print gives its label.
- **A párrafo before a letra.** A párrafo is `sub`, counted as the law's own notes count it: the párrafo that starts
  with the label of its place is the first («Se modifica el segundo párrafo del apartado 1.5.º»). A path writes it
  only where two or more párrafos of one place each print a list from a) (LEXPIN-4-14). Then every letra of these
  lists is written with its párrafo. The Reglamento's artículo 26 bis, apartado Dos, número 2 prints three such
  lists, in its second, fourth and fifth párrafos: `es:riva@2026-11-25/art_26-bis/par_dos/pnt_2/sub_2/pnt_a`,
  `.../sub_4/pnt_a` and `.../sub_5/pnt_a`. A list inside a letra is not a second list of the place: in the
  Reglamento's artículo 74, apartado 1, the list «a)» to «c)» is in letra b), so its first letra is
  `es:riva@2026-11-25/art_74/par_1/pnt_b/pnt_a`, and the apartado's own letras are `.../art_74/par_1/pnt_a` and
  `.../pnt_b`.
- **An apartado with no number.** Where an act prints one apartado of a place with no number and another with one, the
  apartado with no number is a counted block, `sub`, and a path always writes it (LEXPIN-4-14, the last sentence). The
  Reglamento's artículo 20 prints its first apartado with no number and its second «2. (Suprimido)»: the números of
  the first are `es:riva@2026-11-25/art_20/sub_1/pnt_1` to `.../sub_1/pnt_3`, and the second is
  `es:riva@2026-11-25/art_20/par_2`.
- **The annex.** An act's one annex, printed «ANEXO» with no number, is `anx_1`, a counted label (LEXPIN-4-13), as
  for the one annex of an act of the EU. This register gives no rule yet for the parts of an annex («Primero.»,
  «Segundo.»): a path to one stops at the annex.

The edition of a consolidated text of the Boletín Oficial del Estado is the day its page states (LEXPIN-4-09). For Ley
37/1992 that is «Última actualización publicada el 25/11/2026»: `2026-11-25`. The journal's open data text of the
same act states no such day, and the last act it holds is «Real Decreto-ley 43/2026, de 24 de noviembre». That date
does not name the edition. Nor does the open data record's `fecha_actualizacion` (2026-12-04): it is the day the data
were last written, not a day of the text. That Real Decreto-ley puts its changes in force in two stages, on 26
November 2026 and on 1 January 2027, and the journal's text holds both. So the text of the second stage is a later
edition, `2027-01-01` (LEXPIN-4-09, LEXPIN-5-03). The page, as read on 14 December 2026, is kept as the record of its
day ([`es/registers/boe-consolidated-pages/`](../evidence.md#e-es-registers-boe-consolidated-pages)).

The register holds both texts of Ley 37/1992. `es:l.1992.37@2026-11-25` is in force from 26 November 2026 to 31
December 2026, and `es:l.1992.37@2027-01-01` from 1 January 2027. The open data text holds every version of every
block; the text of each edition is the journal's version of each block on the days of its stage. The text of 1 January
2023, which the register holds for its artículo 84 alone, ended on 25 May 2023, the day before Ley 13/2023, de 24
de mayo, changed the act.

Worked examples:

| Citation | LexPin |
| --- | --- |
| Ley 35/2006, artículo 7, letra e) | `es:l.2006.35@2026-03-04/art_7/pnt_e` |
| Reglamento del Impuesto sobre la Renta de las Personas Físicas, artículo 1 | `es:rirpf@2026-02-28/art_1` |
| texto refundido de la Ley del Impuesto sobre la Renta de no Residentes, artículo 13, apartado 1, letra a) | `es:trlirnr@2023-05-25/art_13/par_1/pnt_a` |
| Orden HFP/1335/2021, artículo 1, apartado 1 | `es:o.2021.hfp1335@2023-04-25/art_1/par_1` |
| Ley 37/1992, artículo 84, apartado Uno, número 2.º, letra a), the text in force from 1 January 2023 | `es:l.1992.37@2023-01-01/art_84/par_uno/pnt_2/pnt_a` |
| Ley 37/1992, disposición adicional sexta, número 2.º, the text of 25 November 2026 | `es:l.1992.37@2026-11-25/dsp_adicional-sexta/pnt_2` |
| Reglamento del Impuesto sobre el Valor Añadido, artículo 26 bis, apartado Dos, número 2, the fourth párrafo, letra a) | `es:riva@2026-11-25/art_26-bis/par_dos/pnt_2/sub_4/pnt_a` |
| Constitución Española, artículo 31, apartado 1, the text of 20 May 2026 | `es:ce@2026-05-20/art_31/par_1` |

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 30 November 2026 | First text. Six kinds of the State's acts. Each is named by its value in Spain's own table of the types of act (the table of Spain's ELI), and each comes from an act that a text held prints. The rule for an Orden's number, from Spain's specification. Three codes cited by a name. The types of the table and the cited names that have no kind yet. |
| v0 working draft | 30 November 2026 | A seventh kind, `dgt-cv`: a Consulta vinculante of the Dirección General de Tributos. Its key comes from the number the ruling prints (V0009-11 is `es:dgt-cv.2011.9`; the year is the number's). The law of the value added tax is named by its number, `es:l.1992.37`, with a worked example. |
| v0 working draft | 1 December 2026 | An act with no official number has a row by its name: the Constitution is `es:ce`. Its text is held (the consolidated text of the Boletín Oficial del Estado, edition `2026-05-20`), with a worked example. |
| v0 working draft | 1 December 2026 | Eight kinds, each read from an act as the Boletín Oficial del Estado records it. They are `dl` and `d` (the State's Decreto-ley and Decreto), `dgt-res` (a Resolución with a number of the Dirección General de Tributos) and `tc-sentencia` (a judgment of the Tribunal Constitucional). The other four are kinds of a Circular, one for each body that numbers its own (`bde-cir`, `cnmv-cir`, `cnmc-cir`, `cne-cir`). One rule gives each record its key. |
| v0 working draft | 1 December 2026 | Navarra has two kinds under its own jurisdiction, `es-nc`: `lf` (Ley foral) and `dlf` (Decreto-ley foral). Each is read from the Boletín Oficial del Estado's own record of one act. The number is Navarra's own, by year: Ley Foral 12/1993 is `es-nc:lf.1993.12`, as the State's identifier of it has it (`eli/es-nc/lf/1993/11/15/12`). Of the table's types, eight stay with no kind (three of them Navarra's). A worked example. |
| v0 working draft | 1 December 2026 | Navarra has a third kind, `dflg` (Decreto foral legislativo), read from the Boletín Oficial del Estado's own record of one: Decreto Foral Legislativo 1/2017 is `es-nc:dflg.2017.1`. Of the table's types, seven stay with no kind (two of them Navarra's). |
| v0 working draft | 2 December 2026 | The kinds of Navarra leave this file. Navarra and the 16 other Autonomous Communities have a register of their own, `lexpin-register-es-regions.md`. This file holds the State's acts only. The paragraph on the table's 25 values no longer counts the regions' kinds. |
| v0 working draft | 4 December 2026 | The count read every text held for Spain, in every format, the PDFs too. Eight names more are open, each cite copied with its ruling. Outside version 0: the rulings of the Tribunal Económico-Administrativo Central, the judgments of the Tribunal Supremo and of the Audiencia Nacional, and a court's decree. |
| v0 working draft | 4 December 2026 | Nine codes cited by a name have their rows (`es:riva`, `es:trlitpajd`, `es:ritpajd`, `es:risd`, `es:riiee`, `es:trlis`, `es:trlirpf`, `es:trlrhl`, `es:rgat`). Each is keyed by the short name that the tax administration prints beside its act, and read from the journal's copy of that act. A table of the short forms the rulings print, and the act each names. |
| v0 working draft | 4 December 2026 | Five kinds of bodies that number their own documents. Three are each read from the journal's own record of one: `aeat-ins` (an Instrucción of the tax agency's Dirección General), `aeat-gt-res` (a Resolución with a number of its Departamento de Gestión Tributaria) and `dgt-cir` (a Circular of the Dirección General de Tributos). Two are each read from the copy its body publishes: `def-om` (the Ministerio de Defensa's Orden Ministerial) and `aeat-ni-ga` (the customs department's Nota informativa). The types `ins` and `cir` are no longer open: each one that a text cites has its body's kind. The «Carta Circular» of the Dirección General del Tesoro is open. |
| v0 working draft | 4 December 2026 | `bde-mon-cir`: the Banco de España's Circular monetaria, a series of its own that its law names apart from its Circulares. Before, a «Circular monetaria número 1/1998» and a «Circular número 1/1998» would have had one key; the title now says which series. Fifteen records of the State's journal are held. |
| v0 working draft | 4 December 2026 | The Norma Foral, a Diputación Foral's Decreto Foral and Álava's Decreto Normativo de Urgencia Fiscal have their kinds. Each is under its Historical Territory's own code in the register of Spain's regions (`es-vi`, `es-bi`, `es-ss`). Spain has 12 open names. |
| v0 working draft | 4 December 2026 | The Decreto-ley of an Autonomous Community leaves the open names. A Community's own journal is a source for its own acts. So Andalucía, the Community of the cite (`es-an:dl.2010.4`), Castilla y León and the Región de Murcia have the kind `dl` in the register of Spain's regions. The Statutes of seven Communities give them no Decreto-ley. |
| v0 working draft | 4 December 2026 | `cgpj-reg`: the Reglamentos of the Consejo General del Poder Judicial, numbered by year, each printed inside the Acuerdo that approves it. The key's year and number are read from that Acuerdo's title, as the State journal's record of it prints it (two records held: the Reglamentos 2/2005 and 1/2010). The table's type `reg` is now a type that each body numbers apart, not open. |
| v0 working draft | 4 December 2026 | The Resolución of a department of the Generalitat de Catalunya leaves the open names. Catalonia has the kind `res` in the register of Spain's regions, from the State journal's record of one with the State's identifier. So the cite is `es-ct:res.2006.uni53`. |
| v0 working draft | 4 December 2026 | The Orden of a department of the Generalitat de Catalunya leaves the open names. Catalonia has the kind `o` in the register of Spain's regions, read from Catalonia's own journal. That journal gives the cited Orden its identifier (`eli/es-ct/o/2009/04/08/ecf183/dof`), so the cite is `es-ct:o.2009.ecf183`. |
| v0 working draft | 5 December 2026 | Every worked example names its edition (LexPin v0, LEXPIN-4-01). It is the day that the BOE's consolidated text of each act states: Ley 35/2006 `@2026-03-04`, the RIRPF `@2026-02-28`, the TRLIRNR `@2023-05-25`, Orden HFP/1335/2021 `@2023-04-25`. |
| v0 working draft | 10 December 2026 | The Acuerdo (`a`) leaves the open types. The State journal's record of an Acuerdo of the State has no official number, so it is no numbered act of the State. Catalonia's Acuerdo has Catalonia's kind (`es-ct:a.2010.gov99`) in the register of Spain's regions, read from the State journal's search of its legislation. The «Acuerdo 103/2004» that a ruling cites names no Community: a name, open. |
| v0 working draft | 11 December 2026 | The Decreto of an Autonomous Community leaves the cited names with no kind. The one cited is of Castilla-La Mancha. Its Ley 11/2003 (artículo 37) gives a Decreto to its President and to its Government, and its own journal numbers the two in one series by year. The cite is `es-cm:d.2021.108`, in the register of Spain's regions. |
| v0 working draft | 11 December 2026 | The «Acuerdo 103/2004» that a ruling cites leaves the cited names with no kind. The ruling names no Community. Castilla y León's own journal lists one Acuerdo of its Junta of that number, whose point 6 is the ruling's quote word for word ([`es/registers/bocyl-acuerdos/`](../evidence.md#e-es-registers-bocyl-acuerdos)). So the cite is `es-cl:a.2004.103`. Spain's open types and names: 6. |
| v0 working draft | 12 December 2026 | The report of Aragón's advisory board on public contracts that a ruling cites leaves the cited names with no kind. A body that numbers its own documents has a kind named after it, and the board's own list shows its Informes numbered by year ([`es/registers/aragon-jcca-informes/`](../evidence.md#e-es-registers-aragon-jcca-informes)). So the cite is `es-ar:jcca-inf.2018.13`, in the register of Spain's regions. Spain's open types and names: 5. |
| v0 working draft | 12 December 2026 | The kind `cnmv-cc`: the Cartas Circulares of the Comisión Nacional del Mercado de Valores, which its President sends, numbered by year. They are read from the commission's own yearly reports of 1998 and 1999 ([`es/registers/cnmv-cartas-circulares/`](../evidence.md#e-es-registers-cnmv-cartas-circulares)). The «Carta Circular 13/1998» that a ruling cites, of the Dirección General del Tesoro y Política Financiera and the commission, leaves the cited names with no kind. No page held prints it. It is read as the commission's, as its Carta Circular 3/1999 of the same two bodies is, so it is `es:cnmv-cc.1998.13`. Spain's open types and names: 4. |
| v0 working draft | 12 December 2026 | The «Orden SAN 7/2021» that a ruling cites with no Community named leaves the cited names with no kind, the last of them. The State's database of grants holds the order of Cantabria's department of health whose title is the ruling's word for word. Cantabria's departments number their Órdenes by year with their letters ([`es/registers/cantabria-ordenes/`](../evidence.md#e-es-registers-cantabria-ordenes)). So the cite is `es-cb:o.2021.san7`, in the register of Spain's regions. Spain's open types and names: 3, all types of a Community. |
| v0 working draft | 12 December 2026 | Navarra's Decreto Foral has its kind, in the register of Spain's regions. Navarra's Ley Foral 14/2004 gives the President's decrees a name of their own («Decretos Forales del Presidente», artículo 32.2). Navarra's own journal numbers them by year apart from the Government's ([`es/registers/bon-decretos-forales/`](../evidence.md#e-es-registers-bon-decretos-forales)). So `es-nc:df` is the Government's series (`es-nc:df.2019.35`), as it is the Diputación's in Bizkaia, and a Decreto Foral of the President has no kind. Spain's open types and names: 2, both types of a Community. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 14 December 2026 | An apartado an act prints with no number, beside one it numbers, is `sub` and always written: the Reglamento's artículo 20 (`art_20/sub_1/pnt_1`, `art_20/par_2`). |
| v0 working draft | 14 December 2026 | The register holds two texts of Ley 37/1992: `es:l.1992.37@2026-11-25`, in force from 26 November 2026 to 31 December 2026, and `es:l.1992.37@2027-01-01`, the second stage of Real Decreto-ley 43/2026, each with every place of the act. The text of 1 January 2023 ended on 25 May 2023. An act's one annex with no number is `anx_1`. |
| v0 working draft | 14 December 2026 | The numbers of the rulings of the Dirección General de Tributos, accounted for in full and re-counted over the 76,414 rulings now held (the refresh of 10 December 2026 too): a small `v` is the kind's letter, a number with no letter is of the series of the rulings that do not bind and has no `dgt-cv` key, and each note of the site says what its number names. The century of the two digits: the latest year not after the ruling's own day, or else the day of the text that cites it. |
| v0 working draft | 14 December 2026 | Each kind names the text it is read from, in a new column of the table of kinds («Read from»). The paragraph on the seventeen records of the State's journal names the thirteen kinds they give, and where each other kind is read from. Before, it left out `cnmv-cc`, read from the commission's yearly reports. |
| v0 working draft | 14 December 2026 | Three rulings of LexPin's editor, for Spain. A disposición has its kind, `dsp`, and its label keeps the word of its series: «Disposición adicional sexta» is `dsp_adicional-sexta`. A párrafo is written before a letra only where two or more párrafos of one place each print a list from a): the Reglamento's artículo 26 bis, apartado Dos, número 2 is the example, and its artículo 74, apartado 1 is not such a place. A consolidated text of the Boletín Oficial del Estado takes the day its page states, not the date of the last act it holds: Ley 37/1992 is `2026-11-25`, and the parts in force from 1 January 2027 are `2027-01-01`. Two worked examples. |
| v0 working draft | 15 December 2026 | Two codes have their row: the Reglamento of invoicing (`es:rof`, Real Decreto 1619/2012) and the Reglamento of the invoicing software (`es:rrsif`, Real Decreto 1007/2023). The rulings' count names neither, so each key is the short name the tax administration's own texts print. |
| v0 working draft | 15 December 2026 | The example of artículo 84 of Ley 37/1992 names its apartado as the act prints it, «Uno», with a capital. |
