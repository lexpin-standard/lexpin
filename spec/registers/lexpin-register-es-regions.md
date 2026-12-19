# LexPin register: Spain's Autonomous Communities

**Version:** v0 working draft, 18 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Spain's Autonomous Communities

LEXPIN-5-07: this file is the register of the acts of Spain's Autonomous Communities, of the three Historical
Territories of the Basque Country, and of the Autonomous City of Melilla. A Community is a region that makes its own
acts, so it is a jurisdiction of its own. It is named by its ISO 3166-2 code in lower case (LEXPIN-4-04): `es-ct` is
Cataluña, `es-nc` is Navarra. Spain's own specification of its identifier of acts lists the code of each
([`es/registers/eli-act-types/`](../evidence.md#e-es-registers-eli-act-types)). An act of the State is never under a Community's code, and an act
of a Community is never under `es`.

A numbered act's key comes from the State's own identifier of the act, by the rule below. The default language is
Spanish (`es`), the language of the text that the State's journal holds. So a reference writes the labels that text
prints (LEXPIN-4-12) and names no `lang`.

Navarra has its own jurisdiction, `es-nc`, and four kinds: a Ley Foral is `lf`, a Decreto-ley Foral is `dlf`, a
Decreto Foral Legislativo is `dflg`, and a Decreto Foral of its Government is `df`. The «Decreto Foral Legislativo
1/2017, de 26 de julio» is `es-nc:dflg.2017.1`.

The Boletín Oficial del Estado prints Navarra's acts too, and its own record of one act of each kind is held, with one
Decreto Foral of the President ([`es/registers/acts-of-navarra/`](../evidence.md#e-es-registers-acts-of-navarra)). The record of the «Ley Foral
12/1993, de 15 de noviembre» prints where the act is from («Autonómico»), the body («Comunidad Foral de Navarra») and
the rank («Ley Foral»). The State's identifier of that act has Navarra's code and the table's value of the type:
`eli/es-nc/lf/1993/11/15/12`. The number is Navarra's own, by year, so the key is made as the State's is:
`es-nc:lf.1993.12`. The year is the number's: the State's journal printed that law on 12 January 1994. A foral rank on
a record of the State's journal whose body is not Navarra gives no key. The State's journal holds no act of the
Historical Territories of the Basque Country: their Normas Forales and Decretos Forales are keyed from each Territory's
own journal (the section «The Historical Territories»). The journal's own search of its legislation shows it
([`es/registers/acts-of-the-territories/source/boe-search.json`](../evidence.md#e-es-registers-acts-of-the-territories-source-boe-search-json)): its list of ranks has no «Norma
Foral», its list of bodies names no Territory, and each of its 1,173 acts of a foral rank is Navarra's.

Navarra's Ley Foral 14/2004 gives the form of Decreto Foral to its Government (artículo 12.3) and the name «Decretos
Forales del Presidente» to its President's (artículo 32.2). Navarra's own journal, the Boletín Oficial de Navarra,
prints each with its name: «DECRETO FORAL 35/2019, de 27 de marzo» and «DECRETO FORAL DE LA PRESIDENTA DE LA COMUNIDAD
FORAL DE NAVARRA 7/2019, de 1 de abril». It numbers each by year apart. Of 2019 it prints the Government's from 1 to
337, each number once. Of 2019 it also prints 17 of the President's, 7 and 22 to 37, each a number of the Government's
too ([`es/registers/bon-decretos-forales/`](../evidence.md#e-es-registers-bon-decretos-forales)).

The State's journal prints both with the rank «Decreto Foral» and the type `df` in its identifier. The title of the
President's names the President after its day. So `df` is the Government's series, as it is the Diputación's in
Bizkaia. The «Decreto Foral 35/2019, de 27 de marzo» is `eli/es-nc/df/2019/03/27/35` and `es-nc:df.2019.35`, and a
Decreto Foral of the President has no kind.

Navarra's Orden Foral has no kind. The same Ley Foral gives the form of Orden Foral to the dispositions and
resolutions of each Consejero (artículo 42.1). Navarra's own journal shows why a year and a number do not name one of
them ([`es/registers/bon-ordenes-forales/`](../evidence.md#e-es-registers-bon-ordenes-forales)):

- Each Consejero numbers the office's Órdenes Forales by year. In 2019 the journal prints «ORDEN FORAL 10/2019» for
  seven offices, from «ORDEN FORAL 10/2019, de 16 de enero, del Consejero de Derechos Sociales» to «ORDEN FORAL
  10/2019, de 31 de octubre, del Consejero de Políticas Migratorias y Justicia».
- An office has a second count, with an «E» after the number. «ORDEN FORAL 20/2019, de 25 de enero» and «ORDEN FORAL
  20E/2019, de 19 de febrero» are two acts of the Consejero de Derechos Sociales. No text held says what the «E»
  means.
- The number prints no mark of its office. The title names the office in words only, after the day.
- The offices change their names with each Government. The President's «DECRETO FORAL DE LA PRESIDENTA DE LA COMUNIDAD
  FORAL DE NAVARRA 22/2019, de 6 de agosto» sets the 13 departments of the Government of that day (artículo 1). Three
  of the seven offices of «10/2019» are not in its list by their names: «Desarrollo Económico», «Relaciones Ciudadanas
  e Institucionales» and «Cultura, Deporte y Juventud». The list has «Desarrollo Económico y Empresarial», «Relaciones
  Ciudadanas» and «Cultura y Deporte».

Spain's specification shows the same: it prints two «Orden Foral 8/2015, de 4 de febrero», of the Consejero de
Educación and of the Consejera de Salud, and its identifier tells them apart only by a sign (`8` and `8(b)`). That is
its rule for a repeat («c) Tratamiento de las normas con números oficiales duplicados»): an act of the same type, day
and number as one that has its identifier already gets a suffix in brackets, «comenzando por la letra «b»». LexPin v0
does not use that rule (the editor's decision of 18 December 2026), so a key has no such sign.

Each of the 16 other Communities has a kind only when an official source holds one numbered act of that Community and
that rank or type. The first source is the Boletín Oficial del Estado's collection of consolidated texts. It holds an
act with the State's own identifier, or as a record of the Community's own journal: a Community's own journal is a
source for its own acts. Five kinds are read from four other official sources, each named below:

- the State journal's search of its legislation (Catalonia's Acuerdo, Castilla-La Mancha's Decreto);
- Catalonia's own journal (its Orden);
- the list of its Informes that Aragón's advisory board on public contracts keeps;
- the State's database of grants (Cantabria's Orden).

The State journal's own data of one act for each Community and rank of law is held
([`es/registers/acts-of-the-communities/`](../evidence.md#e-es-registers-acts-of-the-communities)). The data of the «Decreto-ley 1/2009, de 22 de diciembre»
of Cataluña says where the act is from («Autonómico»), the body («Comunidad Autónoma de Cataluña») and the rank
(«Decreto-ley»). The State's identifier of that act is `eli/es-ct/dl/2009/12/22/1`.

The key rule:

- The State's identifier says whose act it is and of which type. The key is the identifier's code, type, year and
  number: `eli/es-ct/dl/2009/12/22/1` gives `es-ct:dl.2009.1`. The identifier has the act's day too; the key has not.
- The code says whose act it is, never the name. The journal writes the name of a Community in more than one way. One
  act of the Illes Balears is under «Comunidad Autónoma de las Islas Baleares» and another under «Comunidad Autónoma
  de las Illes Balears». The code of both is `es-ib`.
- The type is the value that Spain's table of types gives it: `l`, `dl`, `dlg`. The table writes
  «Decreto-legislativo»; the journal's data writes «Decreto Legislativo».
- The number is the Community's own, by year, and the record has a field of its own for it. The year is the number's,
  not the year in which the State's journal printed the act. The Ley 3/1982 of Andalucía, of 21 December 1982, is in
  the issue of 9 February 1983, and it is `es-an:l.1982.3`.
- A record of a Community's own journal has no State's identifier. It names the body by a code. The same code is on
  the records of one Community that have the State's identifier, and the act is that Community's. The type is the
  rank's, and the year and the number are the official number's. The «Decreto-ley 5/2012, de 27 de noviembre» of
  Andalucía, a record of the Boletín Oficial de la Junta de Andalucía, is `es-an:dl.2012.5`.
- Two types of the table that are no rank of law have a kind where a Community numbers them and the collection holds
  one with the State's identifier. The Junta de Castilla y León numbers its Acuerdos by year: «Acuerdo 111/2020, de 30
  de diciembre, de la Junta de Castilla y León» is `eli/es-cl/a/2020/12/30/111` and `es-cl:a.2020.111`. Its President
  gives Acuerdos too (Ley 3/2001 of Castilla y León, artículo 70.2), and numbers them apart. In 2004 the Community's
  own journal lists the Junta's numbered 1 to 160, none twice, with no 154 (its search of that number finds none). In
  2004 it lists the President's 1 to 13. «Acuerdo 6/2004» is the Junta's of 8 January and the President's of 30 April.
  So `es-cl:a` is the Junta's series, and the title says whose an Acuerdo is. Each of the Junta's 155 titles of 2004
  in the regular form names «de la Junta de Castilla y León» right after the day. The other four numbers are the
  Junta's too, as the journal's search of each number shows: the titles of 38, 50 and 93 print a slip («Acuerdo de
  38/2004», «.Acuerdo 50/2004», «de 8 de julio,de la Junta»), and the month's list does not list 76. Each still names
  the Junta after its day, and takes its key (`es-cl:a.2004.38`). Of the President's 13, eleven name
  «del Presidente de la Junta de Castilla y León» there, and two name no body. An Acuerdo has the key `es-cl:a` only
  when its title names the Junta right after its day; a President's Acuerdo has no kind yet. The «Acuerdo 103/2004»
  that a ruling cites with no Community named is the Junta's: its point 6 is the ruling's quote word for word, and it
  is `es-cl:a.2004.103`. A department of Cataluña numbers its Resoluciones with its letters. «Resolución
  INT/2836/2013, de 20 de diciembre» is `eli/es-ct/res/2013/12/20/int2836`. The key writes the letters and the number
  as the identifier does, in small letters with no slash: `es-ct:res.2013.int2836`. The Resoluciones of the País Vasco
  that the collection holds have no number, so they have no kind.
- Catalonia's own journal, the Diari Oficial de la Generalitat de Catalunya, serves the data of each of its documents
  with the identifier it gives the act. It gives an Orden of a department its identifier, with the department's
  letters before the number. «Orden ECF/183/2009, de 8 de abril» is `eli/es-ct/o/2009/04/08/ecf183/dof`, and
  `es-ct:o.2009.ecf183`. The journal writes its own number with zeros before it («ECF/0183/2009»); the key writes the
  number as the identifier does. The journal gives its Acuerdos no identifier, so they have no kind by this rule.
- The State's journal holds more acts of the Communities than its collection of consolidated texts: its search of its
  legislation lists them by rank and by body. It lists 22 Acuerdos of Cataluña. It prints an Acuerdo of the Government
  with the State's identifier, with the Government's letters before the number. «Acuerdo GOV/99/2010, de 25 de mayo»
  is `eli/es-ct/a/2010/05/25/gov99`, and `es-ct:a.2010.gov99`. Its own record of that act is held. The first act the
  search lists, an Acuerdo of 1991, has no number and gives no key.
- The search lists 15 Decretos of Castilla-La Mancha. A Decreto there is its President's or its Government's: its Ley
  11/2003 gives the form of a Decreto to both (artículo 37.1 b) and c)). The Community's own journal numbers the two
  in one series by year. Of 2021 it prints 118 Decretos, numbers from 1 to 129, none twice, and the President's are 1,
  3, 4, 16 and 22. The President gave each of those five as the authority that the State's state of alarm delegated
  («como autoridad delegada dispuesta por el Real Decreto 926/2020»). No Decreto that the President gives under
  artículo 37.1 b) is held. So a year and a number name one act. «Decreto 31/1987, de 13 de abril» is
  `eli/es-cm/d/1987/04/13/31` and `es-cm:d.1987.31`. The «Decreto 108/2021, de 19 de octubre» that the tax agency's
  published answers cite is `es-cm:d.2021.108`. Navarra numbers its President's Decretos Forales apart from its
  Government's, so its kind `df` is the Government's series (above), and a Decreto of another Community has no kind
  yet.
- A body of a Community that numbers its own documents has a kind named after it, as a body of the State has in
  Spain's register. Aragón's advisory board on public contracts numbers its Informes by year and lists them on the
  Government of Aragón's site: 305 from 2006 to 2026, none twice in a year. Its Ley 11/2023 (artículo 97) names it
  «Junta de Contratación Pública de la Comunidad Autónoma de Aragón». Its Informes still print the name it had before,
  «Junta Consultiva de Contratación Administrativa de la Comunidad Autónoma de Aragón». The numbers of 2023 go on in
  one series under three names. So its kind is `jcca-inf`, under Aragón's code. The key is read from the heading that
  the board prints (the document's name, the number, the year, then the board). The «Informe 13/2018, de 30 de mayo»
  that a ruling cites is `es-ar:jcca-inf.2018.13`.
- Cantabria's departments number their Órdenes by year, each with its letters before the number, as Catalonia's do.
  Its Ley 5/2018 gives the form of an Orden to a Consejero's general provisions («Órdenes: las disposiciones de los
  Consejeros», artículo 50.1 d)). It also lets a Consejero's decisions that make no rule take that form («podrán
  adoptar la forma de Órdenes», artículo 143.3). The State journal's collection of consolidated texts holds no Orden
  of Cantabria. The State's database of grants (the Base de Datos Nacional de Subvenciones) holds each call for grants
  with the region and the body that give it (a department, or an agency of one). It also holds the order's own
  document. Of 2021 it holds 19 Órdenes with the letters of the three departments read: health (SAN 7 and 11), finance
  (ten, from HAC 1 to HAC 28) and the presidency (seven, from PRE 20 to PRE 74). Two departments give the same number
  in a year (SAN/7 and HAC/07). So the key writes the letters and the number, in small letters with no slash, and
  drops a zero before the number («HAC/01/2021» is `es-cb:o.2021.hac1`). The «Orden SAN 7/2021, de 26 de febrero» that
  a ruling cites with no Community named is the order of Cantabria's department of health whose title is the ruling's
  word for word: `es-cb:o.2021.san7`.
- A kind of one Community is no kind of another. `es-ga:dl.2010.4` is refused: Galicia's Statute gives its government
  no power to make a decree-law. A kind of the State is no kind of a Community: a Real Decreto is `es:rd`, never
  `es-ct:rd`.

Seven Communities have no Decreto-ley: Asturias, Cantabria, Castilla-La Mancha, Galicia, Madrid, the País Vasco and La
Rioja. The Statute of each gives the power to make law to its Parliament and lets it delegate that power to the
Government. The Statute gives the Government no power to make a decree-law. The journal's collection holds no
Decreto-ley of any of them. So `dl` is no kind of these seven, and it is not open for them. The Decreto Legislativo is
not open either. Fifteen Communities have `dlg`, and Navarra's is its Decreto Foral Legislativo (`dflg`). La Rioja's
Statute lets its Parliament delegate the power to make law. A Decreto Legislativo needs a Ley that delegates, and the
Statute has each Ley printed in the State journal too (artículo 21.1). No Ley of La Rioja printed there delegates
(read on 18 December 2026): the State journal holds 122 acts of La Rioja whose text has the words of a delegation
([`es/registers/bor-la-rioja/`](../evidence.md#e-es-registers-bor-la-rioja)), and each was read. The words of a grant to the Government are only
in the rule on delegation of Ley 4/1983 (artículo 42). So La Rioja has made no Decreto Legislativo. None of the 122
names one of La Rioja either: the 26 numbered ones they name (397 times) are all Reales Decretos Legislativos of the
State. When an official source holds La Rioja's
first one, La Rioja gets the kind `dlg` (above). A Decreto has a kind in Castilla-La Mancha only, and an Orden in
Cantabria and Cataluña only; Navarra's Orden Foral has no kind (above). Ceuta and Melilla have a code in Spain's
specification (`es-ce`, `es-ml`), and the journal's collection holds no act of either. Melilla's kinds are read from
its own journal (below). Ceuta has no kind: no text of its own journal is held. Each open rank is in
`../lexpin-register-state.md` with its body and the text to get.

## The Communities

Each row is a jurisdiction, with the name that Spain's specification prints and the kinds that it has.

| Jurisdiction | Community | Kinds |
| --- | --- | --- |
| `es-an` | Comunidad Autónoma de Andalucía | `l`, `dl`, `dlg` |
| `es-ar` | Comunidad Autónoma de Aragón | `l`, `dl`, `dlg`, `jcca-inf` |
| `es-as` | Comunidad Autónoma del Principado de Asturias | `l`, `dlg` |
| `es-cb` | Comunidad Autónoma de Cantabria | `l`, `dlg`, `o` |
| `es-cl` | Comunidad de Castilla y León | `l`, `dl`, `dlg`, `a` |
| `es-cm` | Comunidad Autónoma de Castilla-La Mancha | `l`, `dlg`, `d` |
| `es-cn` | Comunidad Autónoma de Canarias | `l`, `dl`, `dlg` |
| `es-ct` | Comunidad Autónoma de Cataluña | `l`, `dl`, `dlg`, `o`, `a`, `res` |
| `es-ex` | Comunidad Autónoma de Extremadura | `l`, `dl`, `dlg` |
| `es-ga` | Comunidad Autónoma de Galicia | `l`, `dlg` |
| `es-ib` | Comunidad Autónoma de las Illes Balears | `l`, `dl`, `dlg` |
| `es-mc` | Comunidad Autónoma de la Región de Murcia | `l`, `dl`, `dlg` |
| `es-md` | Comunidad de Madrid | `l`, `dlg` |
| `es-pv` | Comunidad Autónoma del País Vasco | `l`, `dlg` |
| `es-ri` | Comunidad Autónoma de la Rioja | `l` |
| `es-vc` | Comunitat Valenciana | `l`, `dl`, `dlg` |
| `es-nc` | Comunidad Foral de Navarra | `lf`, `dlf`, `dflg`, `df` |

## The Historical Territories

The Basque Country has three Historical Territories, and each makes its own tax law. Ley 27/1983 of the Basque
Parliament names their organs: «son Órganos Forales de los Territorios Históricos sus respectivas Juntas Generales y
Diputaciones Forales». The Juntas Generales give out Normas Forales and the Diputación Foral gives out Decretos
Forales, each numbered by year. A Territory is a province with its own ISO 3166-2 code. So it is a jurisdiction of its
own, as a Community is (LEXPIN-4-04): `es-bi` is Bizkaia. An act of a Territory is never under `es-pv`, the
Community's code.

The State's journal holds none of these acts. Each Territory prints them in its own official journal, and one act of
each kind is held as that journal prints it ([`es/registers/acts-of-the-territories/`](../evidence.md#e-es-registers-acts-of-the-territories)). The key is
the Territory's code, the kind, and the year and the number of the heading: «Norma Foral 9/2024, de 22 de mayo» of
Álava is `es-vi:nf.2024.9`. Bizkaia's journal prints the rank in capitals («NORMA FORAL 4/2024»); the key is the same.

Bizkaia's Diputado General numbers his own Decretos Forales apart from the Diputación's («DECRETO FORAL 208/2026, de
23 de noviembre, de la Diputada General», while the Diputación was at 96). The kind `df` is the Diputación's: a
Decreto Foral of the Diputado General has no kind. Other ranks of the Territories have no kind yet, as no text held
cites one. They are the Decreto Foral Normativo, Gipuzkoa's Decreto Foral-Norma, and the Órdenes Forales, which each
department numbers on its own.

| Jurisdiction | Territory | Kinds |
| --- | --- | --- |
| `es-vi` | Territorio Histórico de Álava | `nf`, `df`, `dnuf` |
| `es-bi` | Territorio Histórico de Bizkaia | `nf`, `df` |
| `es-ss` | Territorio Histórico de Gipuzkoa | `nf`, `df` |

## The Autonomous City of Melilla

Melilla is a city with a Statute of Autonomy (Ley Orgánica 2/1995) and no power to make laws. Its Asamblea has «la
potestad normativa atribuida a la ciudad de Melilla» (artículo 12.1 a)). Its acts are printed in its own journal
(artículo 29), and the State journal's collection holds none of them. The City's journal gives each article an
identifier, its CVE, which each page of the article prints: «ARTÍCULO: BOME-A-2026-1» and «CVE verificable en
https://bomemelilla.es». Every bulletin of 2026 up to 18 December is read, with the last ones of 2025
([`es/registers/melilla-bome/`](../evidence.md#e-es-registers-melilla-bome)), and each count of 2026 below is of those bulletins. For the
Council's decrees, every bulletin of 2019 to 2025 is read too.

- A Decreto of the President is `d`. The President keeps one book of Decretos for the whole City, by year: «registrado
  al número 2026000376 del Libro de Decretos de Presidencia». The bulletin prints a Decreto under the heading of the
  Consejería that brings it, but its number is the book's. The 33 Decretos of 2026 stand under six headings. In the
  order of their days the numbers only go up, and no number is printed twice. The book starts again each year:
  «Decreto nº 261, de fecha 27 de noviembre de 2025», then «Decreto nº016, de fecha 19 de enero de 2026». The key
  writes the number with no zeros before it: «Decreto nº 0233, de fecha 21 de mayo de 2026» is `es-ml:d.2026.233`. A
  «Decreto del Consejo de Gobierno» is no Decreto of the President (`dcg`, below).
- A Reglamento of the Asamblea is `reg`. It has no number, so its key is a day and an `extra` (LEXPIN-4-08). The Pleno
  approves a text first. The text is final when no one objects in a month: «el Reglamento se entiende aprobado
  definitivamente». A Decreto of the President then says so and orders the text printed. When someone objects, the
  Pleno votes the final text itself. The key's day is the day the article prints for the act that makes the text
  final: the Pleno's vote when it votes one, else the Decreto's day. The day of a tacit approval is printed nowhere, and
  the Pleno's first vote is only a first approval. The `extra` is the article's CVE. The Decreto and the Reglamento
  are two acts in one article, and their keys differ by kind: «Decreto nº 264, de fecha 16 de junio de 2026» is
  `es-ml:d.2026.264`, and the Reglamento it prints is `es-ml:reg.2026.06-16.bome-a-2026-691`. The Pleno voted the
  final text of the Reglamento that «Decreto nº 376» prints «en sesión resolutiva Ordinaria del 3 de septiembre de
  2026», so it is `es-ml:reg.2026.09-03.bome-a-2026-1072`. The City's own acts cite a Reglamento by the bulletin that
  prints it: «Reglamento del Consejo Sectorial de la Juventud de la Ciudad Autónoma de Melilla (BOME núm. 4297, de 23 de
  mayo de 2006)».
- A Decreto del Consejo de Gobierno is `dcg` (the letters stand for «Decreto del Consejo de Gobierno»). Its title
  prints no number of the decree. The Council registers it in its own book of Acuerdos («registrado al número de
  acuerdo 472»), and that book numbers each of the Council's Acuerdos by year: «Acuerdo nº 336 de fecha 8 de junio del
  2022 del Consejo de Gobierno». That number is an Acuerdo's, of another series, and no key reads it. So the decree
  has no number, and its key is a day and an `extra` (LEXPIN-4-08). The day is that of the Council's session that
  adopted it, as the article prints it: «en sesión ejecutiva Ordinaria celebrada el día 30 de abril de 2021», so it is
  `es-ml:dcg.2021.04-30.bome-a-2021-524`. Where that line prints no year («en sesión extraordinaria celebrada el día 3
  de septiembre»), the year is that of the line the article is signed with («Melilla 7 de septiembre de 2020»), or the
  year before where the session's day comes after the signed day: `es-ml:dcg.2020.09-03.bome-a-2020-628`. The `extra`
  is the article's CVE. A title names a decree of the Council twice in the 1,279 bulletins of 2019 to 2025 (in 2020
  and in 2021) and in none of 2026.
- The Orden has no kind. Each Consejería numbers its own Órdenes by year, and so does the Patronato de Turismo. In
  2026, 12 numbers are printed by two bodies (ten by two Consejerías, two by a Consejería and the Patronato): «Orden
  nº 0018» of the Consejería de Presidencia, Administración Pública e Igualdad and of the Consejería de Hacienda, in
  one bulletin. The number prints no mark of its body. The Consejerías change their names with each government. And a
  Consejería's count does not always go up: in 2026 it goes down five times, in three Consejerías (Presidencia,
  Administración Pública e Igualdad: «Orden nº 3139, de fecha 8 de julio de 2026», then «Orden nº 0656, de fecha 9 de
  julio de 2026»). Spain's specification has a rule for a repeat (a suffix in brackets, from the letter «b»: see
  Navarra's Orden Foral, above). LexPin v0 does not use it (the editor's decision of 18 December 2026).
- The Resolución has no kind. Of 70 in 2026, the count of one body goes from 704 down to 8.
- An Ordenanza has no kind: it is an act Melilla makes as a municipality, and the acts of towns and other local
  authorities are outside version 0 (clause 1). The Statute gives the Asamblea «las restantes atribuciones que, de
  acuerdo con la Ley reguladora de las bases de régimen local, corresponden al Pleno de los Ayuntamientos» (artículo
  12.2). The City's own taxes «serán los previstos en la legislación del Estado para los municipios y provincias»
  (artículo 36). The ordinance of the IPSI, the City's tax on production, services and imports, says: «El Impuesto
  sobre la Producción, los Servicios y la Importación es un Impuesto indirecto de carácter municipal» (artículo 1, as
  «Decreto nº 584 de fecha 30 de abril de 2021» prints it whole: BOME-A-2021-410). The Statute never names the
  Ordenanza. It gives the Asamblea the tax function («La determinación y ordenación de los recursos propios de
  carácter tributario», artículo 12.1 j); artículo 39), but «en los términos establecidos en el presente Estatuto»,
  and those are the municipal taxes of artículo 36, in a form the Statute does not name. Ceuta's Statute (Ley Orgánica
  1/1995) prints the same articles and no «Ordenanza», so Ceuta's Ordenanza is outside version 0 too.

| Jurisdiction | City | Kinds |
| --- | --- | --- |
| `es-ml` | Ciudad Autónoma de Melilla | `d`, `reg`, `dcg` |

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
| `df` | Decreto foral (of the Diputación Foral) of a Historical Territory: `es-vi`, `es-bi`, `es-ss`; Decreto foral (of the Government) of Navarra: `es-nc` (its President numbers the President's own apart) | Decreto Foral 17/2024 of Gipuzkoa → `es-ss:df.2024.17` |
| `dnuf` | Decreto normativo de urgencia fiscal of a Historical Territory: `es-vi` | Decreto Normativo de Urgencia Fiscal 1/2024 of Álava → `es-vi:dnuf.2024.1` |
| `a` | Acuerdo of an Autonomous Community: `es-cl` (the Junta's, numbered by year, its title naming the Junta right after its day; its President numbers the President's own apart), `es-ct` (numbered with the Government's letters; from the State journal's search of its legislation) | Acuerdo 111/2020 of Castilla y León → `es-cl:a.2020.111` |
| `res` | Resolución of an Autonomous Community: `es-ct` (numbered with the letters of the department that gives it) | Resolución INT/2836/2013 of Cataluña → `es-ct:res.2013.int2836` |
| `o` | Orden of an Autonomous Community: `es-cb` (numbered with the letters of the department that gives it; from the State's database of grants), `es-ct` (numbered with the letters of the department that gives it; from Catalonia's own journal) | Orden ECF/183/2009 of Cataluña → `es-ct:o.2009.ecf183` |
| `d` | Decreto of an Autonomous Community: `es-cm` (its President's or its Government's, in one series by year; from the State journal's search of its legislation); Decreto (of the President) of the Autonomous City of Melilla: `es-ml` (one book for the City, by year; from its own journal) | Decreto 31/1987 of Castilla-La Mancha → `es-cm:d.1987.31` |
| `jcca-inf` | Informe of the Junta Consultiva de Contratación Administrativa de la Comunidad Autónoma de Aragón: `es-ar` (a body of the Community that numbers its own reports by year; from the board's own list) | Informe 13/2018 of Aragón's advisory board → `es-ar:jcca-inf.2018.13` |
| `reg` | Reglamento (of the Asamblea; it has no number) of the Autonomous City of Melilla: `es-ml` (the day its text is final, and the CVE of the article that prints it; from its own journal) | the Reglamento that Decreto nº 264 of 16 June 2026 prints → `es-ml:reg.2026.06-16.bome-a-2026-691` |
| `dcg` | Decreto del Consejo de Gobierno (it has no number) of the Autonomous City of Melilla: `es-ml` (the day of the Council's session that adopted it, and the CVE of the article that prints it; from its own journal) | the Council's decree of its session of 30 April 2021 → `es-ml:dcg.2021.04-30.bome-a-2021-524` |

Each example is an act whose record is held (for a Historical Territory, the page of its journal; for Catalonia's
Orden, its journal's data; for Aragón's board, its list and the Informe; for Melilla, the article of its journal).

## Worked examples

| Citation | LexPin |
| --- | --- |
| Ley Foral 12/1993, de 15 de noviembre, artículo 19 (an act of Navarra) | `es-nc:lf.1993.12@orig/art_19` |
| Decreto-ley 1/2009, de 22 de diciembre, of Cataluña | `es-ct:dl.2009.1` |
| Decreto-ley 5/2012, de 27 de noviembre, of Andalucía (a record of Andalucía's own journal) | `es-an:dl.2012.5` |
| Decreto Legislativo 1/2002, de 24 de octubre, of Madrid | `es-md:dlg.2002.1` |
| Ley 3/1982, de 21 de diciembre, of Andalucía | `es-an:l.1982.3` |
| Ley 1/1980, de 23 de mayo, of the País Vasco (the State's journal printed it in 2012) | `es-pv:l.1980.1` |

A citation of a whole act gives the act's key. The key names the act and no one text of it, so it is no reference
until a reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 2 December 2026 | First text. The regions of Spain that make laws of their own have a register of their own. Navarra's three kinds come here from Spain's register with their words. The 16 other Autonomous Communities get their kinds: `l` for each of the 16, `dl` for six, `dlg` for ten. Each kind comes only from the State journal's own data of one act of that Community and rank with the State's identifier. The key comes from the State's identifier: `eli/es-ct/dl/2009/12/22/1` is `es-ct:dl.2009.1`. |
| v0 working draft | 4 December 2026 | The three Historical Territories of the Basque Country are jurisdictions of their own (`es-vi`, `es-bi`, `es-ss`). Each has the Norma Foral (`nf`) and its Diputación Foral's Decreto Foral (`df`), and Álava has its Decreto Normativo de Urgencia Fiscal (`dnuf`). Each kind is read from an act as the Territory's own journal prints it. |
| v0 working draft | 4 December 2026 | A Community's own journal is a source for its own acts. Where the State's collection holds no act of a Community and a rank with the State's identifier, the kind is read from a record of the Community's own journal that the collection holds. The body's code says whose act it is. Andalucía, Castilla y León and the Región de Murcia get `dl`; Cantabria, Castilla y León, Castilla-La Mancha, Canarias and the Comunitat Valenciana get `dlg`. Seven Communities have no Decreto-ley by their Statutes, so `dl` is not open for them; the Decreto Legislativo of La Rioja stays open. |
| v0 working draft | 4 December 2026 | Two types of the table that are no rank of law get a kind, each where a Community numbers it and the State's collection holds one with the State's identifier. They are Castilla y León's Acuerdo (`es-cl:a.2020.111`) and Catalonia's Resolución, numbered with its department's letters (`es-ct:res.2013.int2836`). The Resoluciones of the País Vasco that the collection holds have no number. |
| v0 working draft | 4 December 2026 | Catalonia's Orden of a department (`o`), read from Catalonia's own journal. The journal gives it an identifier with the department's letters before the number: `eli/es-ct/o/2009/04/08/ecf183/dof` is `es-ct:o.2009.ecf183`. The journal gives its Acuerdos no identifier, so Catalonia has no kind `a`. |
| v0 working draft | 5 December 2026 | Navarra's worked example names its edition (LexPin v0, LEXPIN-4-01): Ley Foral 12/1993 as first published (`@orig`). The five rows that cite a whole act give its key, which is no reference. |
| v0 working draft | 10 December 2026 | Catalonia's Acuerdo (`a`), from the State journal's search of its legislation. The search lists the Acuerdos of Cataluña and prints the Government's with the State's identifier: `eli/es-ct/a/2010/05/25/gov99` is `es-ct:a.2010.gov99`. Its record is held ([`es/registers/acts-of-the-communities/printed.json`](../evidence.md#e-es-registers-acts-of-the-communities-printed-json)). |
| v0 working draft | 11 December 2026 | Castilla-La Mancha's Decreto (`d`), its President's or its Government's. Its Ley 11/2003 (artículo 37) gives the form to both. Its own journal numbers the two in one series by year (every Decreto of 2021 that the journal's summaries print: [`es/registers/docm-decretos/`](../evidence.md#e-es-registers-docm-decretos)). The State journal's search of its legislation prints one with the State's identifier: `eli/es-cm/d/1987/04/13/31` is `es-cm:d.1987.31`. Its record is held ([`es/registers/acts-of-the-communities/printed.json`](../evidence.md#e-es-registers-acts-of-the-communities-printed-json)). |
| v0 working draft | 11 December 2026 | Castilla y León's Acuerdo (`a`) is the Junta's series. Its Ley 3/2001 (artículo 70.2) gives the form of Acuerdo to the Junta and to its President. Its own journal numbers each apart (2004: the Junta's 1 to 160 but 154, the President's 1 to 13). A President's Acuerdo has no kind yet. The «Acuerdo 103/2004» that a ruling cites is the Junta's: `es-cl:a.2004.103` ([`es/registers/bocyl-acuerdos/`](../evidence.md#e-es-registers-bocyl-acuerdos)). |
| v0 working draft | 12 December 2026 | A body of a Community that numbers its own documents has a kind named after it. Aragón's advisory board on public contracts (`jcca-inf`): its Ley 11/2023 (artículo 97) names it. Its own list on the Government of Aragón's site shows its Informes numbered by year, 305 from 2006 to 2026, in one series under all the names the list prints ([`es/registers/aragon-jcca-informes/`](../evidence.md#e-es-registers-aragon-jcca-informes)). The «Informe 13/2018, de 30 de mayo» that a ruling cites is `es-ar:jcca-inf.2018.13`. |
| v0 working draft | 12 December 2026 | Cantabria's Orden of a department (`o`). Its departments number their Órdenes by year, each with its letters before the number (its Ley 5/2018, artículos 50.1 d) and 143.3, gives the form). The State journal's collection of consolidated texts holds no Orden of Cantabria, so the kind is read from the State's database of grants. That database holds the order itself with the Community and the department that give it ([`es/registers/cantabria-ordenes/`](../evidence.md#e-es-registers-cantabria-ordenes)). The «Orden SAN 7/2021» that a ruling cites with no Community named is `es-cb:o.2021.san7`. |
| v0 working draft | 12 December 2026 | Navarra's Decreto Foral (`df`) is its Government's series. Its Ley Foral 14/2004 gives the President's decrees a name of their own («Decretos Forales del Presidente», artículo 32.2). Navarra's own journal numbers them by year apart from the Government's (of 2019: the Government's 1 to 337, the President's 7 and 22 to 37; [`es/registers/bon-decretos-forales/`](../evidence.md#e-es-registers-bon-decretos-forales)). The State journal's records of the Government's «Decreto Foral 35/2019» and the President's «Decreto Foral 7/2019» are held. The first is `es-nc:df.2019.35`; the second has no kind, as a Decreto Foral of Bizkaia's Diputado General has none. Navarra's Orden Foral is still open. |
| v0 working draft | 12 December 2026 | Castilla y León's Acuerdo has the key `es-cl:a` only when its title names the Junta right after its day. The Junta and its President number their Acuerdos apart, and in 2004 each number up to 13 names an act of each. The State journal's record names the Community, not the body. Of 2004, each of the Junta's 155 titles in the regular form names «de la Junta de Castilla y León» there. Each of the President's 13 names the President there or no body ([`es/registers/bocyl-acuerdos/`](../evidence.md#e-es-registers-bocyl-acuerdos)). The rule for when a Community has a kind names each official source that a kind is read from. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 14 December 2026 | Two answers on Spain's regions. Castilla y León, 2004: the four numbers of the Junta that the regular form misses (38, 50, 76 and 93) are the Junta's too, so 155 titles and these four make the 159 numbers. A foral rank gives no key on a record of the State's journal whose body is not Navarra. The State's journal holds no act of the Historical Territories, as its own search of its legislation shows: their acts are keyed from each Territory's own journal. |
| v0 working draft | 17 December 2026 | The Autonomous City of Melilla (`es-ml`) gets two kinds, read from its own journal, which gives each article an identifier, its CVE ([`es/registers/melilla-bome/`](../evidence.md#e-es-registers-melilla-bome)). `d` is the President's Decreto: one book for the City, by year, whatever Consejería's heading it is printed under (`es-ml:d.2026.264`). `reg` is a Reglamento of the Asamblea, which has no number (LEXPIN-4-08): the day of the act that makes its text final (the Pleno's vote of the final text, else the President's Decreto), and the CVE as `extra` (`es-ml:reg.2026.06-16.bome-a-2026-691`). The Orden and the Resolución have no kind: each Consejería numbers its own Órdenes, the number prints no mark of its body, and the bodies change their names with each government. |
| v0 working draft | 18 December 2026 | Navarra's Orden Foral stays without a kind, now with the reasons read from Navarra's own journal ([`es/registers/bon-ordenes-forales/`](../evidence.md#e-es-registers-bon-ordenes-forales)): each Consejero numbers the office's Órdenes Forales by year («ORDEN FORAL 10/2019» is printed for seven offices), an office has a second count with an «E» after the number that no text held explains, the number prints no mark of its office, and the offices change their names with each Government (the President's Decreto Foral 22/2019, de 6 de agosto, sets the departments). |
| v0 working draft | 18 December 2026 | The Decreto Legislativo (`dlg`) is no longer open: fifteen Communities have the kind, Navarra's is its Decreto Foral Legislativo (`dflg`), and La Rioja has made none, read from the State journal ([`es/registers/bor-la-rioja/`](../evidence.md#e-es-registers-bor-la-rioja)). A Decreto Legislativo is made only by a Ley that delegates (the Constitution, artículo 82.2, whose requirements La Rioja's Statute applies, artículo 19.3), and the Statute orders each Ley printed in the State journal too (artículo 21.1). The journal's search of the acts of La Rioja whose text holds «decreto legislativo», «decretos legislativos», «texto refundido», «texto articulado», «ley de bases» or «delegación legislativa» finds 122 acts. The 26 numbered Decretos Legislativos they name (397 times) are all Reales Decretos Legislativos of the State, and the words of a grant to the Government are only in the rule on delegation of Ley 4/1983 (artículo 42). |
| v0 working draft | 18 December 2026 | Navarra's Orden Foral and Melilla's Orden and Resolución stay without a kind. The register names the rule of Spain's specification for a repeat of the same type, day and number (a suffix in brackets, from the letter «b»: Navarra's two «Orden Foral 8/2015, de 4 de febrero» are `8` and `8(b)`), which LexPin v0 does not use. |
| v0 working draft | 18 December 2026 | Melilla's Decreto del Consejo de Gobierno gets the kind `dcg` (LEXPIN-4-08): its title prints no number of the decree, and the number of the Council's book of Acuerdos in which it is registered is an Acuerdo's, of another series. Its key is the day of the Council's session that adopted it and the article's CVE: `es-ml:dcg.2021.04-30.bome-a-2021-524`, `es-ml:dcg.2020.09-03.bome-a-2020-628` (the session line prints no year, so the year is the signed line's). Every bulletin of 2019 to 2025 is read for them ([`es/registers/melilla-bome/`](../evidence.md#e-es-registers-melilla-bome)): two titles name one, in 2020 and in 2021. |
| v0 working draft | 18 December 2026 | Melilla's Ordenanza, its ordenanzas fiscales and that of the IPSI among them, has no kind: it is an act Melilla makes as a municipality (Statute, artículos 12.2 and 36; the IPSI ordinance, artículo 1: «de carácter municipal»), outside version 0 (clause 1). The Statute's tax function of the Asamblea (artículo 12.1 j), artículo 39) is «en los términos establecidos en el presente Estatuto», the municipal taxes. Ceuta's Statute prints the same, so Ceuta's Ordenanza is outside too. The IPSI ordinance is held as BOME-A-2021-410 prints it ([`es/registers/melilla-bome/`](../evidence.md#e-es-registers-melilla-bome)). |
