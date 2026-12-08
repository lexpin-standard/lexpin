# Security policy

Report a vulnerability in private. Never put it in a public issue.

## How to report

Use GitHub's private reporting: the **Report a vulnerability** button on this repository's **Security** tab, or
https://github.com/lexpin-standard/lexpin/security/advisories/new. Say:

- what is affected: the clause and rule id of the spec, or the package and its version;
- how to make it happen, step by step;
- what it lets someone do (for example: a string that the reader takes, but that names another place than it says).

## What is in scope

- The spec: a rule that lets one string name two places, or lets a changed quote pass the check.
- The reference implementation (this package: the reader, the check, the citation reader, the fingerprint).
- The site lexpin.org and its check page.

## What happens next

The editors confirm that they have your report, work on it with you in the private advisory, and agree with you when
it is made public. They name you in the advisory if you want.
