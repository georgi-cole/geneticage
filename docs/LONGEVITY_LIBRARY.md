# Biohacks

The same guest library ships in the Sites, Pages and Capacitor builds. Open Biohacks next to Reports on the desktop sidebar or the mobile tab bar. Overview and the health and fitness reports link to relevant guidance. The article text is bundled for offline reading. Opening an external citation requires a connection.

The catalogue opens with three study filters. **What you take** covers supplements, **What you eat** covers food and meal timing, and **What you do** covers lifestyle and prevention. Every card shows a headline and a finding. Articles open with the main result and why it matters, with **What you can do** where the evidence supports an action. **The science behind it** and **Sources & safety** expand for more detail. The separate **Health basics** link opens the practical guides. The design draws on [Oura Explore](https://support.ouraring.com/hc/en-us/articles/4410672624019-Explore-Content), [Headspace's topic collections](https://www.headspace.com/content?origin=app) and [Health Literacy Online's guidance on actionable content](https://odphp.health.gov/healthliteracyonline/create-actionable-content).

The [walking image](../public/assets/biohacks-walking.webp) was created with built-in ImageGen. If the featured guide changes topic, review the banner image for relevance.

> Photorealistic editorial photograph for a compact healthy-aging guide banner. A hiker in muted amber, seen from behind and small in frame, walks along a winding trail through dark green coastal woodland at dawn. Warm copper light catches the winding trail and soft mist. Wide landscape, hiker and most detail on the right, with a quiet shaded left half for legible text overlay. Natural photographic texture, rich woodland greens and amber light, restrained premium look. No lettering, graphics, logos, or watermark.

The [study artwork](../public/assets/biohacks/) was created with built-in ImageGen. Each square WebP has a transparent background. Cards and article headers set the light, reflection and contact shadow for the artwork using garnet in Blood Moon, charcoal and silver in Black Metal, and pale steel blue in Bionic.

> A centered macro still life for a science magazine, on a transparent background with clear padding. Use soft directional light, natural colors and no lettering. Subjects include a sliced blood orange, a resin mitochondrion with visible inner folds, a frost-gray cup of green tea, dark red grapes, carrots, a ceramic bowl of live-culture yogurt, and a titanium figurine practicing tandem stance beside a support rail.

## Editing an article

1. Edit the existing entry in [the catalogue](../public/longevity/catalog.mjs). Keep its ID stable. For a new topic, choose a short, unique ID, add English and Bulgarian copy, and set `category` to `supplements`, `food`, or `lifestyle` according to the action studied. Use `study.preview` for the card finding and study label, `study.measures` for the key results, `whyItMatters` for their relevance, and `study.mechanism` for the science disclosure. Add `action` in both languages when a practical step belongs in the article. Add a 560 px square transparent WebP named `<article-id>.webp` under `public/assets/biohacks/`. Update `featuredGuideId` to change the featured Health basics guide.
2. Record the evidence type, population, actual outcome and an important limitation in the findings. Check the source against the claim, including the formulation and population. Link directly to the guideline, PMID or DOI. Use public health guidance for actionable guides. For emerging research, say whether the study measured a clinical outcome, a biomarker or a mechanism. Include the relevant practical takeaway and safety information.
3. Update `updatedOn` to the editorial revision date in `YYYY-MM-DD` format. A qualified clinician or pharmacist should review the final copy in both languages before public release. Set `reviewedOn` and `reviewedBy` only after that review, using the reviewer's name and credential. Remove those fields when substantive edits need a new review. The in-app label then reads **Clinical review pending**.
4. Open a PR and review the rendered article in both languages. Run `node --test tests/longevity.test.mjs tests/pages-app.test.mjs`, `npm run check` and the target builds. Shared screen labels are in [the localization file](../design/localization/bg-longevity.tsv). After changing those labels, run `npm run locale:build` and include the generated locale.

The [research queue](BIOHACKS_RESEARCH.md) records candidate headlines, practical actions, and where the evidence comes from. Episode links can document where a topic came up. Cite the trial, systematic review, or public health guidance for the claim itself.

## Updating published builds

Use the existing release process for each surface. App binaries bundle the catalogue, so an article correction reaches installed iOS or Android apps with an app update. For a withdrawal, remove the entry, update any featured or report references to it, and release the correction through the affected channels. The catalogue holds public editorial material and has no account database or live feed.

Review new evidence and safety alerts before each release. For active supplement topics, use saved literature searches and revisit the published findings about every three months. Check for guideline changes when reviewing practical guides. Handle a material safety correction or retraction as soon as it is verified.
