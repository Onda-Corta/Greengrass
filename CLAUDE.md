# GreenGrass

## Project Overview

GreenGrass is a custom platform for managing grassroots political elections in the global south. It is designed around the realities of resource-constrained environments, intermittent connectivity, multilingual populations, and decentralized organizing structures.

Since November 2026 the project builds shared infrastructure sold through two lanes: a headless Core plus a catalogue of modules each client enables individually. **Greengrass** is the political lane's product (Blimp.io and Onda Corta; first clients PIP, MVC and the Alianza de País). **Basecamp** (PR Media / Relacionistas.app) is the commercial lane's product (R&R and Onda Corta; first client the Asociación de Publicistas). "Greengrass" therefore names the political product, not the infrastructure, and the Core has no name of its own yet. Documents written before November 2026 say "GreenGrass" for the whole platform and are left as written.

## Project Phase

**Current phase: Specification & Design — reopened by a change of product direction; the ADR-018 review is done, and its posture governs what ships**

The direction changed in November 2026 and ADRs 022 to 027 record it. Hold to what is decided and what is not:

- **Accepted:** `decisions/024-event-bus-as-federation.md` (cross-organization flow is contract-filtered event exports between instances, with the export filter and the import landing as named Core components; the alliance is a client like any other — "lightweight" means few modules enabled; supersedes the central federation layer of ADR-001 and moves mutual suppression out of the catalogue into Core Delivery; the NATS features the bus needs stay marked Verify), `decisions/025-identity-per-client.md` (each instance runs its own identity service and holds its own accounts; supersedes the shared platform identity service of ADR-003 and multi-org membership) and `decisions/026-two-lane-pricing.md` (political lane: cost plus a commission that covers the cost of selling; commercial lane: cost plus a 30% margin for the product's owner plus the Comercializadora's commission; supersedes the flat subscription and ADR-019's "no margin", and keeps ADR-019's metering, itemised statements, spend caps, nothing-enabled-by-default and `alliance_pays`).
- **Proposed, with decided items inside:** `decisions/022-core-modules-and-lanes.md` (decided: the two lanes, the CRM in the Core, Fundraising & payments as one module with a shared payment layer, modules built by GreenGrass first, and — 2026-11-30 — the Builder as one module for every kind of building, ad art, copy, artwork and video, in place of the Ad-art builder; no order among them is decided), `decisions/023-surfaces-chat-admin-field.md` (decided in the review: the chat is the harness's primary interface, acting as the person's hands; the ADR-018 posture binds the whole Core, and so both lanes), `decisions/027-third-party-crm-sync-and-connectors.md` (decided: NationBuilder sync is required, by CSV first) and `decisions/028-coaching.md` (decided: Coaching is part of the Core, and the name is *Coach* in English and in Spanish, never "eCoach"; who may write a coach and who maintains the organizing knowledge coaches draw on are open). `spec/coaching.md` specifies the bounded coach: a coach that reads only the conversation, attachments and designated context, never speaks first, never acts and never reads records. The review found the bounded coach outside the gate — it may ship. Briefings, recommended actions, acting from a coach and reading records are permitted under the posture and remain unspecified; do not specify them unasked.
- **Open — do not settle these, and do not present a recommendation as a decision:** the voter file as a political-lane module outside the Core; Parsons as the connector layer; the pricing definitions in ADR-026 (what "cost" includes, how each commission is calculated, what the 30% applies to, how shared costs split, whether the free tier survives); a name for the Core; operator access by lane; the default chat channel; what happens to a disabled module's data; the trademark check on "Basecamp".
- Facts marked **Verify:** (Parsons' NationBuilder connector and licence, NationBuilder's API, the NATS features the bus needs) are unverified. Do not assert them and do not drop the marker.
- "The product's owner" (la dueña del producto) and "the Comercializadora" are undefined terms from the product side. Use them as given and keep their `REVISIT:` markers.
- Crisis management and Polls & surveys are named in the module catalogue and specified nowhere. Do not write specs for them unasked.

