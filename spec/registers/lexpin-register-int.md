# LexPin register: agreements (`int`)

**Version:** v0 working draft, 13 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register of agreements

LEXPIN-5-07: this file is the register of agreements. The jurisdiction is `int`.

- **An agreement between two parties** is a numbered act: `kind.year.id`. The year is that of the day the agreement
  states it was done, or that of the last of the days its closing words or notes state. It is never the year the
  agreement entered into force (LEXPIN-4-07). The `id` is the two parties' ISO 3166-1 alpha-2 codes on that day, in
  lower case and in alphabetical order, joined by `-`. The Union is `eu` (LEXPIN-4-08). A kind that the same parties
  can make twice in one year carries `extra`, the month and day of that day. The last column of the table of kinds
  says which kinds these are.
- **An agreement with more than two parties** is cited by a name from the table of names below. The Treaties of the
  Union are not here: the Union's register names them (`eu:tfeu`).
- **These have no key** in version 0:
  - an agreement for which LEXPIN-4-07 gives no day;
  - an agreement with a party that has no ISO 3166-1 code;
  - two acts of a kind that carries `extra`, done by the same parties on one day;
  - an agreement with more than two parties that the table of names does not name;
  - an agreement between two parties of a kind the table of kinds does not list, such as a tax information exchange
    agreement or an agreement on assistance in the collection of taxes.

  A new kind or a new name is a change of this register (LEXPIN-5-06). Every agreement has a key, or exactly the
  reasons in this list for which it has none.
- **Who made it** decides between `prot` and `caa` (LEXPIN-4-08). An agreement the competent authorities make is a
  `caa`, also where it changes the convention's words (LEXPIN-5-03). One the parties make is a `prot`, whatever it is
  called.
- **A protocol done on the day of an agreement** and stated to be part of it, or of the agreement it amends, is not an
  act of its own. It is a place (`prot`) of the agreement done that day (LexPin v0, Table 1). Portugal and Luxembourg
  signed a «Protocolo Adicional» on 7 September 2010, «No momento de proceder à assinatura do Protocolo Que Altera a
  Convenção». It adds «entendimentos que fazem parte integrante da Convenção», so it is
  `int:prot.2010.lu-pt.09-07@orig/prot_1`.
- **The default language** is a fact of each agreement, never of the register (LEXPIN-5-07). It is the language of the
  text that prevails by the agreement's own words: for example, the English text, where the agreement says that text
  prevails in a case of divergence. Where the Union is a party, it is `en`. Otherwise, where no text prevails, it is
  taken from the authentic texts each label of which Annex A writes. It is the language of the first of them in the
  alphabetical order of their BCP 47 tags. In an exchange of notes or letters, each is authentic in its own language,
  and the default language is that of the last one. The convention of Switzerland and Portugal is equally authentic in
  Portuguese and in French («fazendo igual fé os dois textos»). Its default language is `fr`, and a reference to its
  Portuguese text names `:pt`.
- **A State's publication of a treaty** keeps its key for that publication only. Examples are the Tractatenblad's
  `nl:trb.1951.114`, and a treaty that a Portuguese act prints in its annex. A place in the treaty is named only by
  its `int` key. The publication's identifier is the official id of that State's key only (LEXPIN-5-05, LEXPIN-5-07).

## The kinds

| Kind | Act | The key | Carries `extra` |
| --- | --- | --- | --- |
| `dta` | A convention between two parties for the avoidance of double taxation (of income, or of income and capital), with the protocols done with it and stated to be part of it | the convention of Switzerland and Portugal, done at Bern on 26 September 1974 → `int:dta.1974.ch-pt` | no: two parties make one such convention at a time, and a new one replaces the old |
| `prot` | An agreement the same parties make later that changes the words of an earlier agreement of theirs, whatever it is called (a protocol, an exchange of notes, a «Convenção Adicional») | the protocol done at Lisbon on 25 June 2012 that amends the convention of 1974 → `int:prot.2012.ch-pt.06-25` | yes: the same parties can amend in two protocols in one year |
| `caa` | An agreement of the competent authorities of two parties under an agreement they are both parties to (a mutual agreement), whatever it is called (an «Acordo Mútuo», an exchange of letters). Its parties are those of the agreement it is made under (LEXPIN-4-08). It is an act of its own (LEXPIN-5-03) | the exchange of letters of Spain's and Brazil's authorities of 25 November 2025 and 12 March 2026 → `int:caa.2026.br-es.03-12` (an exchange of letters takes the day of its last letter, LEXPIN-4-07) | yes: the authorities make several in one year |

