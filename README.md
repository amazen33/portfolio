# amazen33.dev

Portfolio and live CV of **Ahmed Mazen**, Principal Solution Architect & Technical Leader, practising as an Independent Enterprise Consultant through Remote advisory.
Architecture advisory, application modernisation, sovereign cloud and applied AI across four regional markets.

- **Stack:** Astro (static) on Cloudflare Pages, with Pages Functions for edge features. See [ADR-0001](docs/adr/0001-hosting.md).
- **Residency and sovereignty:** what standard Cloudflare plans do and do not guarantee. See [ADR-0002](docs/adr/0002-data-residency-on-standard-plans.md).
- **Privacy:** self-hosted fonts, no cookies, no stored visitor data. `/api/edge` returns only the visitor's own edge metadata.

## Develop

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # output in dist/
npm run verify     # type checks, lint, content tests, build, then static-site contracts
npm run audit:dependencies # registry-backed audit; fails on any reported severity
```

Pages Functions (`/functions`) run on Cloudflare. To try them locally: `npx wrangler pages dev dist`.

Use Node.js 22.13 or later. PR and release workflows run the same repository-owned verification scripts. The content tests cover stable case-study routes, professional identity, implementation-status claims and reviewed credential hashes. The built-site tests cover sharing metadata, navigation, internal links and fragments, ARIA references and public-content boundaries.

SVGO 4.1.0 still requests css-what 7. The single-package `override` in `package.json` pins css-what to 8.1.0 for both its direct SVGO edge and its css-select edge, addressing [selector boundary escaping](https://github.com/advisories/GHSA-4x64-245j-54h4), [parser recursion](https://github.com/advisories/GHSA-2xp8-p559-r942) and [serializer recursion](https://github.com/advisories/GHSA-9j36-46c5-8qff). These are the only parser dependency paths in the current tree. A root override supports both npm 10 and 11 clean installs. Regression tests cover both resolutions, malicious selector forms, deep parse/serialization and ordinary ESM/CommonJS SVG optimization. Reassess and remove the override when upstream SVGO declares a patched range and the same checks pass without it; reassess compatibility if another parser consumer is added. CI and release builds require a successful dependency audit; no advisory exclusions are configured.

## Deploy

The Cloudflare Pages project `amazen33` (https://amazen33.pages.dev; custom domain `amazen33.dev`) serves **production by direct upload** of a published stable release's CI-tested build, with Wrangler under the owner's login ([ADR-0004](docs/adr/0004-production-by-direct-upload-of-the-release-build.md)). The `production` branch records the commit that is live. See [RELEASING.md](RELEASING.md) step 5.

The project is also connected to this repository through Cloudflare's GitHub app, but its Git builds don't produce the site yet: they publish the repository root. Don't treat a Git preview or a "Deploy successful" check as evidence of what is live.

No deploy token is stored in this repository.

## Content

- **PSAF v0.5:** [Read the framework](https://amazen33.dev/writing/psaf) and its [cryptographic agility & post-quantum readiness profile](https://amazen33.dev/writing/psaf#quantum-readiness). The article retains the seven-capability lifecycle and adds acceptance criteria for `PSAF-CRYPTO-001`, five proposed ChaosAI scenarios, and a future hybrid TLS experiment contract. These proposals are not implemented lab scenarios or measured experiment results. The canonical article source is `src/pages/writing/psaf.astro`; its lifecycle/scenario data is in `src/data/psafPqc.ts` and version metadata is in `src/data/writing.ts`.
- `src/data/profile.ts`: identity and links.
- `src/data/career.ts` and `credentials.ts`: career dates, source distinctions and public evidence summaries.
- `src/data/resume.ts`: CV view assembled from those records and the remaining strengths and skills in `resume.json`.
- `src/data/services.ts`: advisory and sprint scope, proposed duration and acceptance criteria.
- `src/data/caseStudies.ts` and `architectureNotes.ts`: the portfolio-v2 case-study and writing migration, with explicit maturity and evidence limits.
- `public/credentials/sanitized/`: flattened public document extracts. Original documents and confidential agreements remain outside Git.
- `public/assets/ahmed-mazen-portrait.png`: the owner-supplied portrait. The updated CV contained no embedded image.
- `src/data/work.ts` and `src/pages/work/*`: public project references and enterprise delivery narratives. Career evidence and public project validation are distinguished explicitly.
- `src/data/writing.ts` and `src/pages/writing/*`: technical articles, such as the Product Security Architecture Framework (PSAF).

The default palette is Midnight Navy and Burnished Gold, with a warm-ivory Light Navy alternative. Palette choices persist locally. Fontsource serves Plus Jakarta Sans, Playfair Display and JetBrains Mono from the build.

Every case study and architecture note has a permanent static URL. Catalogue details are optional quick previews. The public Architecture Practice & Technical Governance section describes delivery principles rather than private website or job-market strategy. See [second-review reconciliation](docs/reviews/2026-12-10-second-review.md).

Twinfra's portfolio status is centralized in `src/data/twinfra.ts`: the development environment is owner-reported, AWS API compatibility is planned, and conformance/recovery acceptance is not a measured result. Leadership highlights link to existing career and case-study evidence; current client identity remains private. The PSAF executive adoption guide adds an entry point without changing the v0.5 control IDs or lifecycle order.

The current content/design migration follows owner-supplied [portfolio-v2 commit b7dba96](https://github.com/amazen33/portfolio-v2/commit/b7dba964876e9911808ce6bc48bf557ca1f240a1): ten categorized case studies, five architecture notes alongside the canonical PSAF article, a static five-pillar strip, two palettes and removal of the README generator. Existing Astro routes, CV-first navigation, Remote advisory positioning, sanitized evidence and PSAF v0.5 remain authoritative. No raw credential assets, AI Studio secret configuration or unsupported measured-results claims are imported.

Credential downloads are redacted and cropped extracts. They preserve original historical lettering while public role descriptions emphasize current application modernisation practice. English summaries accompany the Arabic employment letters. Conflicting certificate and CV dates are retained as notes.

## Licence

Code: MIT (see `LICENSE`). Written content: © Ahmed Mazen. Fonts: SIL Open Font License, self-hosted through Fontsource.

PSAF v0.5 adds proposed agent/MCP profiles AI-003–008 and a 12-case adversarial acceptance matrix. See [agent assurance](https://amazen33.dev/writing/psaf#agent-assurance). Existing AI-002 financial integrity and the PQC profile retain their identifiers and maturity boundaries.
