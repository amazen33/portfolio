# Second-review reconciliation

Reviewed on 10 December 2026 against the production Astro portfolio. The supplied review primarily describes the React `portfolio-v2` reference, not the deployed application's architecture. Its numerical ratings are subjective and are not production measurements.

| Review area | Production disposition |
| --- | --- |
| Identity and current practice | Retain the owner-confirmed Independent Consultant / Remote advisory label and Cairo, Egypt base. The selected client remains unnamed. Use one conservative 21+ years in enterprise technology label; do not invent an overall/relevant-experience split. |
| Internal strategy content | Replace palette comparisons, career-market positioning and document-presentation options with Architecture Practice & Technical Governance: TOGAF, C4, ADRs, domain boundaries, engineering evidence, security/licence assurance and human-governed AI. Keep palettes as compact chrome controls. |
| Implementation evidence | Preserve modeled-only ChaosAI, reference RAG, local IOT-EE validation, Twinfra's development status / next-phase API compatibility and proposed PSAF controls. Employment extracts establish roles and dates, not operational performance. |
| Writing identity | Production already uses an owner-authored architecture-writing index without the reference project's stylistic attribution. |
| Dialogs and keyboard use | Native modal dialogs provide an inert background. Add explicit boundary Tab / Shift+Tab wrapping, focus the close control, restore the opener, lock document scrolling and verify Escape. Filters use standard selects and palette buttons use toggle-group semantics, not incomplete ARIA tabs. |
| Contact | Direct mailto workflow, now labelled Prepare email with an explicit no-server-submission notice. No clipboard-success UI exists in production. |
| Sharing and static HTML | Preserve the existing three curated work routes and five note routes. Add the seven remaining case-study pages, direct catalogue links and sitemap entries. Keep inline details as optional previews. |
| Metadata | Retain canonical, Person/TechArticle metadata, robots and sitemap. Add a locally authored 1200x630 social image and large social cards. |
| Public credentials | Visually inspect all six PNG extracts and check all six flattened one-page PDFs: no text layer, annotations or embedded files. Crop signature areas and retain passport redactions. Issuer corporate contact details remain; originals are not distributed. Lock reviewed assets with a hash manifest. |
| Repeatable checks | Repository-owned check/lint/content-test/static-site-test scripts run in PR and release workflows. Browser acceptance supplements these checks; automated checks are not a WCAG certification or proof of real-world project effectiveness. |

Search-index refresh and Search Console recrawling are external to the deployment. A cached search result is not evidence of the currently served page. No search-engine recrawl or manual assistive-technology audit is claimed here.

## Dependency advisories: resolved in 2.4.2

Versions 2.4.0–2.4.1 reported four moderate entries in the Astro / SVGO / css-select / css-what build-tool chain, representing three upstream css-what advisories. Version 2.4.2 pins css-what to 8.1.0 through a single-package override, covering both existing SVGO dependency edges and supporting npm 10/11 clean installs. Local reproduction confirmed the former delimiter-escaping and deep parse/serialize failures, then verified the patched behavior and ordinary ESM/CommonJS SVG styling. The framework and selector engine remain unchanged. Dependency auditing now gates PR and release builds. This closes the reported parser advisories; it is not a claim that arbitrary untrusted SVG is safe to process. Reassess the override when SVGO adopts a patched dependency range or another parser consumer is added.

## Verification commands

`npm ci --no-audit --no-fund` then `npm run verify` and `python .github/scripts/release_check.py check` reproduce local checks. Content tests validate permanent routes, evidence boundaries, professional identity and reviewed credential hashes; built-site tests cover canonical/share metadata, sitemap membership, all internal links and fragments, navigation, ARIA references and stale private-strategy copy.

## Production follow-up, 11 December 2026

The candidate passed browser acceptance and all 104 published asset hashes matched. Production-domain acceptance then exposed a zone-level email-obfuscation rewrite of the contact mailto link, which made it depend on JavaScript. Version 2.4.1 wraps only the public contact card in Cloudflare's documented `email_off` markers and asserts that the static build retains them. Zone-wide settings remain unchanged. Reference: https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/ . Production acceptance must verify the mailto link with JavaScript disabled, in addition to the asset hashes.

## Approved content reconciliation, 11 December 2026

Version 2.5.0 applies the verified comprehensive-review recommendations. Principal Solution Architect & Technical Leader is the shared professional headline; Independent Enterprise Consultant remains the practice model, with Cairo and Remote advisory unchanged. No current client identity or new employment dates are introduced. Employer records and CV-described assignments are distinguished explicitly, and documentary date differences remain visible in the CV and timeline.

Twinfra's case study, cards, diagram caption, About reference and architecture note now separate reported single-node development from planned API compatibility, regional recovery and sovereignty controls. The acceptance table is an unscored plan, not conformance evidence. Numeric CI, release-count and cost-saving claims are removed from these descriptions. Leadership highlights use existing roles and evidence without inventing quantified outcomes. The five service offerings gain illustrative deliverables and proposed engagement models; PSAF gains a static executive adoption guide with existing profile links and unchanged control IDs. The CV remains printable, CV-first navigation and career filters remain, and sanitized credential assets are unchanged.
