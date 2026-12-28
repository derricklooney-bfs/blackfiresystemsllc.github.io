# Blackfire static website security release
## Controls included in V5.1

- All ten HTML pages require a restrictive meta Content Security Policy. The
  default is deny; only same-origin scripts, styles and images are allowed.
  No inline code/style, data URI image, network API connection, frames, object,
  worker, remote font or form submission is allowed.
- SHA-384 Subresource Integrity on all script and stylesheet references; the
  static validator verifies each hash, disallows inline handlers/active embeds,
  external asset loads and unlisted sources. It also checks link targets.
- Content-derived immutable CSS/JS names prevent mixing cached asset releases;
  fingerprint and SRI validation run before publishing, with explicit retained
  copies for previous fingerprinted HTML. Tour data and script are bundled.
  CDN script rewriting is opted out using data-cfasync=false. Security
  policies are unchanged.
- Source project includes no external analytics, remote libraries, account system, browser persistence,
  live application endpoint, or server-side data processing. The full role
  tour uses DOM textContent and fixed locally defined actions, no HTML injection.
  The older quick tour uses fixed templates and escaped fictional values.
  A Cloudflare Insights script tag was observed on the live V5 page; it is not
  in this source package. Hosting-layer analytics/rewrites should be reviewed
  separately in Cloudflare if a no-third-party-scripts policy is desired.
- All pages set no-referrer before loading subresources.
- Separate read-only validation job and Pages/OIDC deployment permissions;
  full commit SHA-pinned GitHub-maintained actions, no persisted checkout
  credentials, main-only deployment, timeout and concurrency controls.
- Strict public artifact file allowlist with symlink checks. CI never uploads
  the repository root. Dependabot monitors GitHub Actions updates. The
  security.txt contact and expiry are present; review and renew before June 28, 2027.
- .gitignore excludes common local secrets/backups. It does not protect files
  already committed, or make a public repository private.

## Required GitHub / domain settings (owner must confirm)

1. In repository Settings > Pages, select GitHub Actions and Enforce HTTPS.
   Verify the custom domain from GitHub account/organization Settings > Pages
   and put the GitHub-provided TXT verification record in your DNS. Keep the
   existing CNAME. Avoid wildcard DNS records and stale custom-domain
   bindings. Do not change DNS based solely on this release.
2. Protect main with a ruleset: require the validation check before merge,
   block force-push/deletion, limit direct writes; choose review requirements
   suitable for a solo owner without locking yourself out. Restrict github-pages
   deployment environment to main where supported.
3. Use passkeys or strong MFA for GitHub, registrar and DNS provider; turn on
   recovery protection and domain auto-renewal. Use DNSSEC when supported and
   correctly configured. Remove unused OAuth apps, deploy keys and collaborators.
4. Set default GitHub Actions permissions to read-only and disallow workflow
   approval of PRs; restrict unnecessary actions and enable Dependabot,
   secret scanning and push protection if available. Review dependency bumps.
5. Review Git history and repository visibility: never commit API keys,
   real scans, compliance documents, production source, CUI or credentials.

## Hosting and response header limitation

Standard GitHub Pages does not expose configuration for arbitrary HTTP response
headers. A CSP meta policy is useful but cannot enforce framing protection
(frame-ancestors), HSTS, Permissions-Policy or X-Frame-Options. This project
does not pretend that a meta tag implements these HTTP headers. HTTPS enforcement
and domain verification are owner-side settings, not established by the ZIP.
The practical low-maintenance starting point is static GitHub Pages over HTTPS.

If a future independently configured reverse proxy or alternate static host
supports custom headers, implement and verify the following as actual responses:
- Content-Security-Policy: the page policy plus frame-ancestors 'none'
- Strict-Transport-Security: max-age=31536000 after verifying HTTPS;
  includeSubDomains/preload only after independently confirming every subdomain.
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Referrer-Policy: no-referrer
- Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()

Verify the published domain with curl.exe -IL https://blackfiresystemsllc.com/
and curl.exe -I https://blackfiresystemsllc.com/tour.html. Run a browser
walkthrough after deploy; check security.txt at /.well-known/security.txt.
GitHub Docs: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
GitHub Pages workflow: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
MDN CSP frame-ancestors: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors

This is defense-in-depth for the public static marketing site, not a penetration
test, formal security certification, or production Rulithane application security
assessment. No account, DNS, live site or hosting changes have been performed.

## V6 public product experience

V6 preserves the V5.1 immutable asset and SRI strategy, strict CSP, no-referrer,
local script dependencies and allowlist-only GitHub Pages publishing. The
public tour retains fictional state in JavaScript memory only; it does not
include any Rulithane application code, accounts or backend integrations.
New guided controls use the same bounded simulation transitions as the
manual workspace. Sample text exports require explicit confirmation and
can be canceled; only synthetic content is included. Those controls illustrate
the installed Package 23.5 handling workflow, not the product's actual server
security or anti-forgery implementation. No actual Rulithane package, scan,
workbook or customer data is copied into the public site. Demo and licensing
inquiries use fixed mailto links; no form submissions, payment processing,
remote analytics, network access or extra dependencies were added.
