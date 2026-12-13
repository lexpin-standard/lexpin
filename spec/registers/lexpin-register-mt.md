# LexPin register: Malta (`mt`)

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Malta

LEXPIN-5-07: this file is the register of the acts of Malta. The jurisdiction is `mt`. A numbered act's key comes
from the State's own identifier of the act, by the rule below. An act of a series with no year has a name, made by a
rule from that identifier. A code cited by a name has a row.

The default language is Maltese (`mt`): the Constitution, article 74, enacts every law in Maltese and English and
lets the Maltese text prevail in a conflict. The article reads, in part: «every law shall be enacted in both the
Maltese and English languages and, if there is any conflict between the Maltese and the English texts of any law,
the Maltese text shall prevail.» A reference writes the labels that the Maltese text prints (LEXPIN-4-12) and names
no `lang`. A reference to the English text names it with `:en`. The default language of a regulator's Rules is
English (see the codes of the regulators, below).

Malta gives each act an identifier (ELI) on its own site of legislation, and the site lists every identifier in one
file. Each act's page carries the act's type, so the State itself says what sort of act each one is. The list has
21 714 identifiers, of five types:

- an Act (type 1): `eli/act/<year>/<number>`, 2044 of them, of 1922 to 2026;
- a Legal Notice (type 9): `eli/ln/<year>/<number>`, 14 382 of them, of 1959 to 2026;
- a Chapter of the Laws of Malta (type 7): `eli/cap/<number>`, 563 of them. The Constitution (`eli/const`) and the
  Statute Law Revision Act, 2021 (`eli/slra`) have this type too, with a word in place of a number;
- subsidiary legislation (type 8): `eli/sl/<chapter>.<number>`, and `eli/sl/const.<number>` under the Constitution,
  4532 of them;
- a bye-law of a local council (type 5): `eli/lcbl/<council>/<year>/<number>`, 190 of them.

