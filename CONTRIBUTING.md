# Contributing to LexPin

LexPin is decided in the open, in this repository. The spec is `spec/lexpin-v0.md`; this page is the short form.

## Ask, report, propose

- **A question or a mistake:** open an issue. For a mistake in the spec, name the clause and the rule id (for example
  `LEXPIN-4-16`). For a mistake in a register, name the register, the row, and the official text that says otherwise,
  with its address.
- **A new kind of act, a new body or a new jurisdiction:** open an issue with one act of that kind as its publisher
  prints it (its address, its number, its date). A kind goes into a register only from an official text (clause 5).
- **A change:** open a pull request. The editors accept or refuse each one here, and say why when they refuse.
- **A vulnerability:** never in an issue. See `SECURITY.md`.

## Sign off every commit

Each commit carries a `Signed-off-by:` line with your name and e-mail address. `git commit -s` adds it. The line is
your statement under the Developer Certificate of Origin 1.1 (https://developercertificate.org) that you wrote the
change, or have the right to submit it, under the licences of this repository. No contributor licence agreement is
asked.

## A change to the spec or a register

- It comes with its test in the same pull request: a vector that the change adds or moves
  (`vectors/legal-reference-vectors.json`), or a test of the package.
- A reference that was valid stays valid (clause 10): a change adds a kind, a reading, a row or a jurisdiction, and
  never gives an existing string another meaning.
- A rule's id is never used again for another rule.
- Each text keeps its history: the change, its date, and what it changed.

## Before you open the pull request

- Run the tests: `npm ci && npm test && npm run typecheck`. The same commands run on every pull request.
- A fact in a register cites the official text it is read from. A practitioner's manual, a guide or a news page is
  not an official text.
- Examples use sample data only, never a real person or a real company.

## Licences

The text (`spec/`, the site's words) is under CC BY 4.0 (`LICENSE-CC-BY-4.0`). The code and the vectors are under the
Apache License 2.0 (`LICENSE`). A contribution is given under the licence of the file it changes.