Before the change of direction, all spec and design work was done. The cross-cutting question that gated production — the corpus decided AI five times as bounded features and never asked what changes if AI agents operate throughout the product — was resolved on 2026-11-26: `decisions/018-ai-agent-posture.md` is `Accepted`, and its `§ The review` plus `spec/harness.md` hold the posture. The Core is a per-tenant agent harness; the chat is the harness acting as the person's hands; *machine proposes, human disposes* is a stated principle with its exceptions enumerated; every model call goes through the tenant's model router under that tenant's provider policy (BYOM, self-hosted endpoints included). Capability inside that posture needs no further review; anything beyond it (an agent dispatching, an unconfirmed write, a scope of the harness's own) is a new ADR. Do not present the review's open items — briefings, recommended actions, coaches reading records and acting — as specified; they are permitted, and each is specified piece by piece before it ships. `decisions/019-central-services-and-metered-billing.md` (accepted) adds central services, a service catalogue with per-tenant entitlements, and metered pass-through billing at cost with no margin; it supplies mechanisms ADR-018 can build on and does not resolve it. `decisions/020-central-service-line-up-and-builders.md` (accepted) names the four central services; text, image and video builders are all accepted — image and video outside the gate, on the text builders' terms, with documented consent for depicting a real, identifiable person and provenance metadata plus visible disclosure on published generated media. `decisions/021-content-approval-pipeline.md` (accepted) generalizes post approval into a content pipeline reviewed in rounds. GreenGrass is not a tool for managing content creators: a creator program ADR-021 first specified was withdrawn, so do not reintroduce creator rosters, tiers, dispatch to creators or a creator inbox. ADR-018's proposal sections — the board's per-tenant agent harness and its worked example, a candidate approving the day's posts over WhatsApp — stay as written, as the record of what was evaluated. The review resolved them in the flow's favor; the answers are in `§ The review`, not in those sections.

`spec/demo.md` (Campaign Approval Demo Spec) documents a pre-MVP pitch: a working demonstration of that approval flow, run with real candidates holding the phone, built to open the door with candidacies and regional committees. It runs on Telegram as a stand-in; WhatsApp's business terms bar political parties, so the production channel is decided with each campaign. Its code lives in a separate private repository, `Onda-Corta/campaign-agent-demo`, never in this one. It is a pitch, not specified capability. It stays a pitch by holding no voter, donor or member records and publishing nothing; keep it there. Everything candidate-specific in the demo is folder data (one folder per principal, a candidate or a regional committee, plus two folder templates that visitors fill in by registering through one shared link), so the demo must never hard-code a candidate. Everything it generates is marked as demo output, and everything is deleted the same day. `spec/pitch.md` (Pre-MVP Pitch) describes the same demonstration standalone, for candidacies: no GreenGrass, ADR or architecture vocabulary. Keep it that way, and keep it consistent with `demo.md`.

Completed phases:
1. **Product definition** — 12 spec documents covering product, users, workflows, security, compliance, etc.
2. **UX design** — 38 documents: information architecture, global patterns, design system, 22 wireframes (240 screens)
3. **Architecture** — system architecture document, 28 ADRs (24 accepted, 4 proposed) formalizing all decisions

## Project Structure

```
GreenGrass/
├── CLAUDE.md                      # Project instructions (this file)
├── .claude/
│   └── SKILLS.md                  # Project-specific skills
├── i18n/                          # Translations
│   ├── GLOSSARY.md                # Canonical ES terminology (not published)
│   └── es/                        # Spanish mirror of the English tree
│       ├── README.md              # Spanish home page
│       ├── spec/                  # The 18 specs, in Spanish
│       ├── decisions/             # The 28 ADRs + ux-decisions, in Spanish
│       └── design/                # Architecture + the 15 non-wireframe UX docs
├── spec/                          # Product specifications (18 docs)
│   ├── pitch.md                   # Pre-MVP pitch: standalone, for candidacies
│   ├── demo.md                    # Campaign Approval Demo Spec
│   ├── product.md                 # High-level product description
│   ├── mvp.md                     # MVP product plan and pilot design
│   ├── users.md                   # User personas and roles
│   ├── workflows.md               # Core workflows and user journeys
│   ├── geography.md               # Target geography and localization
│   ├── security.md                # Security and threat model
│   ├── compliance.md              # Compliance and legal framework
│   ├── fundraising.md             # Fundraising and payments
│   ├── integrations.md            # External integrations
│   ├── support.md                 # Tenant support and onboarding
│   ├── gotv.md                    # GOTV and election day operations
│   ├── messaging.md               # Internal communications and notifications
│   ├── press.md                   # Press, media, and public communications
│   ├── comms-intelligence.md      # Post-MVP roadmap: comms intelligence
│   ├── coaching.md                # Coaching: AI coaches per role (proposed)
│   └── harness.md                 # The agent harness: per-tenant, model router, human gate, read scope, personas (accepted)
├── design/
│   ├── ux/                        # UX design artifacts (38 docs)
│   │   ├── 00-overview.md         # Reading order and glossary
│   │   ├── 01-information-architecture/  # Navigation, screens, personas, URLs
│   │   ├── 02-global-patterns/    # Offline, notifications, search, security UX
│   │   ├── 03-design-system/      # Foundations, theming, components, responsive
│   │   └── 04-wireframes/         # 22 wireframe documents (240 screens)
│   └── architecture/
│       └── system.md              # System architecture and data model
├── decisions/                     # Architecture Decision Records (28 ADRs)
├── diary/                         # Project diary (20 entries)
├── scripts/build.mjs              # Documentation site generator (Node + markdown-it)
├── scripts/dev.sh                 # One-command local preview (install, build, serve)
├── site-assets/                   # Site styles + client-side scripts (search, nav)
├── site-wf/                       # Rendered wireframes (static HTML/CSS/JS), copied to docs/wf/
└── docs/                          # Generated documentation website (GitHub Pages)
```

