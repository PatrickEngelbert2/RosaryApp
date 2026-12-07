# AGENTS.md

## Project Purpose

This is Walk the Rosary, a Catholic Rosary website for helping people pray the Rosary individually and lead group rosary walks. Keep the experience reverent, calm, fast, readable, mobile-first, and beginner-friendly.

`RosaryApp` may remain an internal local folder name. Public-facing UI, metadata, README, changelog, and browser surfaces should use the official brand name: Walk the Rosary.

## Technical Direction

- Use Next.js App Router, TypeScript, Tailwind CSS, and the `src/` directory.
- Use the `@/*` import alias.
- Treat this as a website-first project that can later become a PWA or be wrapped for Android/iOS.
- Keep the site static/local-content first.
- Do not add a backend, database, CMS, authentication, analytics, payment system, or server-only service unless explicitly requested.
- Avoid unnecessary dependencies.

## React And Component Guidance

- Use React Server Components by default.
- Use Client Components only when interactivity is needed.
- Prefer semantic HTML, accessible landmarks, responsive design, and readable source order.
- Build clean reusable components for shared UI and Rosary-specific presentation.
- Keep mobile readability high, especially for prayer text and step-by-step flows.
- Keep beginner doorway content warm and plainspoken for non-Catholics, new Catholics, and people who feel they should already know the Rosary. Do not assume prior Catholic vocabulary without explanation.
- Keep the interactive Rosary map educational in v1. Do not turn it into full bead-by-bead prayer mode or first-Rosary guided mode unless explicitly requested.
- Keep the interactive Rosary map visually simplified and recognizable as a rosary while preserving accurate visible bead counts: five decade groups with exactly ten small Hail Mary beads each, four large beads on the loop plus the large bead before the centerpiece, one opening Our Father bead, three opening Hail Mary beads, the centerpiece at the bottom loop junction, and a crucifix.

## Content Guidance

- Keep prayer text, mysteries, rosary sequences, leader guides, and printable resource metadata in structured content files under `src/content`.
- Keep authorized RSV2CE mystery readings in `src/content/mystery-readings.ts`. Do not alter supplied RSV2CE verse text, punctuation, spelling, capitalization, apostrophes, quotation marks, or hyphenation unless the user explicitly verifies a source correction.
- Do not invent, paraphrase, fetch, or substitute Scripture text. Use only supplied/authorized text, and avoid re-adding pericope headings as verse text.
- Do not add additional RSV2CE verses without checking the permission scope and keeping the total verse count under the authorized limit.
- Keep the required RSV2CE copyright notice and Ignatius RSV2CE hyperlink in digital contexts where readings appear, and include the notice at the front of printed material when readings are printed.
- Preserve prayer language support as a per-prayer variant system. Do not replace it with a global all-or-nothing language mode.
- Public builder names are Quick Builder for the guided question flow and Custom Builder for detailed guide editing. Avoid reintroducing Easy Builder or Advanced Builder in user-facing UI.
- Keep Custom Builder prompts scoped. Do not bundle later saint picker modals, preview drag/drop editing, deep teaching panels, card dimension controls, or unrelated systems into small organization passes unless explicitly requested.
- Keep card templates, card content, user rosary configuration shapes, and printable metadata structured and easy to transform.
- Keep saint picker options in the structured saint directory with stable IDs, exact display names, searchable tags, and optional aliases. Preserve manual custom saint invocations separately from curated picker selections.
- Do not hardcode long prayer flows directly into page components.
- Prefer small helper functions under `src/lib/rosary` for transforming structured content into display flows.
- Keep Custom Pray scroll/read mode and step-by-step prayer mode built from the same structured rosary flow; do not duplicate long prayer sequencing logic by hand.
- Keep the built-in Today's Rosary pray path simple and standard. It should use today's mysteries, grouped repeated prayers, Hail Holy Queen, and the Rosary Closing Prayer without leader notes, saint invocations, Memorare, St. Michael, custom guidance, or saved-guide mutation unless explicitly requested.
- Preserve logical step identity for step-by-step prayer progress, especially when switching between counted and grouped repeated-prayer pacing.
- Keep Custom Builder Preview the flow edits as guide-level `guideFlowEdits` that layer over generated flow. Do not store or apply these edits through Guide Card-only customization storage.
- Keep Custom Builder Preview drag/drop wired to guide-level `guideFlowEdits.itemOrder`. Keep it separate from Guide Card preview drag/drop, which is card-only customization storage.
- Use the leader-note resolver helpers when displaying, counting, editing, or deleting Custom Builder leader notes. Do not read only `customGuidance` because starter/template and Quick Builder notes may originate from guide `steps`.
- Assume printable PDFs will later live under `/public/printables`.
- For print features, prefer browser print behavior and CSS print rules before adding PDF libraries.
- Guide Cards layout should use rendered measurement as the final source of truth for face packing. Do not reintroduce rough character or line estimates as the final preview/print packing decision.
- Keep Guide Cards preview and `/cards/print` on the same layout model. Measurement hosts, loading states, and print CSS should stay hidden from printed output.
- Guide backup import/export must stay local-only, validate files before saving, preserve existing guides, and include tests for duplicate IDs and invalid backup files.
- Keep the code easy for future Codex sessions to understand and extend.

## Design Direction

- Use a warm light background, deep blue accents, generous spacing, simple cards and buttons, and high contrast text.
- Avoid flashy animation or visual clutter.
- Prioritize calm navigation and beginner-friendly labels.

## Devotional Prayer Cards

- Prayer Cards are digital devotional holy cards. Keep them independent of Rosary Guide Cards and their measured layout, editor, and print workflow.
- Register collections under `src/content/prayer-cards` and reuse the shared collection route. Keep stable prayer and artwork IDs for shared URLs and per-collection browser preferences.
- Verify prayer reuse rights and transcribe historical texts against the original scan. Preserve wording and punctuation, and record the publication, author, year, pages, and rights. Keep unverified prayers out of published collections.
- Store original artwork locally with proportions, dimensions, credit, source, rights, and modification details. Keep artwork licensing separate from application code and honor ShareAlike when adapting licensed artwork.
- Present credits and licenses as readable text and links. Keep technical delivery notes in source metadata or docs, and disclose substantive adaptations when required. Credit historical prayer translations separately from authorship.
- Prioritize readable digital prayer and accessible controls. Keep artwork and prayer data independent so future double-sided holy cards can use the same content and carry appropriate attribution.

## Documentation Requirements

- Update `CHANGELOG.md` for every meaningful feature, fix, polish pass, rebrand, or architecture change.
- Update `README.md` when setup steps, scripts, project purpose, major features, deployment notes, or architecture change.
- Run the relevant Vitest tests when changing prayer language resolution, guide creation, guide card content generation, card layout packing, preview customization, print parity, or storage validation.
- Run the step-by-step prayer mode regression tests when changing rosary flow generation, repeated-prayer behavior, prayer language resolution, saved guide prayer rendering, or Custom Pray navigation.
- Run guide backup import/export tests when changing saved guide storage, card customization storage, or backup UI.
- Do not change guide-card layout behavior without running the measured layout, card layout, content preservation, and print parity regression tests.
- Mention whether lint, build, and relevant tests were run in the final response.
- Keep documentation professional and accurate.
- Do not claim features are complete unless they were implemented and tested.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
