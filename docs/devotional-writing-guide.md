# ELGC Circles devotional writing guide

## When to use this workflow

Apply this guide automatically whenever the user asks to expand a devotional outline or identifies an existing devotional for expansion. The user need only provide the original content or identify the devotional; do not ask them to repeat these instructions. An outline normally includes a title, main reading, key theme, passage explanation, focal points, and companion Scriptures. Use available source content and ask only for essential information that cannot be recovered safely.

Produce a complete, publication-ready devotional. Publication-ready describes editorial quality; it does not authorize publishing or changing publication status.

## Primary editorial reference

Read the existing devotional **“Ang Laban ng Laman at Espiritu”** before writing, using its current content as the primary reference for style, structure, formatting, and spiritual depth. It is written in Tagalog; for English devotionals, follow the same structure and pastoral approach in natural English rather than translating its phrasing.

Its Sanity document ID is `1c6dbcff-c538-4b2c-81b7-01bbb533122c` in project `7nvpldws`, dataset `production`. If that ID no longer exists because the devotional was recreated, find it by its Tagalog title. It may still hold plain values from before the localized structure: read them, but write new content in the localized shape described below. Prefer an authorized current draft when available; otherwise use the published document. If the reference cannot be accessed, say so and use the observed patterns below without claiming to have read a current version.

The reference was reviewed when it was chosen for this guide. It belongs to Foundations and uses Galatians 5:16–18 as its main reading. Its reusable patterns are:

- An opening question about a recognizable struggle, followed by short paragraphs that name the spiritual concern and introduce the passage.
- Three descriptive `h3` sections that develop the teaching: why the struggle exists, why rules alone cannot resolve it, and how to respond. Let each new outline determine the appropriate number of sections.
- Biblical explanation before application: Paul's meaning is explained, including what “flesh” refers to, before its significance for daily life.
- Plain, conversational language and a pastoral tone that admits real difficulty, corrects likely misunderstandings, and gives concrete situations such as forgiveness, humble service, and responding when hurt.
- Sparing bold emphasis within paragraphs, reserved for significant takeaways, including the closing one.
- A closing call to daily dependence on God, exactly three personal reflection questions, and a paragraph that guides prayer rather than scripts it.

Do not copy its generic “Devotional Content” `h2` at the start of the body; begin with the opening itself. Its body is about 800 words, longer than the target below, so do not use it as a length reference.

Follow these editorial patterns without copying the reference's wording, illustrations, topic, or rhetorical contrasts into unrelated devotionals. The requirements below govern where they are more specific than the reference.

## Required content

1. **Title:** Preserve the original unless a meaningful improvement is necessary. Do not regenerate its slug when editing the title.
2. **Category:** Retain the existing category reference. Do not infer or create a replacement category. For new content without one, request it only when needed to save the document.
3. **Summary:** Write one or two clear sentences suitable for public link previews. Describe the actual teaching without hype or clickbait.
4. **Main Scripture:** Retain the main reading in the designated structured reference field.
5. **Devotional body:** Aim for approximately 400–600 words, adjusting naturally to the topic. This target covers the body, excluding the title, summary, Scripture references, reflection questions, and prayer guide.
   - Begin with a relatable everyday experience or a thought-provoking question.
   - Introduce the main passage and central theme naturally.
   - Expand the focal points into meaningful sections with descriptive headings.
   - Explain the passage's biblical context and theological significance before drawing applications.
   - Connect the teaching to practical Christian living with specific, appropriate responses.
   - End with a strong, memorable takeaway grounded in the passage.
6. **Personal reflection:** Provide exactly three meaningful self-examination questions. Help readers examine their beliefs, motives, attitudes, and actions in light of the teaching.
7. **Prayer guide:** Write one short paragraph guiding readers on what to pray about. Suggest thanksgiving, confession, requests, or dependence on God as appropriate. Do not write a scripted prayer addressed to God.
8. **Further reading:** Retain relevant companion Scriptures. Add passages only when they meaningfully support or deepen the teaching; check each passage in context.

## Writing and biblical interpretation

- Write in the requested language: natural, conversational English
  (`en`) or Tagalog (`tl`), accessible to both new and mature believers. For a
  new field-ready devotional, honor the user's requested language; use English
  when none is specified. Do not change an existing document's other languages as
  part of an expansion.
- For Tagalog, use clear everyday language and a pastoral tone rather than
  word-for-word English phrasing or unnecessarily formal vocabulary. Keep
  theological terms consistent and have a fluent Tagalog editor review meaning
  and readability before publication. Preserve the same structure, depth,
  approximate body-length target, three reflection questions, and prayer guidance.
- Both languages live in one document. To translate, fill the other language's
  inputs for the devotional title, slug, summary, content, reflection questions,
  and prayer guide. Leave the source language's text and slug unchanged.
