# ELGC Circles devotional writing guide

## When to use this workflow

Apply this guide automatically whenever the user asks to expand a devotional outline or identifies an existing devotional for expansion. The user need only provide the original content or identify the devotional; do not ask them to repeat these instructions. An outline normally includes a title, main reading, key theme, passage explanation, focal points, and companion Scriptures. Use available source content and ask only for essential information that cannot be recovered safely.

Produce a complete, publication-ready devotional. Publication-ready describes editorial quality; it does not authorize publishing or changing publication status.

## Primary editorial reference

Read the existing devotional **“More Than an Emotion”** before writing, using its current content as the primary reference for style, structure, formatting, spiritual depth, and length. Its Sanity document ID is `003645c5-6507-4f37-94e3-11b658f10320` in project `7nvpldws`, dataset `production`. Prefer an authorized current draft when available; otherwise use the published document. If the reference cannot be accessed, say so and use the observed patterns below without claiming to have read a current version.

The reference was reviewed when establishing this guide. It belongs to Worship and uses John 14:15–17 as its main reading. Its reusable patterns are:

- An opening question about a recognizable experience, followed by short paragraphs that name the spiritual concern.
- Two descriptive `h3` sections that develop the teaching rather than merely list points. Let each new outline determine the appropriate number of sections.
- Biblical context before application: Jesus' promise to His disciples is explained before its significance for believers today.
- Plain, conversational language, a pastoral tone, and concrete applications such as forgiveness, obedience, prayer, and life at home or work.
- Sparing emphasis, including a significant bold takeaway; a brief original-language explanation only where it clarifies the passage.
- A closing call to faithful everyday living, exactly three personal reflection questions, and a paragraph that guides prayer rather than scripts it.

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

- Write in the devotional's selected language: natural, conversational English
  (`en`) or Tagalog (`tl`), accessible to both new and mature believers. For a
  new field-ready devotional, honor the user's requested language; use English
  when none is specified. Do not change an existing document's language as part
  of an expansion.
- For Tagalog, use clear everyday language and a pastoral tone rather than
  word-for-word English phrasing or unnecessarily formal vocabulary. Keep
  theological terms consistent and have a fluent Tagalog editor review meaning
  and readability before publication. Preserve the same structure, depth,
  approximate body-length target, three reflection questions, and prayer guidance.
- A linked translation is a separate draft. The translation menu copies source
  text as a starting point; translate the title, summary, body, reflection
  questions, and prayer guide, then generate a unique slug for the new version.
  Preserve the source document's slug. Check copied metadata rather than assuming
  later changes will synchronize between versions.
- Be biblically grounded, theologically sound, pastoral, reflective, and practical. Prioritize spiritual depth over motivational language.
- Read the main passage in its literary and historical context. Explain what it communicates in that setting before applying it today; do not collect verses to support a predetermined point.
- Correct theological inaccuracies in the outline while preserving its intended message where faithful to Scripture. Briefly flag substantial corrections in the handoff to the user.
- Avoid generic AI phrasing, excessive repetition, unnecessary analogies, forced contrasts, and overly dramatic claims. Do not force every topic into the reference's emotional-experience framing.
- Use short, readable paragraphs and natural transitions. Each section should develop an idea rather than repeat the theme.
- Use bold emphasis sparingly for significant takeaways, not entire paragraphs.
- Include Greek or Hebrew explanations only when accurate, verified, and genuinely helpful. Do not derive theological claims from a word's roots alone or imply that every possible meaning applies in the passage.
- Use the existing Bible integration for Scripture text. References and explanation are usually sufficient in the body; avoid duplicating full verses unnecessarily. Verify any necessary quotation against the translation being used.

## Sanity field mapping and formatting

Follow `schemaTypes/devotion.ts`, `schemaTypes/richText.ts`, and `schemaTypes/scriptureReference.ts`. Recheck them before a content update so this guide does not override later schema changes.

| Content | Existing field | Format |
| --- | --- | --- |
| Title | `title` | String |
| Category | `category` | Existing `devotionCategory` reference |
| Summary | `summaryRichText` | Portable Text; normally one plain paragraph |
| Main Scripture | `mainScripture` | `scriptureReference` object |
| Entire devotional body | `content` | One Portable Text array, including all section headings and paragraphs |
| Personal reflection | `reflectionQuestions` | Array of exactly three strings |
| Prayer guide | `prayerGuide` | Portable Text; one short paragraph |
| Further reading | `companionScriptures` | Array of `scriptureReference` objects |

Use `normal` blocks for paragraphs and `h3` blocks for descriptive section headings, following the reference. Use `strong` and `em` span marks only when needed. Store actual Portable Text blocks and spans, not literal Markdown heading or emphasis syntax inside text spans. Preserve existing keys for retained blocks, spans, and array objects; give new objects unique keys where required. Retain existing body images and references unless their removal is explicitly requested.

Scripture references store `{_type: 'scriptureReference', book, chapter, verseStart, verseEnd?}`. Use standard USFM book IDs from the existing Bible metadata, valid chapter and verse numbers, and the existing English/KJV numbering convention. Omit `verseEnd` for a single verse. A reference supports a range within one chapter; do not invent cross-chapter fields or truncate a supplied reading silently. Ask how to represent a main reading that cannot fit the existing field, without changing the schema. Companion passages can be represented as separate valid references.

Selecting Tagalog does not select a Bible translation or supply Tagalog verse
text. Keep the same structured references and verify any necessary quotation
against the actual translation used. Category labels remain shared. For Tagalog
image alternative text or captions, use a separate reusable-image document with
the same image asset; do not translate shared English metadata in place.

Write new summaries to `summaryRichText`. The legacy `summary` field is read-only and deprecated; preserve it. Likewise preserve both `coverImageReference` and legacy `coverImage`.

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