A new kind is put at the end of this table.

## The names

| Name | Agreement |
| --- | --- |
| `int:mli` | The Multilateral Convention to Implement Tax Treaty Related Measures to Prevent Base Erosion and Profit Shifting, done at Paris on 24 November 2016 (the MLI) |

The MLI is not a change of a treaty between two parties that it covers, and it ends no period of that treaty
(LEXPIN-5-03). A reference to a rule the MLI adds names the MLI's own place. It never names a place in the covered
treaty or in a synthesised text. The principal purpose test, for example, is `int:mli@orig/art_7/par_1`. Each party
brings the MLI into force on its own day, so a check with a day answers `in_force_not_known` (LEXPIN-5-03).

## Worked examples

| Reference | What it names |
| --- | --- |
| `int:dta.1974.ch-pt@orig/art_10/par_2/pnt_a` | The convention of Switzerland and Portugal of 1974, Art. 10(2)(a), as first published, in its default language (French) |
| `int:dta.1974.ch-pt@orig:pt/art_10/par_2/pnt_a` | The same place, in the Portuguese text |
| `int:dta.1974.ch-pt@orig/prot_1` | The «Protocolo adicional» done with that convention, «parte integrante da Convenção»: the convention numbers none of its protocols, so `prot` is counted (LEXPIN-4-13) |
| `int:prot.2012.ch-pt.06-25@orig/art_i` | The protocol of 25 June 2012, Art. I, which replaces Art. 2(1) and (3)(a) of the convention (Annex A writes «Artigo I» as `i`) |
| `int:mli@orig/art_7/par_1` | The Multilateral Convention, Art. 7(1), the principal purpose test |

The protocol of 2012 is a change of the convention (LEXPIN-5-03), so it ends the period of the convention's `orig`.
Where no official text of the convention as amended exists, no edition of it is in force after the protocol's first
day. A writer then names two places: the place in `orig`, and the place in the protocol that changes it.

## The agreements on disk

Every agreement on disk gets one key by the rules above, read from its own words, and no two get the same key. There
are **95 keys**, **3 texts with none**, and **15 second copies** of an agreement that has its key. The texts are
Portugal's tax treaties with their protocols and mutual agreements, and the instruments of Spain and of Estonia that
amend or apply some of them.

Each key's day comes from a quote of the agreement's own closing words in its text on disk. For an exchange of
letters, the quote is of each letter's date. The day never comes from a date recorded beside the copy. 80 of the texts
also print the approving act's citation of the signing. In all but one of them, that citation states the same day as
the closing words. The resolution that approved the convention of Romania and Portugal cites 17 September 1997, but
every closing of the convention says the 16th. The closing words decide.

- **83 conventions** (`dta`). Two pairs have an old and a new convention, told apart by the year each was done:
  `int:dta.1968.gb-pt` and `int:dta.2025.gb-pt`, `int:dta.1970.no-pt` and `int:dta.2011.no-pt`. Hong Kong and Macau
  are territories with codes of their own: `int:dta.2011.hk-pt`, `int:dta.1999.mo-pt`. A copy is often filed under
  another year. For 19 of the 83, that is not the year the convention was done; mostly it is the year it entered into
  force. The convention of Switzerland and Portugal, done in 1974, is filed under 1976. The year a copy is filed under
  never decides the year of the key (LEXPIN-4-07).
- **9 protocols** (`prot`). They are the 7 protocol texts on disk and two other texts on disk. One is the «Convenção
  Adicional Que Altera a Convenção» of Portugal and Belgium, done at Brussels on 6 March 1995
  (`int:prot.1995.be-pt.03-06`). It amends, so it is a `prot`, whatever its name. The other is the protocol of
  Switzerland and Estonia of 25 August 2014 (`int:prot.2014.ch-ee.08-25`). The «Protocolo Adicional» signed with
  Luxembourg's amending protocol is a place of that protocol, not an act of its own
  (`int:prot.2010.lu-pt.09-07@orig/prot_1`, above).
