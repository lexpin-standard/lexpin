# LexPin register: Portugal (`pt`, `pt-20`, `pt-30`)

**Version:** v0 working draft, 18 December 2026 · **Status:** public working draft, open for comment · **Editor:** LJ (Tytle)

## The register for Portugal

This file is the register of Portugal's acts (LexPin LEXPIN-5-07). A numbered act needs no row: its key comes from
its official number, by the rules below. Nor does a numbered guide of the Instituto da Segurança Social: the register
names each by a rule and holds the institute's list of them (LEXPIN-4-08). A code cited by a name has a row in a table
of codes. The jurisdiction is `pt`. An act of
the Autonomous Region of the Azores is `pt-20`, and an act of Madeira is `pt-30` (ISO 3166-2).
The default language is Portuguese (`pt`): a reference writes the labels that the Portuguese text prints (LEXPIN-4-12)
and names no `lang`.

| Kind | Act | The key from its official number |
| --- | --- | --- |
| `lei` | Lei | Lei n.º 10-A/2022 → `pt:lei.2022.10-a` |
| `dl` | Decreto-Lei | Decreto-Lei n.º 198/90 → `pt:dl.1990.198` (a two-digit year is written in full) |
| `portaria` | Portaria | Portaria n.º 195/2020 → `pt:portaria.2020.195`; of the 2.ª Série, `.s2` after it |
| `at-oc` | Ofício-Circulado of the Autoridade Tributária e Aduaneira | Ofício-Circulado n.º 30135/2012 → `pt:at-oc.2012.30135` |
| `at-fd` | Ficha doutrinária (informação vinculativa) of the Autoridade Tributária e Aduaneira | the process number and year: `pt:at-fd.2017.12637` |
| `at-circ` | Circular of the Autoridade Tributária e Aduaneira (to 2011: of the DGCI, the tax directorate before it) | Circular n.º 8/2015 → `pt:at-circ.2015.8`; Circular n.º 2/2010, da DGCI → `pt:at-circ.2010.2` |
| `dgaiec-circ` | Circular of the Direção-Geral das Alfândegas e dos Impostos Especiais sobre o Consumo, the customs directorate (2001 to 2011, in two series) | Circular n.º 4/2002, Série II → `pt:dgaiec-circ.2002.4.s2`; of the Série I, no suffix |
| `dlr` | Decreto Legislativo Regional (in `pt-20` or `pt-30`) | Decreto Legislativo Regional n.º 15-A/2021/A → `pt-20:dlr.2021.15-a` |
| `lei-organica` | Lei Orgânica | Lei Orgânica n.º 2/2013 → `pt:lei-organica.2013.2` |
| `dreg` | Decreto Regulamentar | Decreto Regulamentar n.º 9/2009 → `pt:dreg.2009.9` |
| `despacho` | Despacho (Diário da República, 2.ª série) | Despacho n.º 5335-A/2020 → `pt:despacho.2020.5335-a` |
| `despacho-normativo` | Despacho Normativo (2.ª Série) | Despacho Normativo n.º 118/85 → `pt:despacho-normativo.1985.118` |
| `decl-ret` | Declaração de Retificação (a correction of a published act) | Declaração de Retificação n.º 7/2023 → `pt:decl-ret.2023.7`; of the 2.ª Série, `.s2` after it |
| `aviso` | Aviso of the Diário da República (the accounting standards of the SNC are published as Avisos of the 2.ª Série) | Aviso n.º 8254/2015 (2.ª Série) → `pt:aviso.2015.8254.s2` |
| `bdp-aviso` | Aviso of the Banco de Portugal (it numbers its own) | Aviso do Banco de Portugal n.º 1/2022 → `pt:bdp-aviso.2022.1` |
| `lei-constitucional` | Lei Constitucional | Lei Constitucional n.º 1/82 → `pt:lei-constitucional.1982.1` |
| `pr-decreto` | Decreto do Presidente da República | Decreto do Presidente da República n.º 93/2010 → `pt:pr-decreto.2010.93` |
| `ar-resolucao` | Resolução da Assembleia da República | Resolução da Assembleia da República n.º 16/2020 → `pt:ar-resolucao.2020.16` |
| `cm-resolucao` | Resolução do Conselho de Ministros | Resolução do Conselho de Ministros n.º 13-A/2013 → `pt:cm-resolucao.2013.13-a` |
| `decreto` | Decreto (of the Government) | Decreto n.º 8/2010 → `pt:decreto.2010.8` |
| `tc-acordao` | Acórdão of the Tribunal Constitucional | Acórdão do Tribunal Constitucional n.º 171/2014 → `pt:tc-acordao.2014.171` |
| `drr` | Decreto Regulamentar Regional (in `pt-20` or `pt-30`) | Decreto Regulamentar Regional n.º 4/2021/M → `pt-30:drr.2021.4` |
| `alr-resolucao` | Resolução da Assembleia Legislativa da Região Autónoma (in `pt-20` or `pt-30`) | Resolução da Assembleia Legislativa da Região Autónoma dos Açores n.º 24/2013/A → `pt-20:alr-resolucao.2013.24` |
| `stj-acordao` | Acórdão of the Supremo Tribunal de Justiça | Acórdão do Supremo Tribunal de Justiça n.º 11/2023 → `pt:stj-acordao.2023.11` |
| `sta-acordao` | Acórdão of the Supremo Tribunal Administrativo | Acórdão do Supremo Tribunal Administrativo n.º 1/2022 → `pt:sta-acordao.2022.1` |
| `tdc-acordao` | Acórdão of the Tribunal de Contas | Acórdão do Tribunal de Contas n.º 1/2020 → `pt:tdc-acordao.2020.1` |
| `rr-acores-decreto` | Decreto of the Representante da República para a Região Autónoma dos Açores | Decreto do Representante da República para a Região Autónoma dos Açores n.º 1/2022 → `pt:rr-acores-decreto.2022.1` |
| `rr-madeira-decreto` | Decreto of the Representante da República para a Região Autónoma da Madeira | Decreto do Representante da República para a Região Autónoma da Madeira n.º 1/2011 → `pt:rr-madeira-decreto.2011.1` |
| `ce-parecer` | Parecer of the Conselho de Estado | Parecer do Conselho de Estado n.º 1/2021 → `pt:ce-parecer.2021.1` |
| `declaracao` | Declaração (one that is no correction) | Declaração n.º 6/2012 → `pt:declaracao.2012.6` |
| `despacho-conjunto` | Despacho Conjunto (2.ª Série) | Despacho Conjunto n.º 291/2004 → `pt:despacho-conjunto.2004.291` |
| `regulamento` | Regulamento of the Diário da República (2.ª Série) | Regulamento n.º 950/2019 → `pt:regulamento.2019.950` |
| `deliberacao` | Deliberação of the Diário da República (2.ª Série) | Deliberação n.º 967/2010 → `pt:deliberacao.2010.967` |
| `ar-regimento` | Regimento da Assembleia da República (the act, numbered; the rules it approves are `pt:rar`) | Regimento da Assembleia da República n.º 1/2020 → `pt:ar-regimento.2020.1` |
| `ce-regimento` | Regimento do Conselho de Estado (an act that amends it, numbered; the rules are `pt:rce`) | Regimento do Conselho de Estado n.º 1-A/2026 → `pt:ce-regimento.2026.1-a` |
| `bdp-instrucao` | Instrução of the Banco de Portugal (it numbers its own) | Instrução do Banco de Portugal n.º 2/2021 → `pt:bdp-instrucao.2021.2` |
| `asf-nr` | Norma Regulamentar of the Autoridade de Supervisão de Seguros e Fundos de Pensões (it numbers its own; the Diário da República prints them in its 2.ª Série) | Norma Regulamentar n.º 9/2022-R → `pt:asf-nr.2022.9` (every Norma Regulamentar has `-R` after its year, so the kind says it and the key leaves it out) |
| `unileo-nt` | Norma Técnica of UNILEO, the Unidade de Implementação da Lei de Enquadramento Orçamental (it numbers its own) | Norma Técnica n.º 1/2017 → `pt:unileo-nt.2017.1` |
| `cmvm-regulamento` | Regulamento of the Comissão do Mercado de Valores Mobiliários (it numbers its own by the year it approves them; the Diário da República prints them in its 2.ª Série) | Regulamento da CMVM n.º 13/2018, printed on 28 January 2019 → `pt:cmvm-regulamento.2018.13` |
| `cmvm-instrucao` | Instrução of the Comissão do Mercado de Valores Mobiliários (it numbers its own and publishes them on its site) | Instrução da CMVM n.º 8/2016 → `pt:cmvm-instrucao.2016.8` |
| `cic2020-deliberacao` | Deliberação of the CIC Portugal 2020, the Comissão Interministerial de Coordenação do Acordo de Parceria (it numbers its own) | Deliberação n.º 8/2019 → `pt:cic2020-deliberacao.2019.8` |
| `cic2030-deliberacao` | Deliberação of the CIC Portugal 2030, the Comissão Interministerial de Coordenação do Portugal 2030 (each part of it numbers its own) | Deliberação n.º 6/2025/PL → `pt:cic2030-deliberacao.2025.6-pl` (the number with no zero before it, then the letters of the part of the committee, small, after a hyphen) |
| `decreto-regional` | Decreto Regional (in `pt-20` or `pt-30`; a name today's list of categories does not have) | Decreto Regional n.º 26/79/M → `pt-30:decreto-regional.1979.26` |
| `portaria` | Portaria of a Regional Government (in `pt-20` or `pt-30`) | the Region's official journal numbers them in one sequence for the Region, whichever department gives them: Portaria n.º 285/2020 of Madeira → `pt-30:portaria.2020.285`; Portaria n.º 13/2020 of the Azores → `pt-20:portaria.2020.13`; the Azores' journal numbers those of its II Série apart, `.s2` after it: Portaria n.º 263/2020 → `pt-20:portaria.2020.263.s2` |
| `despacho` | Despacho of Madeira's Regional Government (in `pt-30`) | the Region's journal prints them in its II Série and numbers them in one sequence for the Region, whichever department gives them: Despacho n.º 19/2026 of the Secretaria Regional das Finanças → `pt-30:despacho.2026.19` |
| `decl-ret` | Declaração de Retificação of Madeira's journal (in `pt-30`) | each series numbers its own, as the Diário da República's do: Declaração de Retificação n.º 10/2026 of the II Série → `pt-30:decl-ret.2026.10.s2`; n.º 10/2026 of the I Série → `pt-30:decl-ret.2026.10` |
| `cgr-resolucao` | Resolução do Conselho do Governo Regional (in `pt-20` or `pt-30`) | Resolução do Conselho do Governo n.º 149/2022 of the Azores → `pt-20:cgr-resolucao.2022.149`; Madeira's journal prints «Resolução n.º 285/2020» under the Presidência do Governo Regional → `pt-30:cgr-resolucao.2020.285` |

A Portaria, a Declaração de Retificação and an Aviso are numbered by series. Since 2024 the Diário da República prints
the series after the number: `Portaria n.º 480-A/2025/1`, `Declaração de Retificação n.º 26/2026/1`,
`Aviso n.º 3055/2025/2`. The key of the 1.ª Série has no suffix. A Despacho prints no series
(`Despacho n.º 2416-A/2025`), and its key takes none; a Despacho Conjunto and a Regulamento take none either.

Where the number alone does not say who gave the act out, the kind says it. The Banco de Portugal numbers its own
Avisos (`Aviso do Banco de Portugal n.º 1/2022`), apart from the Avisos that the Diário da República numbers
(`Aviso n.º 8254/2015`).

A body whose statute another body enacts has no kind for that statute. The Assembleia da República enacts the statute
of the Ordem dos Contabilistas Certificados as annex I of Lei n.º 139/2015 (`pt:lei.2015.139`). Its articles are
numbered on their own, so it is a code cited by a name: `pt:eocc` (below). The statute of the Ordem dos Advogados is
one too. It is the annex of Lei n.º 145/2015 (`pt:lei.2015.145`), and its key is `pt:eoa`.

A Regimento is a body's rules of procedure. Under Lei n.º 74/98, artigo 3.º n.º 2 g), the 1.ª Série publishes those
of the Assembleia da República, the Conselho de Estado and the Legislative Assemblies of the two Regions. The law's
list of numbered categories has none of them. The Diário da República prints the body in the name, with a number by
year. «Regimento da Assembleia da República n.º 1/2020» approves the Assembly's Regimento in its annex
(`ar-regimento`). «Regimento do Conselho de Estado n.º 1-A/2026» amends the Council's Regimento of 1984, which has no
number (`ce-regimento`).

No «n.º 1/2026» was found before the Council's «n.º 1-A/2026». So it is not shown whether the journal numbers the
Regimentos of both bodies in one sequence. Either way, a kind for each body keeps every key to one act.

The rules themselves have articles of their own, so they are codes cited by a name (below). The Assembly's code is
`pt:rar` and the Council's is `pt:rce`. The rules of the Azores' Assembly are the annex of Resolução n.º 15/2003/A:
`pt-20:ral`. Madeira's Resolução n.º 1/2000/M is its Regimento itself, with no approving article and no annex. So it
keeps the key of the Resolução, `pt-30:alr-resolucao.2000.1`. Resolução n.º 15/2023/M republishes it as a later
edition of the same text. The evidence: [`pt/registers/regimentos/`](../evidence.md#e-pt-registers-regimentos) (each act's heading and words,
from its official PDF).

The kinds are held against Portugal's own list. That list is artigo 8.º n.º 1 of Lei n.º 74/98, de 11 de novembro,
as republished by Lei n.º 43/2014, de 11 de julho. It reads
«Há numeração distinta para cada uma das seguintes categorias de atos», and eighteen categories follow, from
«Leis constitucionais» to «Declarações». A kind is a category numbered apart, and each category has its kind above.

A court numbers its own decisions (artigo 8.º n.º 2: «As decisões de tribunais têm numeração distinta para cada um deles»). So
each court has its kind: the four courts that artigo 3.º n.º 2 h) and i) name for the 1.ª Série have one. Point r)
of that number also lets in the decisions of «outros tribunais» to which a law gives general binding force. The law
names no such court, so no kind can be stated for one yet.

