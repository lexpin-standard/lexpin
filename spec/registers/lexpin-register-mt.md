# LexPin register: Malta (`mt`)

**Version:** v0 working draft, 19 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Malta

LEXPIN-5-07: this file is the register of the acts of Malta. The jurisdiction is `mt`. A numbered act's key comes
from the State's own identifier of the act, by the rule below. An act of a series with no year has a name, made by a
rule from that identifier. A code cited by a name has a row, and so has a guideline of the Commissioner for Tax and
Customs.

The default language is Maltese (`mt`): the Constitution, article 74, enacts every law in Maltese and English and
lets the Maltese text prevail in a conflict. The article reads, in part: «every law shall be enacted in both the
Maltese and English languages and, if there is any conflict between the Maltese and the English texts of any law,
the Maltese text shall prevail.» A reference writes the labels that the Maltese text prints (LEXPIN-4-12) and names
no `lang`. A reference to the English text names it with `:en`. The default language of a regulator's codes is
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
issue and publish Rules (article 16(2)(a)). Rules 3, 4 and 5 say so: «This Rule is being issued in terms of Article
16(2)(a) of the Act». Rules 1 and 2 say it in their own words: «The Foreign Currency Lending Rule ('the Rule') issued
under the MFSA Act is being implemented pursuant to Article 16(2)(a) of the Act», and «The US Dollar Funding Rule
(‘the Rule’) issued under the MFSA Act [CAP 330] is being implemented pursuant to Article 16(2)(a) of the Act». No Rule
held prints a number of a Legal Notice or an identifier of the State's list for itself. So each is a code cited by a
name, like the codes of Ireland's regulators.

