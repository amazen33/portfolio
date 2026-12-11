# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
See [RELEASING.md](RELEASING.md) for the release streams.

## [Unreleased]

### Changed

- Set the next release base to 2.5.1 after the portfolio review and maturity clarification in 2.5.0.

## [2.5.0] - 2026-12-11

### Changed

- Align the professional headline across the portfolio and CV while retaining Independent Enterprise Consultant, Cairo and Remote advisory with the current client unnamed.
- Clarify Twinfra's reported development scope versus planned AWS CLI/SDK/CloudFormation compatibility, regional recovery and evidence required for acceptance; remove unsupported parity, cost and CI-count claims across its views and note.
- Add evidence-linked architecture leadership highlights and explain employer records versus CV-described client assignments without changing dates or concealing documentary differences.
- Add a concise PSAF adoption guide, illustrative service deliverables and engagement models, and distinct advisory/technical-leadership contact paths.

## [2.4.2] - 2026-12-11

### Changed

- Pin both SVGO parser dependency paths to css-what 8.1.0, resolving the selector-injection and parser/serializer recursion advisories without changing Astro or css-select.
- Add security regression and ESM/CommonJS SVG compatibility tests, and make dependency auditing a required PR and release build check.

## [2.4.1] - 2026-12-11

### Fixed

- Keep the public contact email and Prepare email link usable without JavaScript on the production domain by excluding the contact card from Cloudflare email obfuscation. Add a generated-HTML regression check for the exclusion markers.

## [2.4.0] - 2026-12-10

### Added

- Permanent static URLs for the seven remaining case studies, direct catalogue links, sitemap coverage and a locally authored social-preview image.
- Repeatable TypeScript, lint, content and generated-site checks in pull-request and release workflows; hash-locked sanitized credential assets.

### Changed

- Replace public website-strategy material with Architecture Practice & Technical Governance; retain Cairo-based Remote advisory and keep the selected client unnamed.
- Centralize experience wording, clarify the Prepare email workflow, strengthen native dialog focus and scroll locking, and normalize canonical URLs.
- Reconcile the second portfolio-v2 review against the deployed Astro site while preserving explicit project-maturity and evidence limits.

## [2.3.0] - 2026-12-10

### Changed

- Adapt portfolio-v2 b7dba96 into the existing Astro portfolio: refreshed editorial hero, five architecture pillars, ten categorized case studies and five architecture notes alongside canonical PSAF v0.5.
- Retain CV-first navigation, Remote advisory, compact portrait, sanitized credential previews, services and existing routes; add the note routes to the sitemap.
- Use Navy + Gold and warm-ivory Light Navy palettes, and remove the GitHub README generator in line with the latest source revision.
- Distinguish enterprise career evidence, implementation status and independently measured outcomes in the imported content.

## [2.2.0] - 2026-12-10

### Changed

- Publish PSAF v0.5 proposed agent assurance profiles AI-003–008, a twelve-case adversarial matrix and a staged implementation roadmap, preserving AI-002 financial integrity and the separate PQC profile.
- Update the present role to Remote advisory across the portfolio and README export and make the home arrow more compact.

## [2.1.1] - 2026-12-06

### Changed

- Display only the arrow on the home navigation button while preserving its accessible Back to home label and tooltip.
- Order the career timeline and CV experience newest first while retaining the existing era, geography and country filters.

## [2.1.0] - 2026-12-06

### Added

- PSAF v0.4 cryptographic agility and post-quantum assurance profile: seven-capability mapping, explicit control acceptance/evidence, two independent confidential-AI protection flows, five proposed cryptographic resilience scenarios and a future hybrid TLS experiment contract.

### Changed

- Update the PSAF metadata, GitHub README references, standards links and dated ChaosAI catalog assessment; preserve the distinction between proposals, modeled scenarios and measured results.

## [2.0.2] - 2026-12-05

### Changed

- Treat /index.html as the home page so it never displays a Back to home button.
- Remove the Bachelor of Commerce degree and its foundation group from the credential evidence vault. Remove the accounting origin card and start the three-chapter story with SCJP certification.
- Reduce body and heading sizes, cap the homepage portrait at 260px (240px on mobile), and use a smaller CV portrait.

## [2.0.1] - 2026-12-05

### Changed

- Use a fingerprinted palette script so returning visitors cannot load the obsolete theme controls from cache; initialize controls even when the script loads after DOM readiness.
- Add an explicit Back to home link on every portfolio subpage.

## [2.0.0] - 2026-12-05

### Changed

- Upgrade the portfolio to four coordinated navy palettes, an editorial portrait hero, a sanitized credential vault, six architecture explorers, and a synchronized GitHub profile export. Align the public content with the updated CV and four regional markets.