- **3 mutual agreements** (`caa`). Two are letters of Spain's and Brazil's authorities. The letters of 17 and 26
  February 2003 are `int:caa.2003.br-es.02-26`: the last letter gives the day. Those of 25 November 2025 and 12 March
  2026 are `int:caa.2026.br-es.03-12`, across a year end. The third is the agreement of Spain's and the United States'
  authorities, signed on 30 January and 15 February 2006. Its key takes the last day its closing words state:
  `int:caa.2006.es-us.02-15`.
- **The texts of one convention differ.** The convention of Lithuania and Portugal closes «aos 19 dias do mês de
  Fevereiro de 2002» in Portuguese, and «this 14th day of February 2002» in English and Lithuanian. Its English text
  prevails by its own words. So it is `int:dta.2002.lt-pt`, with the 14th as its day (LEXPIN-4-07).
- **15 second copies.** A second copy of an agreement that has its key is not an agreement of its own. Eleven are
  earlier extracts of the Diário da República's pages. Four are the other State's own print: Belgium's in Dutch
  («Overeenkomst ondertekend op 16.07.1969»), and Canada's, Norway's and South Africa's gazette. Each states the day of
  the agreement it prints. The copy of the convention of the United Arab Emirates and Portugal reads «Done in
  duplicate at Abu Dhabi this 17 day of January, 2011» (`int:dta.2011.ae-pt`).
- **3 texts have no key.** The text of Australia and Portugal on disk is not signed («Done at ……… 20...»). The «Acordo
  Mútuo» of Portugal's and China's authorities has its place and day filled in by hand, and the text on disk reads
  them in no language. Of the letters of Spain's and France's authorities of 2005, the disk holds only Spain's reply,
  and it is undated.
- **A date recorded beside a copy is not the agreement's own** for 9 of them:
  - 6 record the day of a presidential decree, or of another agreement printed on the same page of the Diário da
    República;
  - 1 records the day Parliament approved the convention;
  - 1 records the day of the approving resolution, where every closing says the day before;
  - 1 records a day that no text states: 12 May 2003 for the convention of Estonia and Portugal, which closes on the
    13th.

  A key never takes a recorded date.
- **Two things are not acts of their own**, so they get no key of their own. The MLI's application to a covered treaty
  is one agreement, `int:mli`, and the parties' positions under it. A most-favoured-nation clause that takes effect on
  another treaty's event is the convention's own words.

## The facts

- The convention of 1974: «assinados em Berna, em 26 de Setembro de 1974», and its closing words «fazendo igual fé
  os dois textos» ([`pt/treaties/text/CH/CH-PT-1976/convention.txt`](../evidence.md#e-pt-treaties-text-ch-ch-pt-1976-convention-txt)).
- The protocol of 2012: «Feito em dois originais em Lisboa, aos 25 dias do mês de junho de 2012, ... nas línguas
  portuguesa e francesa». Its Art. I: «O n.º 1 e a alínea a) do n.º 3 do artigo 2.º ... da Convenção são suprimidos e
  substituídos» ([`pt/treaties/text/CH/CH-PT-protocol-2012/`](../evidence.md#e-pt-treaties-text-ch-ch-pt-protocol-2012)).
- The MLI: «will not function in the same way as an amending protocol to a single existing treaty, which would
  directly amend the text of the Covered Tax Agreement; instead, it will be applied alongside existing tax
  treaties» (its Explanatory Statement, paragraph 13, OECD). The day it was done is 24 November 2016. The synthesised
  text of the treaty of Portugal and Singapore with the MLI states it: «the Multilateral Convention to Implement Tax
  Treaty Related Measures to Prevent Base Erosion and Profit Shifting done at Paris on 24 November 2016»
  ([`pt/treaties/text/SG/PT-SG/convention.txt`](../evidence.md#e-pt-treaties-text-sg-pt-sg-convention-txt)). A synthesised text is no edition of either the treaty
  or the MLI (LEXPIN-5-02).

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 7 December 2026 | First text, with the rules for agreements in LexPin v0 (LEXPIN-4-04, 4-05, 4-07, 4-08, 4-13, 5-02, 5-03, 5-05, 5-07). It has three kinds, `dta`, `prot` and `caa` (`prot` and `caa` carry the month and day as `extra`), and one name, `int:mli`. It also covers the default language of an agreement and a State's publication of a treaty. Checked against every agreement on disk: 95 keys, each read from the agreement's own closing words, none shared, 3 texts with no key, and 15 second copies («The agreements on disk»). |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
