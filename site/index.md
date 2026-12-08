# LexPin

One string pins one place in the law: any act of the EU or of a State, in one dated text, checkable by a machine.

A LexPin is `jur:act@edition/path`: the jurisdiction (`eu`, `pt`), the act (`dir.2006.112`, `civa`), the day of the text (`@2025-04-14`), and the place (`art_44/par_1/pnt_a`). The edition is always named: an act's text changes over time, so a string with no edition names no one text.

## Look a place up

The page reads a LexPin, or a citation as a law prints it («Article 44 of Directive 2006/112/EC», «Art. 53.º, n.º 2, CIVA»), and says whether the register holds the act and its edition, and the days that edition was the text in force. Given a day, it says whether that edition was the text in force then. Where this site may publish the edition's text, it shows the words of the place. The text in the official journal always prevails.

Link a string to its check: `https://lexpin.org/?ref=` and the string (`https://lexpin.org/?ref=eu:dir.2006.112@2025-04-14/art_2`). Only `%`, `&`, `#`, `+` and spaces are escaped.

## The fingerprint of a quote

A LexPin can end in `#q=` and 16 characters: the fingerprint of the exact words it means, made by algorithm `lexpin-q1` (Unicode NFC; each run of white space (U+0009 to U+000D, U+0020, U+00A0, U+1680, U+2000 to U+200A, U+2028, U+2029, U+202F, U+205F, U+3000, U+FEFF) to one space U+0020; no space at the start or the end; SHA-256 of the UTF-8 bytes (a lone surrogate, which has no UTF-8 form, as U+FFFD); the first 16 lower-case hexadecimal characters). `#q=` always means `lexpin-q1`: a later algorithm would be `lexpin-q2`, written `#q2=`, so a LexPin written today keeps its meaning. The page makes one, and compares it with a fingerprint or a LexPin that ends in one, in its box «Make the fingerprint of a quote». In code: `quoteFingerprint` and `compareQuote` of `@lexpin-standard/lexpin/fingerprint`, in a browser or in Node.

## The texts this site holds

- [Council Directive 2006/112/EC of 28 November 2006 on the common system of value added tax, the text dated 14 April 2025](https://lexpin.org/acts/eu/dir.2006.112@2025-04-14.json): `eu:dir.2006.112@2025-04-14`, its parts and their words (JSON). © European Union, https://eur-lex.europa.eu, CC BY 4.0.
- [Council Implementing Regulation (EU) No 282/2011 of 15 March 2011 laying down implementing measures for Directive 2006/112/EC on the common system of value added tax (recast), the text dated 14 April 2025](https://lexpin.org/acts/eu/reg-impl.2011.282@2025-04-14.json): `eu:reg-impl.2011.282@2025-04-14`, its parts and their words (JSON). © European Union, https://eur-lex.europa.eu, CC BY 4.0.

## Country by country

Today: 4 of 28 complete, 12 started, 12 not started. The table: https://lexpin.org/ (section «Country by country»).