The Markdown sources are canonical. `docs/` is generated from them by `npm run build`
(see the README's "Documentation Website" section) and published to GitHub Pages.

The demo app (the navigation shell, working, with the broadcast monitor and the builder
loaded inside it) is not in this repository. It lives in the private repository
`Onda-Corta/core-frame` and is served at https://core.ondacorta.net; `site-wf/app/` only
forwards the old address there, so do not rebuild the app here. That repository carries
copies of `site-wf/assets/tokens.css`, `wf.css` and `icons.js`; the ones here are the
originals. `site-wf/demos.html` (`/wf/demos`) stays here and still frames both tools.

## Translations

The site is bilingual. English sources live at the repo root; Spanish lives under
`i18n/es/`, mirroring the English path exactly (`spec/product.md` ->
`i18n/es/spec/product.md`) and building to `docs/es/`. An EN/ES switch in the site
header moves between them. Translated so far: the 18 specs, the system architecture,
the 28 ADRs plus `ux-decisions.md`, and the 15 non-wireframe UX documents. Still English only: the 24
wireframe documents under `design/ux/04-wireframes/` and the project diary — the
switch on those pages is styled as a fallback and goes to the Spanish home page.

- **`i18n/GLOSSARY.md` is binding.** It is the terminology contract for Spanish. Any
  recurring term should be there before it is used; add to it rather than improvising.
  Its third part covers architecture, ADR and design-system vocabulary, and its
  "Reglas resueltas" settle the things parallel translators otherwise each decide
  differently: screen names are looked up in the Spanish `screen-inventory.md` rather
  than coined, the persona codes (`OA CD FD FiD VC DM V TL C S`) stay English, ASCII
  boxes get re-padded rather than left ragged, and enum values inside data-model
  blocks are database strings even where the same word is prose one line above.
- **Do not fix the English while translating.** Where a document contradicts itself,
  translate the contradiction and mark it `REVISIT:` in *both* languages. A silent
  correction creates an EN/ES divergence that no structural check can catch.
- Adding a language means adding one entry to `LANGS` in `scripts/build.mjs` (its
  `srcPrefix`/`outPrefix` and UI strings) and creating `i18n/<code>/`. A language
  directory with no documents is skipped, so partial translations are safe to commit.
- **Structure is load-bearing.** A translation must mirror its English original
  heading for heading, in order, and start with an `# H1`; its filename and every
  directory in its path must stay byte-identical to the English. The sidebar ordering
  and the EN/ES switch both key on English names, and the anchor pass maps the Nth
  English heading to the Nth translated one.
- After adding or retranslating a file, run `node scripts/fix-es-anchors.mjs`, then
  `npm run build`. The anchor pass walks the whole `i18n/` tree, validates it before
  writing anything, and exits non-zero on a missing `# H1`, a heading-count mismatch,
  a translated filename or an unmappable anchor. `--report-only` prints the parity
  table without touching files. The build then validates every link and anchor and
  exits non-zero if any is unresolved.

## Conventions

- All spec documents are Markdown
- Use plain, direct language — avoid jargon where possible
- Design for offline-first, low-bandwidth, multilingual contexts
- Decisions are recorded as ADRs in `decisions/`
- Each spec document should be self-contained but cross-reference related docs
- The `docs/` website is generated — edit the Markdown sources, then run `npm run build` to regenerate it; never hand-edit files in `docs/`
- Cross-document references use heading anchors (`[users.md § Staff](users.md#staff)`), never line numbers — line numbers break silently on the next edit, anchors are checked by the build

## Notes

- The target context is grassroots political elections in the global south
- Key constraints: intermittent connectivity, low-end devices, multilingual users, decentralized organizations, security sensitivity
- The platform must be trustworthy and transparent — election integrity is paramount

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. Route only to skills in the session's available-skills list; answer directly for quick questions or small scoped edits.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