- Add accessible career filters, domain and technology exploration, credential summary dialogs, and consulting and credential pages with readable script-free content.

- Introduce typed consulting offerings and centralized documentary credential and career records. Align primary positioning and remove the public portrait.

- Expand the PSAF proposal to v0.3 with agentic AI and financial decision controls, a post-quantum migration profile, and a ChaosAI lifecycle and evidence assessment.

## [1.1.0] - 2026-12-01

### Added

- CV: ChaosAI Architecture project and its live lab link.
- Add a Lab tab to the portfolio navigation for ChaosAI Architecture.

### Changed

- Rename the Writing tab to PSAF and link it directly to the framework.
- Move CV to the first position in the portfolio navigation.

## [1.0.1] - 2026-11-27

### Added

- About: a portrait photo (`/ahmed-mazen.webp`, 480×480 WebP).

### Changed

- Content aligned to the CV's IBM, Oracle, DynamoDB and SAFe edition: the summary, strengths and skills
  now name IBM Db2, IBM MQ, Oracle Database, Amazon DynamoDB, Amazon S3, Kanban and SAFe; the
  IT-Blocks and Intercom entries mention IBM WebSphere, Db2 and MQ.
- CV dates and titles match the employers' experience letters: Raqmiyat ends in August 2018 (was
  August 2019), and the 2022–2023 NTG Clarity role is "Java Architect".
- ADR-0004 (proposed): production is a direct upload of the stable release's CI-tested build, as
  it has been in practice. Cloudflare's Git builds publish the repository root, not `dist/`, and its
  production branch is still `main`. It supersedes ADR-0003 decision 2. `RELEASING.md` (streams,
  steps 3 and 5) and the README "Deploy" section now describe the upload, and `production` records the
  live commit.
- The release workflow writes the checksum file with the archive's name only, so
  `sha256sum -c` works on the downloaded asset.
- `package.json` is bumped to the next base version, 1.0.1.

### Removed

- Work: the `wsl2-k8s-lab` and `pCloud` lab links. Both repositories no longer exist on GitHub, so the
  links returned 404. Every remaining GitHub link resolves to a public repository.

### Fixed

- `wrangler.toml` sets the Pages build output directory to `dist`, so a Cloudflare Git build without a
  build command fails instead of publishing the repository root. On 2026-11-24 the merge of #6 made
  amazen33.dev serve `README.md` and `package.json` for about four hours, until the v1.0.0 build was
  re-uploaded. ADR-0004 and RELEASING.md record the guard and the post-merge check.

## [1.0.0] - 2026-11-24

### Added

- Writing section (`/writing`) with its first technical article, the Product Security Architecture
  Framework (PSAF) 0.2 at `/writing/psaf`: lifecycle and supply-chain diagrams, control specification,
  maturity model and roadmap. Articles carry `og:type` article and `TechArticle` structured data, appear
  in the sitemap and on the home page, and CI checks that the PSAF page is built.
- CV: a "Leadership and architecture strengths" section.
- Security disclosure (SEC-01): `/.well-known/security.txt` (RFC 9116, contact
  `security@amazen33.dev`, expires 2027-04-30), `SECURITY.md`, and a CI check that the built
  site contains the file.
- Release streams (Dev, Candidate, Stable): `RELEASING.md`, this changelog, the
  `release-checks` and `release` workflows (the release attaches the CI-tested site build),
  and the rulesets in `.github/rulesets/`. `package.json` holds the next version (1.0.0).
  Production deploys only from a published stable release.
- ADR-0003: production builds from the `production` branch, which moves only to a stable
  release's commit. It records the existing Cloudflare Pages Git integration (amends ADR-0001).
- Colour theme switcher (System, Light, Dark) in the footer. The choice stays in the visitor's
  browser (`localStorage`); `public/theme.js` is a same-origin script, so the CSP is unchanged.

### Changed

- Content aligned to the Enterprise Solution Architect CV (24 Nov 2026), now the source of truth:
  title "Enterprise Solution Architect & Technical Team Lead", 21+ years; independent principal architecture in Riyadh and Remote International; NTG Clarity
  split into its telecom role (2024–2025) and the IoT Squared engagement (2022–2023); the IT-Blocks
  and Raqmiyat/ELM entries with the CV's dates; earlier career with month-level dates; skills regrouped
  as the CV's "Core technology and methods".
- Status tags are plain bold monospace text instead of pills, and "Read the case study" links are
  not underlined until hovered.
- Footer line reads "21+ years in enterprise IT & architecture".
- README "Deploy" describes the Git integration and the `production` branch instead of
  manual direct uploads.

[Unreleased]: https://github.com/amazen33/portfolio/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/amazen33/portfolio/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/amazen33/portfolio/releases/tag/v1.0.0
