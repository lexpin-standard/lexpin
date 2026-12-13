# LexPin register: Ireland (`ie`)

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Ireland

LEXPIN-5-07: this file is the register of the acts of Ireland. The jurisdiction is `ie`. A numbered act's key comes
from its official number, by the rule below. A code cited by a name has a row.

The default language is English (`en`) for an act that was made in English, and Irish (`ga`) for an act that was made
in both languages. A reference writes the labels that the act's default text prints (LEXPIN-4-12). It names no `lang`
for that text.

Ireland has two official languages (the Constitution, Article 8: Irish is the first, English the second). The
Constitution lets the Irish text prevail for a law enrolled in both languages. Article 25.4.6° says: «In case of
conflict between the texts of a law enrolled under this section in both the official languages, the text in the
national language shall prevail.» A law signed in one language has only that text enrolled. The text in the other
language is «an official translation» (Article 25.4.4°).

So the default language is a fact of each act, and the State's own record of the act states it (LEXPIN-5-07). The
section "The default language of each act" gives the record of each act named here. An act with no record keeps
English, the language of its text held. The Irish text of an act made in English is named with `:ga`, and the English
text of an act made in both languages is named with `:en`.

| Kind | Act | The key from its official number |
| --- | --- | --- |
| `act` | Public Act (of the Oireachtas; and a statute of before 1922 that the Irish Statute Book holds, by its chapter) | Number 31 of 2010 → `ie:act.2010.31` |
| `prv` | Private Act | Number 1 (Private) of 2000 → `ie:prv.2000.1` |
| `ca` | Constitutional Amendment (an Act that amends the Constitution; its number is the amendment's) | Twenty-seventh Amendment of the Constitution Act 2004 → `ie:ca.2004.27` (the name prints the number as a word) |
| `si` | Statutory Instrument (1948 to date) | S.I. No. 110 of 2016 → `ie:si.2016.110` |
| `sro` | Statutory Rules, Orders and Regulations (1922 to 1947) | STATUTORY RULES AND ORDERS. 1947. No. 1. → `ie:sro.1947.1` |

Each example is an act that an Irish text held prints with that number. The number comes first in the citation and
the year second. Like every numbered key, the key puts the year second, right after the kind.

Ireland's own list of its types of act is the standard of Ireland's ELI, the identifier the State gives each act. The
standard is the "European Legislation Identifier (ELI) Uniform Resource Identifier (URI) Standard for the electronic
Irish Statute Book (eISB)", dated 19/July/2019. It is held, with the head of one act of each numbered type as the eISB
serves it ([`ie/registers/eli-act-types/`](../evidence.md#e-ie-registers-eli-act-types)). A kind takes the value that the standard's table gives
the type: a Public Act is `act`, a Statutory Instrument is `si`.

The table calls the number the «Number of Act or SI or Cons. amendment». An identifier has the year, the type and the
number, in that order. The Value-Added Tax Consolidation Act 2010 is `/eli/2010/act/31`, and its key is
`ie:act.2010.31`.

The number of one act is printed in more than one form, and each form gives the same key. The year of the key is the
year of the number.

- A Public Act prints «Number 31 of 2010» at its own head. An Act cites another as «(No. 22 of 1972)» after its short
  title. A note of a revised Act cites one as «Finance Act 2011 (6/2011)».
- A Private Act has a number sequence of its own and says so: «Number 1 (Private) of 2000».
- An Act that amends the Constitution prints no number of the year. Its number is the amendment's, a word in its
  name. The State's identifier writes it as a number (`/eli/2004/ca/27`).
- A Statutory Instrument is «S.I. No. 110 of 2016» where an Act cites it, and «S.I. No. 110/2016» at the head of its
  own page.
- The kind of an instrument follows its year, as the standard gives the years: `sro` from 1922 to 1947, `si` from 1948.
- A statute of before 1922 is cited by its regnal year and chapter: «Customs Consolidation Act 1876 ... (39 & 40
  Vict.) c. 36». The eISB serves it under the type `act`, the calendar year of its short title and the chapter number:
  `/eli/1876/act/36` (its page prints «CHAPTER XXXVI.»). So its key is `ie:act.1876.36`.

The standard has six values. Five are the kinds above. One is no numbered act: the Constitution (`cons`; it is a
code cited by a name, `ie:cons`). None is open.

The second check counts every form in which an Irish text held cites a numbered act or document. On 1 December 2026
it read two texts, the Value-Added Tax Consolidation Act 2010 and the Constitution. On 4 December 2026 it read every
text held for Ireland (57 files in every format, and 2 PDFs). It also counted more forms of a number: «S.I. No.
19/2023», a Private Act («No. 4 (Private)») and a statute of before 1922 in a table («34 & 35 Vict. c. 109»).

Each form the check found is of a kind above, names an act of the European Union, or is a Tax and Duty Manual of the
Revenue Commissioners, named by a rule (below). So no name is known to be without a kind.

Two names are outside version 0. They are Orders of before 1922 that the Local Government Act 2001 revokes by «Year
and Number»: «1898 No. 1120 Local Government (Application of Enactments) Order, 1898» and «1899 No. 44». Their
numbers are of the United Kingdom's series of Statutory Rules and Orders. The Statute Book holds such rules and orders
from 1922 only, and the United Kingdom's publisher has no page for either. The Law Reform Commission writes «There is
no access to the texts of the two orders» ([`ie/registers/pre-1922-orders/`](../evidence.md#e-ie-registers-pre-1922-orders)). No publisher serves
them, so no key can name them.

Two things are not reached, and no text held cites either. One is a statute of a year in which Parliament sat in two
sessions, where one chapter number can occur twice. The other is a judgment of a court. A new Irish text can show a
name with no kind.

Codes cited by a name:

An act with no official number has a row by its name. The Constitution is `ie:cons`. `cons` is the value that the
State's own list gives it, and the title is the one its text prints («CONSTITUTION OF IRELAND»). The text held is
the English text as the eISB serves it, «a copy of the text enrolled on 13 November, 2019»: its edition is
`2019-11-13`.

The Constitution cites its own places as «Article 15.5.2°»: the Article, its section, the subsection. A reference
writes them as `art_15/par_5/pnt_2`. Where the English and the Irish text of the Constitution differ, the Irish text
prevails (Article 25.5.4°). So the default language of the Constitution is Irish, and a reference to the English text
held names it: `ie:cons@2019-11-13:en`.

Each House of the Oireachtas makes its own rules: «Each House shall make its own rules and standing orders» (Article
15.10). Its Standing Orders have no number, and a text cites them by their name: «the Standing Orders of either House
of the Oireachtas». So each set is a code cited by a name. Its key is the House and «so»: `ie:dail-so` and
`ie:seanad-so`, each under the title its print gives ([`ie/registers/standing-orders/`](../evidence.md#e-ie-registers-standing-orders)).

Each print names itself by a year only, and lists the days on which its orders were passed and amended. The edition
is the newest of those days (LEXPIN-4-09). So the Dáil's print of 2024 is `ie:dail-so@2024-07-10`, the Seanad's
print of 2025 is `ie:seanad-so@2023-02-02` (the newest day that print lists).

A Standing Order cites another as «Standing Order 130(5)(a)». A reference writes the order, its paragraph and its
subparagraph as it writes an Act's section, subsection and paragraph: `art_130/par_5/pnt_a`. The Houses print the
Irish and the English text together, and name the file in English. No law makes one text prevail, and a place has the
same numbers and letters in both. So the default language is English (`en`).

A regulator's code or standard is not an act of the State's journal
([`ie/registers/regulator-codes/`](../evidence.md#e-ie-registers-regulator-codes)). The Central Bank of Ireland issues a code under section 50 of
the Central Bank Reform Act 2010. The code has no number and no short name, and its text names itself «Fitness and
Probity Standards». So its key is the title in small letters, the words joined by a hyphen:
`ie:fitness-and-probity-standards`.

The Financial Reporting Council Limited (FRC) is the body that the Minister prescribed to issue the statements of
accounting standards for Irish companies (S.I. No. 84 of 2018). It numbers its standards with no year: «FRS 102». So
the key is the short name in small letters, `ie:frs-102`, as with Portugal's `pt:ncrf-27`. The FRC lists six, FRS 100
to FRS 105.

These texts state a version by a month only: the Central Bank's «November 2025», FRS 102's «September 2024».
LEXPIN-4-09 names an edition by a day, so no reference to them can be written yet.

The Irish Auditing and Accounting Supervisory Authority (IAASA) adopts the auditing standards for statutory audits in
Ireland. Each is numbered with no year: «ISA (Ireland) 700». So the key is the short name in small letters, with no
«(Ireland)», since the jurisdiction already says it: `ie:isa-700`, `ie:isa-250a`, `ie:isqm-1`. IAASA's list holds 40
standards ([`ie/registers/regulator-codes/`](../evidence.md#e-ie-registers-regulator-codes)), and the register holds a row for each.

IAASA's guidelines to the recognised accountancy bodies have no number and no short name. Each title names the
function it is for: «Guidelines for the Recognised Accountancy Bodies when performing the Quality Assurance function».
So the key is `iaasa-guidelines-` and that function: `ie:iaasa-guidelines-quality-assurance`. Its text states the day
it applies from, «These guidelines apply from 1 January 2023 to all RABs», and no day of its own version.

| Key | Code |
| --- | --- |
| `ie:cons` | Constitution of Ireland |
| `ie:dail-so` | Dáil Éireann Standing Orders relative to Public Business |
| `ie:seanad-so` | Seanad Éireann Standing Orders relative to Public Business |
| `ie:fitness-and-probity-standards` | Fitness and Probity Standards |
| `ie:frs-100` | FRS 100 Application of Financial Reporting Requirements |
| `ie:frs-101` | FRS 101 Reduced Disclosure Framework |
| `ie:frs-102` | FRS 102 The Financial Reporting Standard applicable in the UK and Republic of Ireland |
| `ie:frs-103` | FRS 103 Insurance Contracts |
| `ie:frs-104` | FRS 104 Interim Financial Reporting |
| `ie:frs-105` | FRS 105 The Financial Reporting Standard applicable to the Micro-entities Regime |
| `ie:iaasa-guidelines-quality-assurance` | Guidelines for the Recognised Accountancy Bodies when performing the Quality Assurance function in respect of Statutory Auditors and Audit Firms |
| `ie:isqm-1` | ISQM (Ireland) 1: Quality Management for Firms that Perform Audits or Reviews of Financial Statements, or Other Assurance or Related Services Engagements |
| `ie:isqm-2` | ISQM (Ireland) 2: Engagement Quality Reviews |
| `ie:isa-200` | ISA (Ireland) 200: Overall Objectives of the Independent Auditor and the Conduct of an Audit in Accordance with International Standards on Auditing (Ireland) |
| `ie:isa-210` | ISA (Ireland) 210: Agreeing the Terms of Audit Engagements |
| `ie:isa-220` | ISA (Ireland) 220: Quality Management for an Audit of Financial Statements |
| `ie:isa-230` | ISA (Ireland) 230: Audit Documentation |
| `ie:isa-240` | ISA (Ireland) 240: The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements |
| `ie:isa-250a` | ISA (Ireland) 250A: Consideration of Laws and Regulations in an Audit of Financial Statements |
| `ie:isa-250b` | ISA (Ireland) 250B: The Auditor’s Statutory Right and Duty to Report to Regulators of Public Interest Entities and Regulators of Other Entities in the Financial Sector |
| `ie:isa-260` | ISA (Ireland) 260: Communication with Those Charged with Governance |
| `ie:isa-265` | ISA (Ireland) 265: Communicating Deficiencies in Internal Control to Those Charged with Governance and Management |
| `ie:isa-300` | ISA (Ireland) 300: Planning an Audit of Financial Statements |
| `ie:isa-315` | ISA (Ireland) 315: Identifying and Assessing the Risks of Material Misstatement |
| `ie:isa-320` | ISA (Ireland) 320: Materiality in Planning and Performing an Audit |
| `ie:isa-330` | ISA (Ireland) 330: The Auditor’s Responses to Assessed Risks |
| `ie:isa-402` | ISA (Ireland) 402: Audit Considerations Relating to an Entity Using a Service Organization |
| `ie:isa-450` | ISA (Ireland) 450: Evaluation of Misstatements Identified during the Audit |
| `ie:isa-500` | ISA (Ireland) 500: Audit Evidence |
| `ie:isa-501` | ISA (Ireland) 501: Audit Evidence – Specific Considerations for Selected Items |
| `ie:isa-505` | ISA (Ireland) 505: External Confirmations |
| `ie:isa-510` | ISA (Ireland) 510: Initial Audit Engagements – Opening Balances |
| `ie:isa-520` | ISA (Ireland) 520: Analytical Procedures |
| `ie:isa-530` | ISA (Ireland) 530: Audit Sampling |
| `ie:isa-540` | ISA (Ireland) 540: Auditing Accounting Estimates and Related Disclosures |
| `ie:isa-550` | ISA (Ireland) 550: Related Parties |
| `ie:isa-560` | ISA (Ireland) 560: Subsequent Events |
| `ie:isa-570` | ISA (Ireland) 570: Going Concern |
| `ie:isa-580` | ISA (Ireland) 580: Written Representations |
| `ie:isa-600` | ISA (Ireland) 600: Special Considerations – Audits of Group Financial Statements (Including the Work of Component Auditors) |
| `ie:isa-610` | ISA (Ireland) 610: Using the Work of Internal Auditors |
| `ie:isa-620` | ISA (Ireland) 620: Using the Work of An Auditor’s Expert |
| `ie:isa-700` | ISA (Ireland) 700: Forming an Opinion and Reporting on Financial Statements |
| `ie:isa-701` | ISA (Ireland) 701: Communicating Key Audit Matters in the Independent Auditor’s Report |
| `ie:isa-705` | ISA (Ireland) 705: Modifications to the Opinion in the Independent Auditor’s Report |
| `ie:isa-706` | ISA (Ireland) 706: Emphasis of Matter Paragraphs and Other Matter Paragraphs in the Independent Auditor’s Report |
| `ie:isa-710` | ISA (Ireland) 710: Comparative Information – Corresponding Figures and Comparative Financial Statements |
| `ie:isa-720` | ISA (Ireland) 720: The Auditor’s Responsibilities Relating to Other Information |
| `ie:isa-800` | ISA (Ireland) 800: Special Considerations – Audits of Financial Statements Prepared in Accordance with Special Purpose Frameworks |
| `ie:isa-805` | ISA (Ireland) 805: Special Considerations – Audits of Single Financial Statements and Specific Elements, Accounts or Items of a Financial Statement |
| `ie:isqc-1` | ISQC (Ireland) 1: Quality Control for Firms that Perform Audits and Reviews of Financial Statements, and Other Assurance and Related Services Engagements |

An Act cites its own places as «section 46(1)(b)»: the section, the subsection, the paragraph. A reference writes
`art_46/par_1/pnt_b`. A section with no subsection has its paragraphs straight under it: «section 3(a)» is
`art_3/pnt_a`. An Act cites a place of a Schedule as «paragraph 8 of Schedule 2»: the Schedule is `anx_2` and its
paragraph is `par_8`. The word that names the kind of unit is not part of the label (LEXPIN-4-12).

Worked examples:

| Citation | LexPin |
| --- | --- |
| Value-Added Tax Consolidation Act 2010, section 46(1)(b) | `ie:act.2010.31@2026-01-01/art_46/par_1/pnt_b` |
| Value-Added Tax Consolidation Act 2010, section 3(a) | `ie:act.2010.31@2026-01-01/art_3/pnt_a` |
| Value-Added Tax Consolidation Act 2010, Schedule 2, paragraph 9 | `ie:act.2010.31@2026-01-01/anx_2/par_9` |
| S.I. No. 110 of 2016 (the Finance (Tax Appeals) Act 2015 (Commencement) Order 2016), its provision 2 | `ie:si.2016.110@orig/art_2` |
| Twenty-seventh Amendment of the Constitution Act 2004, section 1, in the English text | `ie:ca.2004.27@orig:en/art_1` |
| Customs Consolidation Act 1876 (39 & 40 Vict. c. 36) | `ie:act.1876.36` |
| Constitution of Ireland, Article 15.2.1°, the English text of the text enrolled on 13 November 2019 | `ie:cons@2019-11-13:en/art_15/par_2/pnt_1` |
| «Standing Order 130(5)(a)» of the Dáil's Standing Orders of 2024 | `ie:dail-so@2024-07-10/art_130/par_5/pnt_a` |

A citation of a whole act gives the act's key. The key names the act and no one text of it, so it is not a reference
until a reader names the edition (LEXPIN-4-01).

## The manuals named by a rule

The Revenue Commissioners' guidelines are their Tax and Duty Manuals. The Value-Added Tax Consolidation Act 2010
speaks of the «general guidelines» they issue. Revenue numbers its manuals of income tax, capital gains tax and
corporation tax by the Part of the Taxes Consolidation Act 1997 that they deal with. Its index pages print the number
as `Part 38-02-01`. A manual has no year.

LEXPIN-4-08: the register names each numbered manual by a rule made from Revenue's own number, in place of a row for
each, as it names Malta's Chapters.

| Revenue's number | The name | What it is |
| --- | --- | --- |
| `Part <number>` | `ie:tdm-<number>` | A numbered Tax and Duty Manual: `Part 38-02-01` is `ie:tdm-38-02-01`, `Part 37-00-36A` is `ie:tdm-37-00-36a` |

The rule:

- A name is in the register only when Revenue's list has its number. The register holds that list
  ([`ie/registers/revenue-manuals/manuals.json`](../evidence.md#e-ie-registers-revenue-manuals-manuals-json)): 730 numbered manuals, each with its title and its
  file. A name that the list does not have is not in the register: `ie:tdm-99-99-99` is refused.
- The name writes Revenue's number in small letters. No two numbers of the list give one name.
- A manual with no number is a code cited by a name. The manuals of VAT, customs, stamp duty and Revenue's other
  areas print a title only. Such a manual's key is its title in small letters, the words joined by a hyphen. It gets
  a row of its own when a text cites it.
- The list is fetched again each year, and the check says which numbers are new or gone.

## The default language of each act

The default language of an act is the language in which the act was made, as the State's own record of the act says
(LEXPIN-5-07). The public data service of the Houses of the Oireachtas gives a language to each text of a Bill and
of an Act. The language is `eng`, `gle`, or `mul` for one file in both languages.

The Irish text of an Act that was made in English prints «[An tiontú oifigiúil]» under its title. The Irish text of
the Constitution has those words where the English text has «an official translation». The records are held
([`ie/registers/language-of-enactment/`](../evidence.md#e-ie-registers-language-of-enactment), read on 2 December 2026). Once the register states an
act's default language, it does not change.

| Act | LexPin | Default language | The State's record |
| --- | --- | --- | --- |
| Constitution of Ireland | `ie:cons` | Irish (`ga`) | The Constitution's own rule for itself, Article 25.5.4°: «In case of conflict between the texts of any copy of this Constitution enrolled under this section, the text in the national language shall prevail.» |
| Twenty-seventh Amendment of the Constitution Act 2004 | `ie:ca.2004.27` | Irish (`ga`) | Made in both languages: the Act is one file in both (`mul`), the Irish title first, and it prints no «[An tiontú oifigiúil]» |
| Value-Added Tax Consolidation Act 2010 | `ie:act.2010.31` | English (`en`) | Made in English: the Bill «As passed by both Houses of the Oireachtas» is one text, `eng`, and the Irish file of the Act prints «[An tiontú oifigiúil]» |
| The Trinity College, Dublin (Charters and Letters Patent Amendment) Act, 2000 | `ie:prv.2000.1` | English (`en`) | Made in English: each Irish file of the Act prints «[An tiontú oifigiúil]» |
| Customs Consolidation Act 1876 | `ie:act.1876.36` | English (`en`) | No record: a statute of before the State. The text held is English |

A statutory instrument (`si`, `sro`) has no record: Article 25.4 is for a Bill that the President signs. The text
held of each is in English, so its default language is English.

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 1 December 2026 | First text. Five kinds, each named by its value in Ireland's own list of its types of act (the standard of Ireland's ELI). Each kind has an example, an act that a text held prints with its number. Also: the printed forms of one number; the kind of an instrument by its year; a statute of before 1922 by its year and chapter. The Constitution as a code cited by a name, `ie:cons`. Six worked examples. |
| v0 working draft | 1 December 2026 | A Schedule: «Schedule 2» is `anx_2`, as LEXPIN-4-12 now says in words (the word that names the kind of unit is not part of the label). A seventh worked example, Schedule 2, paragraph 9. |
| v0 working draft | 2 December 2026 | The default language is a fact of each act. The Constitution lets the Irish text prevail for a law enrolled in both languages. The State's own records say in which language each act named here was made. The Constitution and the Twenty-seventh Amendment of the Constitution Act 2004 have the default language Irish (`ga`). A reference to the English text held names it with `:en` (two worked examples change). The Value-Added Tax Consolidation Act 2010 and the private Act of 2000 were made in English and keep `en`. A new section gives the record of each act. |
| v0 working draft | 2 December 2026 | The Standing Orders of the two Houses are codes cited by a name, `ie:dail-so` and `ie:seanad-so`. Each edition is the newest day its print lists. What is not an act of a journal is keyed by a kind named after the body that numbers it, or by a code cited by a name. The facts: [`ie/registers/standing-orders/`](../evidence.md#e-ie-registers-standing-orders). |
| v0 working draft | 2 December 2026 | The Central Bank's code and the FRC's accounting standards are codes cited by a name. The code is `ie:fitness-and-probity-standards`, the title in small letters, since the text has no short name. The standards are `ie:frs-100` to `ie:frs-105`, the short name, as `pt:ncrf-27`. Their texts state a version by a month only, so no edition of them is named yet. The facts: [`ie/registers/regulator-codes/`](../evidence.md#e-ie-registers-regulator-codes). |
| v0 working draft | 2 December 2026 | IAASA's auditing standards are codes cited by a name, one row for each of the 40 on its list. Their key is the short name with no «(Ireland)»: `ie:isa-700`. IAASA's guidelines to the recognised accountancy bodies are codes cited by a name too, keyed by the function the title names: `ie:iaasa-guidelines-quality-assurance`. The facts: [`ie/registers/regulator-codes/`](../evidence.md#e-ie-registers-regulator-codes). |
| v0 working draft | 2 December 2026 | The Revenue Commissioners' numbered Tax and Duty Manuals are named by a rule from Revenue's own number (`ie:tdm-38-02-01`). The register holds Revenue's list of them (730). A manual with no number is a code cited by a name. With this change, every body of Ireland's census is covered. The facts: [`ie/registers/revenue-manuals/`](../evidence.md#e-ie-registers-revenue-manuals). |
| v0 working draft | 4 December 2026 | The count of the cited forms read every text held for Ireland (57 files and 2 PDFs), and counted more forms of a number. No name is without a kind. Two Orders of before 1922 that the Local Government Act 2001 revokes («1898 No. 1120», «1899 No. 44») are outside version 0, because no official publisher serves their text. |
| v0 working draft | 5 December 2026 | Every worked example of a place names its edition (LexPin v0, LEXPIN-4-01). The examples of the Value-Added Tax Consolidation Act 2010 name the Revised Act «Updated to 1 January 2026» (`@2026-01-01`). Those of S.I. No. 110 of 2016 and the Twenty-seventh Amendment of the Constitution Act 2004 name the text as first published (`@orig`, `@orig:en`). The Customs Consolidation Act 1876, cited whole, gives its key, which is not a reference. A standard that states only a month has no reference yet. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