A decree of a Representante da República prints no letter of a Region after its year. It is an act of the Republic,
and its kind names the Representante. Artigo 7.º n.º 3 of Lei n.º 74/98 is why an act of a Region has the Region as its jurisdiction:
«identificados pelas letras A (Açores) e M (Madeira), a acrescentar à indicação do ano». Artigo 7.º n.º 4 is why a
kind names the body where bodies share a generic name: «devem ser identificados pela indicação da entidade emitente».

That list is of the 1.ª Série (artigo 8.º n.º 3). A kind that is no category of it is one of four things, and its
row in the table says which:

- an act of the 2.ª Série;
- a document that an authority gives out and numbers itself (the row names the authority);
- a Region's act under a name the list does not have;
- an act that a Region's own official journal publishes.

No law held gives a single list of what is outside the list. So the second check is a count of every name of a
numbered act or document that a Portuguese text held cites. An act of a Regional Government (a Portaria, a resolution
of its council) is in the Region's own official journal, not in the Diário da República. So its kind is of `pt-20` or
`pt-30`.

Every name the count found has its kind, except two. A text cites each of them by a number. They are outside
version 0, because their body does not publish them:

- an opinion of the Centro de Estudos Fiscais («Parecer n.º 55/2011, de 31 de agosto de 2011, do Centro de Estudos Fiscais»);
- an internal note of the former tax directorate («Informação n.º 22/89, despacho de 16.01.89 da DGCI»).

