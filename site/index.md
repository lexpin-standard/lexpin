# LexPin

One string pins one place in the law: any act of the EU or of a State, in one dated text, checkable by a machine.

A LexPin is `jur:act@edition/path`: the jurisdiction (`eu`, `pt`), the act (`dir.2006.112`, `civa`), the day of the text (`@2025-04-14`), and the place (`art_44/par_1/pnt_a`). The edition is always named: an act's text changes over time, so a string with no edition names no one text.

## Look a place up

The page reads a LexPin, or a citation as a law prints it («Article 44 of Directive 2006/112/EC», «Art. 53.º, n.º 2, CIVA»), and says whether the register holds the act and its edition, and the days that edition was the text in force. Given a day, it says whether that edition was the text in force then. Where this site may publish the edition's text, it shows the words of the place. The text in the official journal always prevails.

Link a string to its check: `https://lexpin.org/?ref=` and the string (`https://lexpin.org/?ref=eu:dir.2006.112@2025-04-14/art_2`). Only `%`, `&`, `#`, `+` and spaces are escaped.

## The fingerprint of a quote

A LexPin can end in `#q=`, the first and the last word of the exact words it means and `:` with 16 characters, their fingerprint (`#q=the..person:a6a42e7a798b2e7e`), made by algorithm `lexpin-q1` (the Latin ligatures U+FB00 to U+FB06 to their letters, and the full-width forms U+FF01 to U+FF5E to ASCII; then Unicode NFC (Unicode 17.0.0); lower case, by the default lower-case mapping with no language rule; then NFC again; U+0027, U+02BC, U+2018, U+2019 and U+201B between two letters, marks or digits other than U+02BC to U+0027, elsewhere to U+0022; every other quotation mark (U+0022, U+00AB, U+00BB, U+201A, U+201C to U+201F, U+2039, U+203A, U+2E42, U+300C to U+300F, U+301D to U+301F, U+FE41 to U+FE44, U+FF62, U+FF63) to U+0022; every dash and minus (U+2010 to U+2015, U+2212, U+FE58, U+FE63) to U+002D; white space (U+0009 to U+000D, U+0020, U+00A0, U+1680, U+2000 to U+200A, U+2028, U+2029, U+202F, U+205F, U+3000, U+FEFF) next to punctuation (general category P) removed; each other run of it to one space U+0020; all before the first word and after the last word removed (a word: a run of letters, marks and digits, general categories L, M and N); SHA-256 of the UTF-8 bytes (a lone surrogate, which has no UTF-8 form, as U+FFFD); the first 16 lower-case hexadecimal characters; written after #q= with the first word, .. and the last word before them, and : (one word: the word and :)). Capitals, the form of quotation marks and dashes, and punctuation at the ends do not change it; letters, digits and accents do. A checker finds the words at the place from the LexPin alone. `#q=` means `lexpin-q1`, whose rule changed with the spec's text of 15 December 2026: a `#q=` written before is not one now. A later algorithm would be `lexpin-q2`, written `#q2=`. The page makes one, and compares it with a fingerprint or a LexPin that ends in one, in its box «Make the fingerprint of a quote». In code: `quoteFingerprint` and `compareQuote` of `@lexpin-standard/lexpin/fingerprint`, in a browser or in Node.

## The texts this site holds

- [Council Directive 2006/112/EC of 28 November 2006 on the common system of value added tax, the text dated 14 April 2025](https://lexpin.org/acts/eu/dir.2006.112@2025-04-14.json): `eu:dir.2006.112@2025-04-14`, its parts and their words (JSON). © European Union, https://eur-lex.europa.eu, CC BY 4.0.
- [Council Implementing Regulation (EU) No 282/2011 of 15 March 2011 laying down implementing measures for Directive 2006/112/EC on the common system of value added tax (recast), the text dated 14 April 2025](https://lexpin.org/acts/eu/reg-impl.2011.282@2025-04-14.json): `eu:reg-impl.2011.282@2025-04-14`, its parts and their words (JSON). © European Union, https://eur-lex.europa.eu, CC BY 4.0.
- [Council Directive 2011/96/EU of 30 November 2011 on the common system of taxation applicable in the case of parent companies and subsidiaries of different Member States (recast), the text dated 17 February 2015](https://lexpin.org/acts/eu/dir.2011.96@2015-02-17.json): `eu:dir.2011.96@2015-02-17`, its parts and their words (JSON). © European Union, https://eur-lex.europa.eu, CC BY 4.0.
- [Council Directive 2003/49/EC of 3 June 2003 on a common system of taxation applicable to interest and royalty payments made between associated companies of different Member States, the text dated 1 July 2013](https://lexpin.org/acts/eu/dir.2003.49@2013-07-01.json): `eu:dir.2003.49@2013-07-01`, its parts and their words (JSON). © European Union, https://eur-lex.europa.eu, CC BY 4.0.

## Country by country

Today: 4 of 28 complete, 12 started, 12 not started. The table: https://lexpin.org/ (section «Country by country»).