The Rules held number themselves: «MFSA RULE 1 of 2012», «MFSA RULE 2 of 2012», «RULE 3 OF THE MFSA ACT», «RULE 4 OF
THE MFSA ACT» and «RULE 5 OF THE MFSA ACT». The Authority's own page of its Act lists them in one series with no year:
«MFSA Rule 1 - Foreign Currency Lending Rule», «MFSA Rule 2 - US Dollar Funding», «MFSA Rule 3 - FinTech Regulatory
Sandbox», «MFSA Rule 4 - Authorisations», «MFSA Rule 5 - Pan-European Personal Pension Product». So «of 2012» is not
part of the name. Here a number with no year is a name, as a Chapter's is. So the key is `mfsa-rule-` followed by the
number, under the title that the Rule prints, with no year. Evidence: [`mt/registers/regulator-codes/`](../evidence.md#e-mt-registers-regulator-codes).

Each Rule held is in English, and no Maltese text of any is held. No text of a Rule prevails over another, so its
default language is the language of the text held, English (LEXPIN-5-07). A reference to a Rule writes the labels
that the English text prints and names no `lang`.

| LexPin | Code | Default language |
| --- | --- | --- |
| `mt:mfsa-rule-1` | MFSA Rule 1, Foreign Currency Lending | English (`en`) |
| `mt:mfsa-rule-2` | MFSA Rule 2, US Dollar Funding | English (`en`) |
| `mt:mfsa-rule-3` | Rule 3 of the MFSA Act, MFSA FinTech Regulatory Sandbox | English (`en`) |
| `mt:mfsa-rule-4` | Rule 4 of the MFSA Act, Authorisations | English (`en`) |
| `mt:mfsa-rule-5` | Rule 5 of the MFSA Act, Pan-European Personal Pension Product | English (`en`) |

Rules 3, 4 and 5 list their versions in a revisions log, each with a day. The edition of each is the newest day that
the log lists (LEXPIN-4-09). Rule 4 as held lists «1.00 30 June 2021 RULE 4 OF THE MFSA ACT ISSUED» and «1.01 02 July 2021
CORRECTED TYPOGRAPHICAL ERRORS»: it is `mt:mfsa-rule-4@2021-07-02`. Rule 3 as held lists «1.00 22 JULY 2020 RULE 3
OF THE MFSA ACT ISSUED» and «2.00 13 MARCH 2023 UPDATED WITH VARIOUS CHANGES»: it is `mt:mfsa-rule-3@2023-03-13`.
Rule 5 as held lists one version, «1.00 13 JULY 2022 RULE 5 OF THE MFSA ACT ISSUED»: it is the text as first issued,
`mt:mfsa-rule-5@orig`. Rules 1 and 2 print no revisions log; each page foot prints its days. Rule 2's prints «Date of
Issue: 21st December 2012» and no other day: it is `mt:mfsa-rule-2@orig`. Rule 1's prints «Date of Issue: 14th
December 2012» and «Date of Last Revision: 11th March 2014», and its text cites «the Financial Conglomerates
Regulations [L.N. 182 of 2013]», a text of a later year than its first issue: it is `mt:mfsa-rule-1@2014-03-11`. The
first texts of Rules 1, 3 and 4 are their `@orig`, and none of them is held.

The first day of each (LEXPIN-5-03). Rules 1 and 2 each say «This Rule shall come into force on 1st January 2013.»: the
first day of each `@orig` is 1 January 2013, not its Date of Issue. Rule 1 as held prints no day from which its
revision applies, so the first day of `mt:mfsa-rule-1@2014-03-11` is the day it states, 11 March 2014. Rule 5 says
«This Rule will be applicable from the date of publication.» The Authority's circular of the Rule prints «13 July
2022» for itself, and no other day, and says «The MFSA Rule on the Pan European Personal Pension Product will be
published on the MFSA website together with this circular and will come into force on the date of publication of the
said circular.» So the first day of `mt:mfsa-rule-5@orig` is 13 July 2022: the day the circular prints for itself,
taken as its publication day because it states no other. A second, weaker witness: the addresses of the Rule and of
the circular sit in the Authority's upload folder of 2022/07.

The Central Bank of Malta issues directives under its Act, which defines one: «''directive'' means a directive issued
by the Bank under this Act». No directive held prints a number of a Legal Notice or an identifier of the State's list
for itself. Its head prints a number with no year: «DIRECTIVE NO 2», «DIRECTIVE NO. 6», «DIRECTIVE No. 14». The Bank cites its directives
the same way: «CBM Directive No. 13», «Central Bank of Malta Directive No. 12». The «Ref» line under the title is not
a number of its own. It has three forms, «Ref: CBM 01/2018», «Ref: CBM 02» and «Ref: CBM/05», Directives No 6 and No
20 both print «Ref: CBM/23», and four directives print none. So the number with no year is the directive's name. The
Bank prints «CBM» for itself, so the key is `cbm-directive-` followed by the number, as the Authority's is `mfsa-rule-`.
Evidence: [`mt/registers/regulator-codes/`](../evidence.md#e-mt-registers-regulator-codes).

The Act lets the Bank issue a directive in English alone: «Directives issued by the Bank may be in the English
language only.» Each directive held is in English, so the default language of the Bank's directives is English.

The head of a directive lists the day it was issued and each day it was amended, and the text is the text as last
amended. The text as issued is `@orig`. Each day of amendment is an edition, and the text held is the newest one.
Directive No 2 prints «Issued on 31 October 2002» and twelve days of amendment, the last «9 April 2025»: as held, it
is `mt:cbm-directive-2@2025-04-09`. Directive No 8 prints its days in one line: «Issued on 1 May 2015, amended 2
November 2015, 25 January 2016». The list of Directive No 1 is not in order: «15 October 2024, 16 January 2024 and on
9 April 2025». Each day is still an edition, and the newest is 9 April 2025.

Two directives replace an earlier directive of the same number. The new text is an edition of the same code only when
its subject is the same, and the register reads each text to decide.

- Directive No 1 prints «Repealing CBM Directive No.1 modelled on the requisites of the Directive (EU) 2007/64». It
  says of itself: «This Directive is modelled on the requisites of the Directive (EU) 2015/2366». It names that act
  as the Directive «on payment services in the internal market ... and repealing Directive 2007/64/EC». The subject
  is the same, so the new text is an edition of `mt:cbm-directive-1`, and the first No 1 is `@orig`. The new text
  prints no day of issue, only «Ref: CBM 01/2018» and «This Directive shall enter into force on the 13th of January
  2018». So its first form has no edition that a reference can name. Each later form has one, by its day of
  amendment.
- Directive No 6 prints «Repealing CBM Directive No. 6 and Directive No. 7 to implement Guideline ECB/2022/8», and
  its title is the «NEW GENERATION» of the same settlement system. It prints no subject of the No 6 it repeals. The
  register reads that No 6 as the earlier generation of the system, so the new text is an edition of
  `mt:cbm-directive-6`. Its first form prints «Applicable from 20th March 2023» and no day of issue, so it has no
  edition that a reference can name. Directive No 7 was repealed into No 6, and no text held is a No 7 of its own.

No number held is used again for another subject.

| LexPin | Code | Default language | Editions |
| --- | --- | --- | --- |
| `mt:cbm-directive-1` | Central Bank of Malta Directive No 1, The Provision and Use of Payment Services | English (`en`) | `@orig` (the No 1 it repealed); the new text, in force from 13 January 2018 (no day of issue); then `@2019-01-28`, `@2019-08-29`, `@2020-07-03`, `@2021-12-10`, `@2023-01-20`, `@2024-01-16`, `@2024-10-15`, `@2025-04-09` (held) |
| `mt:cbm-directive-2` | Central Bank of Malta Directive No 2, Payment and Securities Settlement Systems | English (`en`) | `@orig` (issued 31 October 2002); then `@2003-04-15`, `@2003-10-31`, `@2004-01-19`, `@2004-05-31`, `@2005-10-12`, `@2008-10-13`, `@2010-10-07`, `@2012-01-01`, `@2013-01-08`, `@2015-03-12`, `@2021-04-21`, `@2025-04-09` (held) |
| `mt:cbm-directive-5` | Central Bank of Malta Directive No 5, Statistical Reporting Requirements | English (`en`) | `@orig` (issued 7 March 2005); then `@2008-01-01`, `@2009-01-16`, `@2009-06-05`, `@2010-10-07`, `@2014-07-29`, `@2015-02-19`, `@2016-02-25`, `@2019-09-09` (held) |
| `mt:cbm-directive-6` | Central Bank of Malta Directive No 6, New Generation Trans-European Automated Real-Time Gross Settlement Express Transfer System (TARGET) | English (`en`) | `@orig` (the No 6 it repealed); the new text, applicable from 20 March 2023 (no day of issue); then `@2023-11-20`, `@2024-12-01`, `@2025-10-06`, `@2026-06-15`, `@2026-11-14` (held) |
| `mt:cbm-directive-8` | Central Bank of Malta Directive No 8, On Monetary Policy Instruments & Procedures | English (`en`) | `@orig` (issued 1 May 2015); then `@2015-11-02`, `@2016-01-25`, `@2017-01-01`, `@2017-07-21`, `@2018-04-16`, `@2018-10-01`, `@2019-08-05`, `@2020-04-20`, `@2020-04-27`, `@2020-05-18`, `@2021-01-01`, `@2021-06-28`, `@2022-07-08`, `@2023-06-29`, `@2024-05-06`, `@2025-06-16`, `@2026-03-30`, `@2026-11-30` (held) |
| `mt:cbm-directive-10` | Central Bank of Malta Directive No 10, Authentication, Fitness Checking and Recirculation of Euro Banknotes and Coins | English (`en`) | `@orig` (issued 27 October 2008); then `@2010-10-07`, `@2010-12-31`, `@2013-01-08`, `@2013-11-21`, `@2021-01-13`, `@2022-04-28` (held) |
| `mt:cbm-directive-11` | Central Bank of Malta Directive No 11, Macro-Prudential Policy | English (`en`) | `@orig` (issued 3 May 2013); then `@2013-11-21`, `@2014-08-27`, `@2018-01-03`, `@2020-12-28`, `@2024-11-05`, `@2025-12-19` (held) |
| `mt:cbm-directive-12` | Central Bank of Malta Directive No 12, Administrative Measures and Penalties for Infringements under the Central Bank of Malta Act | English (`en`) | `@orig` (issued 21 November 2013); then `@2016-06-13`, `@2018-10-01`, `@2024-10-10` (held) |
| `mt:cbm-directive-13` | Central Bank of Malta Directive No 13, Approval of Payment Systems | English (`en`) | `@orig` (issued 19 August 2014; held) |
| `mt:cbm-directive-14` | Central Bank of Malta Directive No 14, Establishment and Operation of the Central Credit Register | English (`en`) | `@orig` (issued 15 February 2016); then `@2018-03-01`, `@2020-10-15`, `@2020-12-22`, `@2024-07-11`, `@2025-10-23` (held) |
| `mt:cbm-directive-15` | Central Bank of Malta Directive No 15, Supervision of Credit Reference Agencies | English (`en`) | `@orig` (issued 22 December 2020); then `@2025-10-23` (held) |
| `mt:cbm-directive-16` | Central Bank of Malta Directive No 16, Regulation on Borrower-Based Measures | English (`en`) | `@orig` (issued 29 March 2019); then `@2021-11-29`, `@2026-03-26` (held) |
| `mt:cbm-directive-19` | Central Bank of Malta Directive No 19, On the Use of Cheques and Bank Drafts | English (`en`) | `@orig` (issued 7 July 2021); then `@2024-09-20`, `@2026-03-26` (held) |
| `mt:cbm-directive-20` | Central Bank of Malta Directive No 20, On Cross-Border Payments | English (`en`) | `@orig` (issued 10 October 2023); then `@2024-01-04` (held) |
| `mt:cbm-directive-21` | Central Bank of Malta Directive No 21, A Pan-European Scheme for Peer-to-Peer and Point-of-Interaction Payments | English (`en`) | `@orig` (issued 2 November 2026; held) |

The Accountancy Board issues directives under the Accountancy Profession Act, «with the approval of the Minister»
(article 8(2)). No directive held prints a number of a Legal Notice or an identifier of the State's list for itself.
Each prints its number with no year: «Directive Number 1 issued in terms of the Accountancy Profession Act (Cap. 281)», «Directive number 3
issued in terms of the Accountancy Profession Act 1979 (Cap 281)», «Directive 6 issued by the Accountancy Board».
The year is printed apart: «2016» or «2022» at the head, «1st February, 2011» at the end of Directive 5. Each
directive names the title it may be cited by: «This Directive may be cited as the Accountancy Profession (Continued
Professional Education) Directive». The State's laws cite them by number: «Directive 4 Accountancy Profession
(Quality Assurance)» in the Act, «rule 6 of Directive 3» in the Accountancy Profession Regulations. So the number is
the name.

The Board prints no short name for itself. «AAB» in its accreditation rules is «the approved accountancy body, hence
the Malta Institute of Accountants». A key makes up no short name, so it writes the Board's name in small letters, as
Ireland's `ie:fitness-and-probity-standards` does: the key is `accountancy-board-directive-` followed by the number.
Evidence: [`mt/registers/regulator-codes/`](../evidence.md#e-mt-registers-regulator-codes).

The Act makes the English text prevail: «In this Act and in any regulations, directives or guidelines made
thereunder, if there is any conflict between the English and Maltese texts, the English text shall prevail.» So the
default language of the Board's directives is English.

A new directive keeps the number of the one it replaces, and its subject. Directive 2 says: «This Directive shall
replace Directive Number 2 previously issued by the Board which was effective from 13 March 2015 (the “Replaced
Code”), which itself had replaced the previous Directive 2 originally issued on 20 March 2009.» The Board's CPE
Scheme says of Directive 1: «In 2004, Directive Number 1 ... set out that for the purposes of complying with the
Statutory CPE requirements, warrant holders must follow the rules of a CPE Scheme approved by the Accountancy Board».
Directives 3 and 4 name the directive they replace by its number alone («replace Directive 4 previously issued by the
Board»). No text held shows a number used again for another subject.

So an earlier text is an edition of the same code, and the first text of each directive is `@orig`. The texts of
Directives 1 to 4 held each replace an earlier text, and they print the year alone, «2016», and no day of their own.
Directive 2 prints the day it took effect, «This Code is effective on 17 June 2016». That is a day in force, not a
name of the text (LEXPIN-4-09). So no reference can name the texts of Directives 1 to 4 held yet. Directives 5, 6 and
7 replace nothing: the text held is the first, `@orig`.

| LexPin | Code | Default language | Editions |
| --- | --- | --- | --- |
| `mt:accountancy-board-directive-1` | Accountancy Board Directive 1, Accountancy Profession (Continued Professional Education) Directive | English (`en`) | `@orig` (the Directive Number 1 of 2004); then the text held, of 2016 (no day) |
| `mt:accountancy-board-directive-2` | Accountancy Board Directive 2, Accountancy Profession (Code of Ethics for Warrant Holders) Directive | English (`en`) | `@orig` (issued 20 March 2009); then a text effective from 13 March 2015; then the text held, of 2016 (no day) |
| `mt:accountancy-board-directive-3` | Accountancy Board Directive 3, Accountancy Profession (Annual Return and Registration Fees) Directive | English (`en`) | `@orig` (the earlier Directive number 3); then the text held, of 2016 (no day) |
| `mt:accountancy-board-directive-4` | Accountancy Board Directive 4, Accountancy Profession (Quality Assurance) Directive | English (`en`) | `@orig` (the earlier Directive 4); then the text held, of 2016 (no day) |
| `mt:accountancy-board-directive-5` | Accountancy Board Directive 5, Statutory Audit Directive Implementation Measures Directive | English (`en`) | `@orig` (1 February 2011; held) |
| `mt:accountancy-board-directive-6` | Accountancy Board Directive 6, Accountancy Profession (European Single Electronic Format) Assurance Directive | English (`en`) | `@orig` (2022; held) |
| `mt:accountancy-board-directive-7` | Accountancy Board Directive 7, Accountancy Profession (Local Variant Examinations Delegation of Authority) Directive | English (`en`) | `@orig` (2022; held) |

The Board's other documents have no number. The CPE Scheme is «approved by the Accountancy Board in terms of
Sub-Rules (3) and (4) of Rule 4 of Directive Number 1» and «Effective as from 20 December 2016». The accreditation
rules were «approved by the Accountancy Board on 15 April 2020 and updated on 14 January 2021». The register gives
them no key yet. The regulations on the Board's site are the State's, made by the Minister: «SUBSIDIARY LEGISLATION
281.01» with «LEGAL NOTICE 18 of 2009», up to «SUBSIDIARY LEGISLATION 281.06» with «LEGAL NOTICE 70 of 2020», and S.L. 281.07, whose
page alone is held, with no text. Each is named by the rule, from `mt:sl-281-1` to `mt:sl-281-7`. Evidence: [`mt/registers/state-prints/`](../evidence.md#e-mt-registers-state-prints).

## The guidelines of the Commissioner for Tax and Customs

The Value Added Tax Act gives the Commissioner's published guidelines the effect of regulations: «Any guidelines,
explanations or instructions relating to this ... Act or to any regulations prescribed in terms of sub-article (1)
contained in a publication or circular by or under the authority of the Commissioner and distributed or made available
to taxable persons in general, shall be read and construed as one with such regulations and shall have the same effect
as the regulations» (article 75(2); the words that follow say how far). The Commissioner lists 29 of them on its page
of VAT guidelines, and the editor downloaded each by hand on 13 December 2026. 22 of them say they are issued «in
conformity with article 75(2)» of the Act. The office printed three names over the years: «VAT Department» (in
2013), «Commissioner for Revenue» and «Commissioner for Tax and Customs». The Commissioner for Tax and Customs Act
reads «the Commissioner for Revenue» as one name of the office: references to it «shall be read and construed as
references to the Commissioner for Tax and Customs» (article 3(3A)).

No guideline prints a number of its own: its title, and all it prints before its title, name no number, no Legal
Notice and no identifier of the State's list. One was printed as a Government Notice, «Avviż Nru. 1621» and «Govt.
Notice No. 1621». That number is the notice's number in the Gazette, and a Government Notice is none of the five
types of the State's list. So a guideline is a guidance document
with no number. Its key is the year and a short name of its subject (LEXPIN-4-08), under a kind named after its
issuer: `cftc-gl`, from the «CfTC» that the guidelines print for the Commissioner (72 times in the 29 texts). Each key
has a row in the table below. A short name that the table does not have is not in the register.

The year is the year of the first day that a guideline prints, the day it was first issued. A later «Updated» or «Last
Updated» day is an edition of the same guideline (LEXPIN-4-09): the text held is that edition, and the first text is
`@orig`. The guidelines on electronically supplied services were «Issued on 4th February 2015»: the key has the year
2015, and the text held is `@2026-04-07`. Two guidelines print a first day that does not exist, «31 November 2022» and
«31st November 2022». Their year is 2022, as printed, and the text held is the edition of the later day that each
prints.

Every guideline held is in English. The one printed as a Government Notice prints a Maltese text too (two others
print one Maltese word, in the label of a telephone line: «(Citizens / Ċittadini)»). The Constitution makes the Maltese
text of a law prevail: «if there is any conflict between the Maltese and the English texts of any law, the Maltese text
shall prevail» (article 74). For the Constitution, «"law" includes any instrument having the force of law» (article
124(1)), and the Value Added Tax Act gives a published guideline «the same effect as the regulations» (article 75(2)).
So the default language of the guideline printed in both languages is Maltese (`mt`):
`mt:cftc-gl.2021.compromise-arrangements`. A reference to its English text names it with `:en`. The 28 others are
held in English only, and no record says that a Maltese text of them was made: their default language is English, the
language of the text held (LEXPIN-5-07). If a Maltese text of one is made, it prevails by the same article 74. The
default language of its key stays English (LEXPIN-5-07), the row notes that the Maltese text prevails, and a reference
to the Maltese text names `:mt`. A reference to one of the 28 writes the labels of the English text and names no `lang`. Evidence:
[`mt/tax-code/vat-act-cap-406-guidelines/`](../evidence.md#e-mt-tax-code-vat-act-cap-406-guidelines) (the README lists each file, its title, its days and its
SHA-256).

| LexPin | Guideline | Default language | Editions |
| --- | --- | --- | --- |
| `mt:cftc-gl.2013.refunds-to-eu-taxable-persons` | Guide on the rules for VAT Refunds to Taxable Persons not established in the Member State of Refund but established in another Member State | English (`en`) | `@orig` («11th September 2013»; held) |
| `mt:cftc-gl.2013.refunds-to-non-eu-taxable-persons` | Guidelines regarding VAT refunds to taxable person not established in the territory of the EU Community and not registered for VAT in Malta | English (`en`) | `@orig` («11th September 2013»; held) |
| `mt:cftc-gl.2014.bad-debt-relief` | Bad Debt Relief Guidelines | English (`en`) | `@orig` («Issued on 30th November 2014»; held) |
| `mt:cftc-gl.2015.electronically-supplied-services` | Guidelines on the VAT treatment of Electronically Supplied Services | English (`en`) | `@orig` («Issued on 4th February 2015»); then `@2026-04-07` («Last Updated: 07/04/2026»; held) |
| `mt:cftc-gl.2016.educational-services` | Guidance for Interpretation – Exempt Educational Services | English (`en`) | `@orig` («20th July 2016»; held) |
| `mt:cftc-gl.2018.dlt-assets` | GUIDELINES for the VAT Treatment of transactions or arrangements involving DLT assets | English (`en`) | `@orig` («Issued on: 01/11/2018»; held) |
| `mt:cftc-gl.2021.compromise-arrangements` | Guidelines on article 84 of the Value Added Tax Act – Compromise Arrangements | Maltese (`mt`) | `@orig` («17th December, 2021»; held) |
| `mt:cftc-gl.2022.importation-of-bank-notes` | Guidelines – Importation of Bank Notes (CN 49070030) | English (`en`) | `@orig` («Published Date: 31st November 2022», a day that does not exist); then `@2026-03-30` («Last Updated On: 30th March 2026»; held) |
| `mt:cftc-gl.2022.refunds-to-non-eu-travellers` | Guidelines – VAT Refunds for non-EU travellers | English (`en`) | `@orig` («Published Date: 31 November 2022», a day that does not exist); then `@2025-10-15` («Last Updated On: 15 October 2025»; held) |
| `mt:cftc-gl.2023.third-schedule-part-two-item-12` | Guidelines regarding Item 12 of Part Two of the Third Schedule to the Value Added Tax Act | English (`en`) | `@orig` («Date: 2nd November 2023»; held) |
| `mt:cftc-gl.2024.care-of-the-human-body` | Guidelines on the application of the 12% VAT rate on the care of the human body | English (`en`) | `@orig` («Date: 5th February 2024»; held) |
| `mt:cftc-gl.2024.custody-of-securities` | Guidelines on the application of the 12% VAT rate on the supply of custody of securities | English (`en`) | `@orig` («Date: 01/04/2024»; held) |
| `mt:cftc-gl.2024.devices-and-aids-for-disability` | Guidelines on the application of the 0% VAT rate on devices and aids, including related goods, which are essential to compensate or overcome disability in humans | English (`en`) | `@orig` («Publication Date: 05/03/2024»); then `@2026-06-11` («Last Updated: 11/06/2026»; held) |
| `mt:cftc-gl.2024.hiring-of-pleasure-boats` | Guidelines for the application of the 12% VAT rate on the hiring of pleasure boats | English (`en`) | `@orig` («Date: 31/01/2024»; held) |
| `mt:cftc-gl.2024.management-of-credit` | Guidelines on the application of the 12% VAT rate on the supply of management of credit and credit guarantees | English (`en`) | `@orig` («Date: 8th February 2024»); then `@2025-10-08` («Updated: 8th October 2025»; held) |
| `mt:cftc-gl.2024.management-of-securities` | Guidelines on the application of the 12% VAT rate on the supply of management of securities | English (`en`) | `@orig` («Date: 12/03/2024»; held) |
| `mt:cftc-gl.2024.sanitary-and-cancer-items` | Guidelines on the application of the 0% VAT rate on sanitary items used for female sanitary protection and certain medical items used to compensate and overcome cancer in humans | English (`en`) | `@orig` («Publication Date: 23/12/2024»; held) |
| `mt:cftc-gl.2024.sea-transport-of-passengers` | Guidelines on the VAT exemption on other scheduled sea transport of passengers | English (`en`) | `@orig` («Date: 1st August 2024»); then `@2026-04-24` («Last Updated: 24th April 2026»; held) |
| `mt:cftc-gl.2025.small-enterprises` | Guidelines in relation to the VAT rules applicable to small enterprises | English (`en`) | `@orig` («Date of publication: 7th April 2025»; held) |
| `mt:cftc-gl.2025.sporting-facilities` | Guidelines on Item 11 of the Eighth Schedule to the Value Added Tax Act. | English (`en`) | `@orig` («Date: 22nd January 2025»; held) |
| `mt:cftc-gl.2025.sports` | Guidelines on Item 5, Part Two of the Fifth Schedule to the VAT Act Sports | English (`en`) | `@orig` («Date: 21st January 2025»; held) |
| `mt:cftc-gl.2025.trusts` | Guidelines – Trusts | English (`en`) | `@orig` («Date: 7th February 2025»; held) |
| `mt:cftc-gl.2025.welfare-services` | Guidelines on Item 11(4), Part Two of the Fifth Schedule to the VAT Act – Welfare Services | English (`en`) | `@orig` («Date: 21st January 2025»; held) |
| `mt:cftc-gl.2026.fiscal-receipt-exempt-sme` | Guidelines on Issuing a Fiscal Receipt using a Fiscal Cash Register as an Article 11 Exempt SME | English (`en`) | `@orig` («Date of Publication: 13/07/2026»; held) |
| `mt:cftc-gl.2026.gambling` | Guidelines on Item 9 of Part Two of the Fifth Schedule to the Value Added Tax Act | English (`en`) | `@orig` («Date: 6th April 2026»; held) |
| `mt:cftc-gl.2026.monthly-tax-periods` | Guideline on Applications for Monthly Tax Periods in Accordance with Regulation 4(1) of S.L. 406.02 | English (`en`) | `@orig` («Date of Publication: 27 July 2026»); then `@2026-09-10` («Last Updated: 10 September 2026»; held) |
| `mt:cftc-gl.2026.public-lift` | Guidelines – Exemption on Passenger Transport Services by Means of a Public Lift | English (`en`) | `@orig` («Date: 2nd April 2026»; held) |
| `mt:cftc-gl.2026.streamed-and-virtual-activities` | Guidelines on the place of supply of streamed and virtual activities | English (`en`) | `@orig` («Date: 07/04/2026»; held) |
| `mt:cftc-gl.2026.transitory-measures` | Guidelines on Transitory Measures for Input and Output VAT Pursuant to a Change in the VAT Act in the VAT Treatment of a Supply | English (`en`) | `@orig` («Date: 30th September 2026»; held) |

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

| Kind | Act | Its key |
| --- | --- | --- |
| `act` | Act | `eli/act/1998/23` → `mt:act.1998.23`; `eli/act/2026/3` → `mt:act.2026.3` |
| `ln` | Legal Notice | `eli/ln/2012/89` → `mt:ln.2012.89`; `eli/ln/2026/75` → `mt:ln.2026.75` |
| `cftc-gl` | Guidelines of the Commissioner for Tax and Customs (VAT Act, article 75(2); no number) | no identifier of the State: the year and a short name of its subject (the table of the guidelines) → `mt:cftc-gl.2025.small-enterprises`; `mt:cftc-gl.2015.electronically-supplied-services` |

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
| v0 working draft | 13 December 2026 | The codes of two more regulators, from their texts that the editor downloaded by hand: the Central Bank of Malta's directives, numbered with no year, are `mt:cbm-directive-` and the number (15 held, from `mt:cbm-directive-1` to `mt:cbm-directive-21`), and the Accountancy Board's directives are `mt:accountancy-board-directive-1` to `mt:accountancy-board-directive-7`. The Bank prints «CBM» for itself; the Board prints no short name, so its key writes the Board's name. Each code lists its editions: the day of issue is `@orig`, each day of amendment an edition. A directive that replaces one of the same number is a new edition of the same code, since the subject is the same: the Bank's Nos 1 and 6, the Board's Nos 1 to 4. No number held is used again for another subject. A text that prints a year and no day of its own (the Board's texts of 2016) has no edition that a reference can name yet. Their default language is English: the Bank's Act lets a directive be in English only, and the Board's Act makes the English text prevail. The Board's CPE Scheme and accreditation rules have no number and no key yet. The opening and the default language now speak of a regulator's codes, no longer of its Rules. Evidence: [`mt/registers/regulator-codes/`](../evidence.md#e-mt-registers-regulator-codes) and [`mt/registers/state-prints/`](../evidence.md#e-mt-registers-state-prints). |
| v0 working draft | 18 December 2026 | The guidelines of the Commissioner for Tax and Customs, which the Value Added Tax Act gives the effect of regulations (article 75(2)), have the kind `cftc-gl`. A guideline prints no number, so its key is the year of the first day it prints and a short name of its subject (LEXPIN-4-08), and each of the 29 held has a row (`mt:cftc-gl.2025.small-enterprises`). A later «Updated» day is an edition (`mt:cftc-gl.2015.electronically-supplied-services@2026-04-07`). The default language is English for the 28 held in English only, and Maltese for the one printed in both languages, a Government Notice: the Constitution's article 74 makes the Maltese text of any law prevail, and its «law» includes «any instrument having the force of law» (article 124(1)). The kind's name comes from the «CfTC» the guidelines print. The table of kinds now heads its last column "Its key". Evidence: [`mt/tax-code/vat-act-cap-406-guidelines/`](../evidence.md#e-mt-tax-code-vat-act-cap-406-guidelines). |
| v0 working draft | 19 December 2026 | Three more Rules of the Malta Financial Services Authority, from the editor's downloads: `mt:mfsa-rule-1`, `mt:mfsa-rule-2` and `mt:mfsa-rule-5`. Rules 1 and 2 print «of 2012» after their number; the Authority's page lists all five in one series with no year, so the year is not part of the name. Rule 1 as held is `mt:mfsa-rule-1@2014-03-11` («Date of Last Revision: 11th March 2014»); Rules 2 and 5 as held are their `@orig`. Rules 1 and 2 come into force on 1 January 2013 by their own words; Rule 5 on 13 July 2022, the day of the Authority's circular that puts it in force. |
