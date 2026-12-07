# Walk the Rosary

Walk the Rosary is a Catholic website for praying the Rosary, leading rosary walks, building custom rosary guides, and printing simple guide cards.

The app is static and local-first. It has no backend, database, authentication, CMS, analytics, payments, or account layer.

Current Vercel deployment: [walktherosary.vercel.app](https://walktherosary.vercel.app/)

## Core Features

- Pray with the saints in the digital Prayer Cards library and share a specific prayer and portrait.

- Pray any of the four built-in mystery-set Rosaries without building or saving a guide first; today’s traditional set is selected and labeled automatically.
- Learn what the Rosary is through a beginner-friendly "New to the Rosary?" path.
- Explore a simplified interactive Rosary map that explains the crucifix, beads, mysteries, closing prayers, and optional saint invocations.
- Create a saved guide quickly with the Quick Builder wizard.
- Build custom rosary guides.
- Choose today's mysteries or manually select a mystery set.
- Customize closing prayers.
- Mix English, Latin, and Spanish prayer texts per prayer in saved guides.
- Add saint invocations manually or from a searchable tagged saint directory.
- Follow prayers with collapsible text.
- Pray saved guides one step at a time with mobile-friendly Back, Next, Finish, and protected restart controls.
- Group repeated Hail Marys or show them individually.
- Choose whether step-by-step mode counts each repeated prayer or groups repeated prayers for use with a physical rosary.
- Generate printable front/back guide cards.
- Customize guide card previews before printing.
- Add card-only sections, notes, leader notes, intentions, saint invocations, prayers, and custom text from the guide card preview.
- Adjust guide card prayer language per prayer without changing the saved guide.
- Choose Pocket, Tall, Wide, or Full page guide-card layouts.
- Choose which prayers print in full on guide cards.
- Save current guides locally in the browser.
- Back up a selected guide, back up all guides, and import guide backup files.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- localStorage for current saved guide persistence
- Browser print for card/PDF output

## Local Development

Install dependencies:

```bash
npm install
```

Start the local development server and open the site:

```bash
npm start
```

By default this opens `http://localhost:3000` in your default browser. To start without opening a browser:

```bash
NO_OPEN=1 npm start
```

On Windows PowerShell:

```powershell
$env:NO_OPEN="1"; npm start
```

## Scripts

- `npm start` starts the local Next.js dev server and opens the browser.
- `npm run dev` starts the Next.js dev server without the browser-opening wrapper.
- `npm run dev:open` is an alias for the browser-opening dev server.
- `npm run build` creates a production build.
- `npm run start:production` runs `next start` after a production build.
- `npm run lint` runs ESLint.
- `npm test` runs the Vitest regression suite once.
- `npm run test:watch` runs Vitest in watch mode.
- `npm run typecheck` runs TypeScript without emitting files.
- `npm run check` runs typecheck, lint, tests, and build.

## Important Routes

- `/` - Home
- `/learn/rosary` - Beginner-friendly explanation of the Rosary, including the interactive Rosary map
- `/builder` - Build and save a Rosary guide with the Quick Builder or Custom Builder
- `/pray` - Static default Rosary flow
- `/pray/custom?guide=today` - Pray today’s automatically resolved built-in mystery set
- `/pray/custom?guide=builtin-joyful` - Directly open a stable built-in mystery-set Rosary (`joyful`, `luminous`, `sorrowful`, or `glorious`)
- `/pray/custom` - Choose among four built-in mystery sets or a saved custom Rosary
- `/cards` - Build printable guide cards
- `/cards/print` - Print or save front/back guide cards
- `/lead` - Practical guidance for leading a walk
- `/prayers` - Core Rosary prayers
- `/prayer-cards` - Digital devotional Prayer Cards library
- `/prayer-cards/st-therese-of-lisieux` - St. Thérèse’s prayers, artwork, and devotional background
- `/prayer-cards/st-john-of-the-cross` - St. John's prayers, historical artwork, and an introduction to the dark night
- `/mysteries` - Mystery sets
- `/printables` - Printable resource metadata
- `/resources` - Beginner-friendly Rosary resources

## Project And Contact

Walk the Rosary is designed for individual prayer, parish groups, outdoor rosary walks, and people encountering the Rosary for the first time. The homepage focuses on the current core actions: learning what the Rosary is, praying a saved guide, building a guide, printing guide cards, leading a walk, and learning the prayers.

For questions, corrections, or parish use, contact `patrickengelbert2@gmail.com`.

Creator site: [patrickengelbert.com](https://patrickengelbert.com)

## Content And Architecture

Long-form prayer and Rosary content should stay in structured files:

- `src/content/prayers.ts`
- `src/content/mysteries.ts`
- `src/content/mystery-readings.ts`
- `src/content/rosary-sequences.ts`
- `src/content/leader-guides.ts`
- `src/content/printables.ts`

Rosary transformation logic lives under `src/lib/rosary`. Pages should render structured data instead of hardcoding long prayer flows.

Mystery Scripture readings are stored in `src/content/mystery-readings.ts` as authorized RSV2CE quotations with individual verse numbers, references, translation/source metadata, and a calculated verse count. The current included RSV2CE reading set contains 64 total verses, under the 500-verse permission limit. Scripture quotations are used by permission, and the required RSV2CE copyright notice appears in digital prayer contexts where readings are shown and at the front of printed Guide Card material when full readings are included.

Custom Rosary guides and card sets are saved in browser localStorage. They are not synced or uploaded. The app is still in preview, so saved-guide and card-customization storage may change. Storage loading is versioned and validated; incompatible or malformed local app data is ignored and rewritten to safe defaults with an in-app recovery notice instead of crashing the page.

Guide backups are local JSON downloads. The backup format includes an app identifier, version, export timestamp, guides, and related Guide Cards customizations. Import validates the file before saving, creates a new guide ID when an imported guide conflicts with an existing guide, and remaps related card customizations to the imported copy. Invalid or incompatible backup files are rejected with a friendly message instead of changing existing saved guides.

## Guide Building Workflow

The Build a Guide page supports two paths:

- Quick Builder: a low-friction wizard for beginners who want to answer a few simple questions and get a usable saved guide.
- Custom Builder: the detailed editor for changing mysteries, repeated-prayer behavior, leader notes, closing prayers, saint invocations, custom guidance, prayer languages, preview, save, and backup options directly.

Quick Builder output is saved as the same `UserRosaryConfig` shape used by the Custom Builder. Guides created in the wizard immediately work with `/pray/custom`, `/cards`, and `/cards/print`; no separate quick-guide format or backend is used.

Saved guides can choose English, Latin, or Spanish per prayer. The Quick Builder keeps this beginner-friendly with an optional language-selection step, while the Custom Builder exposes per-prayer language controls directly. Missing language settings default to English so older saved guides continue to load normally. The interface, mysteries, fruits, labels, and page copy remain English in this pass; Spanish support is for prayer variants only.

The Custom Builder is organized as a guided flow: guide basics, repeated-prayer behavior, closing prayers, prayer languages, saint invocations, leader notes, custom guidance, full flow preview, browser save, and guide backup. Larger optional sections collapse so the page stays approachable while preserving all form state.

The Leader Notes section resolves notes from Quick Builder output, walk-leader starter templates, common leader notes, manual Custom Builder notes, saved guides, and imported guides into one editable list. Turning Include leader notes off hides those notes from generated output without deleting them.

The Preview the flow section supports guide-level editing before save. Users can edit an item, remove it, move it up or down, reorder desktop items by dragging the Grip handle, and toggle supported prayers between full and short text. These edits are saved as `guideFlowEdits` on the guide itself, so they affect `/pray/custom`, step-by-step mode, newly generated Guide Cards, and guide backups. Reset flow edits restores the generated flow from the current builder options without erasing guide basics, mysteries, language choices, saint invocations, closing-prayer choices, or other builder settings. Move up and Move down remain available for keyboard access and mobile reliability; guide-level reordering stays separate from Guide Card-only customizations.

Saint invocations can be added by typing a custom saint or title, adding the common invocation set, or opening the searchable Choose saints picker. The picker uses a local tagged saint directory, searches names and patronage/theme tags, and stores selected saints alongside manual custom invocations in the saved guide.

The Build a Guide page also includes a Guide Backup section. Use it to download a backup of the selected saved guide, download all saved guides, or import a backup from this version of Walk the Rosary.

## Prayer Workflow

The Custom Pray page at `/pray/custom` offers four built-in Rosaries, one for each mystery set. The current day’s set is resolved with the traditional schedule, moved to the top, and labeled as Today’s Rosary. Default prayer links select it automatically, while stable IDs such as `builtin-joyful` allow any set to be opened directly. Every built-in uses grouped repeated prayers, Hail Holy Queen, and the Rosary Closing Prayer without leader notes, saint invocations, Memorare, or St. Michael. Built-ins are not added to saved-guide storage.

Mystery announcement cards can include the RSV2CE Scripture reference and verse-numbered reading for each mystery. All four built-in Rosaries include these readings by default. Saved guides can turn mystery readings on or off from the Custom Builder.

The Custom Pray page also has two prayer views for built-in Rosaries and saved guides:

- Read guide: the original scroll-based prayer view with collapsible prayer text, large-text controls, repeated-prayer display controls, and optional leader notes.
- Pray step by step: a focused prayer mode that shows one prayer, mystery announcement, instruction, leader note, pause, saint invocation, or closing action at a time.

Step-by-step mode is generated from the same structured rosary flow as the scroll view, so selected mysteries, closing prayers, saint invocations, leader notes, custom guidance, and English/Latin/Spanish prayer choices stay consistent with the saved guide. The mode stores progress locally per guide in the browser and keeps the repeated-prayer pacing preference locally. Restart is a secondary action that asks for confirmation before resetting progress.

Repeated prayers can be handled two ways:

- Count each prayer expands repeated prayers into individual steps, such as `Hail Mary 4 of 10`. This is useful when someone does not have a physical rosary and wants the site to count each bead.
- Group repeated prayers shows one step, such as `Hail Mary x 10`, and advances after the group. This is useful when someone has a rosary and only wants the site to keep them on track.

Switching between these two pacing modes preserves the current logical prayer position where possible. For example, `Hail Mary 4 of 10` maps back to the grouped `Hail Mary x 10` step for that same decade instead of restarting the guide.

## Devotional Prayer Cards

The library includes St. Thérèse of Lisieux and St. John of the Cross. The St. John collection uses a midnight-blue Carmelite theme and two interchangeable historical artworks.

Open the library at `/prayer-cards` and choose a collection. The card opens with a complete prayer. Artwork and text size are remembered per collection in this browser. Shared links include explicit `prayer`, `artwork`, and `text` selections and take precedence over browser preferences.

To add a saint, Marian devotion, or standalone prayer, add a typed collection in `src/content/prayer-cards` and register it in `collections.ts`. Keep its slug and selection IDs stable, set existing artwork and prayer IDs as defaults, and choose a visual theme. The library and statically generated collection route use this registry. Keep source images in `public/prayer-cards` with their intrinsic dimensions, alternative text, and rights metadata.

Verify reproduction rights and proofread all historical prayers against the original scan. The St. Thérèse prayers come from Rev. Edward F. Garesché, S.J., *A Novena to the Little Flower* (Diederich-Schaefer Co., 1925), public domain in the United States. The printed pages are 38–39 for the Traditional Prayer, 35 for the Prayer for the Love of God, and 14–17 for the Prayer for Spiritual Blessings. “My Novena Rose Prayer” and “Miraculous Invocation to St. Thérèse” remain potential additions pending verification of reuse rights for the versions published by the Society of the Little Flower.

St. John's *Prayer of the Enamoured Soul* (pp. 248–250) and *Prayer for Light and Love*, the complete prologue to *Spiritual Maxims* (pp. 185–186), use David Lewis's English translation in [the 1919 Thomas Baker edition](https://archive.org/details/johnofthecross00johnuoft). The edition is public domain in the United States.

Artwork credits, source records, and rights links appear with each card. Technical delivery notes live in source metadata and documentation. Mehoffer’s 1929 portrait, photographed by Ablakok, is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The 1915 Project Gutenberg portrait is US public domain. Heavenly Roses is AI-generated devotional artwork supplied by Patrick Engelbert for Walk the Rosary. St. John's default 1892 frontispiece is US public domain, and Charles de la Fosse's *The Vision of St. John of the Cross* is available through The Met's CC0 Open Access program. The original local files are retained, and Next.js delivers proportional, compressed variants. Artwork rights are independent of the application code, and any adaptation of the Mehoffer image must honor its ShareAlike terms.

Prayer Cards are digital-first. The separate prayer and portrait records can support future double-sided holy cards with print attribution, multiple card sizes, and US Letter or A4 sheets. Rosary Guide Cards have their own editor, layout, and print workflow.

## Guide Card Workflow

Guide cards are generated from saved Rosary guides. Build or edit a guide on `/builder`, save it locally in the browser, then choose that guide on `/cards`. The card generator creates front/back guide cards from the guide's selected mysteries, closing prayers, saint invocations, leader notes, and concise custom guidance.

Users can choose the card count, card size, whether full mystery Scripture readings print, which prayers print in full, and the prayer language used on the cards. Mystery Scripture references remain compact by default; full RSV2CE reading text is opt-in because guide cards have limited space. When printed cards include full readings, the required RSV2CE copyright notice is placed at the front of the printed material. Card language choices can use the saved guide setting or override individual prayers to English, Latin, or Spanish. The preview can also be customized before printing: card items can be added, edited, removed, reordered with arrow controls or drag/drop, and switched between short and full prayer text where a generated canonical prayer ID is available. Added preview items can be sections, notes, leader notes, intentions, saint invocations, prayers, or custom text. Desktop users can use hover/focus controls; touch users can tap an item and use the mobile action sheet. Drag/drop shows a before/after insertion indicator so cross-section moves are clear. These card edits are saved locally as cards-only customizations and do not alter the underlying prayer guide or `/pray/custom` flow.

Guide-level Preview the flow edits are different from card-only customizations. When a guide has flow edits, the Guide Cards generator starts from the resolved edited guide flow, and then card-specific customizations can still be layered on top for printing only.

Supported layouts are:

- Pocket - 4 per page: 2 columns by 2 rows.
- Tall - 3 per page: 3 columns by 1 row.
- Wide - 3 per page: 1 column by 3 rows.
- Tall - 2 per page: 2 columns by 1 row.
- Wide - 2 per page: 1 column by 2 rows.
- Full page - 1 per page: 1 column by 1 row.

The Number of cards needed field controls how many card slots the site generates. It does not control duplicate print copies; use the browser print dialog's Copies setting to print more sets. When a layout changes, the card count auto-adjusts to that layout's cards-per-page default only if the current count still appears to be the previous layout default. If the user has typed a custom count, the app preserves that count. Blank print slots remain invisible so front/back alignment is preserved.

Full-prayer controls show both the prayer title and recognizable first words, such as `Apostles' Creed - I believe in God...`. Short card references use those first words instead of generic labels like `Closing Prayer...`. Repeated prayers print in compact form such as `10x - Hail Mary...`, `10x - Ave Maria, gratia plena...`, or `10x - Dios te salve, María...`. Full prayer lines print as the prayer text without a title prefix. Preview full/short toggles use canonical prayer IDs, so card edits and reset behavior resolve against the selected English, Latin, or Spanish prayer variant.

Guide Card layout uses rendered measurement in the browser. The app renders the same card face typography and spacing offscreen, measures each structured card item, then packs items front-first with the fewest measured faces possible. The front is filled before the back, and continuation faces are created only when measured content no longer fits. If the guide fits on one side, the print page renders front pages only. Browser print is still the output path; this is not a dedicated PDF layout engine.

Holy Father's Intentions renders as a compact movable group after the Rosary Closing Prayer by default, with each child prayer prefixed by `- `. The final Sign of the Cross renders as a standalone item instead of under a separate `Final` heading. Both remain part of the structured card content so card-only editing, reordering, deletion, preview customization, and print output continue to use the same model.

The print view at `/cards/print` uses the same measured layout pipeline before rendering printable sheets. The browser print dialog handles copy count; the site only renders the selected number of card slots. Customized preview content is applied to the print view, but preview controls and measurement elements never print. Persistence is still browser-local; no guide or card data is uploaded.

The Guide Cards page also exposes the same local backup controls so a user can back up the selected guide before printing or import a guide backup and immediately make cards from it.

Custom user-defined card dimensions, card text-size controls, and font controls are not implemented yet. The measured layout architecture is designed for those later settings because it measures the active rendered styles instead of relying on hardcoded line counts as the final source of truth. Saving card preview edits back into the underlying guide is also deferred; current preview edits are intentionally cards-only. The current system intentionally uses a small set of tested US Letter layouts.

## Scripture Readings

The app is prepared for RSV-2CE Scripture readings through optional mystery fields such as `readingTranslation` and `readingText`.

Do not add long RSV-2CE passages unless the text is licensed or explicitly provided with permission. Until then, mystery cards show the Scripture reference and a simple `Read: [reference]` prompt.

## Interaction And Accessibility

Walk the Rosary uses subtle CSS-based hover, focus, and active states for buttons, navigation, links, and action cards. These interactions are intentionally restrained for a prayer-focused site and include reduced-motion support through `prefers-reduced-motion`.

## Documentation Discipline

- Update `README.md` when setup steps, scripts, project purpose, major features, deployment notes, or architecture change.
- Update `CHANGELOG.md` for meaningful features, fixes, polish passes, rebrands, or architecture changes.
- Run the Vitest regression suite when changing prayer language resolution, guide creation, guide cards, card layout, preview customization, print content, or storage validation.
- Keep documentation professional, accurate, and current.

## Security And Privacy

- No backend services are used.
- No user accounts are used.
- No analytics are used.
- No payments are used.
- No third-party runtime APIs are called by the app.
- Security headers are configured in `next.config.ts`.

Before shipping changes, run:

```bash
npm run check
npm test
npm audit
```

## Changelog

See `CHANGELOG.md`.
