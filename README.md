# Blackfire Systems — Website V4
## Functional Tester walkthrough + security hardening

Static GitHub Pages source. Copy the contents (including hidden .github and
.well-known folders) into the existing blackfiresystemsllc.github.io repository;
preserve the repository's .git directory. Review the changes, commit and push to
main through your normal release process. GitHub Pages must use **GitHub Actions**
as the publishing source.

## Local preview and checks

PowerShell from the directory containing index.html:

```powershell
py scripts/security_check.py
node scripts/test-role-tour.cjs
node scripts/test-role-dom.cjs
node scripts/test-quick-tour.cjs
py -m http.server 8080
```

Open http://localhost:8080/. No package installation is required. Node.js is used
for tests only; the site uses browser-native HTML, CSS and JavaScript.

After intentionally changing a local JavaScript or stylesheet, refresh the SRI
hashes with `py scripts/security_check.py --refresh-integrity`, then validate.
GitHub Actions only validates and does not silently refresh hashes.
See SECURITY-HARDENING.md for deployment and account safeguards.

## Pages

- Home, Products, Research & innovation, Government solutions, About, Contact
- Rulithane: corporate product description and nine illustrative workspace previews
- Functional Tester walkthrough: 23 chapters and 88 interactive example actions.
  Grouped workspaces follow the navigation proposed in the Package 22.3 source-based
  workflow/UX review; the individual chapters preserve the existing operational
  sections described there. Visitors can follow the order or freely explore.
- Quick tour: original seven-step fictional lifecycle with a downloadable text summary.
- 404: recovery link.

The full tour shows scope inspection, development-only Test Data Center, inventory
and onboarding, benchmark and STIG/ACAS coverage, intake, finding intelligence,
native findings, procedures, remediation, verification, POA&M, control assessments,
optional RMF cases, authorization dossiers, monitoring, evidence, eMASS worksheets,
readiness reports and scoped audit. It is based on Package 22.3 review and Packages
16–22 testing/upgrade guides, not a live application or exact screen replica.
The grouped navigation is an illustration of **proposed** Package 23 UX, not a
claim those UI changes have already shipped. The tester has 52 delegable
operational permissions in Package 22 when enabled in development; guarded
operations remain subject to scoped grants, valid state and independent review.
Protected identity and deployment administration are excluded. Reviewer results
are labeled as illustrations from a separate authorized actor.

Both tours are entirely fictional, browser-local and session-only. No real
upload, login, credential, storage, scanning, script execution, connection to
Rulithane or eMASS, official risk acceptance or authorization occurs.
The full role explorer's chapters are self-contained examples; freely jumping
between them does not actually create or modify records in other workspaces.
Downloading a completion summary creates a local plain-text file, not an
actual Rulithane or official export. Concept imagery is illustrative and does
not depict Blackfire facilities. Rulithane remains in engineering development
and functional testing.

## Publishing

The new workflow runs validation and tests for PRs and main, stages exactly the
public file allowlist, and publishes only from main. It does not publish this
README, source review notes, tests, local tooling, or repository configuration.
Run GitHub Actions and confirm the published page, domain, HTTPS, and headers.
