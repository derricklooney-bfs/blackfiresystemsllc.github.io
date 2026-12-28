# Blackfire Systems — Website V6
## Rulithane Package 23.5 product experience

Static GitHub Pages project. V6 is based on the V5.1 cache-safe website and the
owned RULITHANE Windows Package 23.5 source (v0.23.5-alpha.1). No application
source, production data, databases, accounts, credentials or customer artifact
files are included in the public website package.

## What changed

- Blackfire home page makes Rulithane the primary product experience.
- Rulithane product page leads with customer outcomes: less redundant entry,
  traceable findings and corrective actions, preserved evidence, review readiness,
  and preparation of authorization/reporting artifacts. It explains where
  humans and existing assessment and authorization tools remain responsible.
- Navy-and-gold Guardian application shell modeled on Package 23.5's
  `Pages/Shared/_Layout.cshtml`, `Services/WorkspaceNavigation.cs`, owned
  `wwwroot/css/rulithane.css`, command center, assessment, finding,
  remediation, POA&M, authorization and reporting pages. The product-site
  previews use the same visual language. The public tour is a simplified
  browser simulation, not the actual .NET application, login or backend.
- All 24 previous contextual workspace views remain available, including
  administration (identity/scope, scoped activity, test data), separate guided
  help, registration/bulk/catalog, coverage, technical and RMF workflows,
  monitoring, eMASS worksheet preparation and vault. Protected account and
  deployment administration are excluded, consistent with Functional Tester.
- Five-stage guided experience uses one genuinely connected fictional
  assessment lifecycle. It shares the same session model as free exploration.
  Explicitly reconcile and commit training-acas.nessus, open its failing native
  finding TRAIN-OBS-2, confirm applicability, select a compatible pre-approved
  procedure, release a package, record simulated external work, link a fresh
  reassessment, submit and simulate independent review, create a linked POA&M,
  complete milestones and simulate separate closure review, prepare an SSP
  working revision and fictional POA&M worksheet. The source failure remains
  unchanged and other unresolved findings remain visible.
- End-of-journey proof trail links the actual fictional source, finding,
  verification evidence, corrective action and working SSP.
- Sample exports require an explicit confirm or cancel; no real evidence,
  executable ZIP, full SSP, official template, scanner or backend connection
  is generated. Asset-choice filtering retains a selected asset without sending
  a mapping action. Source artifact links are exact-record scoped.
- Contact flow gives visitors a personalized demo, early evaluation/pilot or
  licensing/pricing inquiry. All links use the existing Blackfire mailbox.
  There is no payment checkout, availability promise, set pricing or claim of
  production approval. Confirm commercial terms before offering a purchase.

## Deployment (replace/merge the FULL project)

1. Back up or commit the current website repository.
2. Extract this project. Copy the contents of the included
   `blackfiresystemsllc.github.io-main` folder into the existing website
   repository root (the folder containing `index.html`). Preserve its
   `.git` folder, and include the hidden `.github`, `.well-known` and
   `.gitattributes` files. Do not copy only individual HTML files.
3. From the repository root:

   ```powershell
   git status
   py scripts/security_check.py
   py scripts/test-asset-release.py
   node scripts/test-role-tour.cjs
   node scripts/test-role-dom.cjs
   node scripts/test-quick-tour.cjs
   py -m http.server 8080
   ```

   Preview http://localhost:8080/. Test the home/product/tour/contact pages,
   all guided steps, manual exploration, reset, export cancel and confirm,
   desktop/mobile, and the demo/licensing email links.
4. Commit and push to main using the established GitHub workflow. Pages must
   publish via GitHub Actions. Check the successful validation/deploy run.
5. Verify the public domain from a fresh/private browser. If HTML remains
   stale, refresh Ctrl+Shift+R and purge cached HTML in Cloudflare if
   applicable. Do not bypass CSP or SRI. Check console and network if a
   resource fails.

## Cache / styling / tour loading safeguards

V5.1 fixed stale reused CSS/JS URLs. V6 retains the V5.1 immutable assets for
cached older HTML, uses fresh content-derived names for changed styles/scripts,
preserves SHA-384 SRI, and bundles the whole tour from the model and UI files
into one deterministic runtime. All scripts remain local, deferred, and opt
out of Cloudflare Rocket Loader rewriting. Keep all retained files in the
manifest. Do not manually edit a fingerprinted file.

After intentionally editing a canonical CSS or JS source, run:

```powershell
py scripts/security_check.py --refresh-integrity
```

Then run the tests again. CI validates and stages only the allowlisted public
files; it never rewrites hashes. Security notes: SECURITY-HARDENING.md.

## Verification in the assembly environment

- Static validator: 10 pages, local links/anchors, CSP/referrer policy,
  SRI, immutable asset fingerprints, CSS assets and allowlist passed.
- All six canonical JavaScript files syntax checked.
- Model: 59 successful mutation cases, 18 rejected transition cases, all
  24 workspace routes and additional end-to-end guide provenance checks.
- DOM contract regression: 24 routes, filters/search, asset choice retention,
  linked manual actions, explicit export confirmation/cancellation, all
  16 guided actions, completion trace, free exploration/resume and reset.
- Legacy quick tour and cache-retention regression passed.
- Real visual/browser smoke test is still required: this assembly environment
  has Playwright but no installed Chromium executable. Mock-DOM tests are
  not substitutes for a browser rendering/layout test. No live GitHub or
  Cloudflare settings were changed and the new release was not deployed.

The website contains fictional demonstration data only, kept in volatile
browser memory. It does not accept customer uploads, issue scans, execute
procedures, approve risk or authorize systems. Independent reviewer decisions
are explicitly fictional simulations, not access-control guarantees for the
installed product. Package 23.5 remains an engineering alpha; real customer
deployment and security acceptance are separate gates.
