# Blackfire Systems — Website V5.1 — cache-safe release
## Connected Functional Tester product demonstration + security hardening

Static GitHub Pages source. Copy the contents (including hidden .github and
.well-known folders) into the existing blackfiresystemsllc.github.io repository;
preserve the repository's .git directory. Review the changes, commit and push to
main through your normal release process. GitHub Pages must use **GitHub Actions**
as the publishing source.

## V5.1 stylesheet / loading fix

The live V5 homepage, product overview, and interactive demo rendered in a fresh
browser, but some browsers can retain stale CSS/JS at reused asset URLs. If the
old page displays plain HTML or remains at “Loading the demonstration…”, open
that exact page in an incognito window, or use Ctrl+Shift+R. This is not a change
to the approved visual design or demo workflow.

The new release uses content-derived, immutable filenames for each stylesheet
and script, retaining SHA-384 subresource integrity. Previous V5 unversioned
assets are retained byte-for-byte in this release so older HTML remains usable.
The full tour data and logic are bundled into one tested runtime. JavaScript
tags explicitly opt out of Cloudflare Rocket Loader rewriting. The initial
placeholder now offers a recovery link if JavaScript cannot start.

**Deployment:** replace/merge the FULL project into the repository root,
including all new fingerprinted files, asset-release.json, .gitattributes,
and the existing .github folder. Push to main and await the Pages deployment.
Do not copy only tour.html or delete the versioned assets. If using Cloudflare,
purge cached HTML after successful deployment if an old page remains visible;
do not disable CSP or SRI to make the page load. Cloudflare's documented
Rocket Loader exclusions are included in the markup; its dashboard settings
have not been changed.

If the tour still does not initialize after this deployment, capture the first
red error under Chrome DevTools (F12) > Console and the failed request under
Network. An integrity mismatch, 404, CSP refusal and JavaScript runtime error
require different corrections.

## Local preview and checks

PowerShell from the directory containing index.html:

```powershell
py scripts/security_check.py
py scripts/test-asset-release.py
node scripts/test-role-tour.cjs
node scripts/test-role-dom.cjs
node scripts/test-quick-tour.cjs
py -m http.server 8080
```

Open http://localhost:8080/. No package installation is required. Node.js is used
for tests only; the site uses browser-native HTML, CSS and JavaScript.

After intentionally changing a canonical JavaScript or stylesheet, run
`py scripts/security_check.py --refresh-integrity` to normalize text line endings,
generate the combined tour runtime, update the immutable asset filenames and
refresh HTML/SRI references. Do not manually edit a fingerprinted file. Keep
retained versions in asset-release.json for cached older pages. GitHub Actions
only validates and does not silently refresh hashes.
See SECURITY-HARDENING.md for deployment and account safeguards.

## Pages

- Home, Products, Research & innovation, Government solutions, About, Contact
- Rulithane: corporate product description and nine illustrative workspace previews
- Functional Tester product demo: seven operational workspaces, a separate
  Administration utility and Guided Help, with 24 contextual views. Based on
  the Package 23.1 navigation foundation and the documented underlying workflows.
- Quick tour: original seven-step fictional lifecycle with a downloadable text summary.
- 404: recovery link.

## V5 review and changes

V4's separate 23 walkthrough chapters were too repetitive for a public product
demo and did not maintain linked record state. V5 replaces them with a connected
application-style workspace: concise dashboard, stable navigation, searchable and
filterable registers, record details, related records, activity, contextual
actions, a next-step guide and reset confirmation. The prior corporate design
and quick tour remain intact.

Use the Command center's next-step guide or freely explore the menu:

1. Assessments: open the staged ACAS sample, map it to the fictional server,
   and commit. Inspect newly created native observations and retained references.
2. Findings & remediation: open TRAIN-V-001, use its approved sample
   procedure and release a package. Record fictional external work.
3. Verification: attach a sample passing or failing reassessment, submit, and
   view a separately labeled independent reviewer decision. A failing result
   cannot be validated. Original observations remain unchanged.
4. POA&M: create a finding, control or combined plan, complete milestones and
   attempt technical closure. Required independent evidence/control outcomes
   must be satisfied first; view the separate reviewer decision.
5. Reports: review counts, open the Evidence Vault and download a synthetic
   summary. Reports reflect the current session, including unresolved items.
6. Explore assets and onboarding, benchmark versions and explicit STIG/ACAS
   assignments/association review, procedures and correlation, controls, optional
   RMF case, authorization working documents, monitoring, manual eMASS
   worksheet previews, scope, Test Data Center and scoped audit.

This is a public **illustrative simulation**, not the actual Rulithane runtime
or an exact reproduction of all functionality. Package 23.1 is the confirmed
navigation foundation; the website illustrates connected finding/verification/
POA&M interaction patterns and does not assert Package 23.2 release or
production readiness. Protected account, role and deployment administration
are excluded. Separate reviewer outcomes are fictional and cannot grant real
permissions or official authorization. The sample controls and procedures
contain no real rule content, scripts or customer records.

Both tours are entirely fictional, in memory and session-only; refreshing or
resetting clears them. No real upload, login, credentials, storage, scan,
execution, network API, external service or official risk acceptance occurs.
The exports are plain-text sample summaries/references, not actual evidence,
official eMASS workbooks or authorization artifacts.

## Validation

- Test model: 59 successful state transitions and 18 rejected transitions.
- DOM contract: all 24 routes, register search and back context, connected
  assessment-to-finding-to-package-to-verification-to-POA&M, download, help,
  and reset. A minimal in-memory DOM tests event wiring, not visual rendering.
- Original quick-tour regression, static CSP/SRI/asset/link validation,
  public-file staging and HTTP file-availability checks.
- Full real-browser visual acceptance and deployed GitHub Pages verification
  still required; no browser executable was available in the preparation
  environment. Check 1440px desktop, 768px tablet, 390px mobile, 200% zoom,
  keyboard navigation and real download behavior before publication.

## Publishing

The new workflow runs validation and tests for PRs and main, stages exactly the
public file allowlist, and publishes only from main. It does not publish this
README, source review notes, tests, local tooling, or repository configuration.
Run GitHub Actions and confirm the published page, domain, HTTPS, and headers.