The texts cite them, but their bodies print them nowhere, so no key names them.

A Circular is cited with no body in its name (`Circular n.º 8/2015`), so its rule comes from the tax administration's
own three lists of its Circulares, which are held. The Autoridade Tributária e Aduaneira numbers them by year from
2012, and the DGCI did so up to 2011. No year is in both lists, so one kind, `at-circ`, names both. Two keys of the
DGCI's list name two documents each (`pt:at-circ.1989.4`, `pt:at-circ.1991.6`), so a reader of one of those needs
the date too.

The customs directorate numbered its Circulares apart from 2001 to 2011, in a Série I and a Série II. In one year the
same number is in both series, and in the DGCI's list. So its kind names the body, and the key of the Série II takes
`.s2`.

A Deliberação is cited with its body after the number:
«Deliberação n.º 8/2019 da Comissão Interministerial de Coordenação do Acordo de Parceria — CIC Portugal 2020». Two
bodies have a kind: the two committees that steer the European funds. Their kinds come from the two laws that make
them and from their own lists, which are held ([`pt/registers/cic-deliberacoes/`](../evidence.md#e-pt-registers-cic-deliberacoes)).

The CIC Portugal 2020 prints a number and a year. The CIC Portugal 2030 prints letters after the year: «PL» for its
plenária, «PRM» for its permanente and «SEFAMI» for its subcommittee of the FAMI programme (Decreto-Lei n.º 5/2023,
artigo 8.º). The letters are part of the number, because each part of the committee numbers its own from 1 in each
year: «01/2023/PL» and «01/2023/PRM» are two Deliberações.

So the key keeps the letters (`6-pl`). Without them, a key would name up to three Deliberações. One key still names
two: the committee's list prints «02/2025/SEFAMI» for one of 25 March and for one of 7 May 2025. A reader of
`pt:cic2030-deliberacao.2025.2-sefami` needs the day too.

Not reached by the rule: a Deliberação of a specialised commission of the first committee
(«Deliberação CETP n.º 2/2019»), a number with a letter («2-N/ 2016»), and a correction of a Deliberação.

A Deliberação that the Diário da República publishes in its 2.ª Série is `deliberacao`. The journal numbers those of
every body in one sequence a year, apart from each other type of act. Take the index of its issue n.º 106 of
1 June 2010:

- Deliberação n.º 967/2010 is of the Conselho Superior de Estatística (the classification of occupations, CPP/2010,
  that the IFICI and NHR portarias name);
- n.º 968 and 969 are of one hospital, 970 to 972 of another and 973 to 979 of a third;
- the same issue's Despachos run from n.º 9293 to 9353, and its Avisos from 10884 to 10992.

So a number and a year name one Deliberação, whatever its body. «Deliberação n.º 1214/2023, de 7 de dezembro, do
Instituto da Segurança Social, I.P.» is `pt:deliberacao.2023.1214`. Like a Despacho, it prints no series and takes
none.

A Deliberação that a body numbers itself and publishes only on its own site has no kind. The two committees above are
the exceptions, each with its own kind. A committee's number and the journal's can be the same. So a reader takes the
kind from the body that the cite names, and a cite that names no body names no kind.
Evidence: [`pt/registers/dr-deliberacoes/`](../evidence.md#e-pt-registers-dr-deliberacoes) (the index's numbers and bodies only; its descriptions
name persons and are not kept).

Codes cited by a name:

A code has a row when its articles are numbered on their own, apart from the act that approves it. A law that is its
own text has no row. So the NRAU is `pt:lei.2006.6`, the AML law `pt:lei.2017.83`,
the RJUE is `pt:dl.1999.555` and the RJRU `pt:dl.2009.307`. The last two are the regimes of urbanisation and building
and of urban renewal, and in each the decree-law's own articles are the regime.

A regime that an act approves in its annex, with articles of its own, is such a code. The RITI, the CIMI and the CIMT
are such codes, and so are these three:

- The regime of Decreto-Lei n.º 21/2007 is `pt:renuncia` («Regime da Renúncia», as the tax administration calls it).
  The decree-law's own articles stay `pt:dl.2007.21`. So «artigo 6.º, n.º 2, do regime» is
  `pt:renuncia@2013-12-31/art_6/par_2` in its text of 31 December 2013.
- The special regimes of Lei n.º 47/2020, Anexo I, are `pt:oss`. The law's own articles stay `pt:lei.2020.47`.
- The regime of investment gold, which Decreto-Lei n.º 362/99 approves and prints in its annex, is `pt:ouro`. The
  decree-law's own articles stay `pt:dl.1999.362`.

A reference never names such an article through the annex of the act that approves it. Each title is the one that the
code's own text prints (the Regime Geral das Infracções Tributárias keeps the spelling of 2001).

The text of a code is held for the rows down to `pt:eoa`, and for `pt:eocc`. For the others, from `pt:cpc` on, the
texts on disk cite their articles, but the code's text is not held. Such a row rests on the act that approves the
code, read from the official PDF of the Diário da República. Two parts of it are read: the article that approves the
code, word for word, and the code's heading after it. The evidence is in
[`pt/registers/codes-cited-by-name/`](../evidence.md#e-pt-registers-codes-cited-by-name): an extract of each act, its address and its sha256. Six of the
acts are scans, read with OCR. For those rows, each title is the one that the approving act prints.

The Estatuto dos Profissionais da Área da Cultura prints no title over its
annex, only «ANEXO (a que se refere o artigo 1.º)». So its title is the one in the article that approves it. The
Azores' Regimento keeps the name that its act of 2003 prints, «Regimento da Assembleia Legislativa Regional dos Açores».
That name is from before the revision of 2004 named the Assembly «da Região Autónoma dos Açores». The Código Comercial
of 1888 is not yet a row. Its official text is printed in the spelling of 1888.

The text held for `pt:eoa@2024-01-19` is the Diário da República's consolidation, and it does not hold all of Lei n.º
6/2024. It still prints the words of 2015 of artigos 192.º, 194.º, 195.º and 196.º, which that law changed. For
example, artigo 195.º, n.º 2, reads «a duração máxima de 18 meses», where the law reads
«O estágio tem a duração máxima de 12 meses». In artigo 3.º, n.º 1, it prints a second alínea «j)», the line of 2015
that the law moved to k) with new words.

Two official texts can print different words (LEXPIN-5-02), and a check reads the text that its edition names. So a
reference to one of those places finds the words of 2015, not those of the law in force from 1 April 2024. The law's
words are those of Lei n.º 6/2024 (`pt:lei.2024.6`), whose text is held beside the page
([`pt/legal-code/eoa/`](../evidence.md#e-pt-legal-code-eoa)).

| Key | Code |
| --- | --- |
| `pt:civa` | Código do Imposto sobre o Valor Acrescentado |
| `pt:riti` | Regime do IVA nas Transações Intracomunitárias |
| `pt:renuncia` | Regime da renúncia à isenção do IVA nas operações relativas a bens imóveis |
| `pt:oss` | Regimes especiais do imposto sobre o valor acrescentado aplicáveis aos sujeitos passivos que prestem serviços a pessoas que não sejam sujeitos passivos, efetuem vendas à distância e determinadas transmissões internas de bens |
| `pt:ouro` | Regime especial aplicável ao ouro para investimento |
| `pt:cirs` | Código do Imposto sobre o Rendimento das Pessoas Singulares |
| `pt:ebf` | Estatuto dos Benefícios Fiscais |
| `pt:circ` | Código do Imposto sobre o Rendimento das Pessoas Coletivas |
| `pt:lgt` | Lei Geral Tributária |
| `pt:rgit` | Regime Geral das Infracções Tributárias |
| `pt:cppt` | Código de Procedimento e de Processo Tributário |
| `pt:crcss` | Código dos Regimes Contributivos do Sistema Previdencial de Segurança Social |
| `pt:cimi` | Código do Imposto Municipal sobre Imóveis |
| `pt:cimt` | Código do Imposto Municipal sobre as Transmissões Onerosas de Imóveis |
| `pt:cis` | Código do Imposto do Selo |
| `pt:cc` | Código Civil |
| `pt:csc` | Código das Sociedades Comerciais |
| `pt:ct` | Código do Trabalho |
| `pt:ccp` | Código dos Contratos Públicos |
| `pt:cdadc` | Código do Direito de Autor e dos Direitos Conexos |
| `pt:cpi` | Código da Propriedade Industrial |
| `pt:crpredial` | Código do Registo Predial |
| `pt:cn` | Código do Notariado |
| `pt:crp` | Constituição da República Portuguesa |
| `pt:eoa` | Estatuto da Ordem dos Advogados |
| `pt:cpc` | Código de Processo Civil |
| `pt:cfi` | Código Fiscal do Investimento |
| `pt:ciec` | Código dos Impostos Especiais de Consumo |
| `pt:cire` | Código da Insolvência e da Recuperação de Empresas |
| `pt:cpa` | Código do Procedimento Administrativo |
| `pt:ltfp` | Lei Geral do Trabalho em Funções Públicas |
| `pt:cisv` | Código do Imposto sobre Veículos |
| `pt:ciuc` | Código do Imposto Único de Circulação |
| `pt:cp` | Código Penal |
| `pt:cpp` | Código de Processo Penal |
| `pt:cvm` | Código dos Valores Mobiliários |
| `pt:cestrada` | Código da Estrada |
| `pt:cexpropriacoes` | Código das Expropriações |
| `pt:rggr` | Regime Geral da Gestão de Resíduos |
| `pt:rgicsf` | Regime Geral das Instituições de Crédito e Sociedades Financeiras |
| `pt:eocc` | Estatuto da Ordem dos Contabilistas Certificados |
| `pt:epac` | Estatuto dos Profissionais da Área da Cultura |
| `pt:eci` | Estatuto do Cuidador Informal |
| `pt:crcomercial` | Código do Registo Comercial |
| `pt:cam` | Código das Associações Mutualistas |
| `pt:rjrcbe` | Regime Jurídico do Registo Central do Beneficiário Efetivo |
| `pt:rjo` | Regime Jurídico dos Jogos e Apostas Online |
| `pt:leo` | Lei de Enquadramento Orçamental |
| `pt:rar` | Regimento da Assembleia da República |
| `pt:rce` | Regimento do Conselho de Estado |
| `pt-20:ral` | Regimento da Assembleia Legislativa Regional dos Açores |

The name `crp` is the Constituição da República Portuguesa, as the texts cite it («art.º 227.º n.º 1 al. i) da CRP»).
The land register code is therefore `crpredial`. The text held for `pt:crp@2005-08-12` is the Diário da República's
consolidation, whose newest change is Lei Constitucional n.º 1/2005, of 12 August 2005; so its edition is `2005-08-12`
([`pt/dre-versions/constituicao/`](../evidence.md#e-pt-dre-versions-constituicao)). The journal's print of the whole text that this law republished
is held beside the page ([`pt/legal-code/constituicao/`](../evidence.md#e-pt-legal-code-constituicao)). The two differ in 25 places, none in
artigo 103.º, and a check reads the page (LEXPIN-5-02).

The accounting standards:

The standards of the Sistema de Normalização Contabilística are cited by a name, as a code is. Each numbers its own
paragraphs: `pt:ncrf-27@2015-07-29/par_5` is paragraph 5 of NCRF 27. The key is the short name that the texts print,
in small letters, with the standard's number where it has one. So `NCRF 27` is `ncrf-27`, `NCRF-PE` is `ncrf-pe`,
`NC-ME` is `nc-me`, `NI 1` is `ni-1`, and the Estrutura Conceptual (`EC`) is `ec`.

Each standard was published as an Aviso in the Diário da República, 2.ª série, n.º 146, of 29 July 2015. That text is
its edition, `2015-07-29`. Aviso n.º 3055/2025/2 changes NCRF 25; the text of NCRF 25 as changed is not held.

| Key | Standard | Published as |
| --- | --- | --- |
| `pt:ec` | Estrutura Conceptual | Aviso n.º 8254/2015 |
| `pt:nc-me` | Norma Contabilística para Microentidades | Aviso n.º 8255/2015 |
| `pt:ncrf-1` | Norma Contabilística e de Relato Financeiro 1 | Aviso n.º 8256/2015 |
| `pt:ncrf-2` | Norma Contabilística e de Relato Financeiro 2 | Aviso n.º 8256/2015 |
| `pt:ncrf-3` | Norma Contabilística e de Relato Financeiro 3 | Aviso n.º 8256/2015 |
| `pt:ncrf-4` | Norma Contabilística e de Relato Financeiro 4 | Aviso n.º 8256/2015 |
| `pt:ncrf-5` | Norma Contabilística e de Relato Financeiro 5 | Aviso n.º 8256/2015 |
| `pt:ncrf-6` | Norma Contabilística e de Relato Financeiro 6 | Aviso n.º 8256/2015 |
| `pt:ncrf-7` | Norma Contabilística e de Relato Financeiro 7 | Aviso n.º 8256/2015 |
| `pt:ncrf-8` | Norma Contabilística e de Relato Financeiro 8 | Aviso n.º 8256/2015 |
| `pt:ncrf-9` | Norma Contabilística e de Relato Financeiro 9 | Aviso n.º 8256/2015 |
| `pt:ncrf-10` | Norma Contabilística e de Relato Financeiro 10 | Aviso n.º 8256/2015 |
| `pt:ncrf-11` | Norma Contabilística e de Relato Financeiro 11 | Aviso n.º 8256/2015 |
| `pt:ncrf-12` | Norma Contabilística e de Relato Financeiro 12 | Aviso n.º 8256/2015 |
| `pt:ncrf-13` | Norma Contabilística e de Relato Financeiro 13 | Aviso n.º 8256/2015 |
| `pt:ncrf-14` | Norma Contabilística e de Relato Financeiro 14 | Aviso n.º 8256/2015 |
| `pt:ncrf-15` | Norma Contabilística e de Relato Financeiro 15 | Aviso n.º 8256/2015 |
| `pt:ncrf-16` | Norma Contabilística e de Relato Financeiro 16 | Aviso n.º 8256/2015 |
| `pt:ncrf-17` | Norma Contabilística e de Relato Financeiro 17 | Aviso n.º 8256/2015 |
| `pt:ncrf-18` | Norma Contabilística e de Relato Financeiro 18 | Aviso n.º 8256/2015 |
| `pt:ncrf-19` | Norma Contabilística e de Relato Financeiro 19 | Aviso n.º 8256/2015 |
| `pt:ncrf-20` | Norma Contabilística e de Relato Financeiro 20 | Aviso n.º 8256/2015 |
| `pt:ncrf-21` | Norma Contabilística e de Relato Financeiro 21 | Aviso n.º 8256/2015 |
| `pt:ncrf-22` | Norma Contabilística e de Relato Financeiro 22 | Aviso n.º 8256/2015 |
| `pt:ncrf-23` | Norma Contabilística e de Relato Financeiro 23 | Aviso n.º 8256/2015 |
| `pt:ncrf-24` | Norma Contabilística e de Relato Financeiro 24 | Aviso n.º 8256/2015 |
| `pt:ncrf-25` | Norma Contabilística e de Relato Financeiro 25 | Aviso n.º 8256/2015 |
| `pt:ncrf-26` | Norma Contabilística e de Relato Financeiro 26 | Aviso n.º 8256/2015 |
| `pt:ncrf-27` | Norma Contabilística e de Relato Financeiro 27 | Aviso n.º 8256/2015 |
| `pt:ncrf-28` | Norma Contabilística e de Relato Financeiro 28 | Aviso n.º 8256/2015 |
| `pt:ncrf-pe` | Norma Contabilística e de Relato Financeiro para Pequenas Entidades | Aviso n.º 8257/2015 |
| `pt:ni-1` | Norma Interpretativa 1 | Aviso n.º 8258/2015 |
| `pt:ni-2` | Norma Interpretativa 2 | Aviso n.º 8258/2015 |
| `pt:ncrf-esnl` | Norma Contabilística e de Relato Financeiro para Entidades do Setor Não Lucrativo | Aviso n.º 8259/2015 |

The Social Security Institute's guides:

The Instituto da Segurança Social, I.P. publishes its practical guides («Guias Práticos») in one list. In its
«FICHA TÉCNICA», each guide prints its title and a number with a version:
«Guia Prático – Novo Regime dos Trabalhadores Independentes (1009 – v1.09)». A guide has no year, so it is no kind.
The register names each numbered guide by a rule made from the institute's own number, as the register of Ireland
names Revenue's numbered manuals.

| The institute's number | The name | What it is |
| --- | --- | --- |
| `(<number> – v<version>)` | `pt:iss-gp-<number>` | A numbered Guia Prático: `(1009 – v1.09)` is `pt:iss-gp-1009`, `(N 39 - v4.27)` is `pt:iss-gp-n39`, `(7017-A – v4.25)` is `pt:iss-gp-7017a` |

The rule:

- A name is in the register only when the institute's list has its number. The register holds that list
  ([`pt/registers/iss-guias/guides.json`](../evidence.md#e-pt-registers-iss-guias-guides-json)): 130 numbered guides, each with its print, its title and
  its file. A name that the list does not have is not in the register: `pt:iss-gp-9999` is refused.
- The name writes the number without the spaces and hyphens of its print, in small letters. A number has one of three
  forms: four digits, «N» and two digits, or «P» and two digits. Each form has one letter after it, or none. No two
  guides of the list print the same number, and a guide keeps its number from one version to the next. The version is
  no part of the name.
- The number is the one that the Portuguese edition prints. A translation prints the number of its guide and is the
  same guide in another language.
- A guide that prints a number of another form gets no name until the institute prints one of a known form. In the
  list, these are «(66 – v1.03)» (its file name reads N66) and «(35 A – V4.07)».
- A document of the institute that prints no number is a code cited by a name, with a row of its own when a text
  cites it.
- The list is fetched again each year, and the check says which numbers are new or gone.

| Key | Document |
| --- | --- |
| `pt:iss-pf-trabalhadores-independentes` | Perguntas Frequentes – Novo regime dos Trabalhadores Independentes |

Short forms. The official texts often cite a code by a short form instead of its title. The acts and the doctrine on
disk print «Código do IVA» and «CIVA» more than 4,000 times in a cite of an article. The count of each form is in
[`pt/registers/short-forms/short-forms.json`](../evidence.md#e-pt-registers-short-forms-short-forms-json). A short form names its code only in a cite of an
article («artigo 53.º do Código do IVA»). Elsewhere, «CC» or «CE» name other things.

Each form below is printed so by an official text on disk: an act of the Diário da República, a code as published, or
the tax administration's doctrine. For each form, [`pt/registers/short-forms/`](../evidence.md#e-pt-registers-short-forms) gives how often it is
printed, in how many files, and one cite.

A form that a text prints for another act is not listed. «artigo 861º - A do CPC» (Ofício-Circulado n.º 30089/2006)
is of the Código de Processo Civil of 1961. Lei n.º 41/2013 replaced that code, with other article numbers, and the
code of 1961 has no row yet. «DR» names a Decreto Regulamentar and the Diário da República alike, so it is not listed.
A form that no official text prints is not listed either, however common.

| Code or kind | Short forms the official texts print | Key |
| --- | --- | --- |
| Código do Imposto sobre o Valor Acrescentado | CIVA, Código do IVA | `pt:civa` |
| Regime do IVA nas Transações Intracomunitárias | RITI | `pt:riti` |
| Código do Imposto sobre o Rendimento das Pessoas Singulares | CIRS, Código do IRS | `pt:cirs` |
| Estatuto dos Benefícios Fiscais | EBF | `pt:ebf` |
| Código do Imposto sobre o Rendimento das Pessoas Coletivas | CIRC, Código do IRC | `pt:circ` |
| Lei Geral Tributária | LGT | `pt:lgt` |
| Regime Geral das Infracções Tributárias | RGIT | `pt:rgit` |
| Código de Procedimento e de Processo Tributário | CPPT | `pt:cppt` |
| Código do Imposto Municipal sobre Imóveis | CIMI, Código do IMI | `pt:cimi` |
| Código do Imposto Municipal sobre as Transmissões Onerosas de Imóveis | CIMT, Código do IMT | `pt:cimt` |
| Código do Imposto do Selo | Código do IS | `pt:cis` |
| Código Civil | CC | `pt:cc` |
| Código das Sociedades Comerciais | CSC | `pt:csc` |
| Código dos Contratos Públicos | CCP | `pt:ccp` |
| Código do Direito de Autor e dos Direitos Conexos | CDADC | `pt:cdadc` |
| Código da Propriedade Industrial | CPI | `pt:cpi` |
| Constituição da República Portuguesa | CRP | `pt:crp` |
| Código Fiscal do Investimento | CFI | `pt:cfi` |
| Código dos Impostos Especiais de Consumo | CIEC, Código dos IEC | `pt:ciec` |
| Código da Insolvência e da Recuperação de Empresas | CIRE | `pt:cire` |
| Lei Geral do Trabalho em Funções Públicas | LTFP | `pt:ltfp` |
| Código do Imposto sobre Veículos | Código do ISV | `pt:cisv` |
| Código do Imposto Único de Circulação | Código do IUC | `pt:ciuc` |
| Regime Geral da Gestão de Resíduos | RGGR | `pt:rggr` |
| Regime Geral das Instituições de Crédito e Sociedades Financeiras | RGICSF | `pt:rgicsf` |
| Lei de Enquadramento Orçamental | LEO | `pt:leo` |
| Regime Jurídico dos Jogos e Apostas Online | RJO | `pt:rjo` |
| Decreto-Lei (a kind of act) | DL, D.L. | the kind `dl` |

A first day in force. An edition's first day is the latest of the days on which the changes it holds entered into
force (LEXPIN-5-03). Where the act that made such a change states no day of its own, the day is given by the lei
formulário in force then (Lei n.º 74/98, artigo 2.º n.º 2 and n.º 4: the fifth day after publication, counted from the
next day), and the register holds the mainland's day. In the text Lei n.º 2/2005 republished (in force from 29 January
2005 to 30 June 2006), artigo 2.º n.º 3 gave the Autonomous Regions the fifteenth day and places abroad the thirtieth;
Lei n.º 26/2006 repealed it, so since 1 July 2006 the day is the same for the whole territory and abroad. Example: Lei
Constitucional n.º 1/2005, published on 12 August 2005, states no day, so `pt:crp@2005-08-12` is in force from 17
August 2005. The evidence: the law as Lei n.º 2/2005 republished it
([`pt/legal-code/lei-formulario-74-98/lei-2-2005-dr-2005-01-24.reading.txt`](../evidence.md#e-pt-legal-code-lei-formulario-74-98-lei-2-2005-dr-2005-01-24-reading-txt)) and as Lei n.º 43/2014
republished it ([`pt/legal-code/lei-formulario-74-98/lei-43-2014-dr-2014-07-11.reading.txt`](../evidence.md#e-pt-legal-code-lei-formulario-74-98-lei-43-2014-dr-2014-07-11-reading-txt)); the
Diário da República's pages of the law and of the Constitution, which give the day each change entered into force
([`pt/dre-versions/lei-formulario/lei-formulario-dre-2014-07-11.txt`](../evidence.md#e-pt-dre-versions-lei-formulario-lei-formulario-dre-2014-07-11-txt),
[`pt/dre-versions/constituicao/constituicao-dre-2005-08-12.txt`](../evidence.md#e-pt-dre-versions-constituicao-constituicao-dre-2005-08-12-txt)); and Lei Constitucional n.º 1/2005
([`pt/legal-code/constituicao/lei-constitucional-1-2005-dr-2005-08-12.reading.txt`](../evidence.md#e-pt-legal-code-constituicao-lei-constitucional-1-2005-dr-2005-08-12-reading-txt)).

Worked examples:

| Citation | LexPin |
| --- | --- |
| CIVA, artigo 18.º, n.º 1, alínea c) | `pt:civa@2026-05-20/art_18/par_1/pnt_c` |
| CIVA, artigo 6.º, n.º 6, alínea a), a contrario | `pt:civa@2026-05-20/art_6/par_6/pnt_a!a-contrario` |
| CIVA, Lista I, verba 2.27 | `pt:civa@2026-05-20/anx_lista-i/pnt_2.27` |
| CIVA, artigo 58.º-A, n.º 1 | `pt:civa@2026-05-20/art_58-a/par_1` |
| Lei n.º 10-A/2022, artigo 4.º, n.º 1, alínea c) | `pt:lei.2022.10-a@2024-12-31/art_4/par_1/pnt_c` |
| Ofício-Circulado n.º 30135/2012, ponto 8 | `pt:at-oc.2012.30135@orig/pnt_8` |
| Constituição da República Portuguesa, artigo 103.º, n.º 3, the text republished on 12 August 2005 | `pt:crp@2005-08-12/art_103/par_3` |

## History

| Version | Date | Change |
| --- | --- | --- |
| v0 working draft | 30 November 2026 | Written on 30 November 2026 as Annex D of OBT Part 7. It covered the kinds of act held against Lei n.º 74/98, the 20 codes cited by a name, the series rule, the Circular rule and the worked examples. The history of `../lexpin-v0.md` has each step. Moved here the same day, word for word, when LexPin became a standard of its own. Only the two sentences that name the document changed, and the rule ids have the prefix `LEXPIN-`. |
| v0 working draft | 30 November 2026 | Two kinds of the Regions: `portaria` (a Portaria of a Regional Government) and `cgr-resolucao` (a resolution of its council). Each rule is read from the Region's own official journal. The Region has one number sequence for its Portarias and another for the council's resolutions. In the Azores, the Portarias of the II Série have a sequence apart. The paragraph on the names with no kind yet no longer lists them; the state of the register does. |
| v0 working draft | 30 November 2026 | Two kinds of bodies that number their own rules. `asf-nr` is a Norma Regulamentar of the insurance and pension funds supervisor, read from three of them as the Diário da República prints them. `unileo-nt` is a Norma Técnica of UNILEO, read from the body's own page of them. The paragraph on the kinds outside the list no longer names them one by one: each row of the table says what its kind is. |
| v0 working draft | 30 November 2026 | The accounting standards of the Sistema de Normalização Contabilística are codes cited by a name, with 34 keys. They are the Estrutura Conceptual, the standard for micro-entities, the 28 NCRF, the NCRF for small entities and for the non-profit sector, and the two Normas Interpretativas. Each key is the short name the texts print, and each standard's edition is the Aviso of 29 July 2015 that published it. |
| v0 working draft | 1 December 2026 | The Constitution has its row, `pt:crp`: its text is held, as Lei Constitucional n.º 1/2005 republished it (edition `2005-08-12`), with a worked example. |
| v0 working draft | 1 December 2026 | Two kinds of the committees that steer the European funds. The key of `cic2020-deliberacao` has a number and a year. `cic2030-deliberacao` has a number, a year and the letters of the part of the committee that decided, which are part of the number. Each rule is read from the committee's own list and from the law that makes it. |
| v0 working draft | 2 December 2026 | Two codes that an act approves in its annex. `pt:renuncia` is the regime of the option to tax a property (Decreto-Lei n.º 21/2007, its annex). `pt:oss` names the special regimes of Lei n.º 47/2020, Anexo I. Each title is the heading the act prints over its annex. The rule is LEXPIN-5-07. |
| v0 working draft | 2 December 2026 | Two kinds of Madeira: `despacho` and `decl-ret`, each read from the Region's own journal of 2026. Its II Série numbers the Despachos in one sequence for the Region (two departments, numbers that follow), and its I Série printed none in 154 issues. Each series numbers its own Declarações de Retificação (n.º 10/2026 is in both, two documents), so the II Série's key takes `.s2`. The journal prints them with no letter of the Region after the year («Despacho n.º 19/2026»), as it prints its Portarias. |
| v0 working draft | 3 December 2026 | A kind of the 2.ª Série: `deliberacao`, the Deliberação of any body that the Diário da República publishes. It is read from the index of one issue: one sequence a year for every body, apart from each other type of act. |
| v0 working draft | 3 December 2026 | Twenty-three codes cited by a name whose text is not held, found by the full count of what the texts on disk cite. They are the codes of civil, criminal and administrative procedure, investment tax, excise, vehicle taxes, insolvency, public employment, securities, road traffic, expropriation, waste and banking. The others are the accountants' statute (`pt:eocc`, annex I of Lei n.º 139/2015, held whole), the culture professionals' and the informal carers' statutes, the commercial register, mutual associations, the beneficial owner register, online gambling and the budget framework law. Each row rests on the act that approves the code, read from its official PDF. The RJUE and the RJRU are their decree-laws' own articles, so they have no row. |
| v0 working draft | 3 December 2026 | Short forms for 27 codes and for the Decreto-Lei. They are the forms that the official texts on disk print in a cite of an article («CIVA», «Código do IVA», «EBF», «LTFP», «DL»), each with one cite. |
| v0 working draft | 3 December 2026 | The last two names that the count found with no kind are outside version 0, because their body does not publish them. They are an opinion of the Centro de Estudos Fiscais and an internal note of the former DGCI. Every kind of Portugal is now checked. |
| v0 working draft | 3 December 2026 | The Regimentos (rules of procedure) of the bodies the Constitution names. The numbered acts have the kinds `ar-regimento` and `ce-regimento`. The rules are three codes cited by a name: `pt:rar`, `pt:rce` and `pt-20:ral`. Madeira's Regimento is its Resolução n.º 1/2000/M. Each is read from its official PDF. |
| v0 working draft | 4 December 2026 | The Social Security Institute's numbered Guias Práticos are named by a rule from the institute's own number (`pt:iss-gp-1009`), and the register holds the institute's list of them (130). Its Perguntas Frequentes, which print no number, are a code cited by a name (`pt:iss-pf-trabalhadores-independentes`). |
| v0 working draft | 4 December 2026 | The securities regulator's Regulamentos and Instruções have their kinds, `cmvm-regulamento` and `cmvm-instrucao`. The CMVM numbers both by the year it approves them. Each kind's rule is read from the official copy of its acts. |
| v0 working draft | 5 December 2026 | Every worked example names its edition (LexPin v0, LEXPIN-4-01): the regime of the waiver `@2013-12-31`, NCRF 27 `@2015-07-29`, the Ofício-Circulado `@orig`. The count of «Código do IVA» and «CIVA» is given as more than 4,000 instead of two exact numbers. The count grows with each official text that lands, and its file holds the exact numbers. |
| v0 working draft | 10 December 2026 | The Estatuto da Ordem dos Advogados has its row, `pt:eoa`: the annex of Lei n.º 145/2015, its articles numbered on their own. Its text is held, as the Diário da República consolidates it (edition `2024-01-19`, Lei n.º 6/2024). |
| v0 working draft | 12 December 2026 | The register says where the text of `pt:eoa@2024-01-19` is not the law. The Diário da República's consolidation still prints the words of 2015 of artigos 192.º, 194.º, 195.º and 196.º, which Lei n.º 6/2024 changed. It also prints a second alínea «j)» in artigo 3.º, n.º 1. A statute of a professional order is enacted by the Assembleia da República, not published by the order, and the sentence on `pt:eocc` and `pt:eoa` now says so. |
| v0 working draft | 13 December 2026 | The register is rewritten in plain language: long sentences split, plain words, repeats cut. Words only: no rule, key, example, evidence path, quote, number or rule word changed. |
| v0 working draft | 15 December 2026 | The head says why a numbered act has no row: its key comes from its official number. A numbered guide of the Instituto da Segurança Social has none either: the register names it by a rule and holds the institute's list. A code cited by a name has a row in a table of codes. Words only: no rule, key or example changed. |
| v0 working draft | 15 December 2026 | Correction to the second row of 3 December. Of the twenty-three codes that row added, twenty-two have no text held. The text of `pt:eocc` is held: Lei n.º 139/2015, whose annex I it is, whole ([`pt/accounting/occ-estatuto/`](../evidence.md#e-pt-accounting-occ-estatuto)), and the Diário da República's consolidation ([`pt/legal-code/eocc/`](../evidence.md#e-pt-legal-code-eocc)). The row of 3 December stays as it was written: a row of the History is never rewritten, and a later row corrects it. |
| v0 working draft | 15 December 2026 | The regime of investment gold has its row, `pt:ouro`: the annex of Decreto-Lei n.º 362/99, its articles numbered on their own (1.º to 13.º). The decree-law's own four articles stay `pt:dl.1999.362`. Its text is held, as the Diário da República consolidates the decree-law ([`pt/legislation/dl-362-99-consolidado-2026-12-12.txt`](../evidence.md#e-pt-legislation-dl-362-99-consolidado-2026-12-12-txt)). |
| v0 working draft | 18 December 2026 | A paragraph says how the register finds an edition's first day in force where the act that made a change it holds states no day of its own: the lei formulário in force then gives the day (Lei n.º 74/98, artigo 2.º n.º 2 and n.º 4), and the register holds the mainland's day. Until 30 June 2006, artigo 2.º n.º 3 gave the Autonomous Regions and places abroad later days. The paragraph names its evidence. The words on `pt:crp@2005-08-12` now name the text its edition reads, the Diário da República's consolidation, and the journal's print held beside it. No key, rule id or example changed. |