- Be biblically grounded, theologically sound, pastoral, reflective, and practical. Prioritize spiritual depth over motivational language.
- Read the main passage in its literary and historical context. Explain what it communicates in that setting before applying it today; do not collect verses to support a predetermined point.
- Correct theological inaccuracies in the outline while preserving its intended message where faithful to Scripture. Briefly flag substantial corrections in the handoff to the user.
- Avoid generic AI phrasing, excessive repetition, unnecessary analogies, forced contrasts, and overly dramatic claims. Do not force every topic into the reference's inner-struggle framing.
- Use short, readable paragraphs and natural transitions. Each section should develop an idea rather than repeat the theme.
- Use bold emphasis sparingly for significant takeaways, not entire paragraphs.
- Include Greek or Hebrew explanations only when accurate, verified, and genuinely helpful. Do not derive theological claims from a word's roots alone or imply that every possible meaning applies in the passage.
- Use the existing Bible integration for Scripture text. References and explanation are usually sufficient in the body; avoid duplicating full verses unnecessarily. Verify any necessary quotation against the translation being used.

## Sanity field mapping and formatting

Localized fields are objects with one value per language: `{en, tl}`. Write to the language's path, such as `content.tl`, and never replace the whole object.

Follow `schemaTypes/devotion.ts`, `schemaTypes/richText.ts`, and `schemaTypes/scriptureReference.ts`. Recheck them before a content update so this guide does not override later schema changes.

| Content | Existing field | Format |
| --- | --- | --- |
| Internal title | `title` | String for CMS searching; not shown to readers |
| Title | `devotionalTitle.<language>` | String |
| Slug | `slug.<language>` | Slug generated from that language's title |
| Category | `category` | Existing `devotionCategory` reference |
| Summary | `summary.<language>` | Portable Text; normally one plain paragraph |
| Main Scripture | `mainScripture` | `scriptureReference` object |
| Entire devotional body | `content.<language>` | One Portable Text array, including all section headings and paragraphs |
| Personal reflection | `reflectionQuestions.<language>` | Array of exactly three strings |
| Prayer guide | `prayerGuide.<language>` | Portable Text; one short paragraph |
| Further reading | `companionScriptures` | Array of `scriptureReference` objects |

Use `normal` blocks for paragraphs and `h3` blocks for descriptive section headings, following the reference. Use `strong` and `em` span marks only when needed. Store actual Portable Text blocks and spans, not literal Markdown heading or emphasis syntax inside text spans. Preserve existing keys for retained blocks, spans, and array objects; give new objects unique keys where required. Retain existing body images and references unless their removal is explicitly requested.

Scripture references store `{_type: 'scriptureReference', book, chapter, verseStart, verseEnd?}`. Use standard USFM book IDs from the existing Bible metadata, valid chapter and verse numbers, and the existing English/KJV numbering convention. Omit `verseEnd` for a single verse. A reference supports a range within one chapter; do not invent cross-chapter fields or truncate a supplied reading silently. Ask how to represent a main reading that cannot fit the existing field, without changing the schema. Companion passages can be represented as separate valid references.

Writing in Tagalog does not select a Bible translation or supply Tagalog verse
text. Keep the same structured references and verify any necessary quotation
against the actual translation used. Category labels, cover images, and image
alternative text are shared; do not translate shared English metadata in place.

Documents created before the localized structure may still hold plain values in these fields. Do not patch those in place; tell the user they need to be recreated.

## Expansion and delivery workflow

1. **Read:** Retrieve the supplied or identified devotional and the primary reference. For an existing devotional, inspect its current draft and published state when accessible, plus its designated fields and metadata. Resolve ambiguous document matches before editing.
2. **Interpret:** Read the main passage in context, assess the outline's explanation and focal points, and verify the relevance of companion passages. Identify any theological corrections needed.
3. **Expand:** Write the complete devotional using the structure and tone above. Keep the key theme, develop rather than pad the focal points, and let the passage shape the application.
4. **Check:** Review the editorial and implementation checklist below. Check body length without counting the separate fields.
5. **Deliver:** Return clearly labeled, field-ready content unless the user has requested saving it in Sanity. When saving is authorized, use the native draft workflow, patch only the intended editorial fields, preserve unrelated draft changes, and verify the saved content. Do not overwrite the published document. If a new draft is necessary, preserve the source metadata and leave the published version intact.
6. **Report:** State whether the result was returned in chat or saved as a draft, and flag any substantial theological correction or unresolved source issue. Never publish, unpublish, discard drafts, schedule publication, or otherwise change publication status without explicit user approval.

Preserve existing IDs, slugs, dates (including `devotionalDate`), category references, cover images, and all other metadata unless explicitly instructed otherwise. Sanity manages revision and system update timestamps when saving; do not manually overwrite them. Do not change schemas, components, layouts, Bible integration, or unrelated application code to accommodate an expansion.

Follow the repository's Sanity access instructions. Keep credentials out of documents, output, and version control. This workflow does not authorize MCP configuration or deployments.

## Final review checklist

- The title and category are retained, and the summary contains one or two preview-ready sentences.
- The body has a relatable opening, a natural introduction to the main passage, descriptive sections, contextual explanation, practical application, and a memorable closing takeaway.
- The body is approximately 400–600 words, with any natural variation serving the topic rather than padding or omitting necessary teaching.
- The interpretation and applications are faithful to the passage, and any word study or quotation has been verified.
- There are exactly three meaningful reflection questions and one short, unscripted prayer-guide paragraph.
- Companion Scriptures remain relevant, with additions included only when useful.
- All content maps to existing fields; headings and emphasis remain inside `content`.
- Portable Text and Scripture references follow existing schema conventions, with no unnecessary duplication of verse text.
- Existing metadata, images, unrelated content, and published content remain intact; no publication action has been taken without approval.