The list and the pages are held in [`mt/registers/eli-identifiers/`](../evidence.md#e-mt-registers-eli-identifiers) (read on 2 December 2026).

An Act and a Legal Notice are numbered by year. Each is a kind, and its key is made like any other numbered key (see
the table of kinds below). A Chapter and a piece of subsidiary legislation have a number but no year. So they are not
kinds: each has a name (see the next section).

A Chapter is not the Act that made it. `eli/cap/406` is the Value Added Tax Act as in force, and `eli/act/1998/23`
is Act XXIII of 1998, which made it. The State gives them two identifiers, so they have two keys: `mt:cap-406` and
`mt:act.1998.23`. A cite of «Cap. 406» names the Chapter.

## The acts named by a rule

A Chapter of the Laws of Malta has no year. The State's identifier has none, and a Chapter's text prints no day for
itself. LEXPIN-4-08: the register names the acts of such a series by a rule made from the State's own identifier,
instead of giving each act a row.

| The State's identifier | The name | What it is |
| --- | --- | --- |
| `eli/cap/<number>` | `mt:cap-<number>` | A Chapter of the Laws of Malta: `eli/cap/406` is `mt:cap-406` |
| `eli/sl/<chapter>.<number>` | `mt:sl-<chapter>-<number>` | Subsidiary legislation under a Chapter: `eli/sl/406.12` is `mt:sl-406-12` |
| `eli/sl/const.<number>` | `mt:sl-const-<number>` | Subsidiary legislation under the Constitution: `eli/sl/const.3` is `mt:sl-const-3` |
| `eli/const` | `mt:const` | The Constitution of Malta |
| `eli/slra` | `mt:slra` | The Statute Law Revision Act, 2021 |

The rule:

- A name is in the register only when the State's list has its identifier. The register holds that list: every
  identifier with no year, 5097 of them (2 with a word, 563 Chapters, 4532 pieces of subsidiary legislation). A name
  that the list does not have is not in the register: `mt:cap-9999` is refused.
- A number in a name has no leading zero. The rule has no exception.
- A name and the State's identifier each give the other, except where the State's list has a slip. The list has
  `eli/sl/601.02`, where every other identifier has no leading zero. The page of that act gives its number as
  «601.2». Its name is `mt:sl-601-2`, and the register maps the name to the identifier as the list has it today. A
  key never copies a slip. When the State corrects its list, only the map changes.
- The list is fetched again each year, and the check reports which identifiers are new or gone.

A Chapter that a text cites but that the State's list no longer holds is read as the Act that made it, from the
State's own data.

The Value Added Tax Act cites «Cap. 341.» beside «the Expenditure Levy Act», and in Maltese «Kap. 341.» beside «Att
dwar Taxxa fuq l-Infiq». The list has no `eli/cap/341`, and each address of it gives the site's home page, so
`mt:cap-341` is refused.

The list does have `eli/act/1990/22`. Its page gives it the Chapter's name in both languages: «XXII of 1990 –
Expenditure Levy Act, 1990» and «XXII tal-1990 – Att tal-1990 dwar Taxxa fuq l-Infiq». The State's data puts the
Chapter between two others. Chapter 340 consolidates one act, Act VIII of 1990, and Act XXV of 1990 made Chapter 342.
Of the 16 Acts between those two, 15 amend or repeal an act. So «Cap. 341.» is `mt:act.1990.22`, the Act as made. Its
text as in force on a day is an edition of it, which the State's site does not serve. Evidence:
[`mt/registers/chapters-no-longer-listed/`](../evidence.md#e-mt-registers-chapters-no-longer-listed).

| Chapter that the list holds no more | The Act that made it | Key |
| --- | --- | --- |
| Cap. 341, the Expenditure Levy Act | `eli/act/1990/22` | `mt:act.1990.22` |

`mt:sl-16` is a dated print of the Civil Code, not the Code. The list has `eli/sl/16`, with no second number, and its
page gives it the title «Civil Code as at 31st December 2010». The Civil Code is `eli/cap/16`, which is `mt:cap-16`.

Some of the acts that the rule names, each with the title that the State's page gives it:

| Key | Act |
| --- | --- |
| `mt:const` | Constitution of Malta |
| `mt:slra` | Statute Law Revision Act, 2021 |
| `mt:cap-12` | Code of Organization and Civil Procedure |
| `mt:cap-16` | Civil Code |
| `mt:cap-406` | Value Added Tax Act |
| `mt:cap-517` | Commissioner for Tax and Customs Act |
| `mt:sl-382-2` | Excise Duty (Goods Imported by Persons Travelling from Third Countries) Regulations |
| `mt:sl-406-12` | Value Added Tax (Adjustments relating to Input Tax on Capital Goods) Regulations |
| `mt:sl-601-2` | Auditor General (Revision of Salary) Order |
| `mt:sl-16` | Civil Code as at 31st December 2010 |

## The codes of the regulators

A regulator's rules are not acts in the State's list. The Malta Financial Services Authority Act lets the Authority
issue and publish Rules (article 16(2)(a)). Each Rule says so: «This Rule is being issued in terms of Article
16(2)(a) of the Act». Neither Rule held prints a number of a Legal Notice or an identifier of the State's list for
itself. So each is a code cited by a name, like the codes of Ireland's regulators.

The two Rules held number themselves with no year: «RULE 3 OF THE MFSA ACT» and «RULE 4 OF THE MFSA ACT». Here a
number with no year is a name, as a Chapter's is. So the key is `mfsa-rule-` followed by the number, under the title
that the Rule prints. Evidence: [`mt/registers/regulator-codes/`](../evidence.md#e-mt-registers-regulator-codes).

Each Rule held is in English, and no Maltese text of either is held. No text of a Rule prevails over another, so its
default language is the language of the text held, English (LEXPIN-5-07). A reference to a Rule writes the labels
that the English text prints and names no `lang`.

| LexPin | Code | Default language |
| --- | --- | --- |
| `mt:mfsa-rule-3` | Rule 3 of the MFSA Act, MFSA FinTech Regulatory Sandbox | English (`en`) |
| `mt:mfsa-rule-4` | Rule 4 of the MFSA Act, Authorisations | English (`en`) |

Each print lists its versions in a revisions log, each with a day. Its edition is the newest day that the log lists
(LEXPIN-4-09). Rule 4 as held lists «1.00 30 June 2021 RULE 4 OF THE MFSA ACT ISSUED» and «1.01 02 July 2021
CORRECTED TYPOGRAPHICAL ERRORS»: it is `mt:mfsa-rule-4@2021-07-02`. Rule 3 as held lists «1.00 22 JULY 2020 RULE 3
OF THE MFSA ACT ISSUED» and «2.00 13 MARCH 2023 UPDATED WITH VARIOUS CHANGES»: it is `mt:mfsa-rule-3@2023-03-13`.
Each Rule's text as first issued is `@orig`, and neither of those texts is held.

## How a text prints a cite

A Maltese text prints a cite in English or in Maltese. Upper or lower case does not matter, only the form.

- An Act, by a Roman numeral and its year: «Act III of 2026», «ACT XXIII of 1998»; in Maltese «Att III tal-2026»,
  «L-ATT XXIII tal-1998». The State's identifier has the number in digits: `mt:act.2026.3`, `mt:act.1998.23`.
- A Legal Notice: «Legal Notice 88 of 2025», «L.N. 89 of 2012»; in Maltese «Avviż Legali 88 tal-2025»,
  «A.L. 89 tal-2012». That is `mt:ln.2025.88` and `mt:ln.2012.89`.
- A Chapter, by the short word: «Cap. 12.» beside the line that names it, and «CAP. 406.» at the head of a page; in
  Maltese «Kap. 517.». Or in the long form, with the words «of the Laws of Malta» after it: «Cap. 319 of the Laws of
  Malta», and «Chapter 451 of the ... Laws of Malta» (there the head of a page falls between the words).
- Subsidiary legislation: «S.L.406.12»; in Maltese «L.S.406.12». A text can print a leading zero that the State's
  identifier does not have: «S.L. 382.02.» is `eli/sl/382.2`, so it is `mt:sl-382-2`.

The word «Chapter» with a number alone gives no key. The Value Added Tax Act prints «Chapter 6 of Title XII of
Council Directive 2006/112/EC» and «0602.90.30.00 in Chapter 6.», both chapters of other texts. The head of a
Chapter's own text («CHAPTER 406», «KAPITOLU 406») is read by its place, not as a cite. No text held prints the long
form in Maltese, so the register states no Maltese long form.

Two sorts of print are not read as a cite. One is the list at the head of a Chapter: «as amended by Legal
Notices 17, 21, 22, 28 ... of 1999». The other is a note in the margin, such as «III.2026.56.».

An act cites its own places as «article 20(2)(b)» and «paragraph (c) of sub-article (6)»; in Maltese
«artikolu 20(2)(b)» and «paragrafu (ċ) tas-subartikolu (6)». For the article, the sub-article and the paragraph, a
reference writes `art_20/par_2/pnt_b`. A sub-paragraph («sub-paragraph (i)») adds one more `pnt`.

The two texts of an act do not always letter a point the same way: where the English text prints `(c)`, the Maltese
text prints `(ċ)`. The label is the default text's, so it is `c-dot` whichever text is read. In the Value Added Tax
Act no other letter of a point differs.

| The English text prints | The Maltese text prints | The label |
| --- | --- | --- |
| `(c)` | `(ċ)` | `c-dot` |

## What has no key yet

One thing has no key yet, and one is outside version 0 of LexPin.

- Outside version 0: a bye-law of a local council (`eli/lcbl/<council>/<year>/<number>`, 190 identifiers; one is
  «18/1/2004 - Control of Pigeons (Floriana Local Council) Bye-Laws, 2004»). The acts of towns and other local
  authorities are outside version 0 (LexPin v0, clause 1), so the register gives these identifiers no key. The list
  on disk keeps them as the State serves them.
- One identifier of the State's list with a year of two digits: `eli/ln/16/280`. No address of it carries the act's
  data. A century is never guessed, so it is not read as a Legal Notice of 2016.

The second check counts every single cite of an act in the two texts of the Value Added Tax Act. It found 422 in
English (8 of an Act, 204 of a Legal Notice, 208 of a Chapter, 2 of subsidiary legislation) and 433 in Maltese (11,
208, 212, 2). Of the cites of a Chapter, 160 in English and 164 in Maltese are the head of a page, which prints the
Chapter's own number.

Each cite gives a key. Each key of a name is in the State's list, except «Cap. 341.», which is read as the Act that
made it (above). A count is not a guard, and this one read one Chapter in two languages: a new Maltese text can show a
name with no key.

## The kinds

| Kind | Act | The key from the State's identifier |
| --- | --- | --- |
| `act` | Act | `eli/act/1998/23` → `mt:act.1998.23`; `eli/act/2026/3` → `mt:act.2026.3` |
| `ln` | Legal Notice | `eli/ln/2012/89` → `mt:ln.2012.89`; `eli/ln/2026/75` → `mt:ln.2026.75` |

A new kind is put at the end of this table.

## Worked examples

| Citation | LexPin |
| --- | --- |
| Value Added Tax Act (Cap. 406), article 9(1)(c), in the Maltese text: «(ċ)» | `mt:cap-406@2026-04-01/art_9/par_1/pnt_c-dot` |
| The same place, in the English text, which prints «(c)» | `mt:cap-406@2026-04-01:en/art_9/par_1/pnt_c-dot` |
| article 20(2)(b) of the Value Added Tax Act | `mt:cap-406@2026-04-01/art_20/par_2/pnt_b` |
| ACT XXIII of 1998 | `mt:act.1998.23` |
| Act III of 2026 | `mt:act.2026.3` |
| L.N. 89 of 2012 (A.L. 89 tal-2012) | `mt:ln.2012.89` |
| S.L. 382.02. | `mt:sl-382-2` |
| S.L.406.12 | `mt:sl-406-12` |
| Cap. 12. | `mt:cap-12` |
| Constitution of Malta, article 74 | `mt:const@orig/art_74` |
| Cap. 341., the Expenditure Levy Act, which the State's list holds no more | `mt:act.1990.22` |

A citation of a whole act gives the act's key. The key names the act and no one text of it, so it is no reference
until a reader names the edition (LEXPIN-4-01).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 2 December 2026 | First text. Malta's own site of legislation gives each act an identifier and a type, and lists every identifier. Two kinds, for the two types that the State numbers by year: `act` and `ln`. A Chapter of the Laws of Malta and a piece of subsidiary legislation have a number and no year. Each is named by a rule from the State's identifier (`mt:cap-406`, `mt:sl-406-12`), and the register holds the State's list of those identifiers, 5097 of them. A name that the list does not have is not in the register. A key never copies a slip of the list (`mt:sl-601-2`). The default language is Maltese, by the Constitution, article 74. The label of a point is the Maltese text's (`c-dot` where the English text prints `(c)`). Three things with no key yet. |
| v0 working draft | 2 December 2026 | The acts of towns and other local authorities are outside version 0 of LexPin (LexPin v0, clause 1). A bye-law of a local council is outside version 0, not open: the register gives its identifiers no key, and the list on disk keeps them. Two things have no key yet: the identifier with a year of two digits, and one cited Chapter that the State's list does not have. |
| v0 working draft | 4 December 2026 | A Chapter that a text cites and that the State's list holds no more is read by the Act that made it, from the State's own data. So «Cap. 341.», the Expenditure Levy Act, is `mt:act.1990.22` (Act XXII of 1990). `mt:cap-341` stays refused. Malta has no open name. |
| v0 working draft | 5 December 2026 | Every worked example of a place names its edition (LexPin v0, LEXPIN-4-01). The examples name the Value Added Tax Act as amended by its last act, Legal Notice 86 of 2026, whose title prints «01.04.2026» (`@2026-04-01`; its record: [`mt/tax-code/vat-act-cap-406/source/ln-2026-86.meta.txt`](../evidence.md#e-mt-tax-code-vat-act-cap-406-source-ln-2026-86-meta-txt)). They name article 74 of the Constitution as first published (`@orig`: the print marks no amendment of it). The seven rows that cite a whole act give its key, which is no reference. |
| v0 working draft | 10 December 2026 | The codes of the regulators: the Rules that the Malta Financial Services Authority issues under its Act, numbered with no year, are codes cited by a name, `mt:mfsa-rule-3` and `mt:mfsa-rule-4` ([`mt/registers/regulator-codes/`](../evidence.md#e-mt-registers-regulator-codes)). |
| v0 working draft | 12 December 2026 | Rule 3 of the MFSA Act as held is `mt:mfsa-rule-3@2023-03-13`, not `@2020-07-22`. Its revisions log lists a second version, «2.00 13 MARCH 2023», and the edition is the newest day it lists. The default language of the two Rules is English (`en`), the language of the texts held: no Maltese text of them is held. The opening says that a code cited by a name has a row. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
