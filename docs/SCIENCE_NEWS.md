# Science News in Biohacks

On each web launch or native app open, the News tab randomly features one story published within the previous two calendar months, including the boundary date. If at least two stories qualify, the app avoids the previous pick when local storage is available. The feature stays fixed while you browse. With no recent stories, the tab opens directly to More to read. Every story is available in English and Bulgarian. Stories are published with the app, so the feed also works in the static and native builds. Follow the normal publishing process for each surface after your changes are approved.

## Add or remove a story

1. Copy a short story in [content/news](../content/news/), such as [night-light.json](../content/news/night-light.json), to a new file with a unique, lowercase hyphenated name. That filename without .json is its permanent ID. Keep the ID when editing the title.
2. Write the headline, card summary and standfirst in both languages. Add the category, reading time, artwork and sources. Card artwork comes from [public/assets](../public/assets). Use artwork owned by the project or licensed for this use, and add its credit where applicable.
3. Add the story ID to the articles list in [feed.json](../content/news/feed.json). Set the story’s publishedOn to its first GeneticAge publication date in YYYY-MM-DD format. Keep that date when editing its copy. The device compares publication dates against its local calendar. The list controls the More to read order, with the selected feature omitted from that list. To withdraw a story or keep it as a draft, remove its ID from articles. Keep draft artwork out of public/assets until release.
4. Run `npm run news:build` and commit the source files, artwork and regenerated catalogue. Run `npm run check` and `npm run build:pages`, then preview both languages in Biohacks → News. Open the story, check the source links, and return to the feed.

Routine story edits take place in the source files under `content/news/`. The build validates bilingual fields, known section and block types, artwork paths, public HTTPS links, and source references. Files omitted from the feed are excluded from the generated news catalogue.

For new covers, use an editorial photograph with its subject toward the right and a quieter left side for the Overview headline. Check the crop in Overview, News and the article reader. Export one compressed WebP around 900 px wide and aim for roughly 60 KB per cover. Keep the original export outside `public/assets`.

## Use the article blocks

| Field | Use |
| --- | --- |
| publishedOn | First publication date in GeneticAge. Determines eligibility for the rotating feature. |
| cardStat | Optional number and label on the feed. Keep details readers should discover inside the article out of this field. |
| coverTitle | Optional three-part hero for a headline built around one large number. The plain title is used in the feed. |
| sections | Place sections in reading order. Available styles are number, prose, trial, healthspan and practice. A section can reference a source by its ID. |
| text | One paragraph in both languages. |
| metrics | Two or three values with labels. Put units and the comparison in the labels whenever readers would otherwise need to infer them. |
| bars | A zero-based chart with a common maximum and two to four nonnegative values. The title and subtitle state the units and reference group. |
| protocol | Two steps of a study routine with a caption for frequency or duration. |
| sources | Link the paper or official guidance and give a readable citation. Cite a secondary source explicitly when it supplies a number unavailable in the primary report. |

Lead with a concrete finding. Explain what researchers measured, who took part, and what the control or comparison group did. Distinguish an association, a short-term marker change and evidence on health outcomes. Include an important limitation beside the result. When a practical suggestion is gentler than a studied intervention, state the difference in the story. Record clinical review only when it has actually taken place.
