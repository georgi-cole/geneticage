# Longevity library

The same guest library ships in the Sites, Pages and Capacitor builds. Overview features an article, the desktop sidebar opens the catalogue, and the health and fitness reports link to relevant guidance. The article text is bundled for offline reading. Opening an external citation requires a connection.

## Editing an article

1. Edit the existing entry in [the catalogue](../public/longevity/catalog.mjs). Keep its ID stable. For a new topic, choose a short, unique ID and add both English and Bulgarian copy. Update `featuredArticleId` to change the featured article on Overview.
2. Record the evidence type, population, actual outcome and an important limitation in the findings. Check the source against the claim, including the formulation and population. Link directly to the guideline, PMID or DOI. Use public health guidance for actionable guides. For emerging research, say whether the study measured a clinical outcome, a biomarker or a mechanism. Include the relevant practical takeaway and safety information.
3. Update `updatedOn` to the editorial revision date in `YYYY-MM-DD` format. A qualified clinician or pharmacist should review the final copy in both languages before public release. Set `reviewedOn` and `reviewedBy` only after that review, using the reviewer's name and credential. Remove those fields when substantive edits need a new review. The in-app label then reads **Clinical review pending**.
4. Open a PR and review the rendered article in both languages. Run `node --test tests/longevity.test.mjs tests/pages-app.test.mjs`, `npm run check` and the target builds. Shared screen labels are in [the localization file](../design/localization/bg-longevity.tsv). After changing those labels, run `npm run locale:build` and include the generated locale.

## Updating published builds

Use the existing release process for each surface. App binaries bundle the catalogue, so an article correction reaches installed iOS or Android apps with an app update. For a withdrawal, remove the entry, update any featured or report references to it, and release the correction through the affected channels. The catalogue holds public editorial material and has no account database or live feed.

Review new evidence and safety alerts before each release. For active supplement topics, use saved literature searches and revisit the published findings about every three months. Check for guideline changes when reviewing practical guides. Handle a material safety correction or retraction as soon as it is verified.
